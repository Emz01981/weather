/* The door of the installed app: links this phone once, keeps the link locked, and gives the page its data.
   Nothing here belongs to anyone: the address and the key come from the link code that its owner pastes on their own phone. */
{
const $d = id => document.getElementById(id), te = new TextEncoder(), td = new TextDecoder();
const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))), un = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
const LOCK = 'masareefy-lock', DATA = 'masareefy-data', AWAY = 5 * 6e4, POLL = 6e4;
const ls = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } }, del: k => { try { localStorage.removeItem(k); } catch { } } };
if (top !== self) { document.documentElement.innerHTML = ''; throw new Error('framed'); }
navigator.serviceWorker?.register('sw.js').catch(() => {});

/* ---------- locking: the link code and the last numbers are kept encrypted; only the face or the passcode gives the key ---------- */
const aes = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['encrypt', 'decrypt']);
const seal = async (key, o) => { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv: b64(iv), ct: b64big(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, te.encode(JSON.stringify(o)))) }; };
const open_ = async (key, s) => JSON.parse(td.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: un(s.iv) }, key, un(s.ct))));
const b64big = b => { const u = new Uint8Array(b); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const fromFace = async out => { const k = await crypto.subtle.importKey('raw', out, 'HKDF', false, ['deriveBits']); return aes(await crypto.subtle.deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: te.encode('masareefy'), info: te.encode('lock 1') }, k, 256)); };
const fromPin = async (pin, salt) => { const k = await crypto.subtle.importKey('raw', te.encode(pin), 'PBKDF2', false, ['deriveBits']); return aes(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 1e6 }, k, 256)); };
const prf = c => c?.getClientExtensionResults?.().prf;
const rnd = n => crypto.getRandomValues(new Uint8Array(n));
async function askFace(l) { // the phone's own Face ID; the answer never leaves the phone
  const c = await navigator.credentials.get({ publicKey: { challenge: rnd(32), userVerification: 'required', timeout: 6e4, allowCredentials: [{ type: 'public-key', id: un(l.id), transports: ['internal'] }], extensions: { prf: { eval: { first: un(l.salt) } } } } });
  const out = prf(c)?.results?.first; if (!out) throw new Error('noprf'); return fromFace(out);
}
async function makeFace() {
  const salt = rnd(32), c = await navigator.credentials.create({ publicKey: { rp: { name: 'مصاريفي' }, user: { id: rnd(16), name: 'مصاريفي', displayName: 'مصاريفي' }, challenge: rnd(32), timeout: 6e4, pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }], authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'preferred', userVerification: 'required' }, extensions: { prf: { eval: { first: salt } } } } });
  const l = { kind: 'face', id: b64(c.rawId), salt: b64(salt) }, p = prf(c);
  if (p?.results?.first) return [l, await fromFace(p.results.first)];
  if (p && p.enabled === false) throw new Error('noprf');
  return [l, null]; // asked once more, by a tap
}

