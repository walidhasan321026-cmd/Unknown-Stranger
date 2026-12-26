'use strict';
/* Unknown Stranger frontend. Developed by Walid Hasan. */
const $ = id => document.getElementById(id);
const INTERESTS = ['Movies','Sports','Study','Tech','Travel','Food','Books','Games','Music'];
const EMOJIS = '😀 😂 😍 😊 😎 🤔 😅 🙏 👍 👎 ❤️ 🔥 🎉 😢 😮 😴 🤝 👀 💯 ✨ 🌙 ☕ 🍔 ⚽ 🎬 📚 🎮 🎵'.split(' ');
const REACTIONS = ['❤️','😂','👍','😮','😢','🔥'];
const ICE = {
  en: ['What made you smile today?','Tea or coffee?','Which movie can you watch again and again?','What is your favourite food?','If you could travel anywhere tomorrow, where?','What song is stuck in your head?','Cats or dogs?','What are you learning these days?'],
  bn: ['আজ কোন জিনিসটা তোমাকে হাসিয়েছে?','চা নাকি কফি?','কোন সিনেমা বারবার দেখতে পারো?','তোমার প্রিয় খাবার কী?','কাল কোথাও ঘুরতে যেতে পারলে কোথায় যাবে?','মাথায় কোন গানটা ঘুরছে?','বিড়াল নাকি কুকুর?','এদিন কী শিখছো?'],
  banglish: ['Ajke kon jinish ta tomake hasiyeche?','Cha naki coffee?','Kon movie bar bar dekhte paro?','Tomar priyo khabar ki?','Kal kothao ghurte jete parle kothay jabe?','Mathay kon gan ta ghurche?','Biral naki kukur?','Eidin ki shikhcho?']
};
const T = {
  en: {online:'online',tagline:'Talk to a stranger. Stay anonymous.',noSignup:'No account, no sign-up, no personal info — just chat.',youAre:'You are',nameHint:'(this name stays the same for your whole visit)',justChat:'💬 Just chat · Anything',pickTopics:'🎯 Pick topics (optional)',pickUpTo:'Pick up to 5 topics',customize:'⚙️ Customize',chatLang:'Chat language',anyLang:'Any language',uiLang:'App language',theme:'Theme',auto:'Auto',light:'Light',dark:'Dark',sound:'Sound on new message',card1t:'Private',card1:"Chats are not saved. Don't share personal info.",card2t:'Fast',card2:'Pairing usually takes a few seconds.',card3t:'Safe',card3:'Report or block anyone, anytime.',start:'▶ Start chatting',finding:'Finding someone for you…',chatAnyone:'Chat with anyone instead',cancel:'✕ Cancel',typing:'typing…',report:'🚩 Report',block:'⛔ Block',next:'⏭ Next',end:'✕ End',typeMsg:'Type a message…',send:'Send',rateChat:'How was that chat?',newChat:'▶ New chat',home:'🏠 Home',
    queuePos:(p,o)=>`Position in queue: ${p} · ${o} online`,waited:s=>`Waiting ${s}s — hang on, someone will join soon.`,longWait:'Taking longer than usual. Try “Chat with anyone” for a faster match.',busy:'Lots of people online — matching may take a little longer.',
    connected:n=>`You are now chatting with ${n}. Say hi! 👋`,shared:s=>` · Shared: ${s}`,sent:'Sent',seen:'Seen',
    confirmNext:'Leave this chat and find someone new?',confirmEnd:'End this chat?',confirmReport:'Report this person and end the chat?',confirmBlock:'Block this person? You will not be matched with them again.',yes:'Yes',no:'No',
    youEnded:'You ended the chat.',partnerLeft:'Your partner left the chat.',reported:'Thanks — report received.',blocked:'Blocked. You will not meet them again.',
    rematch:'🔁 Chat again with them',rematchWait:s=>`Waiting for them to accept… (${s}s)`,rematchReq:'They want to chat again! Tap “Chat again”.',rematchGone:'Rematch time is over — start a new chat.',rematchIn:s=>`Rematch available for ${s}s`,
    thanksRating:'Thanks for rating! ⭐',quiet:'Quiet in here — try one of these:',dismiss:'Dismiss',rateLimit:'Slow down a little 🙂',reconnecting:'Connection lost — reconnecting…',ruleAge:'You must be 18 or older to use this site.',ruleRespectT:'Respect',ruleRespect:'Be kind. No harassment, threats or bullying.',ruleCleanT:'Clean',ruleClean:'No sexual content. Do not ask for or send it.',rulePrivateT:'Private',rulePrivate:'Never share your phone number, address or social media.',ruleAdsT:'No ads',ruleAds:'No promoting, selling, scams or anything illegal.',ruleReportT:'Report',ruleReport:'Report or block anyone who breaks these rules.',chatsDeleted:'Chats are deleted when they end. We do not save your conversations.',agreeText:'I am 18 or older and I agree to the rules,',terms:'Terms',andWord:'and',privacy:'Privacy Policy',agreeFirst:'Please confirm you are 18+ and agree to the rules first.',close:'Close',termsBody:'Terms of Use\n\n1. You must be 18 or older.\n2. Be respectful. Harassment, threats, hate and bullying are not allowed.\n3. No sexual content, scams, advertising or illegal activity.\n4. Do not share personal information such as phone numbers, addresses or social media accounts.\n5. We may block users who break these rules.\n6. The service is provided as-is, without guarantees. Chat at your own discretion and stay safe.',privacyBody:'Privacy Policy\n\n• No account or sign-up is needed.\n• You get a random display name for your visit.\n• Chats are not saved; they are deleted when the chat ends.\n• Reports are kept only in server memory to help block repeat offenders during the session.\n• Your language, theme and sound preferences are stored only in your own browser.\n• We do not sell or share your data.\n\nDeveloped by Walid Hasan.'},
  bn: {online:'অনলাইন',tagline:'অপরিচিতের সঙ্গে কথা বলো, পরিচয় গোপন রেখে।',noSignup:'অ্যাকাউন্ট নেই, সাইন-আপ নেই, ব্যক্তিগত তথ্য নেই — শুধু চ্যাট।',youAre:'তুমি হলে',nameHint:'(পুরো ভিজিটে এই নামটাই থাকবে)',justChat:'💬 শুধু চ্যাট · যেকোনো বিষয়',pickTopics:'🎯 বিষয় বেছে নাও (ঐচ্ছিক)',pickUpTo:'সর্বোচ্চ ৫টা বিষয় বেছে নাও',customize:'⚙️ সাজিয়ে নাও',chatLang:'চ্যাটের ভাষা',anyLang:'যেকোনো ভাষা',uiLang:'অ্যাপের ভাষা',theme:'থিম',auto:'অটো',light:'হালকা',dark:'গাঢ়',sound:'নতুন মেসেজে শব্দ',card1t:'গোপনীয়',card1:'চ্যাট সংরক্ষণ করা হয় না। ব্যক্তিগত তথ্য দিও না।',card2t:'দ্রুত',card2:'সাধারণত কয়েক সেকেন্ডেই পেয়ার হয়।',card3t:'নিরাপদ',card3:'যেকোনো সময় রিপোর্ট বা ব্লক করো।',start:'▶ চ্যাট শুরু করো',finding:'তোমার জন্য কাউকে খুঁজছি…',chatAnyone:'বরং যেকোনো কারো সঙ্গে চ্যাট করো',cancel:'✕ বাতিল',typing:'লিখছে…',report:'🚩 রিপোর্ট',block:'⛔ ব্লক',next:'⏭ পরের জন',end:'✕ শেষ',typeMsg:'মেসেজ লেখো…',send:'পাঠাও',rateChat:'চ্যাটটা কেমন ছিল?',newChat:'▶ নতুন চ্যাট',home:'🏠 হোম',
    queuePos:(p,o)=>`কিউতে অবস্থান: ${p} · ${o} জন অনলাইন`,waited:s=>`${s} সেকেন্ড অপেক্ষা — একটু ধৈর্য ধরো, কেউ একজন আসবে।`,longWait:'স্বাভাবিকের চেয়ে বেশি সময় লাগছে। দ্রুত পেতে “যেকোনো কারো সঙ্গে” চাপো।',busy:'অনেক মানুষ অনলাইনে — পেয়ার হতে একটু বেশি সময় লাগতে পারে।',
    connected:n=>`এখন ${n}-এর সঙ্গে চ্যাট করছো। হাই বলো! 👋`,shared:s=>` · মিল: ${s}`,sent:'পাঠানো হয়েছে',seen:'দেখেছে',
    confirmNext:'এই চ্যাট ছেড়ে নতুন কাউকে খুঁজবে?',confirmEnd:'এই চ্যাট শেষ করবে?',confirmReport:'এই ব্যক্তিকে রিপোর্ট করে চ্যাট শেষ করবে?',confirmBlock:'এই ব্যক্তিকে ব্লক করবে? আর কখনো তার সঙ্গে পেয়ার হবে না।',yes:'হ্যাঁ',no:'না',
    youEnded:'তুমিই চ্যাট শেষ করেছো।',partnerLeft:'তোমার পার্টনার চ্যাট ছেড়ে গেছে।',reported:'ধন্যবাদ — রিপোর্ট পেয়েছি।',blocked:'ব্লক করা হয়েছে। আর দেখা হবে না।',
    rematch:'🔁 আবার তার সঙ্গেই চ্যাট',rematchWait:s=>`তার সম্মতির অপেক্ষা… (${s} সেকেন্ড)`,rematchReq:'সে আবার চ্যাট করতে চায়! “আবার চ্যাট” চাপো।',rematchGone:'Rematch-এর সময় শেষ — নতুন চ্যাট শুরু করো।',rematchIn:s=>`Rematch করা যাবে আরও ${s} সেকেন্ড`,
    thanksRating:'রেটিং দেওয়ার জন্য ধন্যবাদ! ⭐',quiet:'চুপচাপ লাগছে — একটা চেষ্টা করো:',dismiss:'বন্ধ করো',rateLimit:'একটু ধীরে 🙂',reconnecting:'সংযোগ ছিন্ন — আবার যুক্ত হচ্ছি…',ruleAge:'এই সাইট ব্যবহার করতে তোমার বয়স ১৮ বা তার বেশি হতে হবে।',ruleRespectT:'সম্মান',ruleRespect:'ভদ্রভাবে কথা বলো। হয়রানি, হুমকি বা বুলিং চলবে না।',ruleCleanT:'পরিষ্কার',ruleClean:'কোনো যৌন কনটেন্ট নয়। চাইবেও না, পাঠাবেও না।',rulePrivateT:'গোপন',rulePrivate:'ফোন নম্বর, ঠিকানা বা সোশ্যাল মিডিয়া কখনো শেয়ার কোরো না।',ruleAdsT:'বিজ্ঞাপন নয়',ruleAds:'প্রচার, বিক্রি, প্রতারণা বা অবৈধ কিছু নয়।',ruleReportT:'রিপোর্ট',ruleReport:'নিয়ম ভাঙলে রিপোর্ট বা ব্লক করো।',chatsDeleted:'চ্যাট শেষ হলেই মুছে যায়। আমরা তোমার কথোপকথন সংরক্ষণ করি না।',agreeText:'আমার বয়স ১৮ বা তার বেশি এবং আমি নিয়ম,',terms:'শর্তাবলি',andWord:'ও',privacy:'গোপনীয়তা নীতিতে সম্মত।',agreeFirst:'আগে নিশ্চিত করো তোমার বয়স ১৮+ এবং নিয়মে সম্মত।',close:'বন্ধ করো',termsBody:'ব্যবহারের শর্ত\n\n১. বয়স ১৮ বা তার বেশি হতে হবে।\n২. সম্মান বজায় রাখো। হয়রানি, হুমকি, ঘৃণা ও বুলিং নিষিদ্ধ।\n৩. যৌন কনটেন্ট, প্রতারণা, বিজ্ঞাপন বা অবৈধ কাজ নয়।\n৪. ফোন নম্বর, ঠিকানা বা সোশ্যাল মিডিয়ার মতো ব্যক্তিগত তথ্য শেয়ার কোরো না।\n৫. নিয়ম ভাঙলে আমরা ব্লক করতে পারি।\n৬. সেবাটি যেমন আছে তেমনই দেওয়া হয়, কোনো গ্যারান্টি ছাড়া। নিজের বিবেচনায় নিরাপদে চ্যাট করো।',privacyBody:'গোপনীয়তা নীতি\n\n• অ্যাকাউন্ট বা সাইন-আপ লাগে না।\n• প্রতিটি ভিজিটে এলোমেলো একটি নাম পাও।\n• চ্যাট সংরক্ষণ করা হয় না; শেষ হলেই মুছে যায়।\n• রিপোর্ট শুধু সার্ভারের মেমোরিতে থাকে, বারবার নিয়ম ভাঙাদের ব্লক করতে।\n• ভাষা, থিম ও সাউন্ডের পছন্দ শুধু তোমার ব্রাউজারেই থাকে।\n• আমরা তোমার তথ্য বিক্রি বা শেয়ার করি না।\n\nDeveloped by Walid Hasan.'}
};
const prefs = JSON.parse(localStorage.getItem('us-prefs') || '{}');
const state = { uiLang: prefs.uiLang || 'en', interests: new Set(prefs.interests || []),
  partner: null, lastActivity: Date.now(), quietIdx: 0, endedByMe: false,
  queueTimer: null, rematchTimer: null, typingTimer: null, online: 0 };
