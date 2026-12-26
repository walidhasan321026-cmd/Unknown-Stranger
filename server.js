'use strict';
/* Unknown Stranger — anonymous random chat. Developed by Walid Hasan.
   One Node process: Express serves the frontend, `ws` handles real-time chat.
   State is in memory (fast, no database). For >1 server instance you would
   need a shared store/pub-sub such as Redis — see README. */
const http = require('http');
const path = require('path');
const crypto = require('crypto');
const express = require('express');
const { WebSocketServer, WebSocket } = require('ws');

const PORT = process.env.PORT || 3000;
const app = express();
app.disable('x-powered-by');
app.use(express.static(path.join(__dirname, 'public'), {
  maxAge: '1h', etag: true,
  setHeaders(res, file) { if (file.endsWith('.html')) res.setHeader('Cache-Control', 'no-cache'); }
}));
app.get('/healthz', (_req, res) => res.json({ ok: true, online: clients.size, waiting: queue.length }));
const server = http.createServer(app);
const wss = new WebSocketServer({ server, maxPayload: 16 * 1024, perMessageDeflate: false });

const ADJ = ['Quiet','Brave','Happy','Clever','Gentle','Swift','Bright','Calm','Bold','Kind','Witty','Lucky','Cosmic','Mellow','Sunny','Curious'];
const ANIMAL = ['Fox','Owl','Tiger','Panda','Falcon','Deer','Wolf','Koala','Otter','Lynx','Heron','Bison','Mole','Crane','Gecko','Puma'];
const INTERESTS = ['Movies','Sports','Study','Tech','Travel','Food','Books','Games','Music'];
const CHAT_LANGS = ['any','bn','en','banglish'];

const clients = new Map();      // id -> client
const queue = [];               // ids waiting, FIFO
const sessionNames = new Map(); // sessionId -> stable visit name
const reports = [];
const friendQueue = new Map(); // friendCode -> client id waiting for that friend             // in-memory only; wire to a DB/log for production moderation
let onlineTimer = null;

function nameFor(sessionId) {
  if (!sessionNames.has(sessionId)) {
    const h = crypto.createHash('sha256').update(sessionId).digest();
    sessionNames.set(sessionId, `${ADJ[h[0] % ADJ.length]} ${ANIMAL[h[1] % ANIMAL.length]} ${100 + (h[2] % 900)}`);
    if (sessionNames.size > 50000) sessionNames.delete(sessionNames.keys().next().value);
  }
  return sessionNames.get(sessionId);
}
const send = (c, obj) => { if (c && c.ws.readyState === WebSocket.OPEN) c.ws.send(JSON.stringify(obj)); };
function broadcastOnline() {
  if (onlineTimer) return;
  onlineTimer = setTimeout(() => {
    onlineTimer = null;
    const msg = JSON.stringify({ type: 'online', count: clients.size });
    for (const c of clients.values()) if (c.ws.readyState === WebSocket.OPEN) c.ws.send(msg);
  }, 400);
}

