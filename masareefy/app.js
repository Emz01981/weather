{
const $ = id => document.getElementById(id), DAY = 864e5;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const nf = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }), nfd = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), nf2 = { format: v => (v % 1 ? nfd : nf).format(v) };
const n0 = v => `<span class="num">${nf.format(Math.round(v))}</span>`, n2 = v => `<span class="num">${nf2.format(v)}</span>`;
const df = o => new Intl.DateTimeFormat('ar-EG-u-nu-latn-ca-gregory', o);
const dShort = df({ day: 'numeric', month: 'long' }), dLong = df({ weekday: 'long', day: 'numeric', month: 'long' });
const day0 = t => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
const plus = (t, n) => { const d = new Date(t); d.setDate(d.getDate() + n); return d.getTime(); };
const diff = (a, b) => Math.round((day0(b) - day0(a)) / DAY);
const days = n => n === 1 ? 'يوم واحد' : n === 2 ? 'يومين' : n <= 10 ? `${n} أيام` : `${n} يوم`;

/* ---------- pictures ---------- */
const P = {
 card:'M3 6h18v12H3zM3 10h18M7 15h4',  home:'M4 11l8-7 8 7v9H4zM10 20v-6h4v6', food:'M7 3v8M4 3v5a3 3 0 006 0V3M7 11v10M17 3c-3 2-3 8 0 9v9', car:'M4 16v-4l2-5h12l2 5v4zM4 12h16M7 16v3M17 16v3', bills:'M13 3L5 14h6l-1 7 9-12h-6z', health:'M9 4h6v5h5v6h-5v5H9v-5H4V9h5z', school:'M2 9l10-5 10 5-10 5zM6 11v5c3 3 9 3 12 0V11', fun:'M4 6h16v12H4zM10 9l5 3-5 3z', shop:'M5 8h14l1 12H4zM9 8a3 3 0 016 0', gam:'M8 11a3 3 0 100-6 3 3 0 000 6zM16 11a3 3 0 100-6M2 20c0-7 12-7 12 0M17 14c3 0 5 3 5 6', rentout:'M5 21V4h14v17M3 21h18M9 8h2M13 8h2M9 12h2M13 12h2M10 21v-4h4v4', send:'M4 8h14l-4-4M20 16H6l4 4', cash:'M3 7h18v10H3zM12 14.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5', fees:'M4 9l8-5 8 5zM6 9v8M12 9v8M18 9v8M3 20h18', other:'M9 9a3 3 0 115 2c-1 1-2 1.500-2 3M12 18h.01',
 salary:'M12 4v11M7 11l5 5 5-5M4 20h16', rent:'M8 14a4 4 0 100-8 4 4 0 000 8M12 11h9v4M17 11v3', gamin:'M8 11a3 3 0 100-6 3 3 0 000 6zM2 20c0-7 12-7 12 0M18 9v8M15 14l3 3 3-3', income:'M12 4v16M5 13l7 7 7-7', move:'M4 8h14l-4-4M20 16H6l4 4',
 list:'M4 6h16M4 12h16M4 18h10', sms:'M4 5h16v11H10l-5 4v-4H4zM8 9h8M8 12h5', bank:'M4 9l8-5 8 5zM6 9v8M12 9v8M18 9v8M3 20h18', save:'M5 11a7 5 0 0114 0v4l-2 1v3h-3v-2h-4v2H7v-3l-2-2zM19 11h2v3h-2M9 9h4', tips:'M9 18h6M10 21h4M8 15a6 6 0 118 0z', add:'M12 5v14M5 12h14', gear:'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5M9 19.500a2.500 2.500 0 100-5 2.500 2.500 0 000 5', shield:'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6zM9 12l2 2 4-4', phone:'M7 2h10v20H7zM11 19h2' };
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[k] || P.other}"/></svg>`;
const OUT = { home:'طلبات البيت', food:'أكل برّه', car:'مواصلات', bills:'فواتير', health:'صحة', school:'تعليم', fun:'ترفيه', shop:'تسوّق', gam:'جمعية', rentout:'إيجار وسكن', send:'تحويلات', fees:'رسوم بنك', other:'من غير تصنيف' };
const IN = { salary:'المرتب', rent:'إيجار شقة', gamin:'قبض جمعية', income:'دخل تاني' };
const NAME = { ...OUT, ...IN, cash:'سحب كاش', move:'بين حساباتي' };
const CUR = { USD: 'دولار', EUR: 'يورو', GBP: 'استرليني', SAR: 'ريال', AED: 'درهم', QAR: 'ريال قطري', KWD: 'دينار كويتي' }, BANKS = ['CIB', 'QNB', 'بنك مصر'], CARD = { credit: 'كريدت', debit: 'ديبت' };
const via = t => t.bank ? `${CARD[t.card] ? CARD[t.card] + ' ' : ''}${t.bank}` : CARD[t.card] || '';
const money = (v, c) => `${nf2.format(v)} ${CUR[c] || c}`;
const catName = c => NAME[c] || NAME.other;
const APP = !!window.masareefyApp; // true in the installed app; the accounts live there

/* ---------- made-up sample: [day in cycle, amount, place, category, dir, pay, hour, only in past cycles] ---------- */
const S = [
 [0,30000,'المرتب','salary','in','sms',9],[1,6000,'إيجار الشقة','rent','in','sms',12],[1,3000,'الجمعية','gam','out','sms',18],[1,3000,'سحب كاش','cash','cash','sms',19],
 [2,2350,'سوبر ماركت الحي','home','out','sms',20],[2,500,'اشتراك الإنترنت','bills','out','sms',11],[2,180,'خضار وفاكهة','home','out','cash',17],
 [3,700,'بنزينة الطريق','car','out','sms',8],[3,285.5,'مطعم الركن','food','out','sms',21],[4,410,'صيدلية النور','health','out','sms',19],[4,120,'تاكسي أبلكيشن','car','out','sms',16],
 [5,340,'مطعم الركن','food','out','sms',22],[5,200,'منصة أفلام','fun','out','sms',3],[6,890,'مطعم السمك','food','out','sms',15],[6,85,'قهوة','food','out','cash',11],
 [7,1280,'سوبر ماركت الحي','home','out','sms',20],[8,1650,'محل هدوم','shop','out','sms',19],[8,265,'مطعم الركن','food','out','sms',21],[9,780,'فاتورة الكهربا','bills','out','sms',13],
 [10,700,'بنزينة الطريق','car','out','sms',8],[10,25,'رسوم بنك','fees','out','sms',10],[11,310,'مطعم الركن','food','out','sms',22],[11,620,'متجر أونلاين','shop','out','sms',23],
 [12,1740,'سوبر ماركت الحي','home','out','sms',20],[12,640,'سباك','other','out','cash',14],[13,240,'متجر أونلاين','shop','back','sms',12],[13,135,'تاكسي أبلكيشن','car','out','sms',18],
 [14,420,'مطعم الركن','food','out','sms',21],[15,1500,'سحب كاش','cash','cash','sms',17],[15,600,'عيادة أسنان','health','out','sms',18],[16,295,'مطعم الركن','food','out','sms',22],[16,130,'كافيه الناصية','food','out','sms',18],[17,370,'TRX SHOP','other','out','sms',0],
 [19,1450,'سوبر ماركت الحي','home','out','sms',20],[20,4000,'قسط المدرسة','school','out','sms',10],[21,260,'مطعم الركن','food','out','sms',21],[22,350,'باقة الموبايل','bills','out','sms',12],[23,700,'بنزينة الطريق','car','out','sms',8],[25,980,'سوبر ماركت الحي','home','out','sms',20],[26,540,'خروجة العيلة','fun','out','sms',19],[28,310,'مطعم الركن','food','out','sms',22]];
const now = () => Date.now(), start0 = day0(plus(now(), -17));
const monthsBack = n => { const d = new Date(start0); const w = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() - n); d.setDate(Math.min(w, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d.getTime(); };
const SAMPLE = [];
for (const c of [0, 1, 2]) S.forEach(([d, a, name, cat, dir, pay, h], i) => {
  if (!c && d > 17) return;
  const st = c ? monthsBack(c) : start0; let amt = a;
  if (c && ['home', 'food', 'shop', 'health'].includes(cat)) amt = Math.round(a * (cat === 'food' ? [0, .62, .7][c] : [0, 1.08, .94][c]));
  if (c && d === 11 && cat === 'shop' || c && dir === 'back') return;
  const t = new Date(plus(st, d)); t.setHours(h, (i * 7) % 60);
  if (t.getTime() > now()) t.setTime(now() - 6e5);
  SAMPLE.push({ id: 's' + c + '_' + i, ts: t.getTime(), amt, name, cat, dir, src: pay === 'cash' ? 'man' : 'sms', pay: pay === 'cash' ? 'cash' : 'card' });
});
const dom = d => new Date(plus(start0, d)).getDate();
const CFG = { demo: { savings: 3000, rules: {}, commits: [{ id: 'c1', name: 'الجمعية', amt: 3000, day: dom(1), cat: 'gam' }, { id: 'c2', name: 'اشتراك الإنترنت', amt: 500, day: dom(2), cat: 'bills' }, { id: 'c3', name: 'قسط المدرسة', amt: 4000, day: dom(20), cat: 'school' }, { id: 'c4', name: 'باقة الموبايل', amt: 350, day: dom(22), cat: 'bills' }] }, real: { savings: 0, rules: {}, commits: [] } };

/* ---------- storage: the person's own private records, one document per item ---------- */
let docs = {}, ready = false, col = null, queue = [], busy = 0, chain = Promise.resolve(), saveNote = '';
const LS = 'masareef-v1';
const safe = f => { try { return f(); } catch { return null; } };
function flush(id) {
  busy++;
  chain = chain.then(async () => {
    if (!col) { safe(() => localStorage.setItem(LS, JSON.stringify(docs))); return; }
    const v = docs[id]; if (v) await col.doc(id).set(v); else await col.doc(id).delete();
  }).catch(() => toast('التعديل ده ماتحفظش. جرّب تاني لما النت يرجع.')).then(() => { busy--; });
}
function put(id, fn) { // fn(old) -> new record, or null to remove it
  const v = fn(docs[id]); if (v) docs[id] = v; else delete docs[id];
  if (ready) flush(id); else queue.push([id, fn]);
  draw();
}
function opened(server) {
  if (ready) return; docs = server; ready = true;
  for (const [id, fn] of queue) { const v = fn(docs[id]); if (v) docs[id] = v; else delete docs[id]; flush(id); }
  queue = []; draw();
}
(async () => {
  await null; // let the rest of this file load first
  const local = why => { if (ready) return; saveNote = why; opened(safe(() => JSON.parse(localStorage.getItem(LS))) || {}); };
  if (!window.claude?.use) return local('محفوظ على الجهاز ده بس.');
  const t = setTimeout(() => { if (!ready) saveNote = 'لسه بوصل لمكان الحفظ.'; draw(); }, 10000);
  const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]).catch(() => []);
  const id = await user?.id?.().catch(() => null);
  if (!db || !id) { clearTimeout(t); return local('محفوظ على الجهاز ده بس.'); }
  const c = db.collection('data/users/' + id);
  c.onSnapshot(s => {
    if (s.metadata?.fromCache && !s.docs.length) return;
    const m = {}; s.docs.forEach(d => { m[d.id] = d.data(); });
    clearTimeout(t); saveNote = '';
    if (!ready) { col = c; opened(m); } else if (!busy && !s.metadata?.hasPendingWrites) { docs = m; draw(); }
  }, () => { clearTimeout(t); local('محفوظ على الجهاز ده بس.'); });
})();

/* ---------- bank rows: a private Sheet, read with the person's own Google Sheets connector ---------- */
const SHEET = '', GS = 'Google Sheets', TEST = 'MASAREEF TEST';
let bank = [], bankState = 'off', readAt = 0, testAt = 0, setup = null, mcp = null, watching = false;
const RID = /^[\w-]{4,40}$/;
function bankRows(v) {
  const l = []; testAt = 0;
  for (const c of (v || [])) {
    const id = String(c[0] ?? ''), m = /^(\d{4})-(\d{1,2})-(\d{1,2})[T ](\d{1,2}):(\d\d)/.exec(c[1] || ''), amt = parseFloat(String(c[2] ?? '').replace(/,/g, '')), dir = c[4], cur = String(c[3] || 'EGP');
    if (!RID.test(id) || !m || !(amt > 0) || !['in', 'out', 'back', 'cash', 'move'].includes(dir)) continue;
    const ts = new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]).getTime(), name = String(c[5] || '').slice(0, 40);
    if (name === TEST) { testAt = Math.max(testAt, ts); continue; }
    const cat = c[6] === 'car' && Reader.guess(name) === 'bills' ? 'bills' : NAME[c[6]] ? c[6] : dir === 'in' ? 'income' : 'other';
    l.push({ id: 'b-' + id, ts, amt: cur === 'EGP' ? amt : 0, name, cat, dir, pay: 'card', src: 'sms', kind: c[7], ...(BANKS.includes(c[8]) ? { bank: c[8] } : {}), ...(CARD[c[9]] ? { card: c[9] } : {}), ...(c[9] === 'debit' && /^\d[\d,]*(\.\d+)?$/.test(c[10] || '') ? { bal: +c[10].replace(/,/g, '') } : {}), ...(cur === 'EGP' ? {} : { fa: amt, fc: cur.slice(0, 4) }) });
  }
  return l;
}
const clock = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' });
const take1 = r => { bank = bankRows(r.payload?.values); bankState = 'ok'; readAt = r.cache?.storedAt || now(); };
const lastRead = () => !readAt ? '' : (day0(readAt) === day0(now()) ? 'الساعة ' : 'يوم ' + dLong.format(readAt) + ' الساعة ') + clock.format(readAt);
function fresh() {
  const was = lastRead();
  $('fresh').textContent = mode() !== 'real' ? '' : bankState === 'ok' ? 'آخر قراية لحركات البنك ' + was + '.' : (STATE[bankState] || '') + (was && bankState !== 'wait' ? ' آخر قراية ' + was + '.' : '');
}
async function connect(ask) {
  if (watching && !ask) return; watching = true; bankState = 'wait'; draw();
  mcp ??= await window.claude?.use?.('mcp').catch(() => null); if (!mcp) { watching = false; bankState = 'none'; return draw(); }
  const fail = e => { bankState = e?.code === 'needs_reauth' ? 'reauth' : ['server_not_connected', 'server_not_found', 'selection_required'].includes(e?.code) ? 'missing' : ['not_in_manifest', 'approval_required', 'consent_required', 'blocked_by_policy', 'not_granted', 'held_export', 'capability_disabled'].includes(e?.code) ? 'denied' : 'err'; if (bankState === 'denied') bank = []; draw(); };
  const q = range => ({ spreadsheetId: SHEET, range });
  if (ask) { try { take1(await mcp.callTool(GS, 'get_values', q("'الحركات'!A2:K"))); draw(); } catch (e) { watching = false; return fail(e); } }
  mcp.watchTool(GS, 'get_values', q("'الحركات'!A2:K"), ev => { if (ev.type === 'error') return fail(ev.error); take1(ev.result); if (!dlg.open) draw(); else { M = model(); fresh(); } }, { refetchInterval: 60000 });
  mcp.watchTool(GS, 'get_values', q("'الإعداد'!A1:B5"), ev => { if (ev.type === 'error') return; const v = ev.result.payload?.values || [], u = String(v[1]?.[1] || ''), k = String(v[2]?.[1] || ''); setup = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u) && k.length > 30 ? { u, k, c: /^[\w-]{20,}\.[0-9a-f]{64}$/.test(v[4]?.[1] || '') ? v[4][1] : '' } : null; if ((tab === 'sms' || !APP) && !dlg.open) draw(); }, { refetchInterval: 60000 });
}