const t = () => T[state.uiLang];
let sessionId = sessionStorage.getItem('us-session');
if (!sessionId) { sessionId = crypto.randomUUID(); sessionStorage.setItem('us-session', sessionId); }

function savePrefs() {
  localStorage.setItem('us-prefs', JSON.stringify({
    uiLang: state.uiLang, interests: [...state.interests],
    chatLang: $('chatLang').value, theme: $('theme').value, sound: $('soundToggle').checked }));
}
function applyLang() {
  document.documentElement.lang = state.uiLang;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t()[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.placeholder = t()[el.dataset.i18nPh] || ''; });
  $('uiLang').value = $('uiLang2').value = state.uiLang;
}
function applyTheme(v) { document.body.dataset.theme = v === 'auto' ? '' : v; $('theme').value = $('theme2').value = v; }
function show(view) {
  ['homeView','queueView','chatView','endedView'].forEach(id => $(id).classList.toggle('hidden', id !== view));
  document.body.classList.toggle('inChat', view === 'chatView'); if (window.fitViewport) fitViewport();
}
function toast(msg) { const el = $('toast'); el.textContent = msg; el.classList.remove('hidden');
  clearTimeout(el._t); el._t = setTimeout(() => el.classList.add('hidden'), 3200); }
function beep() {
  if (!$('soundToggle').checked) return;
  try { const ctx = beep.ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = 880; g.gain.value = 0.06; o.connect(g).connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + 0.12); } catch {}
}
function flashTitle() {
  if (!document.hidden) return;
  const orig = document.title; let on = false;
  const iv = setInterval(() => { document.title = (on = !on) ? '💬 New message!' : orig;
    if (!document.hidden) { clearInterval(iv); document.title = orig; } }, 900);
}
let modalCb = null;
function confirmBox(text, cb) {
  $('modalText').textContent = text; $('modalYes').textContent = t().yes; $('modalNo').textContent = t().no;
  $('modal').classList.remove('hidden'); modalCb = cb;
}
$('modalYes').onclick = () => { $('modal').classList.add('hidden'); modalCb && modalCb(); };
$('modalNo').onclick = () => $('modal').classList.add('hidden');