function dequeue(c) { const i = queue.indexOf(c.id); if (i >= 0) queue.splice(i, 1); }
function langOk(a, b) { return a.chatLang === 'any' || b.chatLang === 'any' || a.chatLang === b.chatLang; }
function shared(a, b) { return a.interests.filter(x => b.interests.includes(x)); }
function compatible(a, b) {
  if (a.id === b.id || a.sessionId === b.sessionId) return false;
  if (a.blocked.has(b.sessionId) || b.blocked.has(a.sessionId)) return false;
  if (!langOk(a, b)) return false;
  // "Just chat" (no interests) matches anyone; otherwise prefer shared interests,
  // but after 20s of waiting either side may match anyone (speed first).
  const waited = Date.now() - Math.min(a.queueSince, b.queueSince);
  if (!a.interests.length || !b.interests.length) return true;
  return shared(a, b).length > 0 || waited > 20000;
}
function tryMatch() {
  for (let i = 0; i < queue.length; i++) {
    const a = clients.get(queue[i]);
    if (!a || a.status !== 'waiting') { queue.splice(i--, 1); continue; }
    let best = -1, bestScore = -1;
    for (let j = i + 1; j < queue.length; j++) {
      const b = clients.get(queue[j]);
      if (!b || b.status !== 'waiting' || !compatible(a, b)) continue;
      let score = shared(a, b).length * 10;
      if (a.lastPartner === b.sessionId) score -= 100; // avoid instant re-pair after Next
      if (score > bestScore) { bestScore = score; best = j; }
    }
    if (best >= 0 && bestScore > -50) {
      const b = clients.get(queue[best]);
      queue.splice(best, 1); queue.splice(i, 1); i--;
      pair(a, b);
    }
  }
  queue.forEach((id, idx) => send(clients.get(id), { type: 'queue', position: idx + 1, online: clients.size }));
}
function pair(a, b) {
  a.status = b.status = 'chatting'; a.partnerId = b.id; b.partnerId = a.id;
  a.rematch = b.rematch = false;
  send(a, { type: 'paired', partnerName: b.name, shared: shared(a, b) });
  send(b, { type: 'paired', partnerName: a.name, shared: shared(a, b) });
}
function endChat(c, reason) {
  const p = clients.get(c.partnerId);
  c.partnerId = null; if (c.status === 'chatting') c.status = 'idle';
  if (p) {
    p.lastPartner = c.sessionId; c.lastPartner = p.sessionId;
    p.partnerId = null; p.status = 'idle';
    send(p, { type: 'partner_left', reason });
    // Keep both sides addressable for a 45s rematch window.
    c.rematchWith = p.id; p.rematchWith = c.id;
    clearTimeout(c.rematchTimer); clearTimeout(p.rematchTimer);
    const expire = () => { c.rematchWith = p.rematchWith = null; send(c, { type: 'rematch_expired' }); send(p, { type: 'rematch_expired' }); };
    c.rematchTimer = p.rematchTimer = setTimeout(expire, 45000);
  }
  return p;
}