/* ---------- the numbers ---------- */
const mode = () => docs.mode?.v === 'real' ? 'real' : 'demo';
const cfg = () => ({ ...CFG[mode()], ...(docs['cfg-' + mode()] || {}) });
const setCfg = o => { const m = mode(); put('cfg-' + m, old => ({ ...CFG[m], ...(old || {}), ...o(({ ...CFG[m], ...(old || {}) })) })); };
function all() {
  const m = mode(), r = cfg().rules, l = [];
  if (m === 'demo') for (const s of SAMPLE) { const o = docs['o-' + s.id]; if (!o?.del) l.push({ ...s, ...(o || {}) }); }
  for (const k in docs) if (k.startsWith('t-') && docs[k].m === m) l.push({ ...docs[k], id: k });
  if (m === 'real') {
    const typed = l.filter(t => t.pay === 'card' && t.src === 'man'), pasted = l.filter(t => t.src === 'sms' && t.kind && !t.twice);
    const take = (from, f) => { const i = from.findIndex(f); return i < 0 ? null : from.splice(i, 1)[0]; };
    for (const b of bank) {
      const o = docs['o-' + b.id]; if (o?.del) continue;
      const t = { ...b, ...(o || {}), set: !!o };
      // Something typed by hand and then reported by the bank is one movement, not two.
      // So is a message pasted here that the phone then sent as well: the same minute, or the same day and place when the text gives no hour.
      const x = take(pasted, x => sameSum(b, x) && x.kind === b.kind && (x.at === 'min' ? Math.abs(x.ts - b.ts) < 9e4 : day0(x.ts) === day0(b.ts) && b.ts <= x.made + 6e5 && Reader.key(x.name) === Reader.key(b.name)))
        || take(typed, x => x.dir === t.dir && (t.fc || x.fc ? t.fc === x.fc && Math.abs(x.fa - t.fa) <= t.fa * (x.cid ? .15 : .001) : Math.abs(x.amt - t.amt) < .01) && Math.abs(x.ts - t.ts) < 1.5 * DAY)
        || !t.cid && !t.fc && take(typed, x => x.mon && x.dir === t.dir && provOf(t.name) && provOf(t.name) === provOf(x.name) && near(t.amt, x.amt) && Math.abs(x.ts - t.ts) < 3 * DAY);
      if (x) { l.splice(l.indexOf(x), 1); t.mid = x.id; if (!o) { t.cat = x.cat; t.name = x.name || t.name; if (x.dir === 'move') t.dir = 'move'; if (t.fc && !t.amt && x.fc) t.amt = x.amt; } if (x.cid) t.cid = x.cid; if (x.mon) t.mon = x.mon; for (const k of ['mine', 'bills', 'mons', 'shut', 'rb']) if (x[k] !== undefined && t[k] === undefined) t[k] = x[k]; if (x.rb && !o) t.dir = 'in'; }
      l.push(t);
    }
  }
  for (const t of l) { const k = Reader.key(t.name); if (!t.fix && k && r[k] && sameSide(r[k], t.dir)) t.cat = r[k], t.dir = r[k] === 'move' ? 'move' : t.dir; }
  // Paying a card off: the card's own message says so, and the transfer that paid it is then not spending either.
  for (const p of l.filter(t => t.kind === 'cardpay' && t.amt)) { const t = l.find(t => t.dir === 'out' && t.kind === 'out' && !t.set && (!t.bank || t.bank !== p.bank) && Math.abs(t.amt - p.amt) < .01 && Math.abs(t.ts - p.ts) < 3 * DAY); if (t) { t.dir = t.cat = 'move'; p.pair = t.id; } }
  // The same amount leaving one account and landing in another within the half hour is the person's own money moving.
  for (const p of l.filter(t => t.kind === 'in' && t.dir === 'in' && !t.set && t.amt)) { const t = l.find(t => t.kind === 'out' && t.dir === 'out' && !t.set && t.amt === p.amt && Math.abs(t.ts - p.ts) <= 18e5); if (t) { t.dir = t.cat = 'move'; p.dir = p.cat = 'move'; } }
  const to = cfg().tos || {}; for (const t of l) if (t.dir === 'move' && !t.to && t.kind !== 'in' && t.kind !== 'cardpay') { const x = to[Reader.key(t.name)]; if (x) t.to = x; }
  price(l); PL = plans(l); l.sort((a, b) => b.ts - a.ts); INC = incomes(l); OWE = owes(l);
  return l;
}
/* ---------- a purchase in dollars: until the bank's own figure is known, it counts at an estimate that is marked as one ---------- */
const FEE = { CIB: 1.03, QNB: 1.02, 'بنك مصر': 1.03 }; // what each bank adds on its rate for a purchase in another currency
const RATE = ['https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.min.json', 'https://latest.currency-api.pages.dev/v1/currencies/usd.min.json'];
function rateAt(c, ts) { // the known rate of the nearest day
  const r = cfg().rates || {}; let x = null;
  for (const d in r) if (r[d][c] > 0) { const gap = Math.abs(day0(dayOf(d)) - day0(ts)); if (!x || gap < x.gap) x = { v: r[d][c], gap }; }
  return x;
}
let REAL = {}; const fxKey = t => [t.bank, t.card, t.fc].join();
function fxAmt(t) {
  // The last real figure from the same card says what this bank really adds; before there is one, its published fee does.
  const r = rateAt(t.fc, t.ts), x = REAL[fxKey(t)], rx = x && rateAt(x.fc, x.ts), add = rx && rx.gap <= 5 * DAY ? x.amt / (x.fa * rx.v) : 0;
  return Math.round((r ? t.fa * r.v * (add > .95 && add < 1.2 ? add : FEE[t.bank] || 1.03) : x ? t.fa * x.amt / x.fa : 0) * 100) / 100;
}
function price(l) {
  REAL = {}; if (!APP) return;
  for (const t of l) if (t.fc && t.amt && t.fa && t.dir !== 'cash' && !(REAL[fxKey(t)]?.ts > t.ts)) REAL[fxKey(t)] = t;
  for (const t of l) if (t.fc && !t.amt && t.fa) { const v = fxAmt(t); if (v) { t.amt = v; t.est = true; } }
}
let G = null; const every = n => EVERY[n] || `كل ${n} شهور`;
const long = t => dShort.format(t) + (new Date(t).getFullYear() !== new Date(now()).getFullYear() ? ' ' + new Date(t).getFullYear() : '');
function group(id) {
  const c = M.coms.find(c => c.id === id) || { ...cfg().commits.find(c => c.id === id), L: [] }; G = { id };
  $('sheet').innerHTML = `<div class="head"><h2>${esc(c.name)}</h2><button data-close>إقفال</button></div><p class="sub" style="font-size:15px">${c.onCard ? `بيتدفعوا من كريدت ${esc(c.bank)}، فبيزوّدوا إجمالي الكارت لما رسالة البنك توصل، ومش بينقصوا رقم اليوم.` : ''}</p>
  <div>${c.L.map(x => `<button class="row w" data-sub="${esc(x.id)}"><span class="ic">${ic(c.cat)}</span><span class="n">${esc(x.name)}<small>${every(x.n)}، ${x.due < day0(now()) ? 'كان معاده' : 'الجاي'} ${long(x.due)}${x.was ? `. آخر مرة اتخصم ${dShort.format(x.was)}` : ''}</small></span><span class="a">${n2(x.v)}</span></button>`).join('')}</div><button class="alt" data-sub="">ضيف اشتراك</button>`;
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function subForm(sub) {
  const x = M.coms.find(c => c.id === G.id)?.L.find(x => x.id === sub); G = { id: G.id, sub, n: x?.n || 1 };
  $('sheet').innerHTML = `<div class="head"><h2>${x ? 'تعديل الاشتراك' : 'اشتراك جديد'}</h2><button data-back="${esc(G.id)}">رجوع</button></div>
  <label for="sa">المبلغ بالجنيه</label><input id="sa" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off" value="${x ? x.v : ''}"><div class="strip" id="sev" style="padding-block:8px"></div>
  <div class="two"><div><label for="sn">الاسم</label><input id="sn" maxlength="40" autocomplete="off" value="${esc(x?.name || '')}"></div><div><label for="so">التجديد الجاي</label><input id="so" type="date" value="${x ? iso(x.due) : ''}"></div></div>
  <button class="go" id="subgo">احفظ</button>${x ? '<button class="alt red" id="subrm">امسحه</button>' : ''}`;
  everyDraw(); dlg.scrollTop = 0;
}
const everyDraw = () => { $('sev').innerHTML = Object.entries(EVERY).map(([k, l]) => `<button class="pill" data-severy="${k}" aria-pressed="${+k === G.n}">${l}</button>`).join(''); };
function putLines(id, f) { setCfg(c => ({ commits: c.commits.map(o => o.id === id ? { ...o, lines: f(o.lines) } : o) })); if (!M.coms.some(c => c.id === id)) dlg.close(); else group(id); }
function saveSub() {
  const amt = num($('sa').value), name = $('sn').value.trim(), on = $('so').value;
  if (!amt) { $('sa').focus(); return toast('اكتب المبلغ الأول.'); } if (!name) { $('sn').focus(); return toast('اكتب اسمه، عشان تعرفه.'); } if (!on) { $('so').focus(); return toast('اختار يوم التجديد.'); }
  const old = M.coms.find(c => c.id === G.id)?.L.find(x => x.id === G.sub), id = old ? G.sub : 's' + Date.now().toString(36), x = { id, name, amt, on, n: G.n };
  // The first date stays as it was unless the date or the period changed, so charges already matched stay matched.
  putLines(G.id, L => old ? L.map(o => o.id === id ? { ...o, name, ...(old.v !== amt ? { amt, up: undefined } : {}), ...(iso(old.due) !== on || old.n !== G.n ? { on, n: G.n } : {}) } : o) : [...L, x]);
}
/* ---------- installments that were already running on a card: only a look ahead, since the card's payment holds them ---------- */
const instBy = () => { const o = {}; for (const p of PL) if (p.look && p.next.length) (o[p.on] ??= []).push(p); return o; }, endOf = p => p.next[p.next.length - 1].due, monthY = df({ month: 'long', year: 'numeric' }), sumMon = P => P.reduce((s, p) => s + p.mon, 0), nInst = n => n === 1 ? 'قسط واحد' : n === 2 ? 'قسطين' : n < 11 ? `${n} أقساط` : `${n} قسط`;
// The part of a card's payment that is installments: the ones billed in the month before that payment.
function instIn(on, day) { let s = 0; for (const p of PL) if (p.look && p.on === on) for (let k = p.n - (p.of || p.n); k < p.n; k++) { const d = monthsOn(p.first, k); if (d <= day && d > monthsOn(day, -1)) s += p.mon; } return Math.round(s * 100) / 100; }
function instSay(a) { const v = a && a.kind === 'credit' ? instIn(a.on, a.payday || M.last) : 0; return v < 1 ? '' : a.dueNow >= 1 && v > a.dueNow + 1 ? `الأقساط المكتوبة مجموعها ${n0(v)}، أكتر من الدفعة. راجعها مع الكشف.` : `منهم ${n0(v)} أقساط.`; }
function instCards() {
  return Object.entries(instBy()).map(([on, P]) => { const e = Math.min(...P.map(endOf)), F = P.filter(p => monthY.format(endOf(p)) === monthY.format(e)); return `<button class="row w" data-insts="${esc(on)}"><span class="ic">${ic('card')}</span><span class="n">أقساط ${esc(on)}<small>${nInst(P.length)}. في ${monthY.format(e)} بيخلص ${F.length === 1 ? esc(F[0].name) : nInst(F.length)}، ويوفّر ${n0(sumMon(F))} في الشهر</small></span><span class="a">${P.some(p => p.rough) ? '≈ ' : ''}${n0(sumMon(P))}<small>كل شهر</small></span></button>`; }).join('');
}
function instList(on) {
  const P = (instBy()[on] || []).sort((a, b) => endOf(a) - endOf(b)), by = {}; for (const p of P) (by[monthY.format(endOf(p))] ??= []).push(p); if (!P.length) return dlg.close();
  $('sheet').innerHTML = `<div class="head"><h2>أقساط ${esc(on)}</h2><button data-close>إقفال</button></div><p class="sub" style="font-size:15px">${nInst(P.length)}، ${P.some(p => p.rough) ? 'حوالي ' : ''}${n0(sumMon(P))} في الشهر. محسوبين جوه دفعة الكارت، فمش بينقصوا رقم اليوم تاني.${P.some(p => p.rough) ? ' اللي عليه ≈ تقريبي من غير الفايدة، ودوس عليه لو عايز تصححه.' : ''}</p>`
    + Object.entries(by).map(([m, X]) => `<p class="day"><span>${m}: بيوفّر ${n0(sumMon(X))} في الشهر</span></p>` + X.map(p => `<button class="row w" data-inst="${esc(p.id)}"><span class="ic">${ic(p.cat)}</span><span class="n">${esc(p.name)}<small>فاضل ${p.next.length}${p.of ? ` من ${p.of}` : ''}${p.orig ? `، أصله ${n0(p.orig)}` : ''}</small></span><span class="a">${p.rough ? '≈ ' : ''}${n0(p.mon)}</span></button>`).join('')).join('');
  if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
let rateTry = 0, rateBad = false;
async function getRates() { // the same public file for everyone; nothing about the person is in the request
  if (!APP || mode() !== 'real' || !ready || bankState !== 'ok' || document.hidden || Math.abs(now() - rateTry) < 36e5) return;
  const day = iso(now()), need = [...new Set(M.l.filter(t => t.fc && now() - t.ts < 45 * DAY).map(t => t.fc).concat(M.C.commits.filter(c => c.cur).map(c => c.cur)))], had = cfg().rates?.[day] || {};
  if (!need.length || need.every(c => had[c])) return; rateTry = now();
  for (const u of RATE) try {
    const j = (await (await fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: AbortSignal.timeout?.(15e3) })).json()).usd, got = {};
    if (!(j.egp > 5 && j.egp < 500)) continue;
    for (const c of need) { const v = j.egp / (c === 'USD' ? 1 : j[c.toLowerCase()]); if (v > 0 && v < 1e5) got[c] = Math.round(v * 1e4) / 1e4; }
    rateBad = false; if (Object.keys(got).length) addRates(got, true); return;
  } catch { }
  rateBad = true; draw();
}
// A monthly item with no known day takes it from the first bank text that matches.
function learnDay() {
  if (mode() !== 'real' || !ready) return;
  for (const c of M.coms) if (c.day === 0 && c.hit && (c.hit.id.startsWith('b-') || c.hit.at)) { const id = c.id, day = new Date(c.hit.ts).getDate(); setCfg(o => ({ commits: o.commits.map(x => x.id === id ? { ...x, day } : x) })); return; }
}
const addRates = (got, soft) => setCfg(c => { const day = iso(now()), r = { ...(c.rates || {}) }; r[day] = soft ? { ...got, ...(r[day] || {}) } : { ...(r[day] || {}), ...got }; return { rates: Object.fromEntries(Object.entries(r).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-70)) }; });
/* ---------- installments on a credit card: the whole price stays owed, and only each month's part is spending ---------- */
let PL = [];
const monthsOn = (t, n) => { const d = new Date(t), w = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(w, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return day0(d.getTime()); };
function plans(l) {
  const P = [], today = day0(now()); if (!APP) return P;
  for (const k in docs) if (k.startsWith('f-') && docs[k].inst && docs[k].m === mode()) {
    const p = { ...docs[k], id: k, next: [] }, t = p.tx && l.find(t => t.id === p.tx || t.mid === p.tx); if (p.tx && !t) continue;
    if (t) { t.plan = p; p.t = t; p.name = t.name; p.cat = t.cat; }
    const part = t ? Math.min(p.mon, t.amt / p.n) : p.look && p.orig ? p.orig / p.of : p.mon; p.all = part * p.n; p.done = 0;
    for (let i = 0; i < p.n; i++) {
      const due = monthsOn(p.first, i), fee = i ? 0 : p.fee || 0, amt = Math.round((p.mon + fee) * 100) / 100;
      if (due > today) { p.next.push({ due, amt, part }); continue; }
      p.done++; if (!p.look) l.push({ id: 'i-' + k + '-' + i, ts: due, amt, name: p.name, cat: p.cat, dir: 'out', pay: 'card', src: 'sms', card: 'credit', ...(p.on ? { bank: p.on } : {}), inst: p, no: i + 1, ex: amt - part });
    }
    P.push(p);
  }
  return P.sort((a, b) => (a.next[0]?.due || 9e15) - (b.next[0]?.due || 9e15));
}
const sameSum = (a, b) => (a.fc || 'EGP') === (b.fc || 'EGP') && Math.abs((a.fa || a.amt) - (b.fa || b.amt)) < .01;
const sameSide = (cat, dir) => cat === 'move' || (dir === 'in' ? cat in IN : dir !== 'cash' && cat in OUT);
function nextMonth(t) { const d = new Date(t), w = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + 1); d.setDate(Math.min(w, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return d.getTime(); }
/* ---------- the accounts: what is in each now. A balance is typed once; after that the movements move it, and a debit text's own balance corrects it ---------- */
const AK = { spend: 'بصرف منه', save: 'مدخرات', credit: 'كريدت عليا' };
let wallet = false; // true when cash in hand is an account: then a withdrawal is money moving, not spending
const accs = () => !APP ? [] : Object.keys(docs).filter(k => k.startsWith('a-') && docs[k].m === mode()).map(id => ({ ...docs[id], id })).sort((a, b) => Object.keys(AK).indexOf(a.kind) - Object.keys(AK).indexOf(b.kind) || a.made - b.made);
function accOf(t, A) { // the account a movement came out of, or landed in
  const own = t.ac && A.find(a => a.id === t.ac); if (own) return own;
  if (t.pay === 'cash') return A.find(a => a.kind === 'spend' && a.on === 'cash');
  if (t.card === 'credit' || t.kind === 'cardpay') { const C = A.filter(a => a.kind === 'credit'); return C.find(a => a.on === t.bank) || (!t.bank && C.length === 1 ? C[0] : undefined); }
  const S = A.filter(a => a.kind === 'spend' && a.on !== 'cash'); return t.bank ? S.find(a => a.on === t.bank) : S[0];
}
// What one movement does to the accounts. For a credit card, money in means less owed.
function moves(t, A) {
  const v = t.amt, a = accOf(t, A), r = []; if (!v) return r; if (t.inst) return a && t.ex ? [[a, -t.ex]] : r; /* its price was already owed; only what the bank adds is new */ const add = (x, n) => { if (x) r.push([x, n]); };
  if (t.kind === 'cardpay') { add(a, v); if (!t.pair) { const S = A.filter(x => x.kind === 'spend' && x.on !== 'cash'); add(S.find(x => x.on === t.bank) || S[0], -v); } }
  else if (t.dir === 'in' || t.dir === 'back' || t.dir === 'move' && t.kind === 'in') add(a, v);
  else { add(a, -v); if (t.dir === 'cash') add(A.find(x => x.kind === 'spend' && x.on === 'cash'), v); else if (t.dir === 'move' && t.to && t.to !== a?.id) add(A.find(x => x.id === t.to), v); }
  return r;
}
function accounts(l) {
  const A = accs().map(a => ({ ...a, now: a.kind === 'credit' ? -a.bal : a.bal, from: a.at, by: a.by || 'me' })); if (!A.length) return { A, on: false, money: 0, owed: 0, saved: 0, fut: 0 };
  // By the text's own time: a text that arrives late never replaces a newer balance.
  for (const t of [...l].reverse()) if (t.bal !== undefined && t.card === 'debit') { const a = accOf(t, A); if (a && a.kind === 'spend' && t.ts >= a.from) { a.now = t.bal; a.from = t.ts; a.by = 'bank'; } }
  for (const t of l) for (const [a, n] of moves(t, A)) if (t.ts > a.from && !(a.kind === 'credit' && t.at === 'day' && t.id.startsWith('t-') && day0(t.ts) === day0(a.from))) { a.now += n; if (t.est && n < 0) a.est = (a.est || 0) - n; }
  for (const p of PL) { const a = A.find(a => a.kind === 'credit' && a.on === p.on); if (!a) continue; if (p.add && p.made > a.from) a.now -= p.all; a.fut = (a.fut || 0) + p.next.reduce((s, x) => s + x.part, 0); }
  for (const a of A) if (a.fut) a.fut = Math.min(a.fut, Math.max(0, -a.now));
  const sum = k => A.filter(a => a.kind === k).reduce((s, a) => s + a.now, 0);
  return { A, on: A.some(a => a.kind === 'spend'), money: sum('spend'), saved: sum('save'), owed: A.filter(a => a.kind === 'credit').reduce((s, a) => s + Math.max(0, -a.now), 0), fut: A.reduce((s, a) => s + (a.fut || 0), 0) };
}
// The card's own days, typed by the person: the last day to pay, and the day its statement closes. A purchase is due on the first pay day after the statement it falls in.
const dueOf = (a, t) => nextDay(a.dday, plus(nextDay(a.close, t), 1));
function payBy(a, l, A) { // the next last day to pay that is not paid for yet
  let d = nextDay(a.dday, now()); if (!a.close) return d;
  let c = nextDay(a.close, plus(monthsOn(d, -1), -31)); while (nextDay(a.close, plus(c, 1)) < d) c = nextDay(a.close, plus(c, 1));
  return l.some(t => t.kind === 'cardpay' && t.ts >= plus(c, 1) && accOf(t, A) === a) && (a.dueNow < 1 || a.later && a.done) ? nextDay(a.dday, plus(d, 1)) : d;
}
// What is due on each card this time. It is typed from the statement, and payments made after that lower it.
// "With the salary": nothing is taken off before the salary lands. Once it lands the amount comes off it, unless the payment's text came first.
// What was bought on a card since its payment was typed joins that payment by itself, and a refund comes off it.
// Once the payment is made, what is bought after it belongs to the next one. A purchase with a settling month of its own waits for that month.
function grown(a, l, A, sal, v, t0, pm, hold) {
  const mine = t => accOf(t, A) === a, asc = [...l].reverse(), pays = asc.filter(t => t.kind === 'cardpay' && t.amt && mine(t));
  const Q = asc.filter(t => t.ts > a.addat && t.card === 'credit' && t.kind !== 'cardpay' && !t.inst && !t.plan && ['out', 'cash', 'back', 'in'].includes(t.dir) && mine(t)), val = t => t.dir === 'back' || t.dir === 'in' ? -t.amt : t.amt, add = L => L.reduce((s, t) => s + val(t), 0);
  let from = a.addat, carry = 0;
  const seg = (x, y, take) => { const P = pays.filter(p => p.ts > x && p.ts <= y); let c = 0, T = 0; for (const p of P) { c += p.amt; if (!T && c >= v + carry - 1) T = p.ts; } return { T, paid: P.reduce((s, p) => s + p.amt, 0), L: Q.filter(t => take(t) && (!T || t.ts <= T || hold.has(t.id))) }; };
  const B = sal.map(b => plus(b, -3)).filter(b => b > Math.min(a.addat, a.payat) && b <= t0);
  B.forEach((b, i) => { const g = seg(i ? B[i - 1] : a.payat, b, t => !hold.has(t.id) && t.ts > from && t.ts <= b); if (g.T) { carry = Math.max(0, v + carry + add(g.L) - g.paid); from = g.T; } });
  const g = seg(t0, 9e15, t => hold.has(t.id) ? hold.get(t.id) === pm : t.ts > from), later = Q.filter(t => hold.has(t.id) ? hold.get(t.id) === nextM(pm) : g.T && t.ts > g.T);
  const pack = L => ({ L, sum: Math.round(add(L) * 100) / 100, val });
  return { now: pack(g.L), next: pack(later), wait: Q.filter(t => hold.has(t.id) && hold.get(t.id) > pm), carry, from: g.T || from };
}
const nextM = m => ym(monthsOn(dayOf(m + '-01'), 1));
function dues(l, A, sal, end, hold = new Map()) {
  for (const a of A) if (a.kind === 'credit') {
    const paid = t0 => l.reduce((s, t) => s + (t.kind === 'cardpay' && t.ts > t0 && accOf(t, A) === a ? t.amt : 0), 0), v = a.pay || 0; a.dueNow = 0; a.later = false; a.next = 0; const s = sal[sal.length - 1], w = s && plus(s, -3); a.done = !!s && paid(w) >= 1; a.rough = !!a.prov && v > 0 && !a.done; if (!v) { a.miss = -a.now >= 1 && !a.done; continue; }
    const grow = (t0, pm) => { const g = a.addat ? grown(a, l, A, sal, v, t0, pm, hold) : null; a.grow = g; a.holds = hold; a.add = g?.now; return g ? Math.max(0, v + g.carry + g.now.sum) : v; };
    if (a.with === 'day') { a.payday = nextDay(a.day, a.payat); a.dueNow = Math.max(0, grow(a.payat, ym(a.payday)) - paid(a.payat)); a.later = sal.length > 0 && a.payday >= end; a.miss = -a.now >= 1 && a.dueNow < 1 && now() > a.payday + 20 * DAY; continue; }
    const fresh = s && a.payat > plus(s, 1) && a.done; // an amount typed after the payment is for the next salary
    const t0 = s && !fresh ? w : a.payat, pm = ym(s && !fresh ? plus(s, 6) : plus(end, -1)), D = grow(t0, pm);
    a.payday = s && !fresh ? s : end; a.dueNow = s && !fresh ? Math.max(0, D - paid(w)) : s ? D : Math.max(0, D - paid(a.payat));
    a.later = !s || !!fresh; if (a.dueNow < 1 && s && !fresh) { a.later = true; a.add = a.grow?.next; a.dueNow = Math.max(0, v + (a.add?.sum || 0)); a.payday = end; a.again = true; }
  }
  for (const a of A) if (a.kind === 'credit' && a.dday) a.by1 = payBy(a, l, A);
}
function tally(l) {
  const c = {}; let inn = 0, card = 0, atm = 0, cash = 0;
  for (const t of l) {
    if (t.plan) continue; // bought in installments: each month's part counts, not the price
    if (t.dir === 'in') inn += t.amt; else if (t.dir === 'cash') atm += t.amt;
    else if (t.dir === 'out') { const v = mineOf(t); c[t.cat] = (c[t.cat] || 0) + v; if (t.pay === 'cash') cash += v; else card += v; }
    else if (t.dir === 'back') { c[t.cat] = (c[t.cat] || 0) - t.amt; card -= t.amt; }
  }
  const loose = wallet ? 0 : Math.max(0, atm - cash); if (loose) c.cash = loose;
  return { cats: c, inn, spent: card + (wallet ? cash : Math.max(atm, cash)), loose, atm };
}
// How a one-time expense is set aside. Due before the next salary: all of it now. Due later: each salary on the way gives a share,
// and the salary it was added in gives only for the days it had left. Shares of earlier salaries count as kept.
function part(o, { sal, start, end }) {
  const a = sal.length ? sal.filter(s => s <= o.since).pop() ?? sal[0] : start, later = sal.filter(s => s > a), cut = later[0] ?? (a === start ? end : nextMonth(a));
  const w = Math.min(1, Math.max(.03, diff(Math.max(o.since, a), cut) / Math.max(1, diff(a, cut))));
  let f = 0; for (let e = end; e <= o.due && f < 120; e = nextMonth(e)) f++;
  const n = f ? later.length + f : later.filter(s => s <= o.due).length, i = Math.min(later.length, n), had = o.had || 0, need = o.amt - had;
  return !n ? { n: 1, share: need, saved: had, next: 0 } : { n: n + 1, share: need * (i ? 1 : w) / (w + n), saved: had + (i ? need * (w + i - 1) / (w + n) : 0), next: need / (w + n), left: n - i };
}
// Is this movement the monthly one? Same card, and the same money give or take taxes and rounding.
function claims(c, t) {
  if (!c.cur && !t.fc && paysTo(c, t) && near(t.amt, c.amt)) return true; // its company and its amount say so, whatever card paid it this time
  if (c.from && t.card && (t.card !== c.from || c.bank && t.bank && t.bank !== c.bank)) return false;
  const like = samePlace(t.name, c.name) || t.cat === c.cat && t.cat !== 'other', off = (x, y) => Math.abs(x - y);
  if (!c.cur) return like && !t.fc && near(t.amt, c.amt);
  if (t.fc) return t.fc === c.cur && (like ? off(t.fa, c.fa) <= Math.max(1, c.fa * .15) : t.cat === 'other' && off(t.fa, c.fa) <= c.fa * .02);
  return samePlace(t.name, c.name) && c.amt > 0 && off(t.amt, c.amt) <= c.amt * .15;
}
/* ---------- money that comes in every month beside the salary: only expected until it lands, then matched to its text or to a tap ---------- */
let INC = [];
function incomes(l) {
  const X = APP ? (cfg().incs || []).map(x => ({ ...x, got: {} })) : [], today = day0(now());
  if (X.length) for (const t of [...l].reverse()) {
    if (t.dir !== 'in' || t.fc || !t.amt) continue; let b = null;
    for (const x of X) { if (t.cid ? t.cid !== x.id : !near(t.amt, x.amt) || t.bank && docs[x.ac]?.on && docs[x.ac].on !== t.bank) continue;
      for (const due of [nextDay(x.day, plus(t.ts, -12)), nextDay(x.day, plus(t.ts, 1))]) { const gap = diff(due, t.ts); if (x.got[due] || gap < -5 || gap > 12) continue; const w = Math.abs(t.amt - x.amt) * 100 + Math.abs(gap); if (!b || w < b.w) b = { x, due, w }; } }
    if (!b) continue;
    // Known by its amount and date, so it is never taken for the salary, and it goes to the account it is paid into.
    b.x.got[b.due] = t; b.x.was = t.ts; b.x.last = t.id; t.inc = b.x.name; if (!t.set && !t.fix) t.cat = b.x.cat; if (!t.ac && t.pay !== 'cash' && docs[b.x.ac]) t.ac = b.x.ac;
  }
  for (const x of X) { x.due = x.auto ? autoFrom(x) : nextDay(x.day, Math.max(day0(x.made), plus(today, -10))); while (x.got[x.due]) x.due = nextDay(x.day, plus(x.due, 1)); x.late = x.due < today; }
  return X.sort((a, b) => a.due - b.due);
}
const incRow = x => `<div class="row w"><span class="ic">${ic(x.cat)}</span><button class="n" data-inc="${esc(x.id)}">${esc(x.name)}<small>${n0(x.amt)} جنيه، ${x.auto ? 'هيتسجل لوحده' : x.late ? 'كان متوقع' : 'متوقع'} ${dShort.format(x.due)}${x.late ? ' ولسه ماوصلش' : ''}${x.was ? `. آخر مرة ${x.auto ? 'اتسجل' : 'وصل'} ${dShort.format(x.was)}` : ''}</small></button>${x.auto ? x.was && diff(x.was, now()) <= 10 ? `<button class="pill" data-tx="${esc(x.last)}">تعديل</button>` : '' : diff(day0(now()), x.due) <= 5 ? `<button class="pill" data-incgot="${esc(x.id)}">وصل</button>` : ''}</div>`;
// Some of it comes with no text at all: that is written down by itself on its day, once a month, and can be corrected or removed like any movement.
let autoing = false;
function autoIn() {
  if (mode() !== 'real' || !ready || autoing) return; const today = day0(now()), done = {};
  autoing = true;
  for (const x of cfg().incs || []) if (x.auto) for (let due = autoFrom(x); due <= today; due = nextDay(x.day, plus(due, 1))) {
    const id = `t-auto-${x.id}-${ym(due)}`; done[x.id] = ym(due);
    if (!docs[id]) put(id, () => ({ m: 'real', made: now(), ts: due + 6e4, amt: x.amt, name: x.name, cat: x.cat, dir: 'in', pay: 'card', src: 'man', cid: x.id, auto: 1, ...(docs[x.ac] ? { ac: x.ac } : {}) }));
  }
  if (Object.keys(done).length) setCfg(c => ({ incs: c.incs.map(x => done[x.id] ? { ...x, done: done[x.id] } : x) }));
  autoing = false;
}
const autoFrom = x => nextDay(x.day, x.done ? nextMonth(dayOf(x.done + '-01')) : day0(x.made));
let Y = null;
function incForm(x) {
  Y = { auto: !!x?.auto, old: x || null, ac: x?.ac || '', cat: x?.cat || 'income' };
  $('sheet').innerHTML = `<div class="head"><h2>${x ? 'تعديل دخل شهري' : 'دخل شهري غير المرتب'}</h2><button data-close>إقفال</button></div>
  <label for="ya">المبلغ بالجنيه</label><input id="ya" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off" value="${x ? x.amt : ''}">
  <div class="two"><div><label for="yn">الاسم</label><input id="yn" maxlength="40" autocomplete="off" placeholder="مثلًا: إيجار" value="${esc(x?.name || '')}"></div><div><label for="yd">يوم كام في الشهر</label><input id="yd" inputmode="numeric" placeholder="1 لـ 31" value="${x?.day || ''}"></div></div>
  <p style="margin:14px 0 0" class="sub">بيدخل فين</p><div class="strip" id="yac" style="padding-block:8px"></div><p style="margin:14px 0 8px" class="sub">بيتسجل إزاي</p><div class="seg" id="yau" style="grid-template-columns:1fr 1fr"></div><p class="sub" id="yas" style="margin-top:8px;font-size:15px"></p>
  <button class="go" id="incgo">${x ? 'احفظ التعديل' : 'ضيفه'}</button>${x ? '<button class="alt red" id="incrm">امسحه</button>' : ''}`;
  incParts(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function incParts() { $('yac').innerHTML = [...M.acc.A.filter(a => a.kind !== 'credit' && a.on !== 'cash').map(a => [a.id, a.name]), ['cash', 'كاش'], ['', 'لسه مش محدد']].map(([k, l]) => `<button class="pill" data-yac="${esc(k)}" aria-pressed="${Y.ac === k}">${esc(l)}</button>`).join('');
  $('yau').innerHTML = [[0, 'لما رسالته توصل'], [1, 'لوحده في يومه']].map(([k, l]) => `<button class="pill" data-yau="${k}" aria-pressed="${+Y.auto === k}">${l}</button>`).join('');
  $('yas').textContent = Y.auto ? 'للدخل اللي بيظهر في الحساب من غير رسالة. هيتسجل مرة كل شهر، وتقدر تعدله أو تمسحه.' : 'مش بيتحسب في اللي تقدر تصرفه غير لما يوصل فعلًا.';
}
function saveInc() {
  const amt = num($('ya').value), name = $('yn').value.trim(), day = Math.round(num($('yd').value)), o = Y.old;
  if (!amt) { $('ya').focus(); return toast('اكتب المبلغ الأول.'); } if (!name) { $('yn').focus(); return toast('اكتب اسمه، عشان تعرفه.'); } if (day < 1 || day > 31) { $('yd').focus(); return toast('اكتب اليوم من 1 لـ 31.'); }
  const x = { id: o?.id || 'n' + Date.now().toString(36), name, amt, day, cat: Y.cat, made: o?.made || now(), ...(Y.ac ? { ac: Y.ac } : {}), ...(Y.auto ? { auto: 1, ...(o?.auto && o.done ? { done: o.done } : {}) } : {}) };
  if (Y.auto && !o?.auto && o) x.made = now();
  setCfg(c => ({ incs: o ? (c.incs || []).map(i => i.id === x.id ? x : i) : [...(c.incs || []), x] })); dlg.close(); toast(o ? 'اتعدل.' : `"${name}" اتضاف كل شهر.`);
}
/* ---------- a goal: every installment closed by a month the person chose. All of it is an estimate. ---------- */
const mix = t => { const d = new Date(t); return d.getFullYear() * 12 + d.getMonth(); }, mixOf = s => { const [y, m] = s.split('-').map(Number); return y * 12 + m - 1; }, mixT = i => new Date(Math.floor(i / 12), i % 12, 1).getTime();
function rateOf(P, m, n) { if (!(P > 0) || m * n <= P * 1.002) return 0; let a = 0, b = .3; for (let i = 0; i < 50; i++) { const r = (a + b) / 2; if (m * (1 - (1 + r) ** -n) / r > P) a = r; else b = r; } return (a + b) / 2; }
const owesNow = (x, k) => x.r ? x.m * (1 - (1 + x.r) ** -k) / x.r : x.m * k, FEE0 = .05; // the early closing fee that banks publish, so the real one may differ
const goalPlans = L => L.filter(p => p.next.length).map(p => { const P = p.t ? p.t.amt : p.orig || p.mon * p.n, n = p.t ? p.n : p.orig && p.of || p.n; return { p, m: p.mon, k: p.next.length, at: mix(p.next[0].due), r: rateOf(P, p.mon, n) }; });
// Month by month: installments are paid as usual; the extra money, and what closed ones used to take, closes the one that still costs most.
function goalRun(L, g, extra) {
  const X = goalPlans(L).map(x => ({ ...x, last: x.at + x.k - 1, left: x.k })), by = mixOf(g.by), from = Math.max(mixOf(g.from), mix(now())); let pool = 0, first = null, i = mix(now());
  const save = x => x.left * x.m - owesNow(x, x.left) * (1 + FEE0);
  for (; i < mix(now()) + 120; i++) {
    for (const x of X) if (x.left && i >= x.at) x.left--;
    if (!X.some(x => x.left)) break;
    if (i < from) continue;
    pool += extra + X.reduce((s, x) => s + (x.shut && i <= x.last ? x.m : 0), 0);
    for (;;) {
      const on = X.filter(x => x.left), good = on.filter(x => save(x) > 0), c = (good.length ? good : on.filter(x => x.last > by)).filter(x => owesNow(x, x.left) * (1 + FEE0) <= pool).sort((a, b) => save(b) - save(a))[0]; if (!c) break;
      const cost = owesNow(c, c.left) * (1 + FEE0); first ??= { p: c.p, cost, save: save(c), at: i }; pool -= cost; c.left = 0; c.shut = 1;
    }
    if (!X.some(x => x.left)) break;
  }
  return { end: i, first };
}
const goalNeed = (L, g) => { for (let e = 0; e <= 60000; e += 500) { const x = goalRun(L, g, e); if (x.end <= mixOf(g.by)) return { ...x, extra: e }; } return null; };
let GC = {};
function goalView() {
  const g = cfg().goal, L = PL.filter(p => p.next.length); if (!g) return ''; if (!L.length) return '<div class="tip"><span class="ic">' + ic('shield') + '</span><div><h3>كل الأقساط اتقفلت</h3><p>الهدف خلص.</p></div></div>';
  const key = JSON.stringify([g, mix(now()), L.map(p => [p.id, p.next.length, p.mon])]); if (GC.key === key) return GC.h;
  const X = goalPlans(L), left = X.reduce((s, x) => s + owesNow(x, x.k), 0), end = Math.max(...X.map(x => x.at + x.k - 1)), by = mixOf(g.by), N = goalNeed(L, g), mY = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { month: 'long', year: 'numeric' }), M1 = i => mY.format(mixT(i)), d = (a, b) => `<div><span>${a}</span><span>${b}</span></div>`;
  const young = L.filter(p => p.made > g.at), old = young.length ? goalNeed(L.filter(p => !young.includes(p)), g) : null, more = old && N ? N.extra - old.extra : 0, f = N?.first;
  const h = `<h3 style="margin:4px 0 0">الهدف: كله مقفول قبل آخر ${M1(by)}</h3><div class="sum">${d(`باقي من أصل الأقساط، عددهم ${n0(L.length)}`, '≈ ' + n0(left))}${d('لو سبتهم ماشيين، آخر قسط', M1(end))}${end <= by ? '' : N ? d(N.extra ? `محتاج تدفع زيادة كل شهر من ${M1(Math.max(mixOf(g.from), mix(now())))}` : 'محتاج زيادة', N.extra ? '≈ ' + n0(N.extra) : 'لأ') : d('محتاج تدفع زيادة كل شهر', 'أكتر من 60,000')}</div>${f ? `<p class="sub">أول واحد يتقفل بدري: ${esc(f.p.name)}، كريدت ${esc(f.p.on || '')}. قفله في ${monthN.format(mixT(f.at))} ≈ ${n0(f.cost)}، وبيوفر ≈ ${n0(Math.max(0, f.save))}.</p>` : ''}${young.length ? `<p class="sub"><b>${young.length === 1 ? `قسط "${esc(young[0].name)}" الجديد` : `${n0(young.length)} أقساط جديدة`} ${more > 0 ? `${young.length === 1 ? 'زوّد' : 'زوّدوا'} المطلوب ≈ ${n0(more)} في الشهر` : 'مش هيأخر الهدف'}${old && Math.max(...goalPlans(young).map(x => x.at + x.k - 1)) >= end ? `، وآخر قسط بقى ${M1(end)}` : ''}.</b></p>` : ''}<p class="sub">${f ? 'ده تقدير، برسوم قفل 5%، وقسط اللي بيتقفل بيروح لقفل اللي بعده. اسأل البنك على الرقم قبل ما تقفل، ولما تقفل واحد امسحه من هنا.' : 'ده تقدير.'}${g.skip?.length ? ` <b>ومش محسوب فيه أقساط ${g.skip.map(esc).join(' و')}، لحد ما تتسجل.</b>` : ''}</p>`;
  GC = { key, h }; return h;
}
/* ---------- paid for others too: only the person's own share is spending, and what comes back is not income ---------- */
let OWE = { on: [], ask: null };
const mineOf = t => typeof t.mine === 'number' ? Math.min(t.mine, t.amt) : t.amt;
function owes(l) {
  const asc = [...l].reverse(), O = asc.filter(t => t.dir === 'out' && !t.fc && !t.inst && !t.plan && mineOf(t) < t.amt).map(t => ({ t, all: t.amt - mineOf(t), left: t.shut ? 0 : t.amt - mineOf(t), got: [] })); let ask = null;
  for (const o of O) o.t.owe = o;
  const link = (o, t) => { o.left = Math.max(0, o.left - t.amt); if (o.left < 1) o.left = 0; o.got.push(t); t.dir = t.cat = 'move'; t.kind = 'in'; t.rb = o.t.id; };
  if (O.length) for (const t of asc) {
    if (!t.amt || t.fc || t.cid || t.inc || t.cat === 'salary' || !(t.dir === 'in' || t.rb && t.dir === 'move')) continue;
    if (t.rb) { const o = O.find(o => o.t.id === t.rb || o.t.mid === t.rb); if (o) link(o, t); continue; }
    if (t.rb === 0 || t.set || t.src === 'man' || t.kind !== 'in') continue;
    const X = O.filter(o => o.left >= 1 && o.t.ts < t.ts && t.ts - o.t.ts < 90 * DAY); if (!X.length) continue;
    // Exactly what is owed is taken as that money. A part of it, or a bit more, is only asked about.
    const same = X.filter(o => Math.abs(o.left - t.amt) < 1); if (same.length === 1) { link(same[0], t); continue; }
    const big = Math.max(...X.map(o => o.left)); if (!ask && t.amt <= big * 1.1 + 20 && now() - t.ts < 45 * DAY) ask = { t, X: same.length ? same : X.filter(o => t.amt <= o.left * 1.1 + 20) };
  }
  return { on: O.filter(o => o.left >= 1), ask };
}
const oweRow = o => `<div class="row w"><span class="ic">${ic('move')}</span><button class="n" data-mine="${esc(o.t.id)}">راجعلك من ${esc(o.t.name)}<small>${o.got.length ? `وصلك ${n0(o.all - o.left)} من ${n0(o.all)}` : `دفعت ${n0(o.t.amt)} يوم ${dShort.format(o.t.ts)}، نصيبك ${n0(mineOf(o.t))}`}</small></button><span class="a">${n0(o.left)}</span></div>`;
const oweAsk = () => { const a = OWE.ask, many = a?.X.length > 1; return !a ? '' : `<div class="got"><p>وصلك ${n2(a.t.amt)} جنيه يوم ${dShort.format(a.t.ts)}. ${many ? 'دي راجعة من إيه؟' : `دي من اللي راجعلك من ${esc(a.X[0].t.name)}؟`}</p>${a.X.map(o => `<button class="${many ? 'alt' : 'go'}" data-rb="${esc(o.t.id)}" data-x="${esc(a.t.id)}">${many ? `${esc(o.t.name)}، ${dShort.format(o.t.ts)}` : 'أيوه'}</button>`).join('')}<button class="alt" data-rb="0" data-x="${esc(a.t.id)}">${many ? 'ولا واحدة' : 'لأ، ده دخل'}</button></div>`; };
const setOn = (t, o, say) => { const k = idOf(t), prev = docs[k]; put(k, x => { const n = { ...(x || {}), ...o }; for (const i in n) if (n[i] === undefined) delete n[i]; return n; }); toast(say, () => put(k, () => prev || null)); };
let S1 = null;
function mineForm(t) {
  const B = M.coms.filter(c => c.vary && c.fam && (!c.hit || c.hit.of === t.id)); S1 = { t, B: t.bills || B.length && ['bills', 'other'].includes(t.cat) ? B : [] };
  const f = (id, l, v, ph) => `<label for="${id}">${l}</label><input id="${id}" class="${S1.B.length > 1 ? '' : 'amt '}num" data-share inputmode="decimal" placeholder="${ph || 0}" autocomplete="off" value="${v ?? ''}">`;
  $('sheet').innerHTML = `<div class="head"><h2>نصيبك كام؟</h2><button data-close>إقفال</button></div><p class="sub" style="font-size:15px">دفعت ${n2(t.amt)} جنيه. اكتب نصيبك إنت بس، والباقي يتحسب راجعلك ومش مصروف.</p>
  ${S1.B.length ? S1.B.map(c => f('mn-' + c.id, `نصيبك في ${esc(c.name)}`, t.bills ? t.bills[c.id] : c.amt && !c.est ? c.amt : '', c.est ? '≈ ' + nf.format(c.amt) : 0)).join('') + (S1.B.length > 1 ? '<p class="sub">اللي مش في الدفعة دي سيبه فاضي.</p>' : '') : f('mn', 'نصيبك', typeof t.mine === 'number' ? t.mine : '')}
  <p class="sub" id="mleft" style="text-align:center;font-size:15px"></p><button class="go" id="minego">احفظ</button>${t.owe?.left ? '<button class="alt" id="mineshut">الباقي وصلني خلاص</button>' : ''}${typeof t.mine === 'number' ? '<button class="alt red" id="minerm">كلها مصروفي أنا</button>' : ''}`;
  mineLeft(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
const shares = () => [...document.querySelectorAll('[data-share]')].map(e => ({ id: e.id.slice(3), v: num(e.value), on: e.value.trim() !== '' }));
function mineLeft() { const v = shares().reduce((s, x) => s + x.v, 0); $('mleft').innerHTML = v > S1.t.amt ? 'ده أكتر من اللي دفعته.' : shares().some(x => x.on) ? `راجعلك ${n2(Math.round((S1.t.amt - v) * 100) / 100)} جنيه.` : ''; }
function saveMine() {
  const { t, B } = S1, X = shares().filter(x => x.on), v = Math.round(X.reduce((s, x) => s + x.v, 0) * 100) / 100; if (!X.length) { document.querySelector('[data-share]').focus(); return toast('اكتب نصيبك الأول.'); } if (v > t.amt) return toast('ده أكتر من اللي دفعته.');
  const P = X.filter(x => x.id && x.v), fam = B.find(c => c.fam)?.fam, key = id => B.find(c => c.id === id).key; dlg.close();
  setOn(t, { mine: v, shut: undefined, ...(B.length ? { bills: Object.fromEntries(P.map(x => [x.id, x.v])), mons: Object.fromEntries(P.map(x => [x.id, key(x.id)])), cat: 'bills', nob: undefined, cid: undefined, mon: undefined, ...(t.bills ? {} : { name: 'فواتير ' + fam }) } : {}) }, v < t.amt ? `تمام، راجعلك ${nf2.format(Math.round((t.amt - v) * 100) / 100)} جنيه.` : 'تمام، كلها مصروفك.');
}
/* ---------- bills that come every month with a different amount: known by who sends them, not by how much ---------- */
const PROV = [['we', /(^|[^a-z])we([^a-z]|$)|te ?data|telecom egypt|المصرية للاتصالات|تي ?داتا/i], ['orange', /orange|[اأ]و?ر[اي]?نج/i], ['etisalat', /etisalat|اتصالات|bill payment et([^a-z]|$)|(^|[^a-z])e& ?|e ?and money/i], ['vodafone', /vodafone|فودافون/i], ['elec', /electric|كهرب/i], ['gas', /petrotrade|بترو ?تريد|natgas|town ?gas|egypt ?gas|natural gas|غاز/i], ['water', /(^|[^a-z])water (co|bill)|مياه|(^|\s)(ال)?ميه(\s|$)/i]];
const provOf = n => /station|محط|بنزين|fuel|sparkling/i.test(n || '') ? '' : (PROV.find(x => x[1].test(n || '')) || [''])[0];
const lineOf = n => /mobile|موب[اي]|محمول/i.test(n) ? 'mob' : /(^|[^a-z])(air ?)?net|internet|adsl|dsl|fv|[اإ]نترن|ارضي|أرضي/i.test(n) ? 'net' : '';
// 2: surely this bill. 1: maybe, so ask. 0: no.
function isBill(c, t) {
  const a = provOf(c.name), b = provOf(t.name), v = c.amt, off = v ? Math.abs(t.amt - v) : 0;
  // Paid together with the family home's: the payment is bigger than this bill, so the person says what their share of it is.
  if (c.fam) return b && b !== a ? 0 : a && a === b ? v && !c.est && off < 1 ? 2 : 1 : ['bills', 'other'].includes(t.cat) && /fawry|فوري|bill ?pay|فاتور/i.test(t.name || '') && (!v || t.amt >= (c.est ? v * .5 : v - 1)) ? 1 : 0;
  // The line says "mobile" but the bill is the home one: taken when it is the amount he typed, or a name that paid this bill before.
  if (a && a === b && lineOf(c.name) && lineOf(t.name) && lineOf(c.name) !== lineOf(t.name)) { if (v && !c.est && off < 1) return 2; if (v && c.names?.some(n => samePlace(n, t.name))) return (c.est ? t.amt > v * .5 && t.amt < v * 2 : off <= Math.max(20, v * .1)) ? 2 : 0; }
  if (a && b ? a === b && !(lineOf(c.name) && lineOf(t.name) && lineOf(c.name) !== lineOf(t.name)) : samePlace(t.name, c.name)) return !v || (c.est ? t.amt > v * .5 && t.amt < v * 2 : off <= Math.max(20, v * .1)) ? 2 : 1;
  return !b && !c.est && v && ['bills', 'other'].includes(t.cat) && (off < 1 || /bill ?pay|فاتور/i.test(t.name || '') && off <= v * .1) ? 1 : 0;
}
// Each month's bill: its typed amount, or about what the last one was, until the payment shows up.
function bills(B, l, used, { pd, sal, day1, open1, today }) {
  const m1 = t => { const d = new Date(t); d.setDate(1); return day0(d.getTime()); }, asc = l.filter(t => t.dir === 'out' && !t.fc && !t.plan && !t.inst && t.amt && !t.nob).reverse(), ask = [];
  const set = (c, due, later) => { const k = ym(due), A = c.amts || {}, P = { ...A, ...(c.was || {}) }, was = Object.keys(P).filter(x => x < k && P[x] > 0).sort().pop(); c.due = due; c.later = later; c.key = k; c.est = !A[k] && !!was; c.amt = A[k] || (was ? P[was] : 0); c.hit = null; };
  const part = c => { const t = asc.find(t => t.bills?.[c.id] && (t.mons?.[c.id] || t.mon) === c.key); return t && { ...t, amt: t.bills[c.id], cid: c.id, of: t.id }; }, own = c => part(c) || (c.out?.[c.key] ? { id: '', amt: c.out[c.key], ts: 0, name: '', set: 1 } : asc.find(t => t.cid === c.id && (t.mon || ym(t.ts)) === c.key) || asc.find(t => c.got?.[c.key] === t.id && !t.cid)), mine = new Set(B.flatMap(c => Object.values(c.got || {})));
  for (const c of B) { c.names = asc.filter(t => t.cid === c.id || Object.values(c.got || {}).includes(t.id)).map(t => t.name); let due = pd ? nextDay(1, sal.length ? open1 : day1) : m1(today), later = !!pd && !sal.length && due >= open1; const from = m1(c.made || 0); if (due < from) { due = from; later = !!pd; } set(c, due, later); }
  for (let k = 0; k < 2; k++) {
    const open = B.filter(c => !c.hit); for (const c of open) { c.hit = own(c); if (c.hit) used.add(c.hit.id); }
    for (const t of asc) {
      if (used.has(t.id) || t.cid || t.bills || typeof t.mine === 'number' || mine.has(t.id)) continue;
      const X = open.filter(c => !c.hit && t.ts >= Math.max(c.due, c.made || 0)).map(c => ({ c, w: isBill(c, t) })).filter(x => x.w), sure = X.filter(x => x.w > 1), one = sure.length > 1 ? sure.filter(x => !x.c.est && x.c.amt && Math.abs(x.c.amt - t.amt) < 1) : sure;
      if (one.length === 1) { one[0].c.hit = t; used.add(t.id); } else if (X.length && !ask.some(a => a.t === t)) ask.push({ t, X: X.map(x => x.c) });
    }
    // Paid already, and a new month has started: the next one is on its way.
    if (!k) for (const c of B) if (c.hit && today >= monthsOn(c.due, 1)) set(c, monthsOn(c.due, 1), true);
  }
  for (const c of B) { c.paid = !!c.hit; c.onCard = c.from === 'credit'; if (c.onCard) c.later = false; c.share = c.later || c.onCard ? 0 : c.amt; if (c.hit) { if (!c.hit.of) c.hit.bill = c.name; if (!c.hit.set && !c.hit.fix) c.hit.cat = c.cat; } }
  return ask.map(a => ({ ...a, X: a.X.filter(c => !c.hit) })).filter(a => a.X.length && !used.has(a.t.id));
}
// What a paid bill came to is kept with it, so a late payment is not read as the next month's, and the next one has something to go by.
function learnBills() {
  if (mode() !== 'real' || !ready) return;
  const X = M.coms.filter(c => c.vary && c.hit && (c.was?.[c.key] !== c.hit.amt || !c.hit.cid && c.got?.[c.key] !== c.hit.id)); if (!X.length) return;
  const cut = (o, k, v) => Object.fromEntries(Object.entries({ ...(o || {}), [k]: v }).sort((a, b) => a[0] < b[0] ? -1 : 1).slice(-14));
  setCfg(o => ({ commits: o.commits.map(x => { const c = X.find(c => c.id === x.id); return c ? { ...x, was: cut(x.was, c.key, c.hit.amt), ...(c.hit.cid ? {} : { got: cut(x.got, c.key, c.hit.id) }) } : x; }) }));
}
const monthN = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { month: 'long' }), billSay = c => `${c.amt ? `${c.est ? '≈ ' : ''}${c.est ? n0(c.amt) : n2(c.amt)} جنيه${c.est ? ' زي آخر مرة، وفاتورة ' + monthN.format(c.due) + ' لسه' : '، فاتورة ' + monthN.format(c.due)}` : `فاتورة ${monthN.format(c.due)} لسه من غير مبلغ`}${c.fam ? `، مع ${esc(c.fam)}` : ''}${c.onCard ? '، على الكريدت' : c.later && c.amt ? '، من المرتب الجاي' : ''}`;
let V = null;
function billForm(c) {
  V = { c: c || null, from: '', way: c?.from || '' }; const on = c && !c.paid;
  $('sheet').innerHTML = `<div class="head"><h2>${c ? esc(c.name) : 'فاتورة كل شهر'}</h2><button data-close>إقفال</button></div>
  <label for="va">${on || !c ? `مبلغ فاتورة ${monthN.format(c ? c.due : now())}` : `فاتورة ${monthN.format(c.due)} اتدفعت. مبلغها`}</label><input id="va" class="amt num" inputmode="decimal" placeholder="${c?.est ? '≈ ' + nf.format(c.amt) : 0}" autocomplete="off" value="${c?.amt && !c.est ? c.amt : ''}">
  <p class="sub" style="text-align:center">لو لسه مانزلتش سيبها فاضية.</p><label for="vn">الاسم</label><input id="vn" maxlength="40" autocomplete="off" placeholder="مثلًا: كهربا" value="${esc(c?.name || '')}">
  <p style="margin:14px 0 8px" class="sub">بتتدفع غالبًا منين</p><div class="seg" id="vway"></div>
  <button class="go" id="billgo">${c ? 'احفظ' : 'ضيفها'}</button>${on ? `<p style="margin:24px 0 0" class="sub">لو دفعتها، اختار منين</p><div class="strip" id="vfrom" style="padding-block:8px"></div><p class="sub" id="vsay"></p><button class="alt" id="billpaid">اتدفعت</button>` : c?.out?.[c.key] ? '<button class="alt" id="billopen">رجّعها، لسه مادفعتهاش</button>' : ''}${c ? `<button class="alt red" data-rmc="${esc(c.id)}" data-shut="1">شيل الفاتورة دي من كل شهر</button>` : ''}`;
  billFrom(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function billFrom() { $('vway').innerHTML = [['', 'من حسابي'], ['credit', 'كريدت']].map(([k, l]) => `<button class="pill" data-vway="${k}" aria-pressed="${V.way === k}">${l}</button>`).join(''); if ($('vfrom')) $('vfrom').innerHTML = [...M.acc.A.filter(a => a.kind !== 'save' && a.on !== 'cash').map(a => [a.id, a.name]), ['cash', 'كاش'], ['none', 'حاجة تانية']].map(([k, l]) => `<button class="pill" data-vfrom="${esc(k)}" aria-pressed="${V.from === k}">${esc(l)}</button>`).join(''); if ($('vsay')) $('vsay').textContent = V.from === 'none' ? 'هنقفل الفاتورة من غير ما ننقص أي رصيد.' : ''; }
function saveBill(pay) {
  const c = V.c, amt = num($('va').value), name = $('vn').value.trim(), paid = amt || c?.amt || 0; if (!name) { $('vn').focus(); return toast('اكتب اسمها، عشان تعرفها.'); }
  if (pay && !paid) { $('va').focus(); return toast('اكتب المبلغ الأول.'); } if (pay && !V.from) return toast('اختار دفعتها منين.');
  const key = c ? c.key : ym(now()), id = c?.id || 'v' + Date.now().toString(36), m = mode(), prev = docs['cfg-' + m];
  const fit = x => { const amts = { ...(x.amts || {}) }; if (amt) amts[key] = amt; else if (!pay && !c?.paid) delete amts[key]; const { card, ...y } = x; return { ...y, name, amts, ...(V.way ? { card: V.way } : {}) }; };
  if (c && (V.way !== (c.from || '') || name !== c.name || amt !== (c.est ? 0 : c.amt))) setCfg(o => ({ commits: o.commits.map(x => x.id === id ? fit(x) : x) })); else if (!c) setCfg(o => ({ commits: [...o.commits, fit({ id, vary: 1, cat: 'bills', made: now() })] }));
  dlg.close(); if (!pay) return toast(c ? 'اتحفظ.' : `"${name}" اتضافت كل شهر.`, c ? undefined : () => put('cfg-' + m, () => prev || null));
  if (V.from === 'none') { const now1 = docs['cfg-' + m]; setCfg(o => ({ commits: o.commits.map(x => x.id === id ? { ...x, out: { ...(x.out || {}), [key]: paid } } : x) })); return toast('تمام، الفاتورة اتدفعت.', () => put('cfg-' + m, () => now1 || null)); }
  const a = M.acc.A.find(a => a.id === V.from);
  addTx({ ts: now(), amt: paid, name, cat: 'bills', dir: 'out', pay: V.from === 'cash' ? 'cash' : 'card', src: 'man', cid: id, mon: key, ...(a ? a.kind === 'credit' ? { card: 'credit', bank: a.on } : { ac: a.id, ...(BANKS.includes(a.on) ? { bank: a.on } : {}) } : {}) });
}
const billTie = (t, o) => { const k = idOf(t), prev = docs[k]; put(k, x => ({ ...(x || {}), ...o })); toast(o.cid ? 'تمام، الفاتورة اتدفعت.' : 'تمام، مش محسوبة فاتورة.', () => put(k, () => prev || null)); };

/* ---------- subscriptions that one shop bills: each has its own date and period, and the shop may put a few of them in one charge ---------- */
const lineAmt = (x, due) => x.up && due >= dayOf(x.up.on) ? x.up.amt : x.amt, EVERY = { 1: 'كل شهر', 3: 'كل 3 شهور', 6: 'كل 6 شهور', 12: 'كل سنة' };
function subs(c, l, from, today) {
  const L = c.lines.map(x => ({ ...x, got: {} })), shop = Reader.key(c.at || c.name).replace(/ /g, '');
  for (const t of [...l].reverse()) {
    if (t.dir !== 'out' || t.fc || t.plan || t.inst || !shop || !Reader.key(t.name).replace(/ /g, '').includes(shop) || t.card && c.from && (t.card !== c.from || t.bank && c.bank && t.bank !== c.bank)) continue;
    const X = []; for (const x of L) for (let k = 0; k < 400; k++) { const due = monthsOn(dayOf(x.on), k * x.n); if (due > plus(t.ts, 2)) break; if (due >= plus(day0(t.ts), -8) && !x.got[due]) X.push({ x, due, v: lineAmt(x, due) }); }
    let best = null; for (let m = 1; m < 1 << Math.min(X.length, 12); m++) {
      const S = X.filter((_, i) => m >> i & 1), off = Math.abs(S.reduce((s, o) => s + o.v, 0) - t.amt); if (off > .5) continue;
      const w = off * 10 + S.length + S.reduce((s, o) => s + Math.abs(diff(o.due, t.ts)), 0) / S.length; if (!best || w < best.w) best = { S, w };
    }
    if (!best) continue;
    t.sub = best.S.map(o => o.x.name); if (t.cat === 'other' && !t.set) t.cat = c.cat; for (const o of best.S) { o.x.got[o.due] = t; o.x.was = t.ts; }
  }
  for (const x of L) for (let k = 0; k < 400; k++) { x.due = monthsOn(dayOf(x.on), k * x.n); if (!x.got[x.due] && x.due >= Math.max(from, plus(today, -8))) break; }
  for (const x of L) x.v = lineAmt(x, x.due);
  return L.sort((a, b) => a.due - b.due);
}
// A monthly item may have a last month; after it, it stops by itself and only waits to be brought back.
const ym = t => iso(t).slice(0, 7), ended = (c, due) => !!c.last && ym(due) > c.last, lastSay = c => `${c.maybe ? 'غالبًا ' : ''}آخر شهر ${monthY.format(dayOf(c.last + '-01'))}`;
const near = (a, b) => Math.abs(a - b) <= Math.max(20, b * .05);
// A monthly item can name the company it is paid to, under every name its texts may use.
const paysTo = (c, t) => !!c.who && c.who.some(w => new RegExp(`(^|[^\\p{L}])${w.replace(/[^\p{L}\d ]/gu, '')}([^\\p{L}]|$)`, 'iu').test(t.name || ''));
const samePlace = (a, b) => { const x = Reader.key(a), y = Reader.key(b); return x.length > 2 && y.length > 2 && (x.includes(y) || y.includes(x)); };
function model() {
  const l = all(), today = day0(now()), C = cfg(), sal = [], acc = accounts(l); wallet = acc.A.some(a => a.kind === 'spend' && a.on === 'cash');
  for (const t of l.filter(t => t.cat === 'salary' && t.dir === 'in' && t.ts <= now() + DAY).reverse()) if (!sal.length || diff(sal[sal.length - 1], t.ts) > 12) sal.push(day0(t.ts));
  const first = new Date(today); first.setDate(1);
  // The salary has no fixed day, only a latest one: the money is spread up to and including it, and the salary itself opens the new month whenever it lands.
  const pd = APP && C.paylast || 0, seen = Math.min(today, ...acc.A.map(a => a.made), ...l.filter(t => t.made).map(t => t.made));
  let start = sal.length ? sal[sal.length - 1] : first.getTime(), end = pd ? plus(nextDay(pd, sal.length ? plus(start, 20) : seen), 1) : nextMonth(start), late = false;
  if (end <= today) { late = sal.length > 0 || pd > 0; if (!late) { start = first.getTime(); end = nextMonth(start); } else end = plus(today, 1); }
  const CM = C.commits.filter(c => APP || !c.vary).map(({ card: from, ...c }) => c.cur ? { ...c, from, amt: fxAmt({ fa: c.fa, fc: c.cur, bank: c.bank, card: from, ts: now() }) } : { ...c, from });
  for (const c of CM) if (c.lines) c.L = subs(c, l, day0(seen), today);
  const cur = l.filter(t => t.ts >= start), T = tally(cur), at = diff(start, today), left = acc.on && late ? 7 : Math.max(1, diff(today, end));
  const pastStart = sal.length > 1 ? sal[sal.length - 2] : null, past = pastStart ? l.filter(t => t.ts >= pastStart && t.ts < plus(pastStart, at + 1) && t.ts < start) : [];
  const used = new Set(l.filter(t => t.inst || t.sub).map(t => t.id)), asc = l.filter(t => t.dir === 'out' && !t.inst).reverse(), once = [];
  for (const k in docs) if (k.startsWith('f-') && !docs[k].inst && docs[k].m === mode()) once.push({ no: [], ...docs[k], id: k, once: true });
  once.sort((a, b) => a.due - b.due);
  for (const o of once) { o.hit = asc.find(t => t.cid === o.id); if (o.hit) used.add(o.hit.id); }
  // With a latest payday, each monthly commitment belongs to one salary: the one that opens the month it falls in. What was due before the person's first day here was settled before it.
  const day1 = day0(seen), open1 = pd ? plus(nextDay(pd, sal.length ? start : seen), -6) : 0;
  const asks = bills(CM.filter(c => c.vary), l, used, { pd, sal, day1, open1, today });
  for (const o of once) if (!o.hit) {
    // The bank's own message clears it: same kind or same place and about the same amount, or an unsorted movement of exactly that amount.
    o.hit = asc.find(t => !t.cid && !used.has(t.id) && !o.no.includes(t.id) && t.ts >= day0(o.made) && (near(t.amt, o.amt) && (t.cat === o.cat && t.cat !== 'other' || samePlace(t.name, o.name)) || t.cat === 'other' && Math.abs(t.amt - o.amt) < 1)
      && !CM.some(c => !ended(c, today) && c.cat === t.cat && near(t.amt, c.amt) && Math.abs(t.amt - c.amt) <= Math.abs(t.amt - o.amt)));
    if (o.hit) { used.add(o.hit.id); o.auto = true; }
  }
  dues(l, acc.A, sal, end, new Map(once.filter(o => o.hit && o.settle).map(o => [o.hit.id, o.settle])));
  for (const o of once) { Object.assign(o, part(o, { sal, start, end })); o.onCard = o.card === 'credit'; delete o.card; if (o.onCard) Object.assign(o, { share: 0, saved: 0, next: 0, n: 1 }); o.paid = !!o.hit; o.now = o.paid && o.hit.ts >= start; }
  const kept = once.filter(o => o.now).reduce((s, o) => s + o.saved, 0);
  const free1 = t => !used.has(t.id) && !t.plan && t.dir === 'out';
  const CA = CM.filter(c => !c.lines || c.L.length).map(c => {
    if (c.vary) return c;
    if (c.lines) {
      const onCard = c.from === 'credit', lim = !pd || sal.length ? end : open1;
      return { ...c, onCard, amt: c.L.filter(x => x.n === 1).reduce((s, x) => s + x.v, 0), share: onCard ? 0 : c.L.filter(x => x.due < lim).reduce((s, x) => s + x.v, 0), later: false, paid: false, due: c.L[0].due };
    }
    if (c.cur || c.from || !c.day) {
      // On a credit card, or in another currency: matched to the bank's own text, and on a card it never comes off the money in hand.
      const onCard = c.from === 'credit'; let due, later = false, since;
      if (!c.day) { since = plus(today, -25); due = plus(end, -1); }
      else if (onCard || !pd) { const o = nextDay(c.day, plus(monthsOn(today, -1), 1)); due = diff(o, today) <= 10 && o >= day1 ? o : nextDay(c.day, plus(today, 1)); since = plus(due, -6); }
      else { due = nextDay(c.day, sal.length ? open1 : day1); later = !sal.length && due >= open1; if (due < day1) { due = nextDay(c.day, plus(due, 1)); later = true; } since = plus(due, -6); }
      if (ended(c, due)) return { ...c, onCard, over: true, share: 0, due };
      const X = l.filter(t => free1(t) && t.ts >= since), ok = X.filter(t => !t.cid && claims(c, t)), hit = X.find(t => t.cid === c.id) || ok.find(t => paysTo(c, t) || samePlace(t.name, c.name)) || ok[0]; if (hit) { used.add(hit.id); if (hit.cat === 'other' && !hit.set && paysTo(c, hit)) hit.cat = c.cat; }
      return { ...c, onCard, share: onCard || later ? 0 : c.amt, later: !onCard && later, paid: !!hit, hit, due };
    }
    if (pd) {
      let due = nextDay(c.day, sal.length ? open1 : day1), later = !sal.length && due >= open1; if (due < day1) { due = nextDay(c.day, plus(due, 1)); later = true; }
      if (ended(c, due)) return { ...c, over: true, share: 0, due };
      const X = l.filter(t => !used.has(t.id) && !t.plan && t.dir === 'out' && t.ts >= plus(due, -6) && (t.cid ? t.cid === c.id : (t.cat === c.cat || paysTo(c, t)) && near(t.amt, c.amt))), hit = X.find(t => t.cid || paysTo(c, t)) || X[0]; if (hit) { used.add(hit.id); if (hit.cat === 'other' && !hit.set && paysTo(c, hit)) hit.cat = c.cat; }
      return { ...c, share: later ? 0 : c.amt, later, paid: !!hit, due };
    }
    const d = new Date(start), lim = x => new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate(); let due = new Date(d.getFullYear(), d.getMonth(), 1); due.setDate(Math.min(c.day, lim(due)));
    if (due.getTime() < start) { due = new Date(d.getFullYear(), d.getMonth() + 1, 1); due.setDate(Math.min(c.day, lim(due))); }
    if (ended(c, due.getTime())) return { ...c, over: true, share: 0, due: due.getTime() };
    const hit = cur.find(t => !used.has(t.id) && !t.plan && t.dir === 'out' && (t.cid ? t.cid === c.id : t.cat === c.cat && near(t.amt, c.amt))); if (hit) used.add(hit.id);
    return { ...c, share: c.amt, paid: !!hit, due: due.getTime() };
  }), over = CA.filter(c => c.over), coms = CA.filter(c => !c.over).concat(once, acc.A.filter(a => a.dueNow >= 1).map(a => ({ card: a, id: a.id, name: a.name, cat: 'card', amt: a.dueNow, share: a.later ? 0 : a.dueNow, later: a.later, due: a.payday, paid: false })),
    PL.filter(p => !p.look && !acc.A.some(a => a.kind === 'credit' && a.on === p.on)).flatMap(p => p.next.filter(x => x.due < end).map(x => ({ inst: p, id: p.id, name: p.name, cat: p.cat, amt: x.amt, share: x.amt, due: x.due, paid: false })))).sort((a, b) => a.due - b.due);
  // With real balances, money kept from earlier salaries is still in the accounts, so it is set aside too. What went into savings this month counts toward the goal.
  if (acc.on) for (const c of coms) if (c.once && !c.paid) { c.share += c.saved; c.saved = 0; }
  const isSave = id => acc.A.some(a => a.id === id && a.kind === 'save'), put1 = acc.on ? cur.reduce((s, t) => s + (t.dir === 'move' ? (isSave(t.to) ? t.amt : 0) - (isSave(t.ac) ? t.amt : 0) : 0), 0) : 0;
  const savings = Math.max(0, C.savings - Math.max(0, put1)), held = coms.filter(c => !c.paid).reduce((s, c) => s + c.share, 0), rest = acc.on ? acc.money : T.inn + kept - T.spent, free = rest - held - savings;
  // Today's share: commitments were already set aside, and cash logged today may come out of an earlier withdrawal.
  // With real balances, a credit purchase is not out of the money yet: it comes with a later card payment.
  const own = acc.on ? cur.filter(t => t.card !== 'credit' && accOf(t, acc.A)?.kind !== 'credit') : cur, O = tally(own);
  const spentToday = Math.max(0, O.spent - tally(own.filter(t => t.ts < today)).spent - own.filter(t => used.has(t.id) && t.ts >= today).reduce((s, t) => s + mineOf(t), 0)) + acc.A.reduce((s, a) => s + (a.add && !a.later && a.dueNow >= 1 ? Math.max(0, a.add.L.filter(t => t.ts >= today && !used.has(t.id)).reduce((s, t) => s + (a.add.val(t) < 0 ? -t.amt : mineOf(t)), 0)) : 0), 0);
  const perDay = (free + spentToday) / left, safeToday = perDay - spentToday;
  return { l, asks, over, cur, T, start, end, late, at, left, today, sal, past: tally(past), pastL: past, coms, once, kept, held, rest, free, savings, acc, own, O, on: T.inn > 0 || acc.on, spentToday, perDay, safeToday, C, last: pd && !late ? plus(end, -1) : end };
}

/* ---------- tips from the pattern ---------- */
function tips(M) {
  const r = [], { T, past } = M, add = (w, k, h, p, warn) => r.push({ w, k, h, p, warn });
  if (!M.cur.length) return r;
  if (M.free < 0) add(100, 'bills', `الباقي مش مغطي اللي عليك بـ ${n0(-M.free)} جنيه`, `أول حاجة تتراجع هي الادخار، وبعدها أكبر بند ينفع يستنى للمرتب الجاي.`, 1);
  else if (T.inn && M.at > 2) {
    const daily = Math.max(0, M.O.spent - M.coms.filter(c => (c.once ? c.now : c.paid) && !(c.hit && !M.own.includes(c.hit))).reduce((s, c) => s + (c.hit ? c.hit.amt : c.amt), 0) - M.own.reduce((s, t) => s + (t.inst ? t.amt : 0), 0)) / (M.at + 1);
    if (daily > M.perDay * 1.1) add(95, 'bills', `بتصرف في اليوم حوالي ${n0(daily)}، والباقي يكفي ${n0(M.perDay)}`, `لو كمّلت بنفس المعدل، الفلوس المتاحة تخلص بعد حوالي ${days(Math.max(1, Math.floor(M.free / daily)))}، والمرتب بعد ${days(M.left)}.`, 1);
    else add(40, 'shield', 'ماشي كويس لحد المرتب الجاي', `معدلك ${n0(daily)} في اليوم، وده في حدود اللي متاح لك.`);
  }
  const one = c => M.once.filter(o => o.now && o.hit.cat === c).reduce((s, o) => s + o.hit.amt, 0);
  const ups = Object.keys(T.cats).filter(c => c in OUT && c !== 'other' && past.cats[c] && T.cats[c] - one(c) - past.cats[c] > Math.max(300, past.cats[c] * .2)).sort((a, b) => (T.cats[b] - past.cats[b]) - (T.cats[a] - past.cats[a]));
  if (ups[0]) { const c = ups[0], d = T.cats[c] - past.cats[c]; add(85, c, `${catName(c)} زاد ${n0(d)} جنيه عن الشهر اللي فات`, `وصل ${n0(T.cats[c])} لحد النهارده، وكان ${n0(past.cats[c])} في نفس اليوم.`, 1); }
  const by = {}; for (const t of M.cur) if (t.dir === 'out' && t.pay !== 'cash' && !t.plan && !t.inst && !t.sub && !['gam', 'bills', 'school', 'other', 'home'].includes(t.cat)) (by[t.name] ??= []).push(t.amt);
  const often = Object.entries(by).filter(e => e[1].length > 3).sort((a, b) => b[1].length - a[1].length)[0];
  if (often) { const s = often[1].reduce((a, b) => a + b, 0), avg = s / often[1].length; add(80, 'food', `${esc(often[0])}: ${often[1].length} مرات بـ ${n0(s)} جنيه`, `متوسط المرة ${n0(avg)}. مرتين أقل في الشهر يوفروا لك حوالي ${n0(avg * 2)}.`); }
  if (T.loose > 300) add(75, 'cash', `${n0(T.loose)} جنيه كاش مش معروف راحوا فين`, 'سجّل مصاريف الكاش من زرار +، حتى لو بشكل تقريبي. زي: "سباك 640".');
  const un = M.cur.filter(t => t.dir === 'out' && t.cat === 'other' && !t.inst); if (un.length) add(60, 'other', un.length === 1 ? 'حركة واحدة من غير تصنيف' : un.length === 2 ? 'حركتين من غير تصنيف' : `${un.length} حركات من غير تصنيف`, 'اختار لهم تصنيف مرة واحدة، والمرة الجاية نفس المكان هيتصنف لوحده.');
  if (T.cats.fees > 0) add(35, 'fees', `رسوم البنك الشهر ده ${n0(T.cats.fees)} جنيه`, 'اسأل البنك هي على إيه، وهل فيه حساب أو طريقة سحب من غيرها.');
  if (T.inn && M.at >= 5) { const w = tally(M.cur.filter(t => t.ts < plus(M.start, 5) && t.dir !== 'in')).spent, p = Math.round(w / T.spent * 100); if (p >= 35) add(50, 'salary', `${p}% من صرفك كان في أول 5 أيام بعد المرتب`, 'خلّي الالتزامات تتدفع الأول، وأجّل أي شراء كبير للأسبوع التاني.'); }
  return r.sort((a, b) => b.w - a.w);
}
const GEN = [
 ['salary', 'ادخر يوم ما المرتب ينزل', 'حوّل مبلغ الادخار في نفس اليوم. اللي بيستنى لآخر الشهر غالبًا بيبقى صفر.'],
 ['bills', 'ابدأ بقسمة 50 / 30 / 20', 'نص الدخل للأساسيات، و30% لاللي نفسك فيه، و20% ادخار أو سداد. لو الأساسيات أعلى عندك، ثبّت الادخار على رقم أصغر وزوّده بالراحة.'],
 ['school', 'قسّم مصاريف السنة على 12', 'المدارس والعيد ورمضان وترخيص العربية معروفين من بدري. اجمعهم، اقسمهم على 12، وشيل نصيب كل شهر.'],
 ['shield', 'احتياطي 3 شهور', 'هدفك مبلغ يغطي مصاريف 3 شهور أساسية، في حساب منفصل تقدر تسحب منه بسرعة.'],
 ['fees', 'سدّد كارت الائتمان كله', 'سداد الحد الأدنى بس بيحسب عليك فايدة على الباقي. وبلاش سحب كاش من الكارت، رسومه عالية.'],
 ['shop', 'استنى 24 ساعة', 'أي حاجة مش أساسية فوق مبلغ إنت تحدده، سيبها يوم وارجع لها. كتير منها مش هتشتريه.'],
 ['gam', 'الجمعية التزام وادخار مع بعض', 'حط قسطها في الالتزامات، وحدد من دلوقتي قبضها رايح لإيه قبل ما ييجي.'],
 ['home', 'اكتب الطلبات قبل ما تنزل', 'لستة قصيرة ومشوار واحد كبير في الأسبوع أوفر من مشاوير صغيرة كل يوم.']];

/* ---------- drawing ---------- */
let tab = 'home', q = '', chip = 'all', M;
const NAV = [['home', 'home', 'الرئيسية'], ['list', 'list', 'الحركات'], ['add'], ['sms', 'sms', 'رسالة البنك'], ['tips', 'tips', 'نصايح']];
const CHIPS = [['all', 'الكل'], ['out', 'صرف'], ['in', 'دخل'], ['cash', 'كاش'], ['other', 'محتاج تصنيف']];
const sign = t => t.fc && !t.amt ? `<span class="${t.dir === 'in' || t.dir === 'back' ? 'plus' : 'out'}">${esc(money(t.fa, t.fc))}</span>` : t.dir === 'in' || t.dir === 'back' || t.rb ? `<span class="plus num">${t.est ? '≈ ' + nf.format(t.amt) : '+' + nf2.format(t.amt)}</span>` : `<span class="num">${t.est ? '≈ ' + nf.format(t.amt) : nf2.format(t.amt)}</span>`;
const monthsN = n => n === 2 ? 'شهرين' : n > 2 && n < 11 ? `${n} شهور` : `${n} شهر`;
const row = t => `<button class="row${t.fc && (!t.amt || t.est) || t.plan || t.inst || t.sub || t.bill || t.owe || t.kind === 'out' && t.cat === 'other' ? ' w' : ''}" data-tx="${esc(t.id)}"><span class="ic">${ic(t.cat)}</span><span class="n">${esc(t.name || catName(t.cat))}<small>${t.rb ? 'فلوس رجعتلك' : esc(catName(t.cat))}${via(t) ? '، ' + esc(via(t)) : ''}${t.pay === 'cash' ? '، كاش' : ''}${t.dir === 'back' ? '، مرتجع' : ''}${t.kind === 'out' && t.cat === 'other' ? '، اختار راح في إيه' : ''}${t.fc ? t.amt ? '، ' + esc(money(t.fa, t.fc)) + (t.est ? '، تقدير' : '') : '، اكتب المبلغ بالجنيه' : ''}${t.plan ? `، متقسّطة على ${monthsN(t.plan.n)}` : ''}${t.inst ? `، قسط ${t.no} من ${t.inst.n}` : ''}${t.sub ? '، ' + esc(t.sub.join(' و')) : ''}${t.inc && t.inc !== t.name ? '، ' + esc(t.inc) : ''}${t.bill && t.bill !== t.name ? '، فاتورة ' + esc(t.bill) : ''}${t.owe ? `، نصيبك ${n0(mineOf(t))}${t.owe.left ? `، راجعلك ${n0(t.owe.left)}` : '، والباقي رجعلك'}` : ''}${t.auto ? '، اتسجل لوحده' : ''}</small></span><span class="a">${sign(t)}</span></button>`;
const byDay = l => { let h = '', d = 0; for (const t of l) { const x = day0(t.ts); if (x !== d) { d = x; h += `<p class="day"><span>${x === day0(now()) ? 'النهارده' : dLong.format(x)}</span></p>`; } h += row(t); } return h; };
const tipH = t => `<div class="tip${t.warn ? ' warn' : ''}"><span class="ic">${ic(t.k)}</span><div><h3>${t.h}</h3><p>${t.p}</p></div></div>`;

// The bank's own text for the same purchase in pounds, when it sends one after the dollar text.
const laterText = t => M.l.find(x => !x.fc && x.dir === 'out' && x.kind === 'buy' && x.bank === t.bank && x.card === t.card && samePlace(x.name, t.name) && x.ts >= t.ts && x.ts - t.ts < 10 * DAY && Math.abs(x.amt - t.amt) < t.amt * .12 && !(docs[idOf(t)]?.nope || []).includes(x.id));
const setAside = o => !M.sal.length ? 'هنحسب نصيبه أول ما تسجّل المرتب' : `شايلين له ${n0(o.share + o.saved)} لحد دلوقتي`;
const overRow = c => `<div class="row w"><span class="ic">${ic(c.cat)}</span><button class="n" data-com="${esc(c.id)}">${esc(c.name)}<small>خلصت، ${lastSay(c)}. مش بنشيل لها فلوس.</small></button><button class="pill" data-goon="${esc(c.id)}">رجّعها</button></div>`;
// How much of a card's payment came from new purchases, and which ones they are.
const addSay = a => { const g = a.add; if (!g?.L.length || a.dueNow < 1) return ''; const e = g.L.some(t => t.est), no = g.L.filter(t => t.fc && !t.amt).length; return (g.sum >= 1 ? `، منهم ${e ? '≈ ' : ''}${n0(g.sum)} مشتريات جديدة` : g.sum <= -1 ? `، بعد مرتجع ${n0(-g.sum)}` : '') + (no ? '، وفيه شراء بالدولار لسه من غير مبلغ' : ''); };
function addList(a) {
  const g = a?.add, w = a?.grow?.wait || []; if (!a || !(a.dueNow >= 1 && g?.L.length) && !w.length) return '';
  const L = a.dueNow >= 1 && g ? [...g.L].reverse() : [], base = Math.round((a.dueNow - g.sum) * 100) / 100, d = (x, y) => `<div class="k0"><span>${x}</span><span>${y}</span></div>`, v = t => t.fc && !t.amt ? esc(money(t.fa, t.fc)) : `${g.val(t) < 0 ? '− ' : ''}${t.est ? '≈ ' : ''}${n2(t.amt)}`;
  return (L.length ? `<p class="sub" style="margin:12px 0 0">الدفعة كانت ${n2(Math.max(0, base))}، وزاد عليها من الكريدت:</p><div class="sum">${L.slice(0, 8).map(t => d(`<bdi>${esc(t.name || catName(t.cat))}</bdi>، ${dShort.format(t.ts)}${g.val(t) < 0 ? '، مرتجع' : ''}`, v(t))).join('')}${L.length > 8 ? d(`و${n0(L.length - 8)} كمان`, n2(Math.abs(L.slice(8).reduce((s, t) => s + g.val(t), 0)))) : ''}</div>` : '') + w.map(t => `<p class="sub">${esc(t.name)} بـ ${n0(t.amt)} مش هنا، محسوب على سداد ${monthN.format(dayOf(a.holds.get(t.id) + '-01'))}.</p>`).join('');
}
const comRow = c => c.card ? `<div class="row w"><span class="ic">${ic('card')}</span><button class="n" data-acc="${esc(c.id)}">دفعة ${esc(c.name)}<small>${!c.miss ? c.card.with !== 'day' ? c.later ? `${n0(c.amt)} جنيه${c.card.rough ? ' مبدئي' : ''}${addSay(c.card)}، هتتخصم من المرتب الجاي${c.card.by1 ? `، آخر معاد ${dShort.format(c.card.by1)}` : ''}${c.card.again ? '. عدّلها لو الكشف اتغيّر' : ''}` : `${n0(c.amt)} جنيه${c.card.rough ? ' مبدئي' : ''}${addSay(c.card)}، من المرتب اللي نزل${c.card.by1 ? `، آخر معاد ${dShort.format(c.card.by1)}` : ''}` : `${c.due < day0(now()) ? 'كان معادها ' : ''}${dShort.format(c.due)}، ${n0(c.amt)} جنيه${addSay(c.card)}${c.later ? '، من المرتب الجاي' : ''}` : 'ناقص تكتب هتدفع كام'}</small></button>${c.miss ? `<button class="pill" data-acc="${esc(c.id)}">اكتبها</button>` : c.later || c.card.rough ? `<button class="pill" data-acc="${esc(c.id)}">تعديل</button>` : `<button class="pill" data-paycard="${esc(c.id)}">اتدفعت</button>`}</div>` : c.inst ? `<button class="row w" data-inst="${esc(c.id)}"><span class="ic">${ic(c.cat)}</span><span class="n">${esc(c.name)}<small>${dShort.format(c.due)}، قسط على الكريدت</small></span><span class="a">${n0(c.amt)}</span></button>` : c.once ? `<div class="row w"><span class="ic">${ic(c.cat)}</span><button class="n" data-once="${esc(c.id)}">${esc(c.name)}<small>${c.due < day0(now()) ? 'كان معاده ' : ''}${dShort.format(c.due)}، ${n0(c.amt)} جنيه${c.onCard ? '، على الكريدت، مش بينقص رقم اليوم' + (c.settle ? '. سدادها مع دفعة ' + monthN.format(dayOf(c.settle + '-01')) : '') : c.n > 1 ? '<br>' + setAside(c) : ''}</small></button>${c.onCard ? `<button class="pill" data-once="${esc(c.id)}">تعديل</button>` : `<button class="pill" data-pay="${esc(c.id)}">اتدفع</button>`}</div>`
  : c.vary ? `<div class="row w"><span class="ic">${ic(c.cat)}</span><button class="n" data-com="${esc(c.id)}">${esc(c.name)}<small>${billSay(c)}</small></button><button class="pill" data-com="${esc(c.id)}">${c.amt && !c.est ? 'اتدفعت' : 'اكتب المبلغ'}</button></div>`
  : c.lines ? `<button class="row w" data-com="${esc(c.id)}"><span class="ic">${ic(c.cat)}</span><span class="n">${esc(c.name)}<small>${c.due < day0(now()) ? 'كان معاده ' : 'الجاي '}${dShort.format(c.due)}: ${esc(c.L.filter(x => x.due === c.due).map(x => x.name).join(' و'))}${c.onCard ? `. على كريدت ${esc(c.bank)}، مش بينقص رقم اليوم` : ''}</small></span><span class="a">${n0(c.amt)}<small>كل شهر</small></span></button>`
  : c.onCard ? `<button class="row w" data-com="${esc(c.id)}"><span class="ic">${ic(c.cat)}</span><span class="n">${esc(c.name)}<small>${c.cur && c.amt ? `≈ ${n0(c.amt)} جنيه، ` : ''}${c.day ? `${dShort.format(c.due)}، ` : ''}على كريدت ${esc(c.bank)}، مش بينقص رقم اليوم${c.day ? '' : '. يومه هيتحدد من أول رسالة'}${c.who ? '. مع ' + esc(c.who[0]) : ''}${c.last ? '. ' + lastSay(c) : ''}</small></span><span class="a">${c.cur ? esc(money(c.fa, c.cur)) : n0(c.amt)}</span></button>`
  : c.cur ? `<div class="row w"><span class="ic">${ic(c.cat)}</span><button class="n" data-com="${esc(c.id)}">${esc(c.name)}<small>${esc(money(c.fa, c.cur))} كل شهر${c.amt ? `، ≈ ${n0(c.amt)} جنيه` : ''}${c.later ? '، من المرتب الجاي' : c.day ? '، ' + dShort.format(c.due) : ''}</small></button><button class="pill" data-pay="${esc(c.id)}">اتدفع</button></div>`
  : `<div class="row${APP ? ' w' : ''}"><span class="ic">${ic(c.cat)}</span>${APP ? `<button class="n" data-com="${esc(c.id)}">` : '<span class="n">'}${esc(c.name)}<small>${c.later ? `${n0(c.amt)} جنيه كل شهر، من المرتب الجاي` : `${dShort.format(c.due)}، ${n0(c.amt)} جنيه، كل شهر`}${c.who ? '. مع ' + esc(c.who[0]) : ''}${c.last ? `. ${lastSay(c)}` : ''}</small>${APP ? '</button>' : '</span>'}<button class="pill" data-pay="${esc(c.id)}">اتدفع</button></div>`;
function draw() {
  fresh(); M = model(); const real = mode() === 'real', { T } = M, empty = !M.cur.length && !M.l.length;
  $('tag').hidden = real;
  $('nav').innerHTML || ($('nav').innerHTML = NAV.map(([k, i, l]) => k === 'add' ? `<button class="add" id="add" aria-label="سجّل حركة" style="display:grid;place-items:center">${ic('add')}</button>` : `<button data-tab="${k}">${ic(i)}${l}</button>`).join(''), $('gear').innerHTML = ic('gear'));
  document.querySelectorAll('nav [data-tab]').forEach(b => b.dataset.tab === tab ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  for (const k of ['home', 'list', 'sms', 'tips']) $(k).hidden = tab !== k;
  $('hero').querySelectorAll('.in>div:not(.top)').forEach(e => { e.hidden = tab !== 'home'; });
  if (tab === 'home') {
    $('safe').textContent = M.on ? nf.format(Math.max(0, Math.floor(M.safeToday))) : '0';
    $('say').textContent = !M.on ? APP ? 'اكتب معاك كام دلوقتي عشان نحسب' : 'سجّل المرتب عشان نحسب' : M.safeToday >= 0 ? 'تقدر تصرف النهارده' : 'خلّصت نصيب النهارده';
    $('under').innerHTML = !M.on ? APP ? M.acc.A.length ? 'فاضل الحساب اللي بتصرف منه. ضيفه من "حساباتي" تحت.' : 'ضيف حساباتك من "حساباتي" تحت.' : 'دوس على + واختار "دخل".' : M.late ? 'معاد المرتب عدّى ولسه ما وصلش هنا. لو نزل، الصق رسالته في "رسالة البنك".' + (M.acc.on ? ' حاسبينها على أسبوع لحد ما ينزل.' : '') : M.acc.on && !M.sal.length ? `${M.spentToday > 0 ? `صرفت النهارده ${n0(M.spentToday)} من نصيب اليوم، ${n0(Math.max(0, M.perDay))}. ` : ''}${M.C.paylast ? `محسوبة على ${days(M.left)}، لحد ${dShort.format(M.last)}، آخر معاد للمرتب.` : `حاسبينها على ${days(M.left)}، لحد أول الشهر. أول ما المرتب يتسجل هنحسب على معاده.`}` : `${M.spentToday > 0 ? `صرفت النهارده ${n0(M.spentToday)} من نصيب اليوم، ${n0(Math.max(0, M.perDay))}. ` : ''}${M.C.paylast && APP ? `محسوبة على ${days(M.left)}، لحد ${dShort.format(M.last)}، آخر معاد للمرتب.` : `المرتب الجاي بعد ${days(M.left)}، حوالي ${dLong.format(M.end)}.`}`;
    const s = (a, b, key) => `<div${key === undefined ? '' : key ? ' class="k1"' : ' class="k0"'}><span>${a}</span><span>${b}</span></div>`, lastSal = M.sal[M.sal.length - 1];
    // Before the salary a missing card payment changes nothing here; after it, the figure is too high until it is typed.
    const gap = M.acc.on && M.sal.length ? M.acc.A.filter(a => a.miss) : [], rough = M.acc.on && M.sal.length ? M.acc.A.filter(a => a.rough) : [], nm = l => l.map(a => esc(a.name)).join(' و');
    if (gap.length + rough.length) $('under').innerHTML += `<br><b>${gap.length ? `ناقص ${gap.length === 1 ? 'دفعة' : gap.length === 2 ? 'دفعتين' : gap.length + ' دفعات'}: ${nm(gap)}. ` : ''}${rough.length ? `${rough.length === 1 ? 'دفعة مبدئية' : 'دفعات مبدئية'}: ${nm(rough)}. ` : ''}</b>الرقم ده ${gap.length ? 'أعلى من الحقيقي' : 'ممكن يكون أعلى من الحقيقي'} لحد ما ${gap.length + rough.length > 1 ? 'تكتبهم' : gap.length ? 'تكتبها' : 'تكتب النهائي'} في "لسه هيتدفع".`;
    $('sum').innerHTML = M.acc.on ? s('معاك في اللي بتصرف منه', n0(M.acc.money)) + s('شايلينه للي لسه هيتدفع', '− ' + n0(M.held)) + (M.savings >= 1 ? s('الادخار بتاعك', '− ' + n0(M.savings)) : '') + s(`المتاح على ${days(M.left)}`, n0(M.free), 1) + (v => v >= 1 ? s('محجوز من المرتب الجاي', n0(v), 0) : '')(M.coms.filter(c => c.later && !c.paid).reduce((v, c) => v + c.amt, 0)) : s(lastSal ? `دخلك من يوم المرتب، ${dShort.format(lastSal)}` : 'دخلك من أول الشهر', n0(T.inn)) + (M.kept >= 1 ? s('شايله من مرتبات فاتت', n0(M.kept)) : '') + s('صرفت لحد دلوقتي', '− ' + n0(T.spent)) + s('شايلينه للي لسه هيتدفع', '− ' + n0(M.held)) + s('الادخار بتاعك', '− ' + n0(M.savings)) + s(`المتاح على ${days(M.left)}`, n0(M.free));
    accDraw(s);
    const F = M.cur.filter(t => t.fc && t.dir !== 'move'), todo = F.filter(t => !t.amt), add = l => { const o = {}; for (const t of l) o[t.fc] = (o[t.fc] || 0) + (t.dir === 'in' || t.dir === 'back' ? -1 : 1) * t.fa; return Object.entries(o).filter(e => Math.abs(e[1]) > .004).map(([c, v]) => esc(money(Math.abs(v), c)) + (v < 0 ? ' داخلين' : '')).join(' و'); };
    const ES = F.filter(t => t.est), E1 = ES.filter(t => M.own.includes(t)), last = F.find(t => t.est);
    $('sumfx').innerHTML = (M.acc.on && (M.acc.A.some(a => a.kind === 'credit') || M.cur.some(t => t.card === 'credit')) ? (M.acc.A.some(a => a.addat) ? M.acc.A.some(a => a.addat && a.dueNow >= 1 && !a.later) ? 'اللي بتشتريه بالكريدت بيتزوّد لوحده على دفعة الكارت، فبينقص من المتاح ده. ' : 'اللي بتشتريه بالكريدت بيتزوّد لوحده على دفعة الكارت، وبيتخصم معاها من المرتب الجاي. ' : 'اللي بتشتريه بالكريدت مش بينقص الرقم ده. بيتزوّد على اللي عليك، وبيتخصم مع دفعته. ') : '') + (E1.length ? `فيه ${add(E1) || 'عمليات بعملة تانية'} محسوبين هنا بالتقدير، لحد ما البنك يخصمهم.` : todo.length && add(todo) ? `مش محسوب هنا: ${add(todo)}، لسه من غير مبلغ بالجنيه.` : '');
    getRates(); learnDay(); learnBills(); autoIn();
    $('fxsec').hidden = !F.length;
    if (F.length) {
      const f = d => add(F.filter(t => t.dir === d)).replace(/ داخلين/g, ''), out = add(F.filter(t => t.dir === 'out' || t.dir === 'cash'));
      $('fxh').textContent = F.every(t => t.fc === 'USD') ? 'بالدولار' : 'بعملة تانية';
      $('fxsum').innerHTML = (out ? s(`صرفت من ${dShort.format(M.start)}`, out) : '') + (f('back') ? s('رجعلك', f('back')) : '') + (f('in') ? s('دخلك', f('in')) : '');
      $('fxsum').innerHTML += APP && F.some(t => t.amt) ? s(ES.length ? 'بالجنيه، تقريبًا' : 'بالجنيه', (ES.length ? '≈ ' : '') + n0(F.reduce((v, t) => v + (t.dir === 'in' || t.dir === 'back' ? -t.amt : t.amt), 0))) : '';
      const r1 = last && rateAt(last.fc, last.ts);
      $('fxsay').textContent = ES.length && !todo.length ? `${r1 ? `التقدير على ${nf2.format(Math.round(r1.v * 100) / 100)} جنيه لل${CUR[last.fc] || last.fc}، وفوقها عمولة البنك.` : 'التقدير على آخر خصم حقيقي كتبته.'} لما تعرف الخصم الحقيقي، دوس على العملية واكتبه.` : todo.length ? 'اللي من غير مبلغ بالجنيه مش داخل في أرقامك فوق. دوس عليه واكتب اتخصم بكام.' : 'كلهم محسوبين بالجنيه في أرقامك فوق.';
      const pair = ES.map(t => ({ t, x: laterText(t) })).find(p => p.x);
      $('fxl').innerHTML = [...todo, ...ES, ...F.filter(t => t.amt && !t.est)].slice(0, 6).map(row).join('') + (pair ? `<div class="got"><p>البنك بعت خصم ${n2(pair.x.amt)} جنيه لـ ${esc(pair.x.name)}. ده خصم الـ ${esc(money(pair.t.fa, pair.t.fc))}؟</p><button class="go" data-same="${esc(pair.t.id)}" data-x="${esc(pair.x.id)}">أيوه، خليهم عملية واحدة</button><button class="alt" data-notsame="${esc(pair.t.id)}" data-x="${esc(pair.x.id)}">لأ، دي عملية تانية</button></div>` : '') + (APP && todo.length ? `<button class="alt" data-setrate="${esc(todo[0].fc)}">اكتب سعر ال${esc(CUR[todo[0].fc] || todo[0].fc)} ونحسبهم بالتقدير</button>` : '');
    }
    const cards = {}; for (const t of M.cur) if (t.card && !t.plan && ['out', 'back', 'cash'].includes(t.dir)) { const c = cards[via(t)] ??= { n: 0, e: 0, f: [], x: [], card: t.card }; c.n++; if (t.fc && t.amt) c.x.push(t); if (t.fc && !t.amt) c.f.push(t); else c.e += t.dir === 'back' ? -t.amt : t.amt; }
    const paid = {}; for (const t of M.cur) if (t.kind === 'cardpay' && t.bank) paid['كريدت ' + t.bank] = (paid['كريدت ' + t.bank] || 0) + t.amt;
    const ck = Object.keys(cards).sort((x, y) => (cards[x].card > cards[y].card) - (cards[x].card < cards[y].card) || cards[y].e - cards[x].e), owe = ck.filter(k => cards[k].card === 'credit');
    $('cardsec').hidden = !ck.length;
    $('cardsay').textContent = `من ${dShort.format(M.start)}. ${owe.length ? `الكريدت محسوب مصروف من يوم الشراء${PL.some(p => !p.look) ? '، والمتقسّط بقسط الشهر بس' : ''}، ولما تسدّده السداد مش بيتحسب تاني.` : 'الديبت بيتخصم من حسابك على طول.'}`;
    $('cards').innerHTML = ck.map(k => { const c = cards[k], x = add(c.f); return `<button class="row w" data-bank="${esc(k)}"><span class="ic">${ic('card')}</span><span class="n">${esc(k)}<small>${c.card === 'debit' ? 'اتخصم من حسابك' : 'هتسدّده للبنك'}${x ? '، ومعاهم ' + x : ''}${APP && c.x.length && add(c.x) ? '، منهم ' + add(c.x) + (c.x.some(t => t.est) ? ' بالتقدير' : '') : ''}${paid[k] ? '، سدّدت ' + n0(paid[k]) : ''}</small></span><span class="a">${n0(c.e)}</span></button>`; }).join('')
      + (owe.length > 1 ? `<div class="sum" style="margin:0">${s('كل الكريدت', n0(owe.reduce((v, k) => v + cards[k].e, 0)))}</div>` : '');
    const cs = Object.entries(T.cats).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]), max = Math.max(1, ...cs.map(e => Math.max(e[1], M.past.cats[e[0]] || 0)));
    $('ckey').hidden = !M.pastL.length;
    $('cats').innerHTML = cs.map(([c, v]) => { const p = M.past.cats[c] || 0; return `<button class="bar" data-cat="${c}"><span class="ic">${ic(c)}</span><span>${c === 'cash' ? 'كاش مش متسجل' : catName(c)}</span><span class="a">${n0(v)}</span><span class="track"><i style="width:${v / max * 100}%"></i>${p > 0 ? `<b style="inset-inline-start:calc(${p / max * 100}% - 3px)" title="الشهر اللي فات ${nf.format(p)}"></b>` : ''}</span></button>`; }).join('') || '<p class="none">أول مصروف تسجله هيظهر هنا.</p>';
    $('tip1').innerHTML = tips(M).slice(0, 2).map(tipH).join('') || '<p class="none">النصايح بتظهر بعد أول كام حركة.</p>';
    const open = M.coms.filter(c => !c.paid), took = M.once.filter(o => o.now && o.auto);
    const nor = APP && rateBad && open.find(c => c.cur && !c.amt);
    $('coms').innerHTML = (nor ? `<button class="alt" data-setrate="${esc(nor.cur)}">اكتب سعر ال${esc(CUR[nor.cur] || nor.cur)} عشان نحسب "${esc(nor.name)}"</button>` : '') + M.acc.A.filter(a => a.miss).map(a => comRow({ card: a, id: a.id, name: a.name, miss: 1 })).join('') + M.asks.slice(0, 1).map(a => { const fm = a.X.find(c => c.fam); return { t: a.t, X: fm ? [{ id: fm.id, name: fm.fam, fm: 1 }, ...a.X.filter(c => !c.fam)] : a.X }; }).map(a => `<div class="got"><p>${esc(a.t.name)}، ${n2(a.t.amt)} جنيه يوم ${dShort.format(a.t.ts)}. ${a.X.length > 1 ? 'دي فاتورة إيه؟' : a.X[0].fm ? `فيها فواتير ${esc(a.X[0].name)}؟` : `دي فاتورة ${esc(a.X[0].name)}؟`}</p>${a.X.map(c => `<button class="${a.X.length > 1 ? 'alt' : 'go'}" data-tie="${esc(c.id)}" data-x="${esc(a.t.id)}">${a.X.length > 1 ? (c.fm ? 'فواتير ' : '') + esc(c.name) : 'أيوه'}</button>`).join('')}<button class="alt" data-tie="no" data-x="${esc(a.t.id)}">${a.X.length > 1 ? 'ولا واحدة' : 'لأ'}</button></div>`).join('') + open.map(comRow).join('') + M.over.filter(c => ym(plus(dayOf(c.last + '-01'), 45)) >= ym(now())).map(overRow).join('') + took.map(o => `<div class="row w"><span class="ic">${ic(o.cat)}</span><span class="n">${esc(o.name)}<small>اتدفع، من حركة "${esc(o.hit.name)}" يوم ${dShort.format(o.hit.ts)}</small></span><button class="pill" data-not="${esc(o.id)}">مش هي</button></div>`).join('')
      || `<p class="none">${M.coms.length ? 'كل اللي عليك اتدفع.' : 'أي حاجة هتدفعها بعدين أو كل شهر، ضيفها هنا وهنشيل فلوسها من الأول.'}</p>`;
    $('last').innerHTML = M.l.slice(0, 5).map(row).join('') || '<p class="none">مفيش حركات لسه. دوس على + وسجّل أول واحدة.</p>';
    $('incsec').hidden = !INC.length && !OWE.on.length && !OWE.ask; $('incs').innerHTML = oweAsk() + OWE.on.map(oweRow).join('') + INC.map(incRow).join('');
    const cr = APP && (PL.length || M.acc.A.some(a => a.kind === 'credit') || M.l.some(t => t.card === 'credit')); $('instsec').hidden = !cr;
    $('goal').innerHTML = cr ? goalView() : '';
    if (cr) $('insts').innerHTML = (instCards() + PL.filter(p => !p.look).map(p => `<button class="row w" data-inst="${esc(p.id)}"><span class="ic">${ic(p.cat)}</span><span class="n">${esc(p.name)}<small>${p.next.length ? `${p.t ? `اتخصم ${p.done} من ${p.n}` : `فاضل ${p.next.length}`}، الجاي ${dShort.format(p.next[0].due)}` : 'خلص'}</small></span><span class="a">${n0(p.mon)}<small>كل شهر</small></span></button>`).join('')) || '<p class="sub">قسّطت عملية؟ دوس عليها في الحركات واختار "قسّطتها". ولو عندك قسط شغال من قبل كده، ضيفه من هنا.</p>';
    chart();
  }
  if (tab === 'list') {
    $('chips').innerHTML = (chip.startsWith('bank:') ? `<button class="pill" data-chip="all" aria-pressed="true">${chip.slice(5)} ×</button>` : NAME[chip] && chip !== 'other' && chip !== 'cash' ? `<button class="pill" data-chip="all" aria-pressed="true">${catName(chip)} ×</button>` : '') + [...CHIPS, ...(M.l.some(t => t.fc) ? [['fx', 'عملة تانية']] : [])].map(([k, l]) => `<button class="pill" data-chip="${k}" aria-pressed="${chip === k}">${l}</button>`).join('');
    const k = Reader.clean(q).toLowerCase();
    const l = M.l.filter(t => (chip === 'all' || (chip === 'out' ? t.dir === 'out' : chip === 'in' ? t.dir === 'in' || t.dir === 'back' : chip === 'cash' ? t.dir === 'cash' || t.pay === 'cash' : chip === 'fx' ? !!t.fc : chip.startsWith('bank:') ? via(t) === chip.slice(5) : t.cat === chip)) && (!k || Reader.clean(t.name + ' ' + catName(t.cat) + ' ' + via(t) + ' ' + t.amt + (t.fc ? ' ' + money(t.fa, t.fc) : '')).toLowerCase().includes(k)));
    $('rows').innerHTML = byDay(l.slice(0, 250)) || '<p class="none">مفيش حركات بالاختيار ده.</p>';
  }
  if (tab === 'tips') { $('mine').innerHTML = tips(M).map(tipH).join('') || '<p class="none">النصايح بتظهر بعد أول كام حركة.</p>'; $('gen').innerHTML = GEN.filter(g => !(M.acc.A.some(a => a.kind === 'credit') && g[0] === 'fees')).map(([k, h, p]) => tipH({ k, h, p })).join(''); }
  if (tab === 'sms') { if (!$('samples').innerHTML) smsInit(); live(); }
  if (real && !watching && ready && bankState === 'off') connect();
}

const accIc = a => a.kind === 'save' ? 'save' : a.kind === 'credit' ? 'card' : a.on === 'cash' ? 'cash' : 'bank';
function accDraw(s) {
  const { A, on, money, saved, owed } = M.acc, c = !APP && mode() === 'real' && setup?.c; $('accsec').hidden = !APP && !c;
  $('cardtip').hidden = true;
  if (!APP) { if (c) { $('acch').textContent = 'مصاريفي بقى أبلكيشن لوحده'; $('addacc').hidden = true; $('accsum').innerHTML = ''; $('accs').innerHTML = '<p class="sub">الرمز ده بيربط الأبلكيشن بحركاتك. الصقه في الأبلكيشن بس، وماتبعتوش لحد. وبعد ما تربطه، سجّل هناك مش هنا.</p><button class="go" id="copycode">انسخ رمز الربط</button>'; } return; }
  $('addacc').hidden = !A.length;
  $('accs').innerHTML = A.map(a => `<button class="row w" data-acc="${esc(a.id)}"><span class="ic">${ic(accIc(a))}</span><span class="n">${esc(a.name)}<small>${a.kind === 'credit' ? a.dueNow >= 1 ? `هتدفع ${n0(a.dueNow)}${a.rough ? ' مبدئي' : ''} ${a.with !== 'day' ? a.later ? 'مع المرتب الجاي' : 'من المرتب اللي نزل' : (a.payday < day0(now()) ? 'وكان معادها ' : 'يوم ') + dShort.format(a.payday)}${addSay(a)}` : a.miss ? 'ناقص: هتدفع كام' : a.pay || a.done ? 'دفعتها خلصت' : 'مش عليك حاجة' : a.kind === 'spend' ? '' : AK[a.kind] + '، '}${a.kind === 'credit' ? '' : `${a.by === 'bank' ? 'من رسالة البنك' : 'كتبته'} ${day0(a.from) === day0(now()) ? 'النهارده' : 'يوم ' + dShort.format(a.from)}`}${a.kind === 'credit' ? '' : ''}${a.fut >= 1 ? `. في الإجمالي ${PL.some(p => p.look && p.on === a.on) ? 'حوالي ' : ''}${n0(a.fut)} أقساط جاية` : ''}${a.est >= 1 ? `، ومنهم ≈ ${n0(a.est)} تقدير` : ''}${a.by1 ? `. آخر معاد للسداد ${dShort.format(a.by1)}` : ''}${a.kind === 'credit' && a.lim ? `. المتاح فيه ≈ ${n0(Math.max(0, a.lim + a.now))} من ${n0(a.lim)}` : ''}</small></span><span class="a">${n0(a.kind === 'credit' ? Math.max(0, -a.now) : a.now)}</span></button>`).join('')
    || '<p class="sub" style="font-size:15px">اكتب معاك كام في كل حساب مرة واحدة، والتطبيق يكمّل من رسايل البنك واللي بتسجله.</p><button class="go" data-newacc="spend">ضيف حساب بتصرف منه</button><div class="two"><button class="alt" data-newacc="save">مدخرات</button><button class="alt" data-newacc="credit">كريدت عليك</button></div>';
  const two = A.filter(a => a.kind === 'credit' && a.dday && a.close).map(a => ({ a, d: dueOf(a, now()) })).sort((x, y) => y.d - x.d);
  $('cardtip').hidden = two.length < 2; if (two.length > 1) $('cardtip').textContent = `النهارده ${two[0].a.name} عليه أطول وقت للسداد: لحد ${dShort.format(two[0].d)}، من غير فوايد لو سدّدت الكشف كله.${two.some(x => x.a.closex) ? ' أيام قفل الكشف تقريبية.' : ''}`;
  const k = x => A.some(a => a.kind === x), free = A.some(a => a.kind === 'spend' && !a.on), seen = {};
  if (!free) for (const t of M.l) if (t.bal !== undefined && t.card === 'debit' && !A.some(a => a.kind === 'spend' && a.on === (t.bank || ''))) seen[t.bank || ''] ??= t;
  $('accs').innerHTML += Object.values(seen).map(t => `<div class="got"><p>رسالة الديبت بتقول إن في ${esc(onName('spend', t.bank || ''))} ${n2(t.bal)} جنيه.</p><button class="go" data-mkbal="${esc(t.id)}">ضيفه في اللي بصرف منه</button></div>`).join('') + (A.length && !on && !Object.keys(seen).length ? '<button class="go" data-newacc="spend">ضيف الحساب اللي بتصرف منه</button>' : '');
  const nocr = BANKS.find(b => M.l.some(t => t.card === 'credit' && t.bank === b && !t.inst) && !A.some(a => a.kind === 'credit' && a.on === b));
  if (nocr && A.length) $('accs').innerHTML += `<div class="got"><p>فيه مشتريات على كريدت ${nocr}، ولسه ماكتبتش عليك كام.</p><button class="go" data-newacc="credit" data-on="${nocr}">اكتب اللي عليك</button></div>`;
  $('accsum').innerHTML = (on ? s('تقدر تصرف منهم', n0(money), 1) : '') + (k('save') ? s('مدخراتك، بعيد عن الصرف', n0(saved), 0) : '') + (k('credit') ? s('إجمالي الكريدت، للعلم بس', n0(owed), 0) : '');
}

/* the money left, from salary (right) to salary (left) */
let pts = [], geo;
function chart() {
  const s = $('chart'), W = s.clientWidth, H = s.clientHeight; if (!W) return;
  const span = Math.max(1, diff(M.start, M.end)), t = 34, b = H - 26, x = d => W - 8 - d / span * (W - 16);
  pts = []; const d0 = M.acc.on ? Math.min(M.at, Math.max(0, diff(M.start, Math.min(...M.acc.A.map(a => a.made))))) : 0; // real balances are known from the day they were typed
  if (M.acc.on) for (let d = 0; d <= M.at; d++) pts.push(d < d0 ? 0 : M.cur.reduce((v, t) => t.ts < plus(M.start, d + 1) ? v : moves(t, M.acc.A).reduce((v, [a, n]) => a.kind === 'spend' ? v - n : v, v), M.rest));
  else for (let d = 0; d <= M.at; d++) { const c = tally(M.cur.filter(k => k.ts < plus(M.start, d + 1))); pts.push(c.inn - c.spent + M.once.filter(o => o.now && o.hit.ts < plus(M.start, d + 1)).reduce((s, o) => s + o.saved, 0)); }
  const max = Math.max(1, ...pts), y = v => b - Math.max(0, v) / max * (b - t);
  const step = pts.map((v, i) => i < d0 ? '' : i > d0 ? `H${x(i)}V${y(v)}` : `M${x(i)} ${b}V${y(v)}`).join('');
  let v = M.rest, f = `M${x(M.at)} ${y(v)}`, dots = '';
  const open = M.coms.filter(c => !c.paid && !c.later && !c.onCard);
  for (let d = M.at + 1; d <= span; d++) { v -= Math.max(0, M.perDay); f += `L${x(d)} ${y(v)}`; for (const c of open) if (Math.max(M.at + 1, diff(M.start, c.due)) === d) { v -= c.share; f += `V${y(v)}`; dots += `<circle cx="${x(d)}" cy="${y(v)}" r="5" fill="var(--hero)" stroke="#fff" stroke-width="2.500"/>`; } }
  geo = { d0, x, y, span, W, t, b };
  const tx = x(M.at), side = tx > 130, nx = side ? tx - 13 : Math.max(62, tx);
  s.setAttribute('viewBox', `0 0 ${W} ${H}`);
  s.innerHTML = `<path d="M8 ${b}H${W - 8}" stroke="#fff" opacity=".35"/><path d="${step}V${b}Z" fill="#fff" opacity=".14"/><path d="${step}" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>${T0() ? `<path d="${f}" fill="none" stroke="#fff" stroke-width="2.500" stroke-dasharray="2 6" stroke-linecap="round"/>${dots}` : ''}<path d="M${tx} ${y(M.rest)}V${b}" stroke="#ffc43d" stroke-width="2"/><circle cx="${tx}" cy="${y(M.rest)}" r="8" fill="#ffc43d" stroke="var(--hero)" stroke-width="3"/>${APP && !T0() ? '' : `<text x="${nx}" y="${Math.max(16, y(M.rest) - 17)}" text-anchor="${side ? 'start' : 'middle'}" font-weight="700" stroke="var(--hero)" stroke-width="4" paint-order="stroke" stroke-linejoin="round">باقي ${nf.format(M.rest)}</text>`}<text x="${W - 8}" y="${H - 6}" text-anchor="start">${M.sal.length ? 'المرتب ' : ''}${dShort.format(M.start)}</text><text x="8" y="${H - 6}" text-anchor="end">${dShort.format(M.last)}</text>${tx > 110 && tx < W - 130 ? `<text x="${tx}" y="${H - 6}" text-anchor="middle">النهارده</text>` : ''}<g id="hair"></g>`;
}
const T0 = () => M.on;
function hover(e) {
  if (!geo) return; const r = $('chart').getBoundingClientRect(), px = e.clientX - r.left, d = Math.max(geo.d0, Math.min(M.at, Math.round((geo.W - 8 - px) / (geo.W - 16) * geo.span)));
  $('hair').innerHTML = `<path d="M${geo.x(d)} ${geo.t}V${geo.b}" stroke="#fff" opacity=".6"/><circle cx="${geo.x(d)}" cy="${geo.y(pts[d])}" r="5" fill="#fff"/>`;
  $('read').innerHTML = `${dLong.format(plus(M.start, d))}: كان باقي ${n0(pts[d])} جنيه`;
}
$('chart').addEventListener('pointermove', hover); $('chart').addEventListener('pointerdown', hover);
$('chart').addEventListener('pointerleave', () => { $('hair').innerHTML = ''; $('read').textContent = ''; });
const roChart = new ResizeObserver(() => tab === 'home' && M && chart()); roChart.observe($('chart'));

/* ---------- toast ---------- */
let tt; function toast(msg, undo) { const t = $('toast'); clearTimeout(tt); t.innerHTML = `<span>${esc(msg)}</span>`; if (undo) { const b = document.createElement('button'); b.textContent = 'تراجع'; b.onclick = () => { t.hidden = true; undo(); }; t.append(b); } t.hidden = false; tt = setTimeout(() => { t.hidden = true; }, 6500); }

/* ---------- add or edit ---------- */
let E = null; const dlg = $('dlg');
const iso = t => { const d = new Date(t); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const catsFor = d => d === 'in' ? Object.keys(IN) : [...Object.keys(OUT).filter(c => c !== 'other'), 'move', 'other'];
function sheet(t) {
  E = t ? { ...t, old: t } : { dir: 'out', pay: 'cash', cat: '', name: '', amt: '', ts: null };
  const isCash = E.dir === 'cash', same = t?.fc && M.l.find(x => x.fc === t.fc && x.amt && x.id !== t.id), old1 = same ? same.amt / same.fa : 0;
  $('sheet').innerHTML = `<div class="head"><h2>${t ? 'تعديل الحركة' : 'حركة جديدة'}</h2><button data-close>إقفال</button></div>
  ${t ? '' : `<label for="fast">اكتبها أو قولها من مايك الكيبورد</label><input id="fast" placeholder="مثلًا: بنزين 500" autocomplete="off" enterkeyhint="done">`}
  <label for="amt">${E.est ? 'اتخصمت بكام جنيه فعلًا' : 'المبلغ بالجنيه'}</label><input id="amt" class="amt num" inputmode="decimal" placeholder="${E.est ? '≈ ' + nf.format(E.amt) : 0}" autocomplete="off" value="${esc(E.est ? '' : E.amt || '')}">${E.est ? '<p class="sub" style="text-align:center">لو سبتها فاضية، هنفضل على التقدير.</p>' : ''}${E.fc ? `<p class="sub" style="text-align:center">في رسالة البنك: ${esc(money(E.fa, E.fc))}</p>${old1 ? `<button class="alt" id="rate" data-v="${Math.round(E.fa * old1)}">بسعر آخر مرة: حوالي ${nf.format(E.fa * old1)} جنيه</button>` : ''}` : ''}
  ${E.rb ? '' : isCash ? '<p class="sub">سحب الكاش بيتحسب مصروف لحد ما تسجّل راح في إيه.</p>' : `<div class="seg" id="seg"></div><p style="margin:14px 0 8px" class="sub">راحت في إيه</p><div class="grid" id="grid"></div><div id="accp"></div>`}
  <div class="two"><div><label for="nm">المكان أو ملاحظة</label><input id="nm" value="${esc(E.name)}" maxlength="40" autocomplete="off"></div><div><label for="dt">اليوم، لو مش النهارده</label><input id="dt" type="date" max="${iso(now())}" value="${E.ts ? iso(E.ts) : ''}"></div></div>
  <button class="go" id="save">${t ? 'احفظ التعديل' : 'سجّل'}</button>${t && canSplit(t) ? `<button class="alt" id="toinst">${t.plan ? 'عدّل التقسيط' : 'قسّطتها'}</button>` : ''}${t && t.dir === 'out' && t.amt && !t.fc && !t.inst && !t.plan && !t.sub ? `<button class="alt" data-mine="${esc(t.id)}">${typeof t.mine === 'number' ? 'عدّل نصيبك منها' : 'جزء منها راجعلي'}</button>` : ''}${t?.rb ? `<button class="alt" data-rb="0" data-x="${esc(t.id)}">دي مش فلوس راجعة</button>` : ''}${t?.bill ? `<button class="alt" data-tie="no" data-x="${esc(t.id)}">دي مش فاتورة ${esc(t.bill)}</button>` : ''}${t ? '<button class="alt red" id="del">امسح الحركة</button>' : ''}`;
  parts(); dlg.showModal(); if (!t) $('fast').focus();
}
function parts() {
  if (!$('seg')) return;
  const segs = E.old ? [] : [['out|cash', 'صرف كاش'], ['out|card', 'صرف بالكارت'], ['in|card', 'دخل'], ['later', 'هيتدفع بعدين']];
  $('seg').innerHTML = segs.map(([k, l]) => `<button class="pill" data-seg="${k}" aria-pressed="${E.dir + '|' + (E.dir === 'in' ? 'card' : E.pay) === k}">${l}</button>`).join('');
  $('grid').innerHTML = catsFor(E.dir === 'in' ? 'in' : 'out').map(c => `<button data-pick="${c}" aria-pressed="${E.cat === c}">${ic(c)}${catName(c)}</button>`).join('');
  const A = M.acc.A, src = accOf(E, A), inn = E.dir === 'in' || E.dir === 'back' || E.kind === 'in', S = A.filter(a => a.kind !== 'save' && a.on !== 'cash' || a.id === E.ac || E.cat === 'move'), pills = (k, l, on) => `<div class="strip" style="padding-block:4px">${l.map(a => `<button class="pill" data-${k}="${esc(a.id)}" aria-pressed="${a.id === on}">${esc(a.name)}</button>`).join('')}</div>`;
  $('accp').innerHTML = !A.length || E.kind === 'cardpay' ? '' : (E.pay !== 'cash' && S.length > 1 ? `<p class="sub" style="margin-top:14px">${inn ? 'في حساب' : 'من حساب'}</p>` + pills('ac', S, src?.id) : '')
    + (E.cat === 'move' && !inn && A.length > 1 ? '<p class="sub" style="margin-top:14px">راحت لحساب</p>' + pills('to', A.filter(a => a.id !== src?.id), E.to) : '');
}
const num = s => { const v = parseFloat(Reader.clean(s).replace(/,/g, '')); return v > 0 && v < 1e9 ? Math.round(v * 100) / 100 : 0; };
function saveSheet() {
  const amt = num($('amt').value), name = $('nm').value.trim(), dv = $('dt').value;
  if (!amt && !E.old?.est) { $('amt').focus(); return toast('اكتب المبلغ الأول.'); }
  const at = old => { if (!dv) return old || now(); if (old && iso(old) === dv) return old; const [y, m, d] = dv.split('-').map(Number), x = new Date(); x.setFullYear(y, m - 1, d); return x.getTime(); };
  if (!E.old) {
    const cat = E.cat || (E.dir === 'in' ? 'income' : 'other');
    addTx({ ts: at(), amt, name: name || catName(cat), cat, dir: cat === 'move' ? 'move' : E.dir, pay: E.dir === 'in' ? 'card' : E.pay, src: 'man', ...(E.ac ? { ac: E.ac } : {}), ...(cat === 'move' && E.to ? { to: E.to } : {}) }); dlg.close(); return;
  }
  const o = E.old, ch = { amt, name: name || o.name, ts: at(o.ts), cat: E.cat, dir: E.cat === 'move' ? 'move' : o.dir === 'move' ? 'out' : o.dir, ...(E.ac ? { ac: E.ac } : {}), ...(E.cat === 'move' && E.to ? { to: E.to } : o.to ? { to: '' } : {}) };
  if (o.rb) ch.rb = o.rb; if (ch.ts === o.ts) delete ch.ts; if (!amt) delete ch.amt;
  const recat = E.cat !== o.cat, k = Reader.key(ch.name), prev = docs[idOf(o)], pc = docs['cfg-' + mode()], m = mode();
  put(idOf(o), old => over(o) ? { ...(old || {}), ...ch } : { ...old, ...ch });
  if (recat && k && !['سحب كاش', 'تحويل', 'مشتريات'].includes(ch.name)) setCfg(c => ({ rules: { ...c.rules, [k]: E.cat }, ...(E.cat === 'move' && E.to ? { tos: { ...(c.tos || {}), [k]: E.to } } : {}) }));
  dlg.close();
  toast(recat ? `تمام، "${ch.name}" هيتسجل "${catName(E.cat)}" من هنا ورايح.` : 'اتعدلت.', () => { put(idOf(o), () => prev || null); if (recat) put('cfg-' + m, () => pc || null); });
}
const over = t => t.id[0] === 's' || t.id.startsWith('b-'), idOf = t => over(t) ? 'o-' + t.id : t.id;
function addTx(t, quiet) {
  const id = 't-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), m = mode(), r = cfg().rules[Reader.key(t.name)];
  if (r && t.src === 'sms' && sameSide(r, t.dir)) t.cat = r;
  put(id, () => ({ ...t, m })); if (!quiet) toast(`اتسجلت ${t.amt ? nf2.format(t.amt) + ' جنيه' : money(t.fa, t.fc)}، ${catName(t.cat)}.`, () => put(id, () => null)); return id;
}

/* ---------- something to pay later: once, or every month ---------- */
let L = null;
const times = n => n === 2 ? 'مرتين' : n <= 10 ? `${n} مرات` : `${n} مرة`;
const dayOf = v => { const [y, m, d] = v.split('-').map(Number); return new Date(y, m - 1, d).getTime(); };
function plan(o, pre) {
  const c = pre?.com; L = { old: o || null, kind: 'once', cat: '', cur: 'EGP', from: '', ...(o ? { cat: o.cat, from: o.onCard ? 'credit|' : '' } : c ? { kind: 'month', cat: c.cat, maybe: !!c.maybe, cur: c.cur || 'EGP', from: c.card ? c.card + '|' + (c.bank || '') : '', com: c, amt: c.cur ? c.fa : c.amt, name: c.name } : pre || {}) };
  $('sheet').innerHTML = `<div class="head"><h2>${o ? 'تعديل مصروف جاي' : c ? 'تعديل التزام شهري' : 'مصروف جاي'}</h2><button data-close>إقفال</button></div>
  <label for="pa" id="pal">المبلغ بالجنيه</label><input id="pa" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off" value="${esc(o ? o.amt : L.amt || '')}">
  <div class="seg" id="pcur" style="grid-template-columns:repeat(3,1fr);margin-bottom:12px"></div><div class="seg" id="pk"></div>
  <div class="two"><div><label for="pn">الاسم</label><input id="pn" maxlength="40" autocomplete="off" placeholder="مثلًا: كورس" value="${esc(o ? o.name : L.name || '')}"></div>
  <div id="pdw"><label for="pd">معاد الدفع</label><input id="pd" type="date" ${o ? '' : `min="${iso(now())}"`} value="${o ? iso(o.due) : ''}"></div><div id="pmw"><label for="pm">يوم كام في الشهر</label><input id="pm" inputmode="numeric" placeholder="1 لـ 31" value="${c?.day || ''}"></div></div>
  <div id="pfw"><p style="margin:14px 0 0" class="sub">بيتدفع منين</p><div class="strip" id="pfrom" style="padding-block:8px"></div></div>
  <div id="plw"><label for="pl">آخر شهر، لو ليه نهاية</label><input id="pl" type="month" value="${c?.last || ''}"><div class="seg" id="pmay" style="grid-template-columns:1fr 1fr;margin-top:8px"></div></div>
  <p class="sub" id="how" aria-live="polite" style="margin-top:14px;font-size:15px"></p>
  <p style="margin:14px 0 8px" class="sub">هيروح في إيه</p><div class="grid" id="grid"></div>
  <button class="go" id="plango">${o || c ? 'احفظ التعديل' : 'ضيفه'}</button>${c ? `<button class="alt red" data-rmc="${esc(c.id)}" data-shut="1">امسحه</button>` : ''}${o ? '<div class="two"><button class="alt" data-paid="card">اتدفع بالكارت</button><button class="alt" data-paid="cash">اتدفع كاش</button></div><button class="alt red" id="planrm">امسحه</button>' : ''}`;
  planParts(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function planParts() {
  const mon = APP && L.kind === 'month', one = APP && L.kind === 'once', opts = one ? [['', 'من حسابي'], ['credit|', 'كريدت']] : [['', 'من حسابي'], ...M.acc.A.filter(a => a.kind === 'credit').map(a => ['credit|' + a.on, a.name])]; const pc = $('sheet').querySelector('[data-paid=card]'); if (pc) pc.hidden = one && !!L.from;
  if (one && L.from) L.from = 'credit|'; else if (mon && L.from === 'credit|' && !L.com) L.from = ''; else if (L.from && !opts.some(o => o[0] === L.from)) opts.push([L.from, L.from.split('|').map(x => CARD[x] || x).join(' ')]);
  $('pcur').hidden = !mon; $('pfw').hidden = !mon && !one || opts.length < 2; $('plw').hidden = !mon; $('pmay').hidden = !$('pl').value; $('pmay').innerHTML = [[0, 'أكيد'], [1, 'غالبًا']].map(([k, l]) => `<button class="pill" data-pmay="${k}" aria-pressed="${+!!L.maybe === k}">${l}</button>`).join(''); $('pal').textContent = mon && L.cur !== 'EGP' ? 'المبلغ بال' + CUR[L.cur] : 'المبلغ بالجنيه'; $('pm').placeholder = mon && L.from.startsWith('credit') ? 'لو مش عارفه سيبه' : '1 لـ 31';
  $('pcur').innerHTML = [['EGP', 'جنيه'], ['USD', 'دولار'], ['EUR', 'يورو']].map(([k, l]) => `<button class="pill" data-pcur="${k}" aria-pressed="${L.cur === k}">${l}</button>`).join('');
  $('pfrom').innerHTML = opts.map(([k, l]) => `<button class="pill" data-pfrom="${esc(k)}" aria-pressed="${L.from === k}">${esc(l)}</button>`).join('');
  $('pk').hidden = !!L.old || !!L.com; $('pk').innerHTML = [['once', 'مرة واحدة'], ['month', 'كل شهر'], ...(APP ? [['bill', 'فاتورة بتتغير']] : [])].map(([k, l]) => `<button class="pill" data-kind="${k}" aria-pressed="${L.kind === k}">${l}</button>`).join('');
  $('pdw').hidden = L.kind !== 'once'; $('pmw').hidden = L.kind === 'once';
  $('grid').innerHTML = [...Object.keys(OUT).filter(c => c !== 'other'), 'other'].map(c => `<button data-lcat="${c}" aria-pressed="${L.cat === c}">${ic(c)}${catName(c)}</button>`).join('');
  how();
}
const draft = () => { const amt = num($('pa').value), dv = $('pd').value, due = dv ? dayOf(dv) : 0, o = L.old; const same = o && o.amt === amt && o.due === due; return { amt, due, since: same ? o.since : now(), had: same ? o.had || 0 : o ? Math.min(amt, o.saved) : 0 }; };
function how() {
  const h = $('how'), note = 'التطبيق بيحسب بس، والدفع عليك.';
  if (APP && L.kind === 'month' && (L.cur !== 'EGP' || L.from)) {
    const [card, bank] = L.from.split('|'), fa = num($('pa').value), v = L.cur !== 'EGP' && fa ? fxAmt({ fa, fc: L.cur, bank, card, ts: now() }) : 0;
    h.innerHTML = `${v ? `حوالي ${n0(v)} جنيه بسعر النهارده وعمولة البنك. ` : ''}${card === 'credit' ? 'هيتضاف على إجمالي الكارت لما رسالة البنك توصل، ومش هينقص من رقم اليوم.' : `هنشيل فلوسه كل شهر أول ما المرتب ينزل. ${note}`}`; return;
  }
  if (L.kind === 'month') { h.innerHTML = `هنشيل فلوسه كل شهر أول ما المرتب ينزل. ${note}`; return; }
  if (APP && L.from) { h.innerHTML = 'مش هينقص من رقم اليوم ولا من المرتب الجاي. لما رسالة الكارت توصل هيتزوّد على اللي عليك.'; return; }
  const v = draft(); if (!v.amt || !v.due) { h.innerHTML = `هنشيل فلوسه من "تقدر تصرف النهارده" لحد ما يتدفع. ${note}`; return; }
  const p = part(v, M), had = p.saved >= 1 ? `شايلين له ${n0(p.saved)} من قبل كده. ` : '';
  if (!M.sal.length && p.n > 1) { h.innerHTML = `معاده بعيد شوية، فهنحسب نصيبه من كل مرتب أول ما تسجّل المرتب. ${note}`; return; }
  h.innerHTML = p.n === 1 ? had ? `${had}وهنشيل الباقي، ${n0(p.share)}، من دلوقتي. ${note}` : `معاده قبل المرتب الجاي، فهنشيل ${n0(p.share)} كلها من دلوقتي. ${note}`
    : `${had}${p.left ? `معاده بعد المرتب الجاي، فهنقسّمه: ${n0(p.share)} من المرتب ده، و${n0(p.next)} ${p.left === 1 ? 'من المرتب اللي بعده' : `من كل مرتب بعده، ${times(p.left)}`}. سيب نصيب كل شهر على جنب.` : `هنشيل الباقي، ${n0(p.share)}، من المرتب ده.`} ${note}`;
}
function savePlan() {
  const name = $('pn').value.trim(), v = draft(), cat = L.cat || 'other';
  if (!v.amt) { $('pa').focus(); return toast('اكتب المبلغ الأول.'); }
  if (!name) { $('pn').focus(); return toast('اكتب اسمه، عشان تعرفه.'); }
  if (L.kind === 'month') {
    const [card, bank] = L.from.split('|'), day = Math.round(num($('pm').value)), blank = card === 'credit' && !$('pm').value.trim(); if (!blank && (day < 1 || day > 31)) { $('pm').focus(); return toast('اكتب اليوم من 1 لـ 31.'); }
    const id = L.com?.id || 'c' + Date.now().toString(36), x = { id, name, day: blank ? 0 : day, cat, ...(L.com?.who ? { who: L.com.who } : {}), ...(L.cur === 'EGP' ? { amt: v.amt } : { cur: L.cur, fa: v.amt }), ...(card ? { card, bank } : {}), ...($('pl').value ? { last: $('pl').value, ...(L.maybe ? { maybe: 1 } : {}) } : {}) };
    setCfg(c => ({ commits: L.com ? c.commits.map(o => o.id === id ? x : o) : [...c.commits, x] })); dlg.close(); return toast(L.com ? 'اتعدل.' : `"${name}" اتضاف كل شهر.`);
  }
  if (!v.due) { $('pd').focus(); return toast('اختار معاد الدفع.'); }
  const o = L.old, id = o ? o.id : 'f-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), prev = docs[id], m = mode();
  put(id, old => { const { card, settle, ...x } = old || {}; return { m, made: now(), no: [], ...x, name, cat, ...v, ...(APP && L.from ? { card: 'credit', ...(settle ? { settle } : {}) } : {}) }; }); dlg.close(); toast(o ? 'اتعدل.' : `"${name}" اتضاف، يوم ${dShort.format(v.due)}.`, () => put(id, () => prev || null));
}
// Something due before the balance was typed may already be out of it: ask, so it is not taken twice.
function payAsk(c) {
  const a = M.acc.on && accOf({ pay: 'card', bank: c.bank, card: c.from }, M.acc.A), was = a && docs[a.id].at; if (!a || day0(c.due) > day0(was)) return payCom(c, 'card');
  $('sheet').innerHTML = `<div class="head"><h2>${esc(c.name)}: اتدفع إمتى؟</h2><button data-close>إقفال</button></div><button class="go" id="paynow">دلوقتي، اخصمه من رصيدي</button><button class="alt" id="paywas">من قبل ما أكتب رصيدي</button>`;
  $('paynow').onclick = () => { dlg.close(); payCom(c, 'card'); }; $('paywas').onclick = () => { dlg.close(); payCom(c, 'card', Math.max(M.start, Math.min(c.due, was - 6e4))); }; dlg.showModal();
}
const payCom = (c, pay, ts) => addTx({ ts: ts || now(), amt: c.cur ? 0 : c.amt, ...(c.cur ? { fa: c.fa, fc: c.cur } : {}), ...(c.from ? { card: c.from, bank: c.bank } : {}), name: c.name, cat: c.cat, dir: 'out', pay, src: 'man', cid: c.id });

/* ---------- an installment plan: on a purchase that is already here, or one that was running before ---------- */
const canSplit = t => APP && t.dir === 'out' && t.amt && (t.card === 'credit' || accOf(t, M.acc.A)?.kind === 'credit');
let I = null;
function split(p, t) {
  if (p?.look) p = { ...p, n: p.next.length || p.n, first: p.next[0]?.due || p.first };
  t = t || p?.t || null; const has = b => M.acc.A.some(a => a.kind === 'credit' && a.on === b), on = p ? p.on : t ? t.bank || accOf(t, M.acc.A)?.on || '' : M.acc.A.find(a => a.kind === 'credit')?.on || 'CIB';
  I = { p: p || null, t, on, has, add: p?.add || 0, own: !!p };
  $('sheet').innerHTML = `<div class="head"><h2>${p ? 'تعديل التقسيط' : t ? 'تقسيط العملية' : 'قسط شغال'}</h2>${p?.look ? `<button data-back="inst" data-on="${esc(p.on)}">رجوع</button>` : '<button data-close>إقفال</button>'}</div>
  ${t ? `<p class="sub" style="font-size:15px">${esc(t.name)}، ${t.est ? '≈ ' : ''}${n2(t.amt)} جنيه</p>` : `<label for="in">الاسم</label><input id="in" maxlength="40" autocomplete="off" placeholder="مثلًا: موبايل" value="${esc(p ? p.name : '')}"><div class="strip" id="ion"></div>`}
  <div class="two"><div><label for="im">${t ? 'على كام شهر' : 'فاضل كام قسط'}</label><input id="im" inputmode="numeric" autocomplete="off" value="${p ? p.n : ''}"></div><div><label for="ia">القسط في الشهر</label><input id="ia" inputmode="decimal" autocomplete="off" value="${p ? p.mon : ''}"></div>
  <div><label for="id">${t ? 'أول قسط يوم' : 'القسط الجاي يوم'}</label><input id="id" type="date" value="${p ? iso(p.first) : t ? iso(monthsOn(t.ts, 1)) : ''}"></div>${t ? `<div><label for="if">مصاريف التقسيط، لو فيه</label><input id="if" inputmode="decimal" autocomplete="off" placeholder="0" value="${p?.fee || ''}"></div>` : `<div><label for="ic">تصنيفه</label><select id="ic">${Object.keys(OUT).map(c => `<option value="${c}"${(p ? p.cat : 'shop') === c ? ' selected' : ''}>${catName(c)}</option>`).join('')}</select></div>`}</div>
  <div id="iadd"></div><p class="sub" id="ihow" aria-live="polite" style="margin-top:14px;font-size:15px"></p>
  <button class="go" id="instgo">احفظ</button>${p ? `<button class="alt red" id="instrm">${t ? 'الغي التقسيط، واحسبها كلها مرة واحدة' : 'امسح القسط'}</button>` : ''}`;
  splitParts(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function splitParts() {
  if ($('ion')) $('ion').innerHTML = BANKS.map(b => `<button class="pill" data-ion="${b}" aria-pressed="${I.on === b}">${b}</button>`).join('');
  $('iadd').innerHTML = I.t || I.p || !I.has(I.on) ? '' : `<p class="sub" style="margin:14px 0 8px">الرقم اللي كتبته "عليك" على كريدت ${I.on}، فيه باقي القسط ده؟</p><div class="seg" style="grid-template-columns:1fr 1fr">${[[0, 'أيوه، من ضمنه'], [1, 'لأ، زوّده عليه']].map(([v, l]) => `<button class="pill" data-iadd="${v}" aria-pressed="${I.add === v}">${l}</button>`).join('')}</div>`;
  splitHow();
}
const splitVals = () => ({ n: Math.round(num($('im').value)), mon: num($('ia').value), first: $('id').value ? dayOf($('id').value) : 0, fee: $('if') ? num($('if').value) : 0 });
function splitHow(e) {
  if (I.t && e === 'im' && !I.own) { const n = Math.round(num($('im').value)); $('ia').value = n > 0 && n < 61 ? Math.round(I.t.amt / n * 100) / 100 : ''; } if (e === 'ia') I.own = true;
  const v = splitVals(), h = $('ihow'); if (!v.n || !v.mon) { h.textContent = 'قسط الشهر بس هو اللي هيتحسب في صرفك، والباقي يفضل في اللي عليك للبنك.'; return; }
  const sum = v.n * v.mon + v.fee, more = I.t ? sum - I.t.amt : 0;
  h.innerHTML = `${I.t ? `هتدفع ${n0(sum)} في الآخر${more >= Math.max(1, v.n * .01) ? `، يعني ${n0(more)} فوق السعر` : '، من غير زيادة'}. ` : `فاضل ${n0(sum)}. `}${I.p?.look ? 'القسط محسوب جوه دفعة الكارت.' : `كل شهر هيتحسب ${n2(v.mon)} في صرفك من غير ما تسجّله. والقسط بيبقى جزء من دفعة الكارت.`}`;
}
function saveSplit() {
  const v = splitVals(), t = I.t, p = I.p, name = t ? t.name : $('in').value.trim(), m = mode();
  if (!name) { $('in').focus(); return toast('اكتب اسمه، عشان تعرفه.'); }
  if (v.n < (t ? 2 : 1) || v.n > 60) { $('im').focus(); return toast(t ? 'اكتب عدد الشهور، من 2 لـ 60.' : 'اكتب فاضل كام قسط.'); }
  if (!v.mon) { $('ia').focus(); return toast('اكتب القسط في الشهر.'); }
  if (!v.first) { $('id').focus(); return toast('اختار يوم القسط.'); }
  if (t && v.mon * v.n < t.amt * .985) { $('ia').focus(); return toast('الأقساط دي مجموعها أقل من سعر العملية. راجع الرقمين.'); }
  const id = p ? p.id : 'f-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), prev = docs[id];
  put(id, old => ({ m, made: now(), ...(old || {}), inst: 1, name, cat: t ? t.cat : $('ic').value, on: I.on, n: v.n, mon: v.mon, first: v.first, ...(v.fee ? { fee: v.fee } : { fee: 0 }), ...(t ? { tx: p?.tx || t.id, base: t.amt } : I.add ? { add: 1 } : {}), ...(p?.look && p.mon !== v.mon ? { rough: 0 } : {}) }));
  dlg.close(); toast(`تمام. ${nf2.format(v.mon)} كل شهر، من ${dShort.format(v.first)}.`, () => put(id, () => prev || null));
}
function rateSheet(c) {
  $('sheet').innerHTML = `<div class="head"><h2>سعر ال${esc(CUR[c] || c)}</h2><button data-close>إقفال</button></div><label for="rv">بكام جنيه في البنك النهارده</label><input id="rv" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off"><p class="sub" style="text-align:center">عمولة البنك بنضيفها إحنا.</p><button class="go" id="rgo">احسب</button>`;
  $('rgo').onclick = () => { const v = num($('rv').value); if (!v || v > 5e3) { $('rv').focus(); return toast('اكتب السعر الأول.'); } dlg.close(); addRates({ [c]: v }); }; dlg.showModal();
}

/* ---------- one account: its name, what it is for, and what is in it now ---------- */
let N = null;
const ONS = { spend: [...BANKS, 'cash', ''], save: [...BANKS, ''], credit: BANKS }, onName = (k, o) => k === 'spend' ? o === 'cash' ? 'كاش في إيدي' : o ? 'حساب ' + o : 'حساب تاني' : k === 'save' ? o ? 'مدخرات ' + o : 'مدخرات' : 'كريدت ' + o;
function account(a, kind, on) {
  N = { inn: true, rough: !!a?.prov, with: a?.with || 'sal', old: a || null, kind: a ? a.kind : kind || 'spend', on: a ? a.on : on || 'CIB', bal: a ? Math.round((a.kind === 'credit' ? Math.max(0, -a.now) : a.now) * 100) / 100 : '' };
  $('sheet').innerHTML = `<div class="head"><h2>${a ? esc(a.name) : 'حساب جديد'}</h2><button data-close>إقفال</button></div>
  <div id="due"><label for="ap">هدفع كام المرة دي</label><input id="ap" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off" value="${esc(a?.dueNow >= 1 ? Math.round(a.dueNow * 100) / 100 : '')}"><p class="sub" id="ainst" style="text-align:center;margin:0">${instSay(a)}</p><div id="aadd">${addList(a)}</div><div id="ainn" hidden><p class="sub" style="margin:12px 0 8px">المشتريات دي داخلة في الرقم الجديد؟</p><div class="seg" id="aseg" style="grid-template-columns:1fr 1fr"></div><p class="sub" id="atot" style="text-align:center"></p></div><div class="seg" id="awith" style="grid-template-columns:1fr 1fr;margin-top:12px"></div><div id="ayw"><label for="ay">يوم كام في الشهر</label><input id="ay" class="num" inputmode="numeric" placeholder="1 لـ 31" autocomplete="off" value="${a?.day || ''}"></div><div class="seg" id="aprov" style="grid-template-columns:1fr 1fr;margin-top:12px"></div><p class="sub" id="aws" style="margin-top:8px"></p><div class="two"><div><label for="ad">آخر يوم للسداد</label><input id="ad" class="num" inputmode="numeric" placeholder="1 لـ 31" autocomplete="off" value="${a?.dday || ''}"></div><div><label for="ac">الكشف بيقفل يوم</label><input id="ac" class="num" inputmode="numeric" placeholder="1 لـ 31" autocomplete="off" value="${a?.close || ''}"></div></div><p class="sub">${a?.closex ? 'يوم القفل ده تقريبي. لو عرفت المظبوط اكتبه. ' : ''}لو مش عارفهم سيبهم فاضيين.</p><label for="al">حد الكارت</label><input id="al" class="num" inputmode="decimal" placeholder="0" autocomplete="off" value="${a?.lim || ''}"><p class="sub">المتاح في الكارت للعلم بس، مش بيتحسب من فلوسك.</p></div>
  <label for="ab" id="abl"></label><input id="ab" class="amt num" inputmode="decimal" placeholder="0" autocomplete="off" value="${esc(N.bal)}">
  <p class="sub" id="abs" style="text-align:center"></p>${a?.kind === 'credit' ? '' : `<div class="seg" id="akd" style="grid-template-columns:repeat(${a ? 2 : 3},1fr)"></div>`}<div class="strip" id="aon"></div>
  <label for="an">الاسم</label><input id="an" maxlength="30" autocomplete="off" value="${esc(a ? a.name : '')}"><button class="go" id="accgo">${a ? 'احفظ' : 'ضيفه'}</button>${a ? '<button class="alt red" id="accrm">شيل الحساب من هنا</button>' : ''}`;
  accParts(); if (!dlg.open) dlg.showModal(); dlg.scrollTop = 0;
}
function accParts() {
  if (!ONS[N.kind].includes(N.on)) N.on = ONS[N.kind][0];
  $('due').hidden = N.kind !== 'credit'; $('ayw').hidden = N.with !== 'day';
  $('awith').innerHTML = [['sal', 'مع المرتب'], ['day', 'يوم محدد']].map(([k, l]) => `<button class="pill" data-awith="${k}" aria-pressed="${N.with === k}">${l}</button>`).join('');
  $('aprov').hidden = !N.old?.prov; $('aprov').innerHTML = [[1, 'رقم مبدئي'], [0, 'رقم نهائي']].map(([k, l]) => `<button class="pill" data-aprov="${k}" aria-pressed="${+N.rough === k}">${l}</button>`).join('');
  $('aws').textContent = N.with === 'day' ? 'هنشيلها من فلوسك لحد يوم الدفع.' : 'كل شهر هتتخصم من المرتب أول ما ينزل. اللي بتشتريه بالكارت بيتزوّد عليها لوحده.';
  $('abl').textContent = N.kind === 'credit' ? 'إجمالي اللي عليك، للعلم بس' : N.kind === 'save' ? 'فيه كام دلوقتي' : 'معاك كام دلوقتي'; $('ab').setAttribute('aria-describedby', 'abs');
  $('abs').textContent = N.kind === 'credit' ? 'كل اللي عليك ومعاه باقي الأقساط، مش الحد المتاح في رسالة البنك.' : N.kind === 'save' ? 'مش بيدخل في رقم الصرف اليومي.' : N.on === 'cash' ? 'السحب من البنك بيزوّده، واللي بتسجله كاش بيتخصم منه.' : N.on ? 'لو رسالة الديبت فيها الرصيد، هيتظبط عليها لوحده.' : 'بيتحرك باللي بتسجله عليه بإيدك.';
  if ($('akd')) $('akd').innerHTML = Object.entries(AK).filter(([k]) => !N.old || k !== 'credit').map(([k, l]) => `<button class="pill" data-akind="${k}" aria-pressed="${N.kind === k}">${l}</button>`).join('');
  $('aon').innerHTML = N.old?.kind === 'credit' ? '' : ONS[N.kind].map(o => `<button class="pill" data-aon="${o}" aria-pressed="${N.on === o}">${o === 'cash' ? 'كاش' : o || 'غيرهم'}</button>`).join('');
  $('an').placeholder = onName(N.kind, N.on); addAsk();
}
// A new figure is typed: does it hold the purchases that were already added, or do they still go on top of it?
function addAsk() {
  const o = N.old, v = num($('ap').value), g = o?.dueNow >= 1 && o.add?.L.length ? o.add : null, on = !!g && v > 0 && v !== Math.round(o.dueNow * 100) / 100; $('ainn').hidden = !on; if (!on) return;
  $('aseg').innerHTML = [[1, 'أيوه، جواه'], [0, 'لأ، زوّدهم']].map(([k, l]) => `<button class="pill" data-ainn="${k}" aria-pressed="${+N.inn === k}">${l}</button>`).join(''); $('atot').textContent = `هتدفع ${nf2.format(N.inn ? v : Math.max(0, Math.round((v + g.sum) * 100) / 100))} جنيه.`;
}
const nextDay = (y, from) => { const d = new Date(day0(from || now())), at = m => { const x = new Date(d.getFullYear(), d.getMonth() + m, 1); x.setDate(Math.min(y, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate())); return x.getTime(); }; return at(0) >= d.getTime() ? at(0) : at(1); };
function saveAcc() {
  const raw = Reader.clean($('ab').value).replace(/,/g, '').trim(), bal = Math.round(parseFloat(raw) * 100) / 100, o = N.old, name = $('an').value.trim() || onName(N.kind, N.on), m = mode();
  if (!/^\d+(\.\d+)?$/.test(raw) && !(o && +raw === N.bal) || bal >= 1e9) { $('ab').focus(); return toast('اكتب الرقم الأول. لو مفيش حاجة اكتب 0.'); }
  if (N.kind !== 'save' && N.on) { const x = M.acc.A.find(a => a.kind === N.kind && a.on === N.on && a.id !== o?.id); if (x) return toast(`"${x.name}" متضاف. دوس عليه وعدّل رصيده.`); }
  let due = {}, tot; if (N.kind === 'credit') {
    const v = num($('ap').value), y = Math.round(num($('ay').value)), was = o?.dueNow >= 1 ? Math.round(o.dueNow * 100) / 100 : 0;
    const top = !N.inn && v && v !== was && o?.add?.L.length; if (top) tot = Math.max(0, Math.round((v + o.add.sum) * 100) / 100);
    if (v && N.with === 'day' && (y < 1 || y > 31)) { $('ay').focus(); return toast('اكتب يوم الدفع، من 1 لـ 31.'); }
    if (v && (v !== was || N.with !== (o?.with || 'sal') || N.with === 'day' && y !== o.day)) due = { pay: v, with: N.with, ...(N.with === 'day' ? { day: y } : {}), payat: now(), addat: top ? o.grow.from : now() }; else if (!v && was) due = { pay: 0 };
    for (const [i, k] of [['ad', 'dday'], ['ac', 'close']]) { const d = Math.round(num($(i).value)); if (d < 0 || d > 31) { $(i).focus(); return toast('اكتب اليوم من 1 لـ 31.'); } if (d !== (o?.[k] || 0)) { due[k] = d; if (k === 'close') due.closex = 0; } }
    const lim = num($('al').value); if (lim !== (o?.lim || 0)) due.lim = lim;
    // A new figure typed from that day on is the final one, unless the person says otherwise.
    if (o?.prov && (!N.rough || !v || due.pay && !N.kept && iso(now()) >= o.prov)) due.prov = '';
  }
  const id = o ? o.id : 'a-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), prev = docs[id];
  put(id, old => ({ m, made: now(), ...(old || {}), kind: N.kind, on: N.on, name, ...(o && bal === N.bal ? {} : { bal, at: now(), by: 'me' }), ...due }));
  dlg.close(); toast(due.pay ? due.with === 'day' ? `تمام، هنشيل ${nf2.format(tot ?? due.pay)} ليوم ${due.day}.` : `تمام، ${nf2.format(tot ?? due.pay)} هتتخصم مع المرتب.` : o ? 'اتظبط.' : `"${name}" اتضاف.`, () => put(id, () => prev || null));
}

/* ---------- settings and commitments ---------- */
function settings() {
  const C = cfg(), real = mode() === 'real';
  $('sheet').innerHTML = `<div class="head"><h2>الإعدادات</h2><button data-close>إقفال</button></div>
  <label for="sv">عايز تدّخر كام كل شهر</label><div class="two" style="grid-template-columns:minmax(0,1fr) 110px"><input id="sv" inputmode="numeric" value="${C.savings || ''}" placeholder="0"><button class="go" id="svgo" style="margin:0;min-height:48px">احفظ</button></div>
  ${APP ? `<label for="pday">آخر يوم ممكن المرتب يتأخر له</label><div class="two" style="grid-template-columns:minmax(0,1fr) 110px"><input id="pday" inputmode="numeric" value="${C.paylast || ''}" placeholder="1 لـ 31"><button class="go" id="pdgo" style="margin:0;min-height:48px">احفظ</button></div>` : ''}
  <h2 style="margin-top:24px">التزامات كل شهر</h2><p class="sub">جمعية، أقساط، إيجار، فواتير ثابتة. بنشيل فلوسها قبل ما نقول لك تصرف كام.</p>
  <div>${C.commits.map(c => `<div class="row"><span class="ic">${ic(c.cat)}</span><span class="n">${esc(c.name)}<small>${c.vary ? 'فاتورة مبلغها بيتغير كل شهر' : c.lines ? `${n0(c.lines.length)} اشتراك` : c.day ? `يوم ${n0(c.day)} من الشهر، ` : 'يومه لسه مش معروف، '}${c.lines || c.vary ? '' : c.cur ? esc(money(c.fa, c.cur)) : n0(c.amt) + ' جنيه'}${c.card ? '، ' + esc(CARD[c.card] + ' ' + c.bank) : ''}${c.last ? `، ${M.over.some(o => o.id === c.id) ? 'خلصت، ' : ''}${lastSay(c)}` : ''}</small></span>${APP ? `<button class="pill" data-com="${esc(c.id)}">تعديل</button>` : `<button class="pill" data-rmc="${esc(c.id)}">شيله</button>`}</div>`).join('') || '<p class="sub" style="padding:12px 0">مفيش التزامات لسه.</p>'}</div>
  ${APP ? '<button class="alt" id="addmonth">ضيف التزام شهري</button><button class="alt" id="addbill">ضيف فاتورة مبلغها بيتغير</button>' : `<label for="cn">التزام جديد</label><input id="cn" placeholder="الاسم" maxlength="40"><div class="two" style="margin-top:8px"><input id="ca" inputmode="numeric" placeholder="المبلغ" aria-label="المبلغ"><input id="cd" inputmode="numeric" placeholder="يوم كام في الشهر" aria-label="يوم كام في الشهر"></div>
  <label for="cc">تصنيفه</label><select id="cc">${Object.keys(OUT).map(c => `<option value="${c}">${catName(c)}</option>`).join('')}</select><button class="go" id="cgo">ضيف الالتزام</button>`}
  ${APP ? `<h2 style="margin-top:28px">دخل كل شهر غير المرتب</h2><p class="sub">إيجار، عائد شهادة. بيتحسب لما يوصل بس.</p><div>${INC.map(x => `<div class="row"><span class="ic">${ic(x.cat)}</span><span class="n">${esc(x.name)}<small>يوم ${n0(x.day)} من الشهر، ${n0(x.amt)} جنيه</small></span><button class="pill" data-inc="${esc(x.id)}">تعديل</button></div>`).join('')}</div><button class="alt" data-inc="">ضيف دخل شهري</button>` : ''}
  <h2 style="margin-top:28px">مصاريف جاية لمرة واحدة</h2><p class="sub">كورس، تأمين، سفرية. ليها معاد واحد ومش بتتكرر.</p>
  <div>${M.once.filter(o => !o.paid).map(o => `<div class="row"><span class="ic">${ic(o.cat)}</span><span class="n">${esc(o.name)}<small>${dShort.format(o.due)}، ${n0(o.amt)} جنيه</small></span><button class="pill" data-once="${esc(o.id)}">تعديل</button></div>`).join('')}</div><button class="alt" id="addonce">ضيف مصروف جاي</button>
  <h2 style="margin-top:28px">البيانات</h2><p class="sub">${real ? 'إنت على بياناتك. الأرقام الوهمية مستخبية.' : 'إنت على الأرقام الوهمية. جرّب براحتك، تعديلاتك هنا مش هتدخل في بياناتك.'} ${saveNote ? esc(saveNote) : 'اللي بتسجله محفوظ في حسابك ومحدش غيرك بيشوفه.'}</p>
  <button class="alt" id="swap">${real ? 'ارجع للأرقام الوهمية' : 'ابدأ ببياناتي'}</button>${real ? '' : '<button class="alt red" id="reset">رجّع التجربة زي الأول</button>'}`;
  if (!dlg.open) dlg.showModal();
}

/* ---------- connecting the iPhone ---------- */
const F_KEEP = String.raw`(?is)^(?!.*((?<![a-z])(o[\u064b-\u0652\u0640\u200b-\u200f]*t[\u064b-\u0652\u0640\u200b-\u200f]*p|one[- ]?time|passcode|password|pin|cvv|verification|activation|security code|code is|your code|use code|do not share|don.?t share)(?![a-z])|ر[\u064b-\u0652\u0640\u200b-\u200f]*م[\u064b-\u0652\u0640\u200b-\u200f]*ز|ك[\u064b-\u0652\u0640\u200b-\u200f]*و[\u064b-\u0652\u0640\u200b-\u200f]*د|كلمة ?(ال)?(مرور|سر)|رقم ?(ك|كم)? ?(ال)?(سري|تأكيد|تاكيد|تحقق|تفعيل)|لا ?تشارك)).*(EGP|جم|جنيه|دولار|USD|EUR).*$`, F_MASK = String.raw`(?<![\d.,])\d{8,}(?![\d.,])`;
const TEXT_TEST = () => `purchase EGP 1.00 at ${TEST}`;
const B = s => `<b dir="ltr" style="unicode-bidi:isolate">${s}</b>`;
const PHONE = [
 [`افتح تطبيق ${B('Shortcuts')}، ودوس ${B('Library')}، ${B('Automation')}، وبعدين ${B('+')}. لو ظهرت شاشة ${B('Describe a shortcut')} دوس ${B('Edit')}.`],
 [`دوس ${B('Automation')} وبعدين ${B('Message')}. غيّر ${B('Sender')} لـ ${B('Message')} والصق الكلمة دي.`, 'EGP', () => 'EGP'],
 [`افتح السهم اللي جنبها واقفل ${B('Confirm Before Run')}.`],
 [`ضيف ${B('Match Text')}، والصق الفلتر ده في خانة النمط، وخلي النص ${B('Shortcut Input')}. ده اللي بيوقف الأكواد.`, 'فلتر الأكواد', () => F_KEEP],
 [`ضيف ${B('Replace Text')}. افتح السهم وشغّل ${B('Regular Expression')}. الصق ده في ${B('Find')}، وسيب ${B('Replace with')} فاضية. ده اللي بيمسح الأرقام الطويلة.`, 'فلتر الأرقام', () => F_MASK],
 [`ضيف ${B('Get Contents of URL')} والصق العنوان. افتح السهم، وخلي ${B('Method')} على ${B('POST')} و${B('Request Body')} على ${B('Form')}.`, 'العنوان', () => setup.u],
 [`دوس ${B('Add new field')} ثم ${B('Text')}. الاسم ${B('k')}، والقيمة كلمة السر دي.`, 'كلمة السر', () => setup.k],
 [`ضيف خانة ${B('Text')} تانية. الاسم ${B('t')}، والقيمة ${B('Updated Text')} من الخطوة اللي قبلها.`],
 [`دوس ${B('ⓘ')} ثم ${B('Privacy')}، وشغّل ${B('Allow Running When Locked')}. ارجع عشان يتحفظ.`],
 [`خلي حد يبعتلك رسالة التجربة دي SMS. أول مرة الآيفون هيسألك، دوس ${B('Always Allow')}.`, 'رسالة التجربة', () => TEXT_TEST()],
 [`لتحويلات إنستاباي اعمل أتمتة تانية بنفس الخطوات من 1 لـ 9، والكلمة في الخطوة 2 تبقى دي بدل EGP.`, '"تحويل لحظي"', () => 'تحويل لحظي']];
const STATE = { off: 'لسه مش متوصل.', wait: 'بوصل للشيت بتاعك...', ok: '', none: 'مش مربوط.', reauth: 'محتاج تربطه من جديد.', missing: 'وصلة Google Sheets مش شغالة في حسابك.', denied: 'محتاج موافقتك إن التطبيق يقرا الشيت بتاعك.', err: 'ماعرفتش أقرا الشيت دلوقتي. هجرّب تاني لوحدي.' };
let liveKey = '';
function live() {
  const real = mode() === 'real', k = [real, bankState, bank.length, testAt, !!setup].join(); if (k === liveKey) return; liveKey = k;
  $('demoSms').hidden = $('samples').hidden = real; $('phone').hidden = $('setup').hidden = !real;
  $('pasteh').textContent = real ? 'رسالة فاتت؟' : 'رسالة البنك';
  $('pastesay').textContent = real ? 'لو عملية ماظهرتش لوحدها، الصق رسالة البنك هنا وتتسجل في أرقامك. الصق رسالة واحدة كل مرة.' : 'دوس على مثال وشوف التطبيق هيسجّله إزاي. كل الأمثلة وهمية، واستنى على رسايلك الحقيقية لحد ما نشغّله.';
  if (!real) return;
  const last = bank.reduce((a, b) => Math.max(a, b.ts), 0);
  $('phone').innerHTML = `<h2>رسايل البنك</h2><div class="got"><p style="font-weight:700">${bankState !== 'ok' ? STATE[bankState] : bank.length ? `شغال. اتسجلت ${n0(bank.length)} حركة، وآخرها ${dLong.format(last)}.` : testAt ? 'رسالة التجربة وصلت. كده كله جاهز.' : 'مفيش حركات من البنك لسه.'}</p>${['denied', 'err', 'missing', 'reauth', 'none'].includes(bankState) ? '<button class="go" id="link">جرّب تاني</button>' : ''}</div>`;
  $('setup').innerHTML = (setup && bankState === 'ok' ? `<h2>ظبط الآيفون مرة واحدة</h2><p class="sub">الأسماء دي في iOS 27. في iOS 26 ابدأ من تاب ${B('Automation')}، واختار ${B('Message Contains')} و${B('Run Immediately')}، والباقي زي ما هو.</p><ol class="steps">${PHONE.map(([t, c], i) => `<li style="align-items:start"><span class="ic num" style="font-weight:700">${i + 1}</span><span>${t}${c ? `<button class="pill" data-copy="${i}" style="display:block;margin-top:8px">انسخ ${c}</button>` : ''}</span></li>`).join('')}</ol><p class="sub" style="padding:18px 0">مشتريات CIB وQNB وبنك مصر فيها كلمة EGP حتى لو بالدولار، فاختصار واحد يكفيهم.</p>` : '');
}

/* ---------- bank text ---------- */
const d2 = n => String(n).padStart(2, '0'), stamp = (off, sep, y) => { const d = new Date(plus(now(), off)); return d2(d.getDate()) + sep + d2(d.getMonth() + 1) + sep + (y ? d.getFullYear() : d2(d.getFullYear() % 100)); };
const EX = [
 ['شراء بالكارت', () => `Your credit card ending with#1234 was charged for EGP 285.50 at TALABAT on ${stamp(0, '/')} at 00:10. Available limit is EGP 41,250.00`],
 ['ديبت CIB', () => `تم خصم EGP 60.00 من بطاقة الخصم المباشر # **1234 باستخدام Apple Pay عند TEST CAFE في ${stamp(0, '/')} 00:05الرصيد المتاح EGP5000.37.`],
 ['سحب كاش', () => `تم سحب مبلغ EGP 1000.00 من بطاقة الخصم المباشر المنتهية بـ# 1234 بتاريخ ${stamp(-1, '-', 1)} 14:20. الرصيد المتاح EGP 18,300.00`],
 ['تحويل طالع', () => `تم تنفيذ تحويل لحظي بمبلغ 500.00 جم من حسابك المنتهي بـ ****1234 إلى أحمد تجربة بتاريخ ${stamp(-1, '-', 1)} 10:15`],
 ['تحويل داخل', () => `تم تنفيذ تحويل لحظي بمبلغ 750.00 جم إلى حسابك المنتهي بـ ****1234 من سامي تجربة بتاريخ ${stamp(-2, '-', 1)} 09:30`],
 ['المرتب', () => `تم إضافة مرتب بمبلغ 30,000.00 جم إلى حسابك المنتهي بـ ****1234 بتاريخ ${stamp(-17, '-', 1)} 09:05`],
 ['مرتجع', () => `لقد تم رد EGP 240.00 على بطاقتكم الائتمانية المنتهية بـ# 1234 من Noon Egypt>`],
 ['رسوم', () => `تم خصم رسوم بمبلغ 25.00 جم من حسابك المنتهي بـ ****1234 بتاريخ ${stamp(-3, '-', 1)}`],
 ['QNB بالدولار', () => `Your Credit Card ****1234 had a Successful transaction of USD 20 @TEST APP, your available bal.EGP 10000.55. For Inquiries call 19700`],
 ['بنك مصر', () => `عميلنا العزيز، شكرًا لاستخدامكم بطاقة بنك مصر الائتمانية*****1234 تم خصم مبلغ EGP 55.50 في TEST RIDE بتاريخ ${stamp(0, '/', 1)}، الرصيد المتاح EGP 10000.25`],
 ['كود تأكيد', () => `Your OTP is 000000 for a purchase of EGP 285.50 at TALABAT. Do not share it with anyone.`],
 ['عملية مرفوضة', () => `تم رفض المعاملة بمبلغ EGP 900.00 على بطاقتك المنتهية بـ# 1234`]];
const WHY = { secret: ['اترفضت: فيها كود أو كلمة سر', 'الرسالة دي مابتتسجلش ولا بيتحفظ منها أي حاجة.'], declined: ['اتجاهلت: العملية ماتمتش', 'مفيش فلوس اتخصمت.'], pending: ['اتجاهلت: ده طلب لسه ماتنفذش', 'هتتسجل لما رسالة التنفيذ توصل.'], statement: ['اتجاهلت: كشف حساب أو تقسيط', APP ? 'مش حركة جديدة. لو قسّطت عملية، دوس عليها في الحركات واختار "قسّطتها".' : 'مش حركة جديدة.'], unknown: ['مش قادر أفهم الرسالة دي', 'ممكن تكون إعلان، أو شكل جديد محتاج يتضاف. سجّل الحركة بإيدك من زرار +.'] };
const KIND = { buy: 'شراء', atm: 'سحب كاش', out: 'تحويل طالع', in: 'تحويل داخل', salary: 'المرتب نزل', refund: 'مرتجع', fee: 'رسوم', cardpay: 'سداد الكارت، ومش هيتحسب مصروف مرتين' };
let R = null;
function smsInit() {
  $('samples').innerHTML = EX.map((e, i) => `<button class="pill" data-ex="${i}">${e[0]}</button>`).join('');
  $('steps').innerHTML = [['sms', 'رسالة البنك توصل على الآيفون زي ما هي.'], ['shield', 'الآيفون نفسه يمنع أي رسالة فيها كود أو كلمة سر، ويمسح الأرقام الطويلة قبل ما يبعت حاجة.'], ['phone', 'الحركة تتسجل هنا لوحدها، والموبايل مقفول في جيبك. الكاش بس اللي بتسجله بإيدك.']].map(([k, t]) => `<li><span class="ic">${ic(k)}</span><span>${t}</span></li>`).join('');
}
// How exactly the text says when: to the minute, only the day, or not at all. Reading it as if on two different days shows which.
function told(v, r, t) { const b = Reader.read(v, t - 911e5).ts; return b === r.ts ? 'min' : day0(b) === day0(r.ts) ? 'day' : ''; }
function twin(r) {
  const s = r.cur === 'EGP' ? r : { ...r, fc: r.cur, fa: r.amt };
  return M.l.find(t => !t.inst && sameSum(t, s) && (t.kind ? t.kind === r.kind : t.dir === r.dir) && (
    t.src === 'man' ? t.pay === 'card' && Math.abs(t.ts - r.ts) < (r.at ? 1.5 : 7) * DAY
    : r.at === 'min' && Math.abs(t.ts - r.ts) < 9e4 || r.kind === 'salary' && day0(t.ts) === day0(r.ts)
    || Reader.key(t.name) === Reader.key(r.name) && (r.at ? day0(t.ts) === day0(r.ts) && (r.at === 'day' || Math.abs(t.ts - r.ts) < 6e5) : Math.abs(t.ts - r.ts) < 7 * DAY)));
}
// The balance a pasted debit text carries, and what it can do: open the current account, move it, or nothing when a newer balance is there.
function balOf(r) {
  if (!APP || r.bal === undefined || r.at !== 'min' || r.card !== 'debit') return null;
  const a = accOf(r, M.acc.A.filter(a => a.kind === 'spend')), old = a && a.from > r.ts, had = r.dup && r.dup.bal === r.bal;
  return { a, old, had, use: !old && !(had && a) };
}
const openAcc = t => { const id = 'a-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), m = mode(); put(id, () => ({ m, made: now(), kind: 'spend', on: t.bank || '', name: onName('spend', t.bank || ''), bal: t.bal, at: t.ts, by: 'bank' })); return id; };
function parseMsg() {
  const v = $('msg').value, at = now(); R = null; if (!v.trim()) { $('got').innerHTML = ''; return; }
  const r = Reader.read(v, at), real = mode() === 'real';
  if (r.ok && real && r.name === TEST) { $('got').innerHTML = '<div class="got"><p class="no">دي رسالة التجربة</p><p>مش بتتسجل في أرقامك.</p></div>'; return; }
  if (r.ok) { R = r; r.at = told(v, r, at); }
  if (!r.ok) { const w = WHY[r.why] || WHY.unknown; $('got').innerHTML = `<div class="got"><p class="no">${w[0]}</p><p>${w[1]}</p></div>`; return; }
  const rule = cfg().rules[Reader.key(r.name)]; if (rule && sameSide(rule, r.dir)) r.cat = rule;
  const dup = R.dup = twin(r), B = balOf(r), bank = r.bank ? 'حساب ' + r.bank : 'حسابك الجاري';
  const fx = r.cur !== 'EGP';
  $('got').innerHTML = `<div class="got"><p class="sub">${KIND[r.kind]}</p><strong>${n2(r.amt)} ${fx ? esc(CUR[r.cur] || r.cur) : 'جنيه'}</strong><p>${r.bank ? r.bank + '، ' : ''}${r.name === catName(r.cat) ? '' : esc(r.name) + '، '}${esc(catName(r.cat))}${r.at || !real ? '، ' + dLong.format(r.ts) : ''}</p>${B ? `<p style="margin-top:8px">الرصيد بعدها ${n2(r.bal)} جنيه. ${B.old ? `رصيد "${esc(B.a.name)}" عندك أحدث من الرسالة دي، فمش هيتغيّر.` : B.had && B.a ? 'ومحسوب عندك.' : ''}</p>` : ''}${dup ? `<p class="no" style="font-size:16px">شكلها متسجلة قبل كده، ${dLong.format(dup.ts)}.</p>` : ''}${r.at || !real ? '' : `<label for="day">الرسالة مافيهاش تاريخ. اليوم، لو مش النهارده</label><input id="day" type="date" max="${iso(at)}">`}${fx ? '<label for="fx">اتخصمت بكام جنيه، لو عارف</label><input id="fx" inputmode="decimal" placeholder="ممكن تكتبه بعدين">' : ''}${B?.use && dup ? `<button class="go" id="balgo">${B.a ? 'حدّث الرصيد بس' : `اعمل ${esc(bank)} بالرصيد ده`}</button><button class="alt" id="take">سجّلها حركة تانية</button>` : B?.use && !B.a ? `<button class="go" id="take" data-open="1">سجّلها، واعمل ${esc(bank)} بالرصيد ده</button><button class="alt" id="take1">سجّلها بس</button>` : `<button class="go" id="take">${dup ? 'سجّلها برضه' : 'سجّلها'}</button>`}</div>`;
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.tab) { $('toast').hidden = true; tab = d.tab; draw(); scrollTo(0, 0); }
  else if (b.id === 'add') sheet();
  else if (b.id === 'gear' || b.id === 'addcom') settings();
  else if (b.id === 'moretips') { tab = 'tips'; draw(); scrollTo(0, 0); }
  else if (b.id === 'morelist') { tab = 'list'; chip = 'all'; draw(); scrollTo(0, 0); }
  else if (d.cat) { tab = 'list'; chip = d.cat; draw(); scrollTo(0, 0); }
  else if (d.chipgo) { tab = 'list'; chip = d.chipgo; draw(); scrollTo(0, 0); }
  else if (d.chip) { chip = d.chip; draw(); }
  else if (d.tx) { const t = M.l.find(t => t.id === d.tx); if (t?.inst) split(t.inst); else if (t) sheet(t); }
  else if (b.id === 'toinst') split(E.old.plan || null, E.old);
  else if (d.inst) { const p = PL.find(p => p.id === d.inst); if (p) split(p); }
  else if (b.id === 'addinst') split();
  else if (d.ion) { I.on = d.ion; splitParts(); }
  else if (d.iadd) { I.add = +d.iadd; splitParts(); }
  else if (b.id === 'instgo') saveSplit();
  else if (b.id === 'instrm') { const id = I.p.id, prev = docs[id]; put(id, () => null); dlg.close(); toast(I.t ? 'رجعت عملية عادية.' : 'اتمسح.', () => put(id, () => prev || null)); }
  else if (d.setrate) rateSheet(d.setrate);
  else if (d.same) { const t = M.l.find(t => t.id === d.same), x = M.l.find(t => t.id === d.x), i = idOf(t), j = idOf(x), pi = docs[i], pj = docs[j]; put(i, old => ({ ...(old || {}), amt: x.amt })); put(j, () => over(x) ? { del: true } : null); toast('بقوا عملية واحدة بالمبلغ الحقيقي.', () => { put(i, () => pi || null); put(j, () => pj || null); }); }
  else if (d.notsame) { const t = M.l.find(t => t.id === d.notsame), i = idOf(t); put(i, old => ({ ...(old || {}), nope: [...(old?.nope || []), d.x] })); }
  else if ('close' in d) dlg.close();
  else if (d.seg === 'later') plan(null, { amt: $('amt').value, name: $('nm').value, cat: E.dir === 'in' ? '' : E.cat });
  else if (d.seg) { [E.dir, E.pay] = d.seg.split('|'); if (!catsFor(E.dir).includes(E.cat)) E.cat = ''; parts(); }
  else if (d.pick) { E.cat = d.pick; parts(); }
  else if (b.id === 'save') saveSheet();
  else if (b.id === 'rate') $('amt').value = d.v;
  else if (d.bank) { tab = 'list'; chip = 'bank:' + d.bank; draw(); scrollTo(0, 0); }
  else if (b.id === 'del') { const o = E.old, id = idOf(o), prev = docs[id], half = o.mid && docs[o.mid], pl = o.plan && docs[o.plan.id]; if (pl) put(o.plan.id, () => null); put(id, () => over(o) ? { del: true } : null); if (half) put(o.mid, () => null); dlg.close(); toast('اتمسحت.', () => { put(id, () => prev || null); if (half) put(o.mid, () => half); if (pl) put(o.plan.id, () => pl); }); }
  else if (d.pay) { const c = M.coms.find(c => c.id === d.pay); if (c) payAsk(c); }
  else if (d.acc) { const x = M.acc.A.find(a => a.id === d.acc); if (x) account(x); }
  else if (d.paycard) { const a = M.acc.A.find(a => a.id === d.paycard); if (a) addTx({ ts: now(), amt: Math.round(a.dueNow * 100) / 100, name: 'سداد الكارت', cat: 'move', dir: 'move', pay: 'card', src: 'man', kind: 'cardpay', card: 'credit', bank: a.on }); }
  else if (d.newacc) account(null, d.newacc, d.on);
  else if (b.id === 'addacc') account();
  else if (d.awith) { N.with = d.awith; accParts(); }
  else if (d.ainn) { N.inn = d.ainn === '1'; addAsk(); }
  else if (d.aprov) { N.rough = d.aprov === '1'; N.kept = true; accParts(); }
  else if (d.akind) { N.kind = d.akind; accParts(); }
  else if ('aon' in d) { N.on = d.aon; accParts(); }
  else if (b.id === 'accgo') saveAcc();
  else if (b.id === 'accrm') { const id = N.old.id, prev = docs[id]; put(id, () => null); dlg.close(); toast('اتشال من هنا. حركاته زي ما هي.', () => put(id, () => prev || null)); }
  else if (d.ac) { E.ac = d.ac; if (E.to === d.ac) E.to = ''; parts(); }
  else if (d.to) { E.to = d.to; parts(); }
  else if (b.id === 'copycode' && setup?.c) navigator.clipboard.writeText(setup.c).then(() => toast('اتنسخ. افتح الأبلكيشن والصقه.'), () => toast('ماتنسخش. جرّب تاني.'));
  else if (b.id === 'addlater' || b.id === 'addonce') plan();
  else if (d.once) { const o = M.once.find(o => o.id === d.once); if (o) plan(o); }
  else if (b.id === 'addbill') billForm(); else if (b.id === 'billgo') saveBill(); else if (b.id === 'billpaid') saveBill(1); else if (b.id === 'billopen') { const { id, key } = V.c; setCfg(o => ({ commits: o.commits.map(x => { if (x.id !== id) return x; const { [key]: _, ...out } = x.out || {}; return { ...x, out }; }) })); dlg.close(); toast('رجعت في "لسه هيتدفع".'); } else if (d.vway !== undefined) { V.way = d.vway; billFrom(); } else if (d.vfrom) { V.from = d.vfrom; billFrom(); }
  else if (d.tie) { const t = M.l.find(x => x.id === d.x), c = M.coms.find(c => c.id === d.tie); if (t && c?.fam) return mineForm(t); if (t) { if (dlg.open) dlg.close(); billTie(t, c ? { cid: c.id, mon: c.key, cat: 'bills' } : { nob: 1, cid: '', mon: '' }); } }
  else if (d.mine) { const t = M.l.find(x => x.id === d.mine); if (t) mineForm(t); }
  else if (b.id === 'minego') saveMine();
  else if (b.id === 'mineshut') { dlg.close(); setOn(S1.t, { shut: 1 }, 'تمام، الباقي وصلك.'); }
  else if (b.id === 'minerm') { dlg.close(); setOn(S1.t, { mine: undefined, bills: undefined, mons: undefined, mon: undefined, shut: undefined }, 'تمام، كلها مصروفك.'); }
  else if (d.rb) { const t = M.l.find(x => x.id === d.x); if (t) { if (dlg.open) dlg.close(); setOn(t, d.rb === '0' ? { rb: 0, dir: 'in', cat: 'income' } : { rb: d.rb }, d.rb === '0' ? 'تمام، اتحسبت دخل.' : 'تمام، مش محسوبة دخل.'); } }
  else if (b.id === 'addmonth') plan(null, { kind: 'month' });
  else if (d.com) { const c = cfg().commits.find(c => c.id === d.com); if (c?.lines) group(c.id); else if (c?.vary) billForm(M.coms.find(x => x.id === c.id)); else if (c) plan(null, { com: c }); }
  else if (d.goon) { const old = cfg().commits.find(c => c.id === d.goon), set = x => setCfg(c => ({ commits: c.commits.map(o => o.id === d.goon ? x : o) })), { last, maybe, ...on } = old; set(on); toast(`"${old.name}" رجعت كل شهر.`, () => set(old)); }
  else if (d.pmay) { L.maybe = d.pmay === '1'; planParts(); }
  else if (d.inc !== undefined) incForm(INC.find(x => x.id === d.inc));
  else if (d.yac !== undefined) { Y.ac = d.yac; incParts(); }
  else if (d.yau) { Y.auto = d.yau === '1'; incParts(); }
  else if (b.id === 'incgo') saveInc();
  else if (b.id === 'incrm') { const id = Y.old.id, was = cfg().incs; setCfg(c => ({ incs: c.incs.filter(x => x.id !== id) })); dlg.close(); toast('اتمسح.', () => setCfg({ incs: was })); }
  else if (d.incgot) { const x = INC.find(x => x.id === d.incgot); if (x) addTx({ ts: now(), amt: x.amt, name: x.name, cat: x.cat, dir: 'in', pay: x.ac === 'cash' ? 'cash' : 'card', src: 'man', cid: x.id, ...(docs[x.ac] ? { ac: x.ac } : {}) }); }
  else if (d.sub !== undefined) subForm(d.sub);
  else if (d.severy) { G.n = +d.severy; everyDraw(); }
  else if (b.id === 'subgo') saveSub();
  else if (b.id === 'subrm') putLines(G.id, L => L.filter(x => x.id !== G.sub));
  else if (d.back) d.back === 'inst' ? instList(d.on) : group(d.back);
  else if (d.insts) instList(d.insts);
  else if (d.pcur) { L.cur = d.pcur; planParts(); }
  else if ('pfrom' in d) { L.from = d.pfrom; planParts(); }
  else if (d.kind === 'bill') billForm(); else if (d.kind) { L.kind = d.kind; planParts(); }
  else if (d.lcat) { L.cat = d.lcat; planParts(); }
  else if (b.id === 'plango') savePlan();
  else if (d.paid) { const o = L.old; dlg.close(); payCom(o, d.paid); }
  else if (b.id === 'planrm') { const id = L.old.id, prev = docs[id]; put(id, () => null); dlg.close(); toast('اتمسح.', () => put(id, () => prev || null)); }
  else if (d.not) { const o = M.once.find(o => o.id === d.not), prev = docs[o.id]; put(o.id, x => ({ ...x, no: [...(x.no || []), o.hit.id] })); toast('رجع في اللي لسه هيتدفع.', () => put(o.id, () => prev)); }
  else if (b.id === 'svgo') { const v = num($('sv').value); setCfg(() => ({ savings: v })); dlg.close(); toast(v ? `هنشيل ${nf.format(v)} جنيه ادخار كل شهر.` : 'من غير مبلغ ادخار.'); }
  else if (b.id === 'pdgo') { const v = Math.round(num($('pday').value)); if ($('pday').value.trim() && (v < 1 || v > 31)) return toast('اكتب اليوم من 1 لـ 31.'); setCfg(() => ({ paylast: v || 0 })); dlg.close(); toast(v ? `تمام، هنحسب لحد يوم ${v}.` : 'اتشال.'); }
  else if (b.id === 'cgo') { const a = num($('ca').value), day = Math.round(num($('cd').value)), name = $('cn').value.trim(); if (!name || !a || day < 1 || day > 31) return toast('اكتب الاسم والمبلغ واليوم من 1 لـ 31.'); const cat = $('cc').value; setCfg(c => ({ commits: [...c.commits, { id: 'c' + Date.now().toString(36), name, amt: a, day, cat }] })); settings(); toast(`"${name}" اتضاف.`); }
  else if (d.rmc) { const m = mode(), p = docs['cfg-' + m]; setCfg(c => ({ commits: c.commits.filter(x => x.id !== d.rmc) })); if (d.shut) dlg.close(); else settings(); toast('اتشال.', () => { put('cfg-' + m, () => p || null); if (dlg.open) settings(); }); }
  else if (b.id === 'swap') { const v = mode() === 'real' ? 'demo' : 'real'; $('msg').value = $('got').innerHTML = ''; R = null; put('mode', () => ({ v })); dlg.close(); tab = 'home'; draw(); scrollTo(0, 0); }
  else if (b.id === 'reset') { for (const k of Object.keys(docs)) if (k.startsWith('o-') || k === 'cfg-demo' || ((/^[taf]-/.test(k)) && docs[k].m === 'demo')) put(k, () => null); dlg.close(); toast('التجربة رجعت زي الأول.'); }
  else if (d.copy) { const v = PHONE[+d.copy][2](); navigator.clipboard.writeText(v).then(() => toast('اتنسخ.'), () => { $('sheet').innerHTML = `<div class="head"><h2>انسخها بإيدك</h2><button data-close>إقفال</button></div><textarea id="cp" dir="ltr" readonly></textarea>`; $('cp').value = v; dlg.showModal(); $('cp').select(); }); }
  else if (b.id === 'link') connect(true);
  else if (d.ex) { $('msg').value = EX[+d.ex][1](); parseMsg(); }
  else if (b.id === 'balgo' && R) {
    const t = R.dup, id = idOf(t), prev = docs[id], r = { bal: R.bal, card: R.card, ...(R.bank ? { bank: R.bank } : {}), ...(t.src === 'man' ? { ts: R.ts } : {}) }, mk = balOf(R).a ? '' : openAcc(R);
    put(id, old => ({ ...(old || {}), ...r })); $('msg').value = $('got').innerHTML = ''; R = null; toast(mk ? 'الحساب اتضاف بالرصيد اللي في الرسالة.' : 'الرصيد اتحدّث، والحركة ماتكررتش.', () => { put(id, () => prev || null); if (mk) put(mk, () => null); });
  }
  else if (d.mkbal) { const t = M.l.find(t => t.id === d.mkbal); if (t) { const id = openAcc(t); toast('الحساب اتضاف بالرصيد اللي في الرسالة.', () => put(id, () => null)); } }
  else if ((b.id === 'take' || b.id === 'take1') && R) {
    const f = $('fx'), dv = $('day')?.value; if (d.open) openAcc(R); if (dv && dv !== iso(R.ts)) { const [y, m, d] = dv.split('-').map(Number), x = new Date(R.ts); x.setFullYear(y, m - 1, d); if (x.getTime() > now()) return toast('اليوم ده لسه ماجاش.'); R.ts = x.getTime(); }
    addTx({ made: now(), at: R.at, ...(R.dup ? { twice: 1 } : {}), ts: R.ts, amt: f ? num(f.value) : R.amt, name: R.name, cat: R.cat, dir: R.dir, pay: 'card', src: 'sms', kind: R.kind, ...(R.card ? { card: R.card } : {}), ...(R.bank ? { bank: R.bank } : {}), ...(R.bal !== undefined && R.at === 'min' ? { bal: R.bal } : {}), ...(f ? { fa: R.amt, fc: R.cur } : {}) }); $('msg').value = ''; $('got').innerHTML = ''; R = null;
  }
});
document.addEventListener('input', e => {
  if (e.target.dataset?.share !== undefined) return mineLeft();
  const i = e.target.id;
  if (i === 'q') { q = e.target.value; draw(); }
  else if (i === 'msg') parseMsg();
  else if (i === 'pl') planParts();
  else if (i === 'ap') addAsk();
  else if (i === 'pa' || i === 'pd') how();
  else if (['im', 'ia', 'if', 'id'].includes(i) && I && $('ihow')) splitHow(i);
  else if (i === 'fast') { const r = Reader.quick(e.target.value); if (r) { $('amt').value = r.amt; $('nm').value = r.name; const rule = cfg().rules[Reader.key(r.name)]; const c = rule || r.cat; if (sameSide(c, E.dir)) { E.cat = c; parts(); } } }
});
document.addEventListener('keydown', e => { if (e.key === 'Enter' && ['fast', 'amt', 'nm'].includes(e.target.id)) { e.preventDefault(); saveSheet(); } else if (e.key === 'Enter' && ['pa', 'pn', 'pm'].includes(e.target.id)) { e.preventDefault(); savePlan(); } else if (e.key === 'Enter' && ['ab', 'an', 'ap', 'ay'].includes(e.target.id)) { e.preventDefault(); saveAcc(); } });
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
// Coming back to the page, from the Home Screen too, reads the bank movements again right away.
const back = () => { if (document.hidden) return; draw(); if (watching && mcp && now() - readAt > 5e4) mcp.invalidate?.(GS)?.catch?.(() => {}); };
document.addEventListener('visibilitychange', back); addEventListener('pageshow', e => { if (e.persisted) back(); });

/* a new version of the page keeps what was being typed */
const hot = window.claude?.hot, F = ['fast', 'amt', 'nm', 'dt', 'sv', 'cn', 'ca', 'cd', 'pa', 'pn', 'pd', 'pm'];
hot?.snapshot?.(() => ({ tab, chip, q, msg: Reader.read($('msg').value).why === 'secret' ? '' : $('msg').value, open: dlg.open && $('plango') ? 'plan' : dlg.open && $('save') ? 'tx' : dlg.open && $('svgo') ? 'set' : '', tx: E?.old?.id || '', l: L && { kind: L.kind, cat: L.cat, id: L.old?.id || '' }, e: E && { dir: E.dir, pay: E.pay, cat: E.cat }, f: F.map(i => $(i)?.value ?? null) }));
const boot = s => { if (s && s.tab) { tab = s.tab; chip = s.chip; q = s.q || ''; $('q').value = q; $('msg').value = s.msg || ''; } draw(); if (s?.msg) parseMsg(); if (s?.open === 'set') settings(); if (s?.open === 'plan') { plan(s.l.id ? M.once.find(o => o.id === s.l.id) : null); L.kind = s.l.kind; L.cat = s.l.cat; planParts(); } if (s?.open === 'tx') { sheet(s.tx ? M.l.find(t => t.id === s.tx) : null); Object.assign(E, s.e); parts(); } if (s?.open) F.forEach((i, k) => { if ($(i) && s.f[k] != null) $(i).value = s.f[k]; }); if (s?.open === 'plan') how(); };
hot?.ready ? hot.ready(boot) : boot(hot?.data);
}