/* ---------- the data: read from the private sheet with the key, edits kept until they arrive ---------- */
let L = null, KEY = null, CODE = null, S = { docs: {}, rows: [], pend: {}, at: 0, h: '' };
const dbs = [], watch = [];
const merged = () => { const d = { ...S.docs }; for (const k in S.pend) if (S.pend[k]) d[k] = S.pend[k]; else delete d[k]; d.mode ??= { v: 'real' }; return d; };
const tellDb = () => { const d = merged(), s = { metadata: { fromCache: false, hasPendingWrites: false }, docs: Object.keys(d).map(id => ({ id, data: () => structuredClone(d[id]) })) }; dbs.forEach(f => f(s)); };
const tellRows = () => watch.forEach(f => f({ type: 'data', result: { payload: { values: S.rows }, cache: { storedAt: S.at, revalidating: false } } }));
let saving = Promise.resolve(); const keep = () => saving = saving.then(async () => { if (KEY) ls.set(DATA, await seal(KEY, S)); }).catch(() => {});
async function ask(code, body) {
  const [id, key] = code.split('.');
  const r = await fetch(`https://script.google.com/macros/s/${id}/exec`, { method: 'POST', body: new URLSearchParams({ key, ...body }), credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: AbortSignal.timeout?.(45e3) });
  const j = JSON.parse(await r.text()); if (j.no) throw new Error('refused'); if (!j.ok) throw new Error('server'); return j;
}
let going = null, again = false, stuck = false, down = false;
const tellDown = () => watch.forEach(f => f({ type: 'error', error: { code: 'server_unavailable' } }));
function sync() { // one request at a time, so an old answer never lands over a newer edit
  if (!CODE) return Promise.resolve(); if (going) { again = true; return going; }
  return going = (async () => {
    const sent = { ...S.pend }, ids = Object.keys(sent).slice(0, 100), part = Object.fromEntries(ids.map(k => [k, sent[k]]));
    try {
      let j; try { j = await ask(CODE, ids.length ? { a: 'put', put: JSON.stringify(part), h: S.h } : { a: 'read', h: S.h }); }
      catch (e) { if (e.message !== 'server' || !ids.length) throw e; j = await ask(CODE, { a: 'read', h: S.h }); ids.length = 0; stuck = true; } // an edit the sheet would not take stays here; reading goes on
      for (const k of ids) if (S.pend[k] === part[k]) delete S.pend[k]; else again = true;
      if (!j.same) { S.rows = j.rows; S.docs = j.recs; } else for (const k of ids) if (part[k]) S.docs[k] = part[k]; else delete S.docs[k];
      S.h = j.h; S.at = Date.now(); down = false; if (Object.keys(S.pend).length && !stuck) again = true; stuck = false; keep(); tellDb(); tellRows();
    } catch (e) {
      if (e.message === 'refused') { CODE = null; again = false; link('الرمز القديم اتقفل. الصق الرمز الجديد، واللي سجّلته هنا محفوظ.'); }
      else { again = false; down = true; tellDown(); }
    }
  })().finally(() => { going = null; if (again) { again = false; sync(); } });
}
setInterval(() => { if (!document.hidden && KEY) sync(); }, POLL); addEventListener('online', () => KEY && sync());

let letIn; const inside = new Promise(r => { letIn = r; });
const api = {
  user: { id: async () => 'me' },
  db: { collection: () => ({ onSnapshot(f) { dbs.push(f); setTimeout(tellDb); return () => {}; }, doc: id => ({ set: async v => { S.pend[id] = structuredClone(v); await keep(); sync(); }, delete: async () => { S.pend[id] = null; await keep(); sync(); } }) }) },
  mcp: { callTool: async (s, t, q) => { await sync(); return { payload: { values: q.range.startsWith("'الحركات'") ? S.rows : [] }, cache: { storedAt: S.at } }; },
    watchTool(s, t, q, f) { if (!q.range.startsWith("'الحركات'")) return () => {}; watch.push(f); if (S.at) setTimeout(() => { tellRows(); if (down) tellDown(); }); sync(); return () => {}; }, invalidate: async () => { sync(); } } };
window.masareefyApp = true;
window.claude = { use: name => inside.then(real => real ? api[name] || null : null) };

/* ---------- the screens ---------- */
const shell = document.createElement('div'); shell.id = 'door'; shell.setAttribute('role', 'dialog'); shell.setAttribute('aria-label', 'مصاريفي'); document.body.append(shell); document.body.classList.add('shut');
const show = h => { shell.innerHTML = `<div class="dr"><img src="icon-180.png" alt="" width="88" height="88"><h1>مصاريفي</h1>${h}<p id="dmsg" role="alert"></p></div>`; shell.hidden = false; document.body.classList.add('shut'); };
const say = t => { const m = $d('dmsg'); if (m) m.textContent = t; };
const done = real => { shell.hidden = true; shell.innerHTML = ''; document.body.classList.remove('shut'); letIn(real); if (real) { tellDb(); if (S.at) tellRows(); } };
const on = (id, f) => { const b = $d(id); b.onclick = async () => { b.disabled = true; say(''); try { await f(); } finally { b.disabled = false; } }; };
const installed = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches, phone = /iPhone|iPad/.test(navigator.userAgent);