// ---- interests ----
function renderInterests() {
  const box = $('interests'); box.innerHTML = '';
  INTERESTS.forEach(name => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip';
    b.textContent = name; b.classList.toggle('active', state.interests.has(name));
    b.onclick = () => {
      if (state.interests.has(name)) state.interests.delete(name);
      else if (state.interests.size < 5) state.interests.add(name);
      else return toast('Max 5');
      savePrefs(); renderInterests();
    };
    box.appendChild(b);
  });
  $('interestCount').textContent = `${state.interests.size}/5`;
}
$('justChatBtn').onclick = () => { state.interests.clear(); savePrefs(); renderInterests();
  $('interestBox').classList.add('hidden'); $('justChatBtn').classList.add('active'); $('topicsBtn').classList.remove('active'); };
$('topicsBtn').onclick = () => { $('interestBox').classList.remove('hidden');
  $('topicsBtn').classList.add('active'); $('justChatBtn').classList.remove('active'); };

// ---- websocket ----
let ws;
function connect() {
  ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}`);
  ws.onopen = () => send({ type: 'hello', sessionId });
  ws.onmessage = e => handle(JSON.parse(e.data));
  ws.onclose = () => { toast(t().reconnecting); setTimeout(connect, 1500); };
}
const send = obj => { if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj)); };

function startSearch(anyone) {
  savePrefs(); show('queueView');
  $('anyoneBtn').classList.add('hidden'); $('queueInfo').textContent = ''; $('queueWait').textContent = '';
  const started = Date.now(); clearInterval(state.queueTimer);
  state.queueTimer = setInterval(() => {
    const s = Math.floor((Date.now() - started) / 1000);
    $('queueWait').textContent = (state.online > 1500 ? t().busy + ' ' : '') + t().waited(s);
    if (s >= 15 && !anyone) { $('anyoneBtn').classList.remove('hidden'); $('queueWait').textContent = t().longWait; }
  }, 1000);
  send({ type: 'find', interests: anyone ? [] : [...state.interests],
         chatLang: anyone ? 'any' : $('chatLang').value });
}
$('ageAgree').onchange = e => { $('startBtn').disabled = !e.target.checked; };
function showPolicy(bodyKey) {
  $('modalText').className = 'policyText'; $('modalText').textContent = t()[bodyKey];
  $('modalNo').textContent = t().close; $('modalYes').classList.add('hidden');
  $('modal').classList.remove('hidden');
  $('modalNo').onclick = () => { $('modal').classList.add('hidden'); $('modalYes').classList.remove('hidden'); $('modalText').className = ''; };
}
$('termsLink').onclick = e => { e.preventDefault(); showPolicy('termsBody'); };
$('privacyLink').onclick = e => { e.preventDefault(); showPolicy('privacyBody'); };
$('startBtn').onclick = () => { if (!$('ageAgree').checked) return toast(t().agreeFirst); startSearch(false); };
$('anyoneBtn').onclick = () => startSearch(true);
$('cancelBtn').onclick = () => { send({ type: 'cancel' }); clearInterval(state.queueTimer); show('homeView'); };
$('newChatBtn').onclick = () => startSearch(false);
$('homeBtn').onclick = () => show('homeView');

function addSystem(text) {
  const d = document.createElement('div'); d.className = 'hint'; d.style.textAlign = 'center';
  d.textContent = text; $('messages').appendChild(d); scrollMsgs();
}
function scrollMsgs() { const m = $('messages'); m.scrollTop = m.scrollHeight; }
function addMessage(id, text, mine) {
  const row = document.createElement('div');
  row.className = 'msgRow ' + (mine ? 'me' : 'them'); row.dataset.id = id;
  const bubble = document.createElement('div'); bubble.className = 'bubble'; bubble.textContent = text;
  if (mine) { const tick = document.createElement('span'); tick.className = 'tick'; tick.textContent = '✓'; bubble.appendChild(tick); }
  row.appendChild(bubble);
  if (!mine) { // react only to partner messages, button appears on hover/tap
    const rb = document.createElement('button'); rb.className = 'reactBtn'; rb.textContent = '😊';
    rb.onclick = () => {
      row.querySelector('.reactBar')?.remove();
      const bar = document.createElement('span'); bar.className = 'reactBar';
      REACTIONS.forEach(e => { const b = document.createElement('button'); b.textContent = e;
        b.onclick = () => { setReaction(row, e); send({ type: 'reaction', id, emoji: e }); bar.remove(); };
        bar.appendChild(b); });
      row.appendChild(bar);
    };
    row.appendChild(rb);
  }
  $('messages').appendChild(row); scrollMsgs();
  state.lastActivity = Date.now();
  return row;
}
function setReaction(row, emoji) {
  if (!row) return;
  let badge = row.querySelector('.reactionBadge');
  if (!badge) { badge = document.createElement('span'); badge.className = 'reactionBadge';
    row.querySelector('.bubble').appendChild(badge); }
  badge.textContent = emoji;
}

// ---- emoji ----
EMOJIS.forEach(e => { const b = document.createElement('button'); b.type = 'button'; b.textContent = e;
  b.onclick = () => { $('msgInput').value += e; $('emojiPicker').classList.add('hidden'); $('msgInput').focus(); };
  $('emojiPicker').appendChild(b); });
$('emojiBtn').onclick = () => $('emojiPicker').classList.toggle('hidden');


// ---- composer ----
$('composer').onsubmit = e => {
  e.preventDefault();
  const text = $('msgInput').value.trim(); if (!text) return;
  const id = crypto.randomUUID();
  addMessage(id, text, true); window.__msgCount=(window.__msgCount||0)+1; if(window.__saveHist) __saveHist(text,true);
  send({ type: 'message', id, text });
  $('msgInput').value = ''; $('emojiPicker').classList.add('hidden');
  send({ type: 'typing', on: false });
};
let typingSent = false;
$('msgInput').addEventListener('input', () => {
  if (!typingSent) { send({ type: 'typing', on: true }); typingSent = true; }
  clearTimeout(state.typingTimer);
  state.typingTimer = setTimeout(() => { send({ type: 'typing', on: false }); typingSent = false; }, 1500);
});

// ---- chat controls ----
function leave(kind) { state.endedByMe = true; send({ type: kind }); showEnded(t().youEnded); }
$('nextBtn').onclick = () => confirmBox(t().confirmNext, () => { state.endedByMe = true; send({ type: 'next' }); startSearch(false); });
$('safetyBtn').onclick = (e) => { e.stopPropagation(); $('safetyMenu').classList.toggle('hidden'); };
document.addEventListener('click', () => $('safetyMenu').classList.add('hidden'));
$('reportBtn').onclick = () => confirmBox(t().confirmReport, () => leave('report'));
$('blockBtn').onclick = () => confirmBox(t().confirmBlock, () => leave('block'));
$('settingsBtn').onclick = () => $('settingsPanel').classList.toggle('hidden');

function showEnded(title) {
  clearInterval(state.queueTimer);
  $('endedTitle').textContent = title; $('ratingAck').textContent = '';
  document.querySelectorAll('#stars button').forEach(b => b.classList.remove('on'));
  show('endedView'); startRematchCountdown();
}
function startRematchCountdown() {
  let left = 45; clearInterval(state.rematchTimer);
  const btn = $('rematchBtn'); btn.disabled = false; btn.textContent = t().rematch;
  $('rematchInfo').textContent = t().rematchIn(left);
  state.rematchTimer = setInterval(() => {
    left--; if (left <= 0) { clearInterval(state.rematchTimer); btn.disabled = true;
      $('rematchInfo').textContent = t().rematchGone; return; }
    $('rematchInfo').textContent = btn.dataset.waiting ? t().rematchWait(left) : t().rematchIn(left);
  }, 1000);
}
$('rematchBtn').onclick = () => { send({ type: 'rematch' }); $('rematchBtn').dataset.waiting = '1'; };
for (let i = 1; i <= 5; i++) {
  const b = document.createElement('button'); b.textContent = '★';
  b.onclick = () => { document.querySelectorAll('#stars button').forEach((x, j) => x.classList.toggle('on', j < i));
    send({ type: 'rating', stars: i }); };
  $('stars').appendChild(b);
}

// ---- incoming ----
function handle(m) {
  switch (m.type) {
    case 'welcome': $('myName').textContent = m.name; state.online = m.online; $('onlineCount').textContent = m.online; break;
    case 'online': state.online = m.count; $('onlineCount').textContent = m.count; break;
    case 'queue': $('queueInfo').textContent = t().queuePos(m.position, m.online); break;
    case 'paired': {
      clearInterval(state.queueTimer); clearInterval(state.rematchTimer);
      delete $('rematchBtn').dataset.waiting;
      state.partner = m.partnerName; window.__msgCount=0; window.__curFriendCode=null; state.lastActivity = Date.now();
      $('partnerName').textContent = m.partnerName;
      $('sharedInfo').textContent = m.shared && m.shared.length ? t().shared(m.shared.join(', ')) : '';
      $('messages').innerHTML = '';
      show('chatView'); addSystem(t().connected(m.partnerName));
      beep(); flashTitle(); $('msgInput').focus();
      break;
    }
    case 'message':
      addMessage(m.id, m.text, false); window.__msgCount=(window.__msgCount||0)+1; if(window.__saveHist) __saveHist(m.text,false); send({ type: 'seen', id: m.id }); beep(); flashTitle(); break;
    case 'delivered': { const r = document.querySelector(`.msgRow[data-id="${m.id}"] .tick`);
      if (r) r.textContent = '✓✓ ' + t().sent; break; }
    case 'seen': { const r = document.querySelector(`.msgRow[data-id="${m.id}"] .tick`);
      if (r) r.textContent = '✓✓ ' + t().seen; break; }
    case 'typing': $('typingInfo').classList.toggle('hidden', !m.on); break;
    case 'reaction': setReaction(document.querySelector(`.msgRow[data-id="${m.id}"]`), m.emoji); break;
    case 'partner_next': toast(t().partnerLeft); startSearch(false); break;
    case 'partner_left': if (!state.endedByMe) showEnded(t().partnerLeft); state.endedByMe = false; break;
    case 'report_ack': toast(m.kind === 'block' ? t().blocked : t().reported); break;
    case 'rematch_request': toast(t().rematchReq); $('rematchInfo').textContent = t().rematchReq; break;
    case 'rematch_expired': clearInterval(state.rematchTimer);
      $('rematchBtn').disabled = true; $('rematchInfo').textContent = t().rematchGone; break;
    case 'rating_ack': $('ratingAck').textContent = t().thanksRating; break;
    case 'error': if (m.code === 'rate') toast(t().rateLimit); break;
  }
}

// ---- settings wiring (home + in-chat stay in sync, prefs remembered) ----
$('uiLang').onchange = $('uiLang2').onchange = e => { state.uiLang = e.target.value; applyLang(); savePrefs(); };
$('theme').onchange = $('theme2').onchange = e => { applyTheme(e.target.value); savePrefs(); };
$('soundToggle').onchange = e => { $('soundToggle2').checked = e.target.checked; savePrefs(); };
$('soundToggle2').onchange = e => { $('soundToggle').checked = e.target.checked; savePrefs(); };
$('chatLang').onchange = () => { savePrefs(); };

// init from saved prefs
if (prefs.chatLang) $('chatLang').value = prefs.chatLang;
if (prefs.sound === false) $('soundToggle').checked = $('soundToggle2').checked = false;
if (state.interests.size) $('topicsBtn').click();
applyTheme(prefs.theme || 'auto'); applyLang(); renderInterests(); connect();

// Keep latest messages visible when the mobile keyboard opens/closes.
window.fitViewport = function fitViewport() {
  const vv = window.visualViewport;
  if (vv) document.documentElement.style.setProperty('--vvh', vv.height + 'px');
  scrollMsgs();
}
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', fitViewport);
  window.visualViewport.addEventListener('scroll', fitViewport);
}
window.addEventListener('resize', fitViewport);
$('msgInput').addEventListener('focus', () => setTimeout(fitViewport, 300));
fitViewport();

// ---- audio call (WebRTC, both sides must agree) ----
let pc = null, localStream = null, callState = 'idle', callTimer = null, callSecs = 0;
const RTC_CFG = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] };
function callBar(html) { const b = $('callBar'); if (!html) { b.classList.add('hidden'); b.innerHTML=''; return; } b.innerHTML = html; b.classList.remove('hidden'); }
function fmtTime(s){ return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }
async function getMic() {
  localStream = await navigator.mediaDevices.getUserMedia({ audio: true, video: false });
  return localStream;
}
function makePC() {
  pc = new RTCPeerConnection(RTC_CFG);
  localStream.getTracks().forEach(t => pc.addTrack(t, localStream));
  pc.ontrack = e => { $('remoteAudio').srcObject = e.streams[0]; };
  pc.onicecandidate = e => { if (e.candidate) send({ type:'rtc', data:{ kind:'ice', candidate:e.candidate } }); };
  pc.onconnectionstatechange = () => { if (['failed','disconnected','closed'].includes(pc.connectionState) && callState==='in') endCall(false); };
  return pc;
}
function inCallUI() {
  callState='in'; callSecs=0; clearInterval(callTimer);
  callTimer=setInterval(()=>{ callSecs++; const el=$('callTime'); if(el) el.textContent=fmtTime(callSecs); },1000);
  callBar(`📞 <span data-x>${state.partner||''}</span> · <span id="callTime">0:00</span>
    <button id="muteBtn" class="chip">🔇 Mute</button>
    <button id="hangBtn" class="danger">End call</button>`);
  $('muteBtn').onclick=()=>{ const t=localStream&&localStream.getAudioTracks()[0]; if(t){t.enabled=!t.enabled; $('muteBtn').textContent=t.enabled?'🔇 Mute':'🔊 Unmute';} };
  $('hangBtn').onclick=()=>endCall(true);
}
function endCall(notify) {
  if (notify) send({ type:'call_end' });
  callState='idle'; clearInterval(callTimer); callBar('');
  if (pc) { pc.close(); pc=null; }
  if (localStream) { localStream.getTracks().forEach(t=>t.stop()); localStream=null; }
  $('remoteAudio').srcObject=null;
}
$('callBtn').onclick = async () => {
  if (callState!=='idle') return;
  callState='calling';
  callBar(`📞 Calling ${state.partner||''}… <button id="cancelCall" class="danger">Cancel</button>`);
  $('cancelCall').onclick=()=>endCall(true);
  send({ type:'call_request' });
};
async function handleCall(m) {
  if (m.type==='call_request') {
    if (callState!=='idle') { send({type:'call_decline'}); return; }
    callState='ringing'; beep();
    callBar(`📞 ${state.partner||''} is calling you
      <button id="acceptCall" class="primary">Accept</button>
      <button id="declineCall" class="danger">Decline</button>`);
    $('declineCall').onclick=()=>{ send({type:'call_decline'}); callState='idle'; callBar(''); };
    $('acceptCall').onclick=async()=>{
      try { await getMic(); } catch { toast('Microphone permission needed for calls'); send({type:'call_decline'}); callState='idle'; callBar(''); return; }
      makePC(); send({type:'call_accept'}); inCallUI();
    };
  } else if (m.type==='call_accept') {
    try { await getMic(); } catch { toast('Microphone permission needed for calls'); endCall(true); return; }
    makePC();
    const offer = await pc.createOffer(); await pc.setLocalDescription(offer);
    send({ type:'rtc', data:{ kind:'offer', sdp:offer } }); inCallUI();
  } else if (m.type==='call_decline') { toast('Call declined'); endCall(false); }
  else if (m.type==='call_end') { toast('Call ended'); endCall(false); }
  else if (m.type==='rtc' && m.data) {
    if (!pc) return;
    if (m.data.kind==='offer') {
      await pc.setRemoteDescription(m.data.sdp);
      const ans = await pc.createAnswer(); await pc.setLocalDescription(ans);
      send({ type:'rtc', data:{ kind:'answer', sdp:ans } });
    } else if (m.data.kind==='answer') await pc.setRemoteDescription(m.data.sdp);
    else if (m.data.kind==='ice') { try { await pc.addIceCandidate(m.data.candidate); } catch {} }
  }
}
const _handle = handle;
handle = function(m) {
  if (['call_request','call_accept','call_decline','call_end','rtc'].includes(m.type)) { handleCall(m); return; }
  if (['partner_left','partner_next'].includes(m.type) && callState!=='idle') endCall(false);
  _handle(m);
};

// ---- friends (mutual consent) ----
function getFriends(){ try{return JSON.parse(localStorage.getItem('us-friends')||'[]');}catch{return[];} }
function saveFriend(code,name){
  const f=getFriends(); if(!f.find(x=>x.code===code)){ f.push({code,name}); localStorage.setItem('us-friends',JSON.stringify(f)); }
  renderFriends();
}
function renderFriends(){
  const box=$('friendsList'); if(!box) return; const f=getFriends();
  if(!f.length){ box.textContent='No friends yet. Chat with someone and tap Add Friend.'; return; }
  box.innerHTML='';
  f.forEach(fr=>{
    const row=document.createElement('div'); row.style.cssText='display:flex;justify-content:space-between;align-items:center;margin:8px 0';
    const nm=document.createElement('span'); nm.textContent='🤝 '+fr.name;
    const btn=document.createElement('button'); btn.className='chip'; btn.textContent='Chat';
    btn.onclick=()=>{ show('queueView'); $('queueInfo').textContent='Waiting for '+fr.name+'… (they must tap Chat too)';
      send({type:'find_friend',code:fr.code}); };
    row.append(nm,btn); box.appendChild(row);
  });
}
renderFriends();
let pendingFriendCode=null;
$('friendBtn').onclick=()=>{
  const n=window.__msgCount||0;
  if(n<20){ toast('Chat at least 20 messages to add a friend ('+n+'/20)'); return; }
  pendingFriendCode=crypto.randomUUID().slice(0,18);
  send({type:'friend_request',code:pendingFriendCode});
  toast('Friend request sent 🤝');
};
const _handle2 = handle;
handle = function(m){
  if(m.type==='friend_request'){
    callBar(`🤝 ${state.partner||''} wants to be friends
      <button id="acceptFriend" class="primary">Accept</button>
      <button id="declineFriend" class="danger">Decline</button>`);
    $('acceptFriend').onclick=()=>{ saveFriend(m.code,state.partner||'Friend'); send({type:'friend_accept',code:m.code}); callBar(''); toast('You are now friends 🤝'); };
    $('declineFriend').onclick=()=>{ send({type:'friend_decline'}); callBar(''); };
    return;
  }
  if(m.type==='friend_accept'){ saveFriend(m.code||pendingFriendCode,state.partner||'Friend'); toast('You are now friends 🤝'); return; }
  if(m.type==='friend_decline'){ toast('Friend request declined'); return; }
  _handle2(m);
};

setInterval(()=>{ const a=$('myName'),b=$('profileName'); if(a&&b) b.textContent=a.textContent; },1000);

// ---- friend panel (top-right icon) + history ----
window.__saveHist=(text,mine)=>{
  const code=window.__curFriendCode; if(!code) return;
  try{ const k='us-hist-'+code; const a=JSON.parse(localStorage.getItem(k)||'[]');
    a.push({text,mine,t:Date.now()}); localStorage.setItem(k,JSON.stringify(a.slice(-200))); }catch{}
};
function openFriendPanel(){
  const p=$('friendPanel'); const f=getFriends();
  p.innerHTML='<strong>🤝 Friends</strong>';
  if(!f.length){ const d=document.createElement('div'); d.className='hint';
    d.textContent='No friends yet. Chat 20+ messages, then tap Add Friend.'; p.appendChild(d); }
  f.forEach(fr=>{
    const b=document.createElement('button'); b.className='friendItem'; b.textContent='🤝 '+fr.name;
    b.onclick=()=>showFriend(fr); p.appendChild(b);
  });
  const s=document.createElement('button'); s.className='friendItem'; s.textContent='⚙️ Settings';
  s.onclick=()=>{ p.classList.add('hidden'); const b=$('settingsHome'); b.classList.toggle('hidden'); const c=$('customize'); if(c) c.open=true; b.scrollIntoView({behavior:'smooth'}); };
  p.appendChild(s);
  p.classList.remove('hidden');
}
function showFriend(fr){
  const p=$('friendPanel');
  let hist=[]; try{ hist=JSON.parse(localStorage.getItem('us-hist-'+fr.code)||'[]'); }catch{}
  p.innerHTML='';
  const title=document.createElement('strong'); title.textContent='🤝 '+fr.name; p.appendChild(title);
  const box=document.createElement('div'); box.className='histBox';
  if(!hist.length) box.innerHTML='<div class="hint">No saved chat history yet.</div>';
  hist.forEach(m=>{ const d=document.createElement('div');
    d.className='histMsg '+(m.mine?'mine':'theirs'); d.textContent=m.text; box.appendChild(d); });
  p.appendChild(box);
  const chat=document.createElement('button'); chat.className='primary'; chat.textContent='▶ New chat';
  chat.onclick=()=>{ p.classList.add('hidden'); window.__curFriendCode=fr.code;
    show('queueView'); $('queueInfo').textContent='Waiting for '+fr.name+'… (they must tap Chat too)';
    send({type:'find_friend',code:fr.code}); };
  const back=document.createElement('button'); back.className='chip'; back.textContent='← Friends';
  back.onclick=openFriendPanel;
  const del=document.createElement('button'); del.className='danger'; del.textContent='🗑 Delete chat history';
  del.onclick=()=>{ localStorage.removeItem('us-hist-'+fr.code); toast('Chat history deleted'); showFriend(fr); };
  const unf=document.createElement('button'); unf.className='chip'; unf.textContent='Remove friend';
  unf.onclick=()=>{ const f=getFriends().filter(x=>x.code!==fr.code);
    localStorage.setItem('us-friends',JSON.stringify(f)); localStorage.removeItem('us-hist-'+fr.code);
    toast('Friend removed'); openFriendPanel(); };
  p.append(chat,del,unf,back);
}
$('profileBtn').onclick=e=>{ e.stopPropagation();
  const p=$('friendPanel'); if(p.classList.contains('hidden')) openFriendPanel(); else p.classList.add('hidden'); };
document.addEventListener('click',e=>{ const p=$('friendPanel');
  if(!p.classList.contains('hidden') && !p.contains(e.target)) p.classList.add('hidden'); });
// when friend accepted, start saving history for that friend
const _sf=saveFriend; saveFriend=function(code,name){ _sf(code,name); window.__curFriendCode=code; };
