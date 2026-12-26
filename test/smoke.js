'use strict';
/* Smoke test: starts the server, pairs two clients, exchanges a message. */
const { spawn } = require('child_process');
const WebSocket = require('ws');
const PORT = 3457;
const server = spawn('node', ['server.js'], { env: { ...process.env, PORT }, stdio: 'pipe' });
const wait = ms => new Promise(r => setTimeout(r, ms));
function client() {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket(`ws://localhost:${PORT}`);
    const inbox = []; const waiters = [];
    ws.on('message', raw => { const m = JSON.parse(raw); inbox.push(m);
      waiters.splice(0).forEach(w => w(m)); });
    ws.on('error', reject);
    ws.on('open', () => resolve({ ws, inbox,
      send: o => ws.send(JSON.stringify(o)),
      next: type => new Promise(res => { const f = inbox.find(m => m.type === type);
        if (f) return res(f); const w = m => m.type === type ? res(m) : waiters.push(w); waiters.push(w); }) }));
  });
}
(async () => {
  await wait(700);
  const a = await client(), b = await client();
  a.send({ type: 'hello', sessionId: 'test-a' }); b.send({ type: 'hello', sessionId: 'test-b' });
  const wa = await a.next('welcome'); console.log('A name:', wa.name);
  a.send({ type: 'find', interests: [], chatLang: 'any' });
  b.send({ type: 'find', interests: ['Movies'], chatLang: 'any' });
  console.log('Paired A with:', (await a.next('paired')).partnerName);
  console.log('Paired B with:', (await b.next('paired')).partnerName);
  a.send({ type: 'message', id: 'm1', text: 'Hello stranger!' });
  console.log('B received:', (await b.next('message')).text);
  console.log('A delivered tick:', (await a.next('delivered')).id);
  b.send({ type: 'seen', id: 'm1' }); await a.next('seen'); console.log('A saw Seen ✓');
  a.ws.close(); b.ws.close(); server.kill();
  console.log('SMOKE TEST PASSED');
  process.exit(0);
})().catch(e => { console.error('SMOKE TEST FAILED', e); server.kill(); process.exit(1); });