function start() {
  L = ls.get(LOCK);
  if (L) return locked();
  if (phone && !installed) {
    show(`<p>ضيفه على شاشة الآيفون الأول، وافتحه من الأيقونة.</p><ol><li>دوس على زرار المشاركة <b dir="ltr">Share</b>.</li><li>اختار <b dir="ltr">Add to Home Screen</b>.</li><li>دوس <b dir="ltr">Add</b>، وافتح مصاريفي من الأيقونة.</li></ol><button class="alt" id="dtry">جرّبه هنا بأرقام وهمية</button>`);
    $d('dtry').onclick = () => done(false); return;
  }
  link();
}
function link(why) {
  show(`<p>${why || 'الصق رمز الربط مرة واحدة بس.'}</p><label for="dcode">رمز الربط</label><input id="dcode" class="hid" type="text" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="go"><button class="go" id="dgo">اربط</button>${why ? '' : '<button class="alt" id="dtry">جرّبه بأرقام وهمية</button>'}`);
  if (!why) $d('dtry').onclick = () => done(false);
  $d('dcode').onkeydown = e => { if (e.key === 'Enter') $d('dgo').click(); };
  on('dgo', async () => {
    const c = $d('dcode').value.replace(/\s/g, ''); if (!/^[\w-]{20,}\.[0-9a-f]{64}$/.test(c)) return say('الرمز مش كامل. انسخه تاني والصقه زي ما هو.');
    say('بربط...'); let j; try { j = await ask(c, { a: 'read' }); } catch (e) { return say(e.message === 'refused' ? 'الرمز ده مش شغال. انسخ الرمز الجديد.' : 'مافيش رد دلوقتي. اتأكد من النت وجرّب تاني.'); }
    CODE = c; S = { ...S, docs: j.recs, rows: j.rows, h: j.h, at: Date.now() };
    if (KEY && L) { L = { ...L, code: await seal(KEY, CODE) }; ls.set(LOCK, L); await keep(); done(true); sync(); } else choose();
  });
}
const finish = async (l, key) => { L = { ...l, code: await seal(key, CODE) }; KEY = key; ls.set(LOCK, L); await keep(); await saving; if (!ls.get(LOCK)) return say('الموبايل مش راضي يحفظ. اقفل التصفح الخاص وجرّب تاني.'); done(true); sync(); };
function choose() {
  show(`<p>اتربط. اختار هتفتحه بإيه.</p><button class="go" id="dface">Face ID</button><button class="alt" id="dpin">رقم سري من 6 أرقام</button>${KEY ? '<button class="alt" id="dback">ارجع</button>' : ''}`);
  if (KEY) $d('dback').onclick = () => done(true);
  on('dface', async () => {
    let r; try { r = await makeFace(); } catch (e) { return say(e.name === 'NotAllowedError' ? 'ماكملش. دوس تاني، أو اختار رقم سري.' : 'Face ID مش متاح هنا. اختار رقم سري.'); }
    if (r[1]) return finish(r[0], r[1]);
    show('<p>خطوة أخيرة.</p><button class="go" id="dface2">أكّد بـ Face ID</button><button class="alt" id="dpin">رقم سري من 6 أرقام</button>'); $d('dpin').onclick = pick;
    on('dface2', async () => { let k; try { k = await askFace(r[0]); } catch (e) { return say(e.message === 'noprf' ? 'Face ID مش متاح هنا. اختار رقم سري.' : 'ماكملش. جرّب تاني.'); } await finish(r[0], k); });
  });
  $d('dpin').onclick = pick;
}
const PIN = 'type="password" inputmode="numeric" maxlength="6" autocomplete="off" dir="ltr" class="pin"', digits = v => v.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/\D/g, '');
function pick() {
  show(`<p>اختار رقم سري من 6 أرقام غير رقم البنك.</p><label for="p1">الرقم السري</label><input id="p1" ${PIN}><label for="p2">اكتبه تاني</label><input id="p2" ${PIN}><button class="go" id="dset">تمام</button>`);
  on('dset', async () => { const a = digits($d('p1').value), b = digits($d('p2').value); if (a.length !== 6) return say('لازم 6 أرقام.'); if (a !== b) return say('الرقمين مش زي بعض.'); if (/^(\d)\1+$/.test(a) || '01234567890 09876543210'.includes(a)) return say('الرقم ده سهل. اختار غيره.'); say('ثانية...'); const salt = rnd(16); await finish({ kind: 'pin', salt: b64(salt) }, await fromPin(a, salt)); });
}
const enter = async key => { CODE = await open_(key, L.code); KEY = key; const d = ls.get(DATA); if (d) try { S = await open_(key, d); } catch { } done(true); sync(); };
function locked() {
  const face = L.kind === 'face';
  show(`${face ? '<button class="go" id="dop">افتح بـ Face ID</button>' : `<label for="p0">الرقم السري</label><input id="p0" ${PIN}><button class="go" id="dop">افتح</button>`}<button class="alt" id="dno">مش عارف تفتحه؟</button>`);
  $d('dno').onclick = () => { show('<p>هنمسح الربط من الموبايل ده بس، وتلصق رمز الربط من جديد. حركاتك في الشيت زي ما هي.</p><button class="go" id="dwipe">امسح الربط</button><button class="alt" id="dback">ارجع</button>'); $d('dback').onclick = locked; $d('dwipe').onclick = () => { ls.del(LOCK); ls.del(DATA); location.reload(); }; };
  if (!face) {
    const f = async () => { const p = digits($d('p0').value), n = ls.get(LOCK).miss || 0; if (p.length !== 6) return say('لازم 6 أرقام.'); say('ثانية...'); if (n > 4) await new Promise(r => setTimeout(r, 3e3 * (n - 4)));
      try { const k = await fromPin(p, un(L.salt)); await open_(k, L.code); L = { ...L, miss: 0 }; ls.set(LOCK, L); await enter(k); } catch { L = { ...L, miss: n + 1 }; ls.set(LOCK, L); if (L.miss >= 10) { ls.del(LOCK); ls.del(DATA); return location.reload(); } $d('p0').value = ''; say(L.miss > 5 ? `غلط. فاضل ${10 - L.miss} محاولات وبعدها يتمسح الربط من الموبايل ده.` : 'الرقم غلط. جرّب تاني.'); } };
    on('dop', f); $d('p0').onkeydown = e => { if (e.key === 'Enter') $d('dop').click(); }; $d('p0').oninput = () => { if (digits($d('p0').value).length === 6) $d('dop').click(); }; return;
  }
  const go = async quiet => { try { await enter(await askFace(L)); } catch (e) { if (!quiet) say(e.message === 'noprf' ? 'Face ID مش راضي يفتح هنا.' : 'ماكملش. دوس تاني.'); } };
  on('dop', () => go(false)); if (!document.hidden) go(true);
}
/* leaving hides the numbers from the app switcher; coming back after a while locks again */
let left = 0;
document.addEventListener('visibilitychange', () => { document.body.classList.toggle('away', document.hidden && !!KEY); if (document.hidden) left = Date.now(); else if (KEY && left && Date.now() - left > AWAY) saving.then(() => location.reload()); });
/* two lines of its own at the end of the settings sheet */
new MutationObserver(() => { const s = $d('sheet'), w = $d('swap'); if (!w || $d('dset2')) return; const b = document.createElement('div'); b.id = 'dset2';
  if (KEY) { b.innerHTML = '<h2 style="margin-top:28px">القفل</h2><p class="sub">مقفول بـ ' + (L.kind === 'face' ? 'Face ID' : 'رقم سري') + '، وبيقفل لوحده بعد 5 دقايق بره.</p><button class="alt" id="dch">غيّر طريقة الفتح</button><button class="alt red" id="drm">افصل الموبايل ده</button>'; s.append(b);
    $d('dch').onclick = () => { $d('dlg').close(); choose(); }; $d('drm').onclick = async () => { if (Object.keys(S.pend).length) { await sync(); if (Object.keys(S.pend).length) return alert('فيه حاجة لسه ماتحفظتش. افتح النت الأول.'); } $d('dlg').close(); show('<p>هتفصل الموبايل ده؟ حركاتك هتفضل في الشيت.</p><button class="go" id="dwipe">افصله</button><button class="alt" id="dback">ارجع</button>'); $d('dback').onclick = () => done(true); $d('dwipe').onclick = () => { ls.del(LOCK); ls.del(DATA); location.reload(); }; }; }
  else { s.append(b); w.textContent = 'اربط بياناتك'; } }).observe($d('sheet'), { childList: true });
document.addEventListener('click', e => { if (!KEY && e.target.closest('#swap')) { e.stopImmediatePropagation(); location.reload(); } }, true);
start();
}