wss.on('connection', (ws, req) => {
  const allowed = (process.env.ALLOWED_ORIGINS || '').split(',').map(s => s.trim()).filter(Boolean);
  if (allowed.length && req.headers.origin && !allowed.includes(req.headers.origin)) return ws.close(1008, 'origin');
  const c = {
    id: crypto.randomUUID(), ws, sessionId: null, name: null, status: 'idle',
    partnerId: null, interests: [], chatLang: 'any', queueSince: 0,
    blocked: new Set(), lastPartner: null, rematchWith: null, rematch: false,
    msgTimes: [], alive: true
  };
  clients.set(c.id, c);
  ws.on('pong', () => { c.alive = true; });
  broadcastOnline();

  ws.on('message', raw => {
    let m; try { m = JSON.parse(raw); } catch { return; }
    const partner = () => clients.get(c.partnerId);
    switch (m.type) {
      case 'hello': {
        c.sessionId = String(m.sessionId || crypto.randomUUID()).slice(0, 64);
        c.name = nameFor(c.sessionId);
        send(c, { type: 'welcome', name: c.name, online: clients.size });
        break;
      }
      case 'find': {
        if (!c.sessionId || c.status === 'chatting') return;
        c.interests = Array.isArray(m.interests) ? m.interests.filter(x => INTERESTS.includes(x)).slice(0, 5) : [];
        c.chatLang = CHAT_LANGS.includes(m.chatLang) ? m.chatLang : 'any';
        dequeue(c); c.status = 'waiting'; c.queueSince = Date.now();
        queue.push(c.id); tryMatch();
        break;
      }
      case 'cancel': dequeue(c); for (const [k,v] of friendQueue) if (v===c.id) friendQueue.delete(k); if (c.status === 'waiting') c.status = 'idle'; break;
      case 'message': {
        const p = partner(); const text = String(m.text || '').trim().slice(0, 1000);
        if (!p || !text) return;
        const now = Date.now();
        c.msgTimes = c.msgTimes.filter(t => now - t < 5000);
        if (c.msgTimes.length >= 15) return send(c, { type: 'error', code: 'rate' });
        c.msgTimes.push(now);
        const id = String(m.id || crypto.randomUUID()).slice(0, 64);
        send(p, { type: 'message', id, text });
        send(c, { type: 'delivered', id });
        break;
      }
      case 'seen': case 'typing': {
        const p = partner(); if (p) send(p, { type: m.type, id: m.id, on: !!m.on });
        break;
      }
      case 'reaction': {
        const p = partner();
        const emoji = String(m.emoji || '').slice(0, 8);
        if (p && emoji) send(p, { type: 'reaction', id: String(m.id || '').slice(0, 64), emoji });
        break;
      }
      case 'next': {
        const p = endChat(c, 'next');
        if (p && p.ws.readyState === WebSocket.OPEN) {
          // Both leave and immediately search for a new stranger.
          dequeue(p); p.status = 'waiting'; p.queueSince = Date.now(); queue.push(p.id);
          send(p, { type: 'partner_next' });
          tryMatch();
        }
        break;
      }
      case 'end': endChat(c, m.type); break;
      case 'report': case 'block': {
        const p = partner();
        if (p) {
          if (m.type === 'block') c.blocked.add(p.sessionId);
          reports.push({ at: Date.now(), kind: m.type, by: c.sessionId, against: p.sessionId });
          if (reports.length > 1000) reports.shift();
          endChat(c, m.type);
        }
        send(c, { type: 'report_ack', kind: m.type });
        break;
      }
      case 'rematch': {
        const p = clients.get(c.rematchWith);
        if (!p || p.rematchWith !== c.id) return send(c, { type: 'rematch_expired' });
        c.rematch = true; send(p, { type: 'rematch_request' });
        if (p.rematch) { clearTimeout(c.rematchTimer); c.rematchWith = p.rematchWith = null; pair(c, p); }
        break;
      }
      case 'friend_request': case 'friend_accept': case 'friend_decline': {
        const p = partner(); if (p) send(p, { type: m.type, code: m.code || null });
        break;
      }
      case 'find_friend': {
        if (!c.sessionId || c.status === 'chatting') return;
        const code = String(m.code || '').slice(0, 32); if (!code) return;
        dequeue(c); c.status = 'waiting'; c.queueSince = Date.now();
        const otherId = friendQueue.get(code);
        const other = otherId && clients.get(otherId);
        if (other && other.id !== c.id && other.status === 'waiting') {
          friendQueue.delete(code); dequeue(other); pair(c, other);
        } else {
          friendQueue.set(code, c.id);
          send(c, { type: 'queue', position: 1, online: clients.size });
        }
        break;
      }
      case 'call_request': case 'call_accept': case 'call_decline': case 'call_end': case 'rtc': {
        const p = partner(); if (p) send(p, { type: m.type, data: m.data || null });
        break;
      }
      case 'rating': {
        const stars = Math.max(1, Math.min(5, Number(m.stars) || 0));
        if (stars) send(c, { type: 'rating_ack', stars });
        break;
      }
    }
  });

  ws.on('close', () => {
    dequeue(c);
    if (c.partnerId) endChat(c, 'disconnect');
    clients.delete(c.id);
    broadcastOnline();
  });
});

// Re-check the queue so long-waiting users broaden their match; heartbeat reaps dead sockets.
setInterval(tryMatch, 1000).unref();
setInterval(() => {
  for (const c of clients.values()) {
    if (!c.alive) { c.ws.terminate(); continue; }
    c.alive = false; c.ws.ping();
  }
}, 30000).unref();

server.listen(PORT, () => console.log(`Unknown Stranger running on http://localhost:${PORT}`));
