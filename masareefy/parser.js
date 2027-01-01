/* Reads one bank text. Returns {ok:false, why} or {ok:true, dir, kind, amt, cur, name, last4, ts, cat, bank, card}.
   The text itself is never returned, so it can't be saved by accident. */
var Reader = (function () {
  var AR = '٠١٢٣٤٥٦٧٨٩', FA = '۰۱۲۳۴۵۶۷۸۹';
  function soft(s) {
    return String(s || '')
      .replace(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069\u061c\ufeff]/g, '')
      .replace(/[\u064b-\u0652\u0640]/g, '')
      .replace(/[٠-٩]/g, function (d) { return AR.indexOf(d); })
      .replace(/[۰-۹]/g, function (d) { return FA.indexOf(d); })
      .replace(/٫/g, '.').replace(/٬/g, ',').replace(/\s+/g, ' ').trim();
  }
  // Same length as soft(), so a name found here can be shown with its own spelling.
  function clean(s) { return soft(s).replace(/[أإآ]/g, 'ا').replace(/ى(?=\s|$)/g, 'ي'); }
  // One-time codes and anything that looks like a secret. Checked before everything else.
  var SECRET = /\b(otp|one[- ]?time|pass ?codes?|passwords?|pin|cvv|cvc|verification|authenticat\w*|activation|security code|(your|use|the) code|code (is|:)|do not share|don'?t share|never share)\b|(^|[^ء-ي])(ال|لل|ب|وال)?((?:رمز|كود)(?:ك|كم)?|رقم ?ك? ?ال?سري|الرقم السري)([^ء-ي]|$)|كلمه? ?(ال)?(مرور|سر)|كلمة ?(ال)?(مرور|سر)|رقم (التاكيد|التحقق|التفعيل)|لا ?(تشارك|تفصح|تعط)|عدم ?مشارك|(رمز|كود) ?(ال)?(سري|تحقق|مرور|تاكيد|تفعيل|دخول)|رقم ?(ك|كم)? ?(ال)?(سري|تحقق|تاكيد|تفعيل)/i;
  var DECLINED = /\b(declined|rejected|unsuccessful|failed|not completed|insufficient)\b|تم رفض|مرفوض|لم يتم|لم يكن قد تم|لم تتم|فشل|رصيد غير كاف/i;
  var PENDING = /تم استلام (ال)?طلب|refund request|request (has been |was )?received|قيد (التنفيذ|المراجعه|المراجعة)|under processing/i;
  var STATEMENT = /كشف حساب|statement|minimum (payment|due)|due date|الحد الادني|تاريخ الاستحقاق|تم تقسيط|installment plan|converted (in)?to install/i;
  var NUM = '(\\d{1,3}(?:,\\d{3})+(?:\\.\\d+)?|\\d+(?:\\.\\d+)?|\\.\\d+)';
  var CUR = '(EGP|L\\.?E\\.?|جنيه(?: مصري)?|ج\\.م\\.?|جم|USD|US\\$|\\$|EUR|€|GBP|SAR|AED|QAR|KWD|دولار|يورو|ريال|درهم)';
  function curOf(c) {
    c = (c || '').toUpperCase();
    if (/USD|US\$|\$|دولار/.test(c)) return 'USD';
    if (/EUR|€|يورو/.test(c)) return 'EUR';
    if (/GBP|SAR|AED|QAR|KWD/.test(c)) return c;
    if (/ريال/.test(c)) return 'SAR';
    if (/درهم/.test(c)) return 'AED';
    return 'EGP';
  }
  function amount(t) {
    var a = new RegExp(CUR + '\\s*' + NUM, 'i').exec(t), b = new RegExp(NUM + '\\s*' + CUR, 'i').exec(t);
    var m = a && b ? (a.index <= b.index ? [a[2], a[1]] : [b[1], b[2]]) : a ? [a[2], a[1]] : b ? [b[1], b[2]] : null;
    if (!m) { var c = new RegExp('(?:مبلغ|بمبلغ|amount(?: of)?)\\s*' + NUM, 'i').exec(t); if (c) m = [c[1], 'EGP']; }
    if (!m) return null;
    var v = parseFloat(m[0].replace(/,/g, ''));
    return v > 0 ? { v: Math.round(v * 100) / 100, c: curOf(m[1]) } : null;
  }
  var MON = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };
  function when(t, now) {
    var y = now.getFullYear(), d, m, yy, hit = /(^|[^\d*#])(\d{1,2})[-\/](\d{1,2})(?:[-\/](\d{4}|\d{2}))?(?!\d)/.exec(t);
    if (hit) { d = +hit[2]; m = +hit[3] - 1; yy = hit[4]; }
    else if ((hit = /(\d{1,2})[ -](jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*(?:[ -](\d{4}|\d{2}))?/i.exec(t))) { d = +hit[1]; m = MON[hit[2].toLowerCase()]; yy = hit[3]; }
    if (!hit) return now.getTime();
    if (m > 11 && d < 13) { var x = d; d = m + 1; m = x - 1; }
    if (m > 11 || d > 31 || d < 1) return now.getTime();
    if (yy) y = +yy < 100 ? 2000 + +yy : +yy;
    var h = /(\d{1,2}):(\d{2})(?::\d{2})?(?:\s*(am|pm|ص|م)(?![ء-يa-z]))?/i.exec(t), hh = now.getHours(), mm = now.getMinutes();
    if (h) { hh = +h[1]; mm = +h[2]; if (/pm|م/i.test(h[3] || '') && hh < 12) hh += 12; if (/am|ص/i.test(h[3] || '') && hh === 12) hh = 0; }
    var r = new Date(y, m, d, hh, mm);
    if (!yy && r - now > 864e5 * 2) r.setFullYear(y - 1);
    if (r - now > 864e5 * 2 || now - r > 864e5 * 800) return now.getTime();
    return r.getTime();
  }
  function tidy(n) {
    n = (n || '').replace(/[<>*#"]/g, ' ').replace(/\d{5,}/g, ' ').replace(/\s+/g, ' ').replace(/^[\s.,:;-]+|[\s.,:;-]+$/g, '').trim();
    return n.slice(0, 40);
  }
  var STOP_EN = '(?=\\s+on\\s+\\d|\\s+at\\s+\\d|\\s+dated|[.,;]\\s|\\.?$|\\s+(?:available|avail|your|for more|call|ref|value date)\\b)';
  var STOP_AR = '(?=\\s*>|\\s+(?:يوم|بتاريخ|الساعه|الساعة|المتاح|للمزيد|رقم مرجعي|برقم|في \\d|فى \\d|بمبلغ|من بطاق|من حساب|الرصيد)|[.،]\\s|\\.?$)';
  function pick(t, res) { for (var i = 0; i < res.length; i++) { var m = res[i].exec(t); if (m && tidy(m[1])) return tidy(m[1]); } return ''; }
  var CATS = [
    ['food', /talabat|طلبات|elmenus|otlob|mcdonald|kfc|pizza|burger|restaurant|\brest\b|\brast\b|cafe|coffee|starbucks|costa|cilantro|مطعم|كافيه|قهوة|قهوه|شاورما|كشري|فطار|غدا|عشا|اكل|أكل/i],
    ['home', /breadfast|instashop|carrefour|كارفور|fathalla|hyper|market|spinneys|gourmet|seoudi|metro mark|kazyon|كازيون|\bbim\b|بيم|oscar|سوبر|ماركت|بقاله|بقالة|خضار|فاكهة|فاكهه|لحمه|لحمة|جزار|فراخ|عيش/i],
    ['car', /uber|didi|careem|indrive|اوبر|أوبر|كريم|chillout|wataniya|وطنيه|وطنية|total ?energies|\btotal\b|\bmobil\b|fuel|petrol|بنزين|موقف|ركنه|ركنة|parking|تاكسي|مواصلات|مترو/i],
    ['bills', /ngov|anthropic|claude|openai|chatgpt|icloud|microsoft|adobe|autodesk|vodafone|فودافون|orange|اورنج|أورنج|اورانج|أورانج|petrotrade|اتصالات|etisalat|e&|\bwe\b|te data|fawry|فوري|electric|كهربا|كهرباء|مياه|غاز|انترنت|إنترنت|فاتوره|فاتورة|recharge|شحن/i],
    ['health', /pharma|صيدلي|clinic|عياده|عيادة|hospital|مستشفي|مستشفى|lab|معمل|دكتور|vezeeta|دوا/i],
    ['school', /school|مدرس|جامعة|جامعه|university|\bauc\b|course|كورس|درس|academy|nursery|حضانه|حضانة/i],
    ['fun', /netflix|spotify|shahid|شاهد|watch ?it|apple\.com|google|steam|playstation|vox|cinema|سينما|نادي|club|osn/i],
    ['shop', /noon|نون|amazon|امازون|أمازون|jumia|zara|h&m|town ?team|defacto|lc waikiki|ikea|b\.?tech|هدوم|لبس|جزمه|جزمة/i],
    ['gam', /جمعية|جمعيه/i]
  ];
  function guess(n) { n = String(n || '').replace(/^fawry\s+(?!pay|bill)(?=\S{3})/i, ''); for (var i = 0; i < CATS.length; i++) if (CATS[i][1].test(n || '')) return CATS[i][0]; return 'other'; }
  // Which bank wrote it: its own wording first, then its name or hotline (a cash machine's name says nothing). '' when unsure.
  function bankOf(t) {
    var s = t.replace(/\batm\d*\s*\w+|\w+\s*atm\d*\b/gi, ' ');
    if (/# ?\**\d{4}(?!\d)/.test(s)) return 'CIB';
    if (/بطاق\S* ?بنك ?مصر|banque ?misr|(^|\D)19888(?!\d)/i.test(s)) return 'بنك مصر';
    if (/had an? successful transaction of|debit card \*+\d{4} ?@|\bqnb|\b19700\b/i.test(s)) return 'QNB';
    return /\bcib\b|\b19666\b/i.test(s) ? 'CIB' : '';
  }
  function read(raw, nowMs) {
    var now = new Date(nowMs || Date.now()), own = soft(raw), t = clean(raw);
    if (!t) return { ok: false, why: 'empty' };
    if (SECRET.test(t)) return { ok: false, why: 'secret' };
    if (DECLINED.test(t)) return { ok: false, why: 'declined' };
    if (PENDING.test(t)) return { ok: false, why: 'pending' };
    if (STATEMENT.test(t)) return { ok: false, why: 'statement' };
    var last = /(?:ending (?:with|in)|المنتهي[هة]? ب\s*ـ?|card|بطاق\S*(?: \S+){0,3} رقم|رقم|account|حساب\S*)\s*(?:no\.?)?\s*[#*xX]*\s*(\d{4})(?![\d\/.-])/i.exec(t);
    // The balance is not the amount: take it out before looking for the amount.
    var body = t.replace(new RegExp('(?:available|avail\\.?|balance|limit|المتاح|الرصيد|رصيدك\\S*|الحد)[^\\d]{0,30}' + NUM + '\\s*' + CUR + '?', 'gi'), ' . ');
    var a = amount(body), has = function (r) { return r.test(body); };
    if (!a) return { ok: false, why: 'unknown' };
    var o = { ok: true, amt: a.v, cur: a.c, ts: when(body, now), last4: last ? last[1] : '', name: '', bank: bankOf(t), card: /credit ?card|ائتمان/i.test(t) ? 'credit' : /debit ?card|الخصم ?المباشر/i.test(t) ? 'debit' : '' };
    // What is left in the account, when a debit text says it. A credit card's "available" is a limit, not the person's money.
    if (o.card === 'debit') { var lb = new RegExp('(?:avail\\S*(?: ?bal\\S*)?|balance|bal\\.?|الرصيد(?: ?المتاح)?|المتاح|رصيدك\\S*)[^\\d\\-]{0,20}' + NUM, 'i').exec(t); if (lb && !/limit|حد/i.test(lb[0]) && !/USD|US\$|EUR|دولار|يورو/i.test(lb[0])) o.bal = Math.round(parseFloat(lb[1].replace(/,/g, '')) * 100) / 100; }
    var shopEN = new RegExp('\\b(?:at|from|by)\\s+([^\\d\\s].*?)' + STOP_EN, 'i'), shopAR = new RegExp('(?:عند|لدي|لدى)\\s*(\\S.*?)' + STOP_AR), fromAR = new RegExp('(?:^|\\s)من\\s+(?!حساب|بطاق|خلال)(\\S.*?)' + STOP_AR), toAR = new RegExp('(?:الي|الى|لصالح)\\s+(?!حساب|بطاق)(\\S.*?)' + STOP_AR), toEN = new RegExp('\\bto\\s+(?!your|another|account)(\\S.*?)' + STOP_EN, 'i'), fromEN = new RegExp('\\bfrom\\s+(?!your|account)(\\S.*?)' + STOP_EN, 'i');
    var set = function (kind, dir, name, cat) { o.kind = kind; o.dir = dir; var at = t.indexOf(name); o.name = at < 0 ? name : own.substr(at, name.length); o.cat = cat; return o; };
    // QNB writes the place after "@", sometimes with the shop's own number behind it, and gives no date.
    var spot = /@\s*(\S.*?)(?=\s*,|\s+(?:with|has been|your|on \d)\b|\.\s|\.?$)/i.exec(body), place = spot ? tidy(spot[1]).replace(/\s+\d{4,}$/, '') : '';
    // Banque Misr runs its words together: "مبلغ EGP 10 فيSHOP بتاريخ".
    if (!place) { spot = /خصم ?مبلغ.*?\d\s*(?:جم|جنيه|EGP|USD|EUR)?\s*ف[يى]\s*(?!حساب|بطاق|\d)(\S.*?)(?=\s*(?:بتاريخ|يوم \d|الساع|الرصيد|المتاح)|[،,]|$)/i.exec(t); if (spot) place = tidy(spot[1]); }
    if (has(/had an? successful transaction of/i)) return /\bATM\d*\b|cash ?withdraw/i.test(place) ? set('atm', 'cash', 'سحب كاش', 'cash') : set('buy', 'out', place || 'مشتريات', guess(place));
    if (has(/\brefund|\brevers|تم رد|مرتجع|استرداد|رد مبلغ|عكس (ال)?عملي/i)) { var r = place || pick(body, [shopAR, fromAR, shopEN]); return set('refund', 'back', r || 'مرتجع', guess(r)); }
    if (has(/سداد مبلغ.*(بطاق|ائتمان)|تحويل.{0,60}(الي|الى|ل)\s*بطاق\S*.{0,20}ائتمان|transfer.{0,60}\bto (your |a )?credit card|(سداد|ايداع|اضاف[هة]).{0,60}بطاق.{0,20}ائتمان|بطاق.{0,20}ائتمان.{0,40}(سداد|ايداع|اضاف[هة])|payment.*(received|credited).*card|card payment/i) || (!place && !has(/charged|purchase/i) && has(/credit card.{0,60}\b(payment|credited|settled)|\bpayment.{0,40}\b(to|for|towards) (your )?credit card/i))) return set('cardpay', 'move', 'سداد الكارت', 'move');
    if (has(/salary|payroll|wages|(^|[^ء-ي])(ال|لل)?(مرتب|راتب|مرتبك|راتبك|مرتبكم|راتبكم)([^ء-ي]|$)/i)) return set('salary', 'in', 'المرتب', 'salary');
    if (has(/(تحويل|ايداع|اضافه|اضافة).*((الي|الى|ل|في|فى) ?حساب(ك|كم))|تم (اضافة|اضافه|ايداع)|\bcredited\b|\breceived\b|\bdeposit/i) && !has(/من حسابك/)) return set('in', 'in', pick(body, [fromAR, fromEN]) || 'تحويل وارد', 'income');
    if (has(/\b(fees?|commission|charges|stamp duty)\b|رسوم|عموله|عمولة|دمغه|دمغة|مصاريف اداري/i) && !has(/شراء|purchase/i)) return set('fee', 'out', 'رسوم بنك', 'fees');
    if (has(/سحب|withdraw|\bATM\d*\b/i)) return set('atm', 'cash', 'سحب كاش', 'cash');
    if (has(/تحويل|\btransfer/i) || (has(/خصم/) && toAR.test(body) && !shopAR.test(body))) { var n = pick(body, [toAR, toEN]); return set('out', 'out', n || 'تحويل', n && guess(n) === 'other' ? 'send' : guess(n)); }
    if (has(/charged|purchase|spent|debited|\bpaid\b|used at|شراء|خصم|دفع/i)) { var p = place || pick(body, [shopAR, shopEN, toAR, fromAR]); return set('buy', 'out', p || 'مشتريات', guess(p)); }
    return { ok: false, why: 'unknown' };
  }
  // "بنزين 500" or "500 قهوة"
  function quick(s) {
    var t = clean(s), m = new RegExp(NUM).exec(t); if (!m) return null;
    var v = parseFloat(m[1].replace(/,/g, '')); if (!(v > 0)) return null;
    if (new RegExp('^' + '\\s*(الاف|الف)').test(t.slice(m.index + m[1].length)) && v < 1000) v *= 1000;
    var n = t.replace(m[1], ' ').replace(/(^|\s)(جنيه|جم|ج\.م|egp|le|صرفت|دفعت|اشتريت|جبت|ب|في|على|علي|الاف|الف)(?=\s|$)/gi, ' ').replace(/(^|\s)(في|ب)(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim();
    return { amt: Math.round(v * 100) / 100, name: n.slice(0, 40), cat: guess(n) };
  }
  function key(n) { return clean(n).toLowerCase().replace(/[^a-z\u0621-\u064a ]/g, ' ').replace(/\s+/g, ' ').trim().split(' ').slice(0, 3).join(' '); }
  return { read: read, quick: quick, guess: guess, key: key, clean: clean };
})();
if (typeof module !== 'undefined') module.exports = Reader;
