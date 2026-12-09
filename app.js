'use strict';
const DEMO = /[?&]demo=1/.test(location.search);
const QP = new URLSearchParams(location.search); const VARIANT = 1; const CLEAN = QP.get('clean') === '1'; let seg = QP.get('seg') || 'neg';
if (/[?&]demo=1/.test(location.search) && QP.get('now')) { const [hh, mm] = QP.get('now').split(':'); const n0 = new Date(); n0.setHours(+hh, +mm, 0, 0); window.__now = n0; }
const KEY = DEMO ? 'qt2-demo' : 'qt2';
const ALLOWED_BASE = [11, 11, 10, 10, 9, 8, 8, 7, 6, 5, 4, 3, 2, 0];
const DELAY_BASE = [30, 45, 60, 75, 90, 105, 120, 135, 150, 180, 210, 240, 300];
const FOCUS = [
  'علبة اليوم فيها عدد سجاير اليوم بس، وقهوة الصبح في مكان جديد.',
  'نفس العدد، تأخير أكبر. بين كل سيجارة والتانية ساعة ونص على الأقل.',
  'الغي سيجارة واحدة ثابتة، الأفضل اللي بعد الأكل، واستبدلها بمشية 5 دقايق وغسيل سنان.',
  'يوم الشغل والتوتر: جرب بديل الـ 5 دقايق مرة واحدة على الأقل قبل أي سيجارة شغل.',
  'من النهاردة اشرب نص السيجارة بس وطفيها. النص الأخير هو الأقوى.',
  'مفيش تدخين جوه البيت ولا العربية خالص. كل سيجارة خروج مخصوص.',
  'نص الطريق. خد مكافأة اليوم السابع اللي اخترتها وراجع جدول متابعتك.',
  'حدد أوقات سجاير النهاردة من الصبح والتزم بيها. مفيش سجاير عفوية.',
  'قهوة الصبح بقت من غير سيجارة خالص. دي عادتك الجديدة، حافظ عليها.',
  'نص يومك على الأقل بقى خالي من التدخين. في الشغل، بديل الـ 5 دقايق هو الأساس.',
  'سجاير قليلة في أوقات ثابتة. احتفل بأي إنجاز من قايمة المكافآت، مش بسيجارة.',
  'جهز ليوم الصفر: نضف البيت والعربية وهوّيهم واغسل أي هدوم ريحتها دخان.',
  'آخر سجاير في الخطة، في أوقات محددة. بالليل ارم أي سجاير أو والعات فاضلة.',
  'يوم الصفر: مفيش سيجارة النهاردة. املأ اليوم من أوله، ولبان ومية في جيبك.',
];
const QUOTES_NEG = [
  'كل مرة بتقاوم فيها، العادة بتضعف شوية.',
  'الرغبة بتيجي وبتعدي، وانت أقوى منها.',
  'مش لازم تبقى مثالي، بس كمّل.',
  'فلوسك وصحتك بيرجعوا لك يوم ورا يوم.',
  'اللحظة الصعبة بتعدي في دقايق، وفخرك بيفضل.',
  'انت مش بتمنع حاجة، انت بترجع حريتك.',
  'كل يوم جوه الحد بيبني عادة جديدة.',
  'جسمك بيشكرك دلوقتي، حتى لو مش حاسس.',
  'لو زليت، ارجع فورا. الخطة بتتصلح مش بتترمي.',
  'انت عملت أصعب حاجة: قررت. الباقي خطوات.',
];
const QUOTES_POS = [
  'خطوة صغيرة كل يوم أحسن من قفزة مرة في الشهر.',
  'اللي بيكرر الحاجة الحلوة، بيبقى هو الحاجة دي.',
  'النهاردة عملت حاجة لنفسك. ده كفاية يومك.',
  'الاستمرار أهم من الكمال.',
  'عادة صغيرة النهاردة، شخص أقوى بكرة.',
];
const QUOTES_SLIP = [
  'عادي، اللي حصل حصل. المهم الخطوة الجاية.',
  'زلة مش نهاية. كمّل باقي اليوم بنفس الخطة.',
  'انت بتتعلم إيه بيشدك، وده نص الحل.',
  'متجلدش نفسك. خد نفس وكمل.',
];
const REASONS = ['توتر', 'ملل', 'بعد الأكل', 'قهوة / شاي', 'صحاب / خروجة', 'شغل', 'سواقة', 'تعب', 'عصبية', 'عادة بس'];
const WD = ['الأحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const LEVELS = [[0, 'مبتدئ'], [40, 'بيحاول'], [100, 'ثابت'], [200, 'قوي'], [350, 'محارب'], [550, 'بطل'], [800, 'أسطورة']];
const TEMPLATES = [
  { type: 'neg', icon: '🚬', name: 'السجاير', unit: 'سيجارة', times: 12, step: 1, pack: 20, price: 6.8, days: 14, delays: true, smoking: true },
  { type: 'neg', icon: '☕', name: 'القهوة', unit: 'كوباية', times: 4, step: 1, pack: 1, price: 1.2, days: 14 },
  { type: 'neg', icon: '🍵', name: 'الشاي', unit: 'كوباية', times: 5, step: 1, pack: 1, price: 0.5, days: 14 },
  { type: 'neg', icon: '🍬', name: 'السكر', unit: 'حاجة حلوة', times: 5, step: 1, pack: 1, price: 1, days: 14 },
  { type: 'neg', icon: '🥤', name: 'المشروبات الغازية', unit: 'علبة', times: 2, step: 1, pack: 1, price: 1.5, days: 14 },
  { type: 'neg', icon: '📱', name: 'الموبايل', unit: 'دقيقة', times: 180, step: 15, pack: 1, price: 0, days: 14 },
  { type: 'pos', icon: '📖', name: 'قراءة 10 دقايق', unit: 'مرة', times: 1, step: 1, days: 7 },
  { type: 'pos', icon: '🚶', name: 'مشي', unit: 'مرة', times: 1, step: 1, days: 7 },
  { type: 'pos', icon: '📚', name: 'مذاكرة', unit: 'مرة', times: 1, step: 1, days: 7 },
  { type: 'pos', icon: '💧', name: 'شرب مية', unit: 'كوباية', times: 8, step: 1, days: 7 },
  { type: 'pos', icon: '🏋️', name: 'رياضة', unit: 'مرة', times: 1, step: 1, days: 7 },
  { type: 'cus', icon: '✨', name: '', unit: 'مرة', times: 1, step: 1, days: 14 },
];

// ---------- helpers ----------
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dstr = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseD = s => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; };
const addDays = (d, n) => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() + n); return x; };
const dayDiff = (a, b) => Math.round((new Date(b.getFullYear(), b.getMonth(), b.getDate()) - new Date(a.getFullYear(), a.getMonth(), a.getDate())) / 86400000);
const money = n => `${(Math.round(n * 100) / 100).toFixed(2)} €`;
const uid = () => Math.random().toString(36).slice(2, 9);
const addMin = (hhmm, min) => { const m = /^(\d{1,2}):(\d{2})/.exec(hhmm || ''); if (!m) return hhmm; const t = +m[1] * 60 + +m[2] + min; return `${String(Math.floor(t / 60) % 24).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`; };
const hourLabel = h => h === 0 ? '12 ص' : h < 12 ? `${h} ص` : h === 12 ? '12 م' : `${h - 12} م`;
const fmtT = iso => { const d = new Date(iso); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const round5 = n => Math.round(n / 5) * 5;
const now = () => DEMO && window.__now ? window.__now : new Date();

function buildSchedule(h) {
  const base = h.times, N = h.days, out = [];
  for (let i = 0; i < N; i++) {
    if (i === N - 1) { out.push({ allowed: 0, delay: null }); continue; }
    const idx = Math.min(12, Math.round(N > 1 ? (i / (N - 1)) * 13 : 0));
    let allowed = Math.max(0, Math.round(ALLOWED_BASE[idx] * Math.max(1, base - h.step) / 11));
    if (h.step > 1) allowed = Math.round(allowed / h.step) * h.step;
    out.push({ allowed, delay: round5(DELAY_BASE[idx]) });
  }
  return out;
}

// ---------- state ----------
function defaultState() {
  const t = TEMPLATES[0];
  const h = { id: 'smoke', ...t, start: '2026-12-09', wake: '07:00', active: [0, 1, 2, 3, 4, 5, 6] };
  const st = { v: 2, theme: 'auto', sound: true, habits: [h], logs: [], urges: [], badges: {}, celebrated: {} };
  try { // bring over v1 data from the same origin
    const lg = JSON.parse(localStorage.getItem('qs-log.v1') || '[]');
    const s1 = JSON.parse(localStorage.getItem('qs-settings.v1') || 'null');
    if (s1) { h.times = s1.baseline || h.times; h.days = s1.days || h.days; h.pack = s1.packSize || h.pack; h.price = s1.packPrice || h.price; h.start = s1.startDate || h.start; h.wake = s1.wakeTime || h.wake; if (s1.soundOn === false) st.sound = false; }
    lg.forEach(iso => st.logs.push({ id: uid(), h: 'smoke', t: iso, n: 1 }));
  } catch (e) { }
  return st;
}
function demoState() {
  const st = defaultState(); st.logs = [];
  const today = new Date(); const start = addDays(today, -6);
  st.habits[0].start = dstr(start);
  st.habits.push({ id: 'cof', ...TEMPLATES[1], start: dstr(addDays(today, -4)), active: [0, 1, 2, 3, 4, 5, 6] });
  st.habits.push({ id: 'read', ...TEMPLATES[6], start: dstr(addDays(today, -5)), active: [0, 1, 2, 3, 4, 6] });
  const hrs = [8, 10, 13, 15, 15, 17, 17, 20, 22, 16, 11, 19];
  const sch = buildSchedule(st.habits[0]);
  for (let d = 0; d < 7; d++) {
    const day = addDays(start, d); const n = d === 6 ? 2 : Math.max(0, sch[d].allowed + (d === 2 ? 2 : 0) - (d % 2));
    for (let k = 0; k < n; k++) { const t = new Date(day); t.setHours(hrs[(k + d) % hrs.length], (k * 17) % 60); if (t <= today) st.logs.push({ id: uid(), h: 'smoke', t: t.toISOString(), n: 1, reason: ['توتر', 'بعد الأكل', 'ملل', 'شغل'][k % 4] }); }
    if (d < 5) { const t = new Date(day); t.setHours(9); st.logs.push({ id: uid(), h: 'cof', t: t.toISOString(), n: 1 }); }
    if (d >= 1 && d < 6) { const t = new Date(day); t.setHours(21); st.logs.push({ id: uid(), h: 'read', t: t.toISOString(), n: 1 }); }
  }
  st.urges = [{ t: new Date().toISOString(), h: 'smoke', beat: true }, { t: new Date().toISOString(), h: 'smoke', beat: true }];
  const q = new URLSearchParams(location.search); if (q.get('theme')) st.theme = q.get('theme'); st.letter = 'عشان بناتي ونفسي. عايز أتنفس من غير كحة وأجري معاهم من غير ما أتعب.'; st.goal = { name: 'سماعات جديدة', amount: 50 };
  { const T = dstr(now()), ids = [1,15,19,24,29,32]; st.diet = { limit: 1800, goals: { water: 8, veg: 4, pro: 3 }, days: {}, weights: [{d:'2026-11-18',kg:92.4},{d:'2026-11-25',kg:91.6},{d:'2026-12-02',kg:91.1},{d:'2026-12-09',kg:90.7}] }; st.diet.days[T] = { e: [[15,'b'],[16,'b'],[28,'b'],[19,'l'],[8,'l'],[7,'l'],[3,'l'],[27,'s']].map(([f,m]) => ({ id: uid(), f, m })), w: 5, v: 2, p: 1, done: { b: 1 } }; for (let i = 1; i < 7; i++) st.diet.days[dstr(addDays(now(), -i))] = { e: [3,8,15,16,27,28,9].slice(0, 3 + (i % 4)).map(f => ({ id: uid(), f })), w: 6, v: 3, p: 2 }; }
  return st;
}
let S;
function load() {
  if (DEMO) return demoState();
  try { const r = localStorage.getItem(KEY); if (r) { const s = JSON.parse(r); if (s && s.habits) return s; } } catch (e) { }
  return defaultState();
}
function save() { if (DEMO) return; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
S = load();
let tab = (new URLSearchParams(location.search).get('tab')) || 'today';
let repSel = 'all';
let timer = null; // {end, hid, iv}

// ---------- plan maths ----------
const H = id => S.habits.find(h => h.id === id);
const schedCache = new Map();
function schedOf(h) { const k = `${h.times}|${h.days}|${h.step}`; if (!schedCache.has(k)) schedCache.set(k, buildSchedule(h)); return schedCache.get(k); }
const countOn = (hid, ds) => S.logs.filter(l => l.h === hid && dstr(new Date(l.t)) === ds).reduce((a, l) => a + (l.n || 1), 0);
function dayInfo(h, date) {
  const start = parseD(h.start) || new Date(); const idx = dayDiff(start, date) + 1; const ds = dstr(date); const count = countOn(h.id, ds);
  if (idx < 1) return { idx, state: 'pre', count, limit: null };
  if (h.type === 'neg') {
    const sc = schedOf(h); const limit = idx <= h.days ? sc[idx - 1].allowed : 0;
    return { idx, state: idx > h.days ? 'post' : 'plan', count, limit, ok: count <= limit, delay: idx <= h.days ? sc[idx - 1].delay : null };
  }
  const act = (h.active || []).includes(date.getDay());
  return { idx, state: act ? 'plan' : 'rest', count, limit: act ? h.times : 0, ok: !act || count >= h.times, active: act };
}
const monday = d => { const x = new Date(d.getFullYear(), d.getMonth(), d.getDate()); x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); return x; };
const weekKey = d => dstr(monday(d));
function graceSet(h) {
  const set = {}, seen = {};
  finishedDays(h).forEach(d => { const di = dayInfo(h, d); if (di.state === 'pre' || di.state === 'rest') return; const wk = weekKey(d); if (!di.ok && !seen[wk]) { seen[wk] = 1; set[dstr(d)] = 1; } });
  return set;
}
function streak(h) {
  const t = now(); const tod = dayInfo(h, t); let s = 0; let d = addDays(t, -1); const gs = graceSet(h);
  if (h.type === 'pos' && tod.state === 'plan' && tod.ok) s++;
  for (let i = 0; i < 400; i++) { const di = dayInfo(h, d); if (di.state === 'pre') break; if (di.state === 'rest') { d = addDays(d, -1); continue; } if (!di.ok) { if (gs[dstr(d)]) { d = addDays(d, -1); continue; } break; } s++; d = addDays(d, -1); }
  return s;
}
function finishedDays(h) { const t = now(); const out = []; const start = parseD(h.start); if (!start) return out; const n = dayDiff(start, t); for (let i = 0; i < n; i++) out.push(addDays(start, i)); return out; }
function stats(h) {
  const unitPrice = h.type === 'neg' && h.pack ? (h.price || 0) / h.pack : 0;
  let avoided = 0, okDays = 0, zeroDays = 0, comeback = false, prevBad = false;
  finishedDays(h).forEach(d => { const di = dayInfo(h, d); if (di.state === 'rest') return; if (h.type === 'neg') { avoided += Math.max(0, h.times - di.count); } if (di.ok) { okDays++; if (h.type === 'neg' && di.limit === 0) zeroDays++; if (prevBad) comeback = true; prevBad = false; } else prevBad = true; });
  return { avoided, saved: avoided * unitPrice, okDays, zeroDays, comeback, streak: streak(h), unitPrice };
}
function xpInfo() {
  let xp = 0, okDays = 0, zero = 0, saved = 0, best = 0, comeback = false, reasons = 0;
  S.habits.forEach(h => { const st = stats(h); okDays += st.okDays; zero += st.zeroDays; saved += st.saved; best = Math.max(best, st.streak); comeback = comeback || st.comeback; xp += st.okDays * 20 + st.zeroDays * 50; if (h.type === 'pos') xp += S.logs.filter(l => l.h === h.id).length * 2; });
  const beat = (S.urges || []).filter(u => u.beat).length; xp += beat * 10;
  reasons = S.logs.filter(l => l.reason).length; xp += reasons * 2;
  xp += Object.keys(S.badges).filter(k => k.indexOf('wk') === 0).length * 30;
  let lvl = 0; LEVELS.forEach((l, i) => { if (xp >= l[0]) lvl = i; });
  const next = LEVELS[lvl + 1];
  return { xp, lvl, name: LEVELS[lvl][1], next: next ? next[0] : null, base: LEVELS[lvl][0], okDays, zero, saved, best, comeback, beat, reasons };
}
const BADGES = [
  { id: 'd1', i: '🌱', n: 'أول يوم نضيف', d: 'خلصت يوم جوه الحد', t: x => x.okDays >= 1 },
  { id: 's3', i: '🔥', n: '3 أيام ورا بعض', d: 'سلسلة 3 أيام', t: x => x.best >= 3 },
  { id: 's7', i: '🏅', n: 'أسبوع كامل', d: 'سلسلة 7 أيام', t: x => x.best >= 7 },
  { id: 's14', i: '👑', n: '14 يوم', d: 'سلسلة 14 يوم', t: x => x.best >= 14 },
  { id: 'z', i: '🎯', n: 'يوم الصفر', d: 'يوم من غير الحاجة خالص', t: x => x.zero >= 1 },
  { id: 'm10', i: '💶', n: 'وفّرت 10 يورو', d: 'من الحاجات اللي بطلتها', t: x => x.saved >= 10 },
  { id: 'm50', i: '💰', n: 'وفّرت 50 يورو', d: 'فلوس رجعت لجيبك', t: x => x.saved >= 50 },
  { id: 'u1', i: '🧘', n: 'غلبت رغبة', d: 'أول رغبة عدّت', t: x => x.beat >= 1 },
  { id: 'u10', i: '🛡️', n: 'درع الصبر', d: '10 رغبات غلبتها', t: x => x.beat >= 10 },
  { id: 'cb', i: '💪', n: 'رجعت أقوى', d: 'يوم نضيف بعد يوم وحش', t: x => x.comeback },
  { id: 'rs', i: '🔍', n: 'فاهم نفسك', d: 'سجلت سبب 5 مرات', t: x => x.reasons >= 5 },
  { id: 'h2', i: '🧩', n: 'أكتر من عادة', d: 'بتتابع عادتين أو أكتر', t: x => S.habits.length >= 2 },
];


// ---------- health, challenge, goal, reminder ----------
const HEALTH = [
  [1 / 3, 'بعد 20 دقيقة: نبض قلبك وضغط دمك بيبدأوا ينزلوا.'],
  [12, 'بعد 12 ساعة: أول أكسيد الكربون في دمك رجع لمعدله الطبيعي.'],
  [336, 'من أسبوعين لـ 3 شهور: الدورة الدموية بتتحسن ووظيفة الرئة بتزيد.'],
  [720, 'من شهر لـ 9 شهور: الكحة وضيق النفس بيقلوا.'],
  [8760, 'بعد سنة: خطر أمراض القلب التاجية حوالي نص خطر المدخن.'],
  [43800, 'بعد 5 سنين: خطر السكتة الدماغية بينزل لمستوى غير المدخن (بين 5 و15 سنة).'],
  [87600, 'بعد 10 سنين: خطر سرطان الرئة بيقع لحوالي النص.'],
];
function fmtDur(hrs) { if (hrs < 1) return `${Math.max(1, Math.round(hrs * 60))} دقيقة`; if (hrs < 48) return `${Math.floor(hrs)} ساعة`; if (hrs < 24 * 60) return `${Math.floor(hrs / 24)} يوم`; if (hrs < 24 * 730) return `${Math.floor(hrs / 24 / 30)} شهر`; return `${Math.floor(hrs / 24 / 365)} سنة`; }
function healthCard() {
  const h = S.habits.find(x => x.type === 'neg' && x.smoking); if (!h) return '';
  const start = parseD(h.start); if (!start || now() < start) return '';
  const mine = S.logs.filter(l => l.h === h.id); const last = mine.length ? new Date(mine[mine.length - 1].t) : start;
  const ref = last > start ? last : start; const hrs = Math.max(0, (now() - ref) / 3600000);
  let reached = -1; HEALTH.forEach((m, i) => { if (hrs >= m[0]) reached = i; });
  const nxt = HEALTH[reached + 1];
  return `<div class="card hl"><h3>🫀 صحتك دلوقتي</h3><div class="sub">من آخر سيجارة: <b>${fmtDur(hrs)}</b></div>${reached >= 0 ? `<div class="hlok">✅ ${esc(HEALTH[reached][1])}</div>` : ''}${nxt ? `<div class="hlnx">⏳ الجاي بعد ${fmtDur(nxt[0] - hrs)}: ${esc(nxt[1])}</div>` : ''}<div class="sub" style="margin-top:6px">المصدر: منظمة الصحة العالمية. الفوايد بتتحسب من آخر سيجارة وبتكمل لما تبطل خالص.</div></div>`;
}
const CHALL = [
  { id: 'meal', t: 'تحدي الأسبوع: 3 أيام من غير سيجارة بعد الأكل', d: 'اليوم بيتحسب لو ما سجلتش سيجارة بسبب «بعد الأكل». سجّل السبب لما تزل.', f: (h, d, ls) => !ls.some(l => l.reason === 'بعد الأكل') },
  { id: 'noon', t: 'تحدي الأسبوع: 3 أيام من غير سيجارة قبل الضهر', d: 'اليوم بيتحسب لو أول سيجارة بعد 12 الضهر.', f: (h, d, ls) => !ls.some(l => new Date(l.t).getHours() < 12), today: () => now().getHours() >= 12 },
  { id: 'lim', t: 'تحدي الأسبوع: 3 أيام جوه الحد', d: 'اليوم بيتحسب لو خلص جوه الحد المسموح.', f: (h, d) => dayInfo(h, d).ok },
  { id: 'urge', t: 'تحدي الأسبوع: اغلب 3 رغبات بالمؤقت', d: 'كل مرة تكمل مؤقت الـ 5 دقايق وتدوس «غلبتها».', u: true },
];
function challenge() {
  const h = S.habits.find(x => x.type === 'neg' && x.smoking) || S.habits.find(x => x.type === 'neg'); if (!h) return null;
  const t = now(); const mon = monday(t); const wk = Math.floor(dayDiff(new Date(2026, 11, 7), mon) / 7); const c = CHALL[((wk % 4) + 4) % 4];
  let n = 0;
  if (c.u) n = (S.urges || []).filter(u => u.beat && new Date(u.t) >= mon).length;
  else for (let i = 0; i < 7; i++) { const d = addDays(mon, i); const di = dayInfo(h, d); if (di.state === 'pre' || d > t) continue; const isToday = dstr(d) === dstr(t); if (isToday && !(c.today && c.today())) continue; const ls = S.logs.filter(l => l.h === h.id && dstr(new Date(l.t)) === dstr(d)); if (c.f(h, d, ls)) n++; }
  return { c, n: Math.min(3, n), key: 'wk' + weekKey(t), h };
}
function challengeCard() {
  const x = challenge(); if (!x) return '';
  const done = !!S.badges[x.key]; const gs = graceSet(x.h); const used = Object.keys(gs).some(k => weekKey(parseD(k)) === weekKey(now()));
  return `<div class="card"><h3>🎖️ ${esc(x.c.t.replace('تحدي الأسبوع: ', ''))}</h3><div class="sub">تحدي الأسبوع · ${esc(x.c.d)}</div><div class="bar" style="margin:10px 0"><i style="width:${x.n / 3 * 100}%"></i></div><div class="sub">${done ? '🎉 خلصت التحدي وخدت الشارة (+30 نقطة)' : `<bdi>${x.n}</bdi> من <bdi>3</bdi>`}</div><div class="sub" style="margin-top:8px">🛡️ يوم السماح الأسبوعي: ${used ? 'اتستخدم الأسبوع ده' : 'لسه متاح. أول يوم زيادة في الأسبوع مش بيكسر سلسلتك'}</div></div>`;
}
function savedTotal() { return xpInfo().saved; }
function goalCard() {
  const g = S.goal; const sv = savedTotal();
  if (!g || !g.amount) return `<div class="card"><h3>🎯 هدف الفلوس</h3><div class="sub">فلوس السجاير اللي بتوفرها تروح لحاجة بتحبها. سمّي الهدف وشوف الشريط بيكبر.</div><div style="margin-top:10px"><button class="btn pri sm" data-a="goaledit">حط هدف</button></div></div>`;
  const pct = Math.min(1, sv / g.amount);
  return `<div class="card"><div class="hrow"><h3 style="flex:1;margin:0">🎯 ${esc(g.name)}</h3><button class="btn ghost sm" data-a="goaledit">تعديل</button></div><div class="mid"><div class="big" style="font-size:34px">${money(sv)}</div><div class="sub">من <bdi>${money(g.amount)}</bdi></div></div><div class="bar"><i style="width:${pct * 100}%"></i></div><div class="sub" style="margin-top:6px">${pct >= 1 ? '🎉 وصلت للهدف! تستاهل.' : `فاضل <bdi>${money(g.amount - sv)}</bdi>`}</div></div>`;
}
function letterCard(edit) {
  if (!S.letter) return edit ? `<div class="card"><h3>💌 رسالة لنفسي</h3><div class="sub">اكتب مرة واحدة ليه بتبطل. هتظهرلك وقت أصعب ساعة وفي مؤقت الرغبة.</div><div style="margin-top:10px"><button class="btn pri sm" data-a="lettereditm">اكتب رسالتك</button></div></div>` : '';
  return `<div class="card letter"><div class="hrow"><h3 style="flex:1;margin:0">💌 رسالتك لنفسك</h3>${edit ? '<button class="btn ghost sm" data-a="lettereditm">تعديل</button>' : ''}</div><div class="ltxt">${esc(S.letter)}</div></div>`;
}
function weakestNow() {
  const negs = S.habits.filter(h => h.type === 'neg').map(h => h.id); let ls = weekLogs(negs);
  if (ls.length < 5) ls = S.logs.filter(l => negs.includes(l.h)); if (ls.length < 5) return null; return weakest(ls);
}
function reminderBanner() {
  const w = weakestNow(); if (!w) return ''; const t = now(); const m = t.getHours() * 60 + t.getMinutes(); const target = w.i * 60;
  if (m < target - 30 || m >= target + 60) return '';
  return `<div class="card rem"><div class="hname">⏰ ${m < target ? 'قرّب' : 'جه'} وقت أصعب ساعة عندك (${hourLabel(w.i)})</div><div class="sub" style="margin:4px 0 8px">جهز بديل قبلها: مية، مشي 5 دقايق، أو المؤقت.</div>${S.letter ? `<div class="ltxt">💌 ${esc(S.letter)}</div>` : ''}<button class="btn pri sm" data-a="urge" data-h="">🧘 افتح مؤقت الرغبة</button></div>`;
}
function makeICS(hour) {
  const t = now(); const st = new Date(t.getFullYear(), t.getMonth(), t.getDate(), hour, 0); st.setMinutes(st.getMinutes() - 30); const en = new Date(st.getTime() + 15 * 60000);
  const f = d => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  const msg = 'قرّب وقت أصعب ساعة. خد مية وامشي 5 دقايق' + (S.letter ? ': ' + S.letter.replace(/[\r\n]+/g, ' ') : '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//quit-tracker//AR', 'BEGIN:VEVENT', 'UID:qt-weak-' + uid() + '@quit-tracker', 'DTSTAMP:' + t.toISOString().replace(/[-:]/g, '').replace(/\.\d+/, ''), 'DTSTART:' + f(st), 'DTEND:' + f(en), 'RRULE:FREQ=DAILY', 'SUMMARY:⏰ قرّب وقت أصعب ساعة', 'DESCRIPTION:' + msg, 'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:' + msg, 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}

// ---------- sound / fx ----------
let actx;
function tone(freqs, type, dur, gap, vol) {
  if (!S.sound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state === 'suspended') actx.resume();
    freqs.forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = type; o.frequency.value = f; const t = actx.currentTime + i * gap; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.03); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(g); g.connect(actx.destination); o.start(t); o.stop(t + dur + 0.05); });
  } catch (e) { }
}
const playCheer = () => tone([523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5], 'triangle', 0.32, 0.12, 0.25);
const playSad = () => tone([392, 330, 262], 'sine', 0.6, 0.32, 0.14);
const playTick = () => tone([660, 880], 'sine', 0.2, 0.12, 0.15);
function confetti() { if (CLEAN) return; const c = document.createElement('div'); c.className = 'conf'; const em = ['🎉', '⭐', '✨', '🏆', '🎈', '💚']; for (let i = 0; i < 34; i++) { const s = document.createElement('span'); s.textContent = em[i % em.length]; s.style.left = Math.random() * 100 + '%'; s.style.animationDelay = Math.random() * 0.8 + 's'; c.appendChild(s); } document.body.appendChild(c); setTimeout(() => c.remove(), 3800); }
function toast(msg, ms) { if (CLEAN) return; const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), ms || 3200); }
const pick = a => a[Math.floor(Math.random() * a.length)];
const hq = a => a[Math.floor(now().getTime() / 3600000) % a.length];

function checkBadges() {
  const x = xpInfo(); const fresh = [];
  BADGES.forEach(b => { if (!S.badges[b.id] && b.t(x)) { S.badges[b.id] = dstr(now()); fresh.push(b); } });
  const ch = challenge(); if (ch && ch.n >= 3 && !S.badges[ch.key]) { S.badges[ch.key] = dstr(now()); fresh.unshift({ n: 'تحدي الأسبوع' }); }
  if (fresh.length) { save(); setTimeout(() => { toast(`🏆 إنجاز جديد: ${fresh[0].n}`, 3800); confetti(); playCheer(); }, 250); }
}

// ---------- charts ----------
function hourCounts(logs) { const a = Array(24).fill(0); logs.forEach(l => { a[new Date(l.t).getHours()] += l.n || 1; }); return a; }
function hourChart(a, hotIdx) {
  const mx = Math.max(1, ...a);
  return `<div class="bars">${a.map((v, i) => `<div class="b"><i class="${i === hotIdx && v ? 'hot' : ''}" style="height:${v / mx * 100}%"></i></div>`).join('')}</div><div class="bl">${a.map((v, i) => `<span>${i % 3 === 0 ? i : ''}</span>`).join('')}</div>`;
}
function weakest(logs) { const a = hourCounts(logs); const mx = Math.max(...a); if (!mx) return null; const i = a.indexOf(mx); return { a, i, n: mx, top: a.map((v, k) => [v, k]).filter(x => x[0] > 0).sort((p, q) => q[0] - p[0]).slice(0, 3) }; }
function weekLogs(hids) { const from = addDays(now(), -6); from.setHours(0, 0, 0, 0); return S.logs.filter(l => hids.includes(l.h) && new Date(l.t) >= from); }
function dayChart(h, n) {
  const days = []; for (let i = n - 1; i >= 0; i--) days.push(addDays(now(), -i));
  const infos = days.map(d => dayInfo(h, d)); const mx = Math.max(1, ...infos.map(i => Math.max(i.count, i.limit || 0)));
  return `<div class="bars">${infos.map(i => `<div class="b"><i class="${i.state === 'pre' ? 'mute' : (h.type === 'neg' ? (i.count > i.limit ? 'hot' : '') : (i.ok ? '' : 'mute'))}" style="height:${i.count / mx * 100}%"></i>${i.limit ? `<u style="bottom:${i.limit / mx * 100}%"></u>` : ''}</div>`).join('')}</div><div class="bl">${days.map(d => `<span>${d.getDate()}</span>`).join('')}</div>`;
}

// ---------- views ----------
function habitCard(h) {
  const t = now(); const di = dayInfo(h, t); const st = stats(h); const neg = h.type === 'neg';
  const head = `<div class="hrow"><div class="ico">${esc(h.icon)}</div><div style="flex:1"><div class="hname">${esc(h.name)}</div><div class="sub">${neg ? (di.state === 'pre' ? `بتبدأ ${esc(h.start)}` : di.state === 'post' ? 'خلصت الخطة، الحد صفر' : `اليوم <bdi>${di.idx}</bdi> من <bdi>${h.days}</bdi>`) : (di.state === 'pre' ? `بتبدأ ${esc(h.start)}` : di.state === 'rest' ? 'يوم راحة' : `الهدف النهاردة <bdi>${h.times}</bdi> ${esc(h.unit)}`)} · سلسلة <bdi>${st.streak}</bdi></div></div></div>`;
  let body = (di.state !== 'pre' && graceSet(h)[dstr(addDays(t, -1))]) ? '<div class="note">🛡️ امبارح كان يوم السماح بتاع الأسبوع، وسلسلتك لسه شغالة.</div>' : '';
  if (di.state === 'pre') body += `<div class="note">لسه ما بدأتش. جهز نفسك، وتقدر تسجل من يوم البدء.</div>`;
  else if (neg) {
    const rem = di.limit - di.count; const over = rem < 0; const pct = di.limit ? Math.min(1, di.count / di.limit) : (di.count ? 1 : 0);
    body += `<div class="mid"><div><div class="big ${over ? 'over' : ''}">${over ? '+' + (-rem) : rem}</div><div class="sub">${over ? 'زيادة عن المسموح' : 'فاضلك النهاردة'} (${esc(h.unit)})</div></div><div class="sub" style="text-align:left">${esc(h.unit)} النهاردة: <bdi>${di.count}</bdi><br>المسموح: <bdi>${di.limit}</bdi></div></div><div class="bar ${over ? 'over' : ''}"><i style="width:${pct * 100}%"></i></div>`;
    if (di.limit > 0 || di.count > 0) body += `<div style="margin-top:12px"><button class="btn neg full" data-a="log" data-h="${h.id}">سجّل ${esc(h.unit)}${h.step > 1 ? ' (' + h.step + ')' : ''}</button></div>`;
    else body += `<div class="note">يوم الصفر: النهاردة مفيش. كل رغبة بتعدي في دقايق.</div>`;
    const last = S.logs.filter(l => l.h === h.id && dstr(new Date(l.t)) === dstr(t)).slice(-1)[0];
    const first = h.delays && di.delay != null ? addMin(h.wake || '07:00', di.delay) : null;
    const tom = di.idx < h.days ? schedOf(h)[di.idx].allowed : 0;
    body += `<div class="chips">${first ? `<div class="chip"><div class="t">أول مرة بعد</div><div class="v"><bdi>${first}</bdi></div></div>` : ''}<div class="chip"><div class="t">آخر مرة</div><div class="v"><bdi>${last ? fmtT(last.t) : '-'}</bdi></div></div><div class="chip"><div class="t">بكرة</div><div class="v">${di.idx < h.days ? tom : 'صفر'}</div></div></div>`;
    if (last) body += `<div style="text-align:center"><button class="btn ghost sm" data-a="undo" data-h="${h.id}">تراجع عن آخر تسجيلة</button></div>`;
    if (h.smoking && di.state === 'plan') body += `<div class="note">تركيز النهاردة: ${esc(FOCUS[Math.min(13, di.idx - 1)])}</div>`;
    body += `<div style="text-align:center"><button class="btn ghost sm" data-a="urge" data-h="${h.id}">🧘 عندي رغبة دلوقتي</button></div>`;
  } else {
    if (di.state === 'rest') body += `<div class="note">النهاردة يوم راحة للعادة دي. استمتع.</div>`;
    else {
      const done = di.count >= h.times; const pct = Math.min(1, di.count / h.times);
      body += `<div class="mid"><div><div class="big">${di.count}<span style="font-size:24px">/${h.times}</span></div><div class="sub">${done ? 'خلصت هدف النهاردة 🎉' : 'لسه فاضل ' + (h.times - di.count)}</div></div></div><div class="bar"><i style="width:${pct * 100}%"></i></div><div style="margin-top:12px"><button class="btn pri full" data-a="log" data-h="${h.id}">عملتها ✓${h.step > 1 ? ' (' + h.step + ')' : ''}</button></div>`;
      if (di.count > 0) body += `<div style="text-align:center"><button class="btn ghost sm" data-a="undo" data-h="${h.id}">تراجع</button></div>`;
    }
  }
  return `<div class="card hc-${neg ? 'neg' : 'pos'}">${head}${body}</div>`;
}
function gsum(arr) {
  let ok = 0, tot = 0, cnt = 0;
  arr.forEach(h => { const di = dayInfo(h, now()); if (di.state === 'pre' || di.state === 'rest') return; tot++; if (h.type === 'neg' ? di.count <= di.limit : di.count >= h.times) ok++; });
  return { ok, tot, n: arr.length };
}
function groups() {
  const neg = S.habits.filter(h => h.type === 'neg'), pos = S.habits.filter(h => h.type !== 'neg');
  const gn = gsum(neg), gp = gsum(pos);
  const lblN = g => g.tot ? `جوه الحد: <bdi>${g.ok}</bdi> من <bdi>${g.tot}</bdi>` : 'لسه ما بدأتش';
  const lblP = g => g.tot ? `خلصت: <bdi>${g.ok}</bdi> من <bdi>${g.tot}</bdi>` : 'لسه ما بدأتش';
  const pct = g => g.tot ? g.ok / g.tot * 100 : 0;
  if (VARIANT === 1) {
    const cur = seg === 'pos' ? pos : neg;
    return `<div class="tg"><button data-a="seg" data-v="neg" class="tgn ${seg === 'neg' ? 'on' : ''}"><span class="tgi">🚫</span><b>بقلل منها</b><small><bdi>${neg.length}</bdi> عادات · ${lblN(gn)}</small></button><button data-a="seg" data-v="pos" class="tgp ${seg === 'pos' ? 'on' : ''}"><span class="tgi">🌱</span><b>ببنيها</b><small><bdi>${pos.length}</bdi> عادات · ${lblP(gp)}</small></button></div>${cur.length ? cur.map(habitCard).join('') : '<div class="empty">مفيش عادات هنا لسه.</div>'}${seg === 'neg' ? challengeCard() + goalCard() + healthCard() : ''}`;
  }
  if (VARIANT === 2) {
    const ban = (cls, ico, t, g, lbl) => `<div class="ban ${cls}"><div class="bt"><span class="bi">${ico}</span><div><div class="bh">${t}</div><div class="bs">${lbl(g)}</div></div><div class="bc"><bdi>${g.n}</bdi></div></div><div class="bbar"><i style="width:${pct(g)}%"></i></div></div>`;
    return (neg.length ? ban('bn', '🚫', 'بقلل منها', gn, lblN) + neg.map(habitCard).join('') : '') + (pos.length ? ban('bp', '🌱', 'ببنيها', gp, lblP) + pos.map(habitCard).join('') : '');
  }
  if (VARIANT === 3) {
    const sm = (cls, t, g, lbl) => `<div class="sm ${cls}"><div class="smt">${t}</div><div class="sml">${lbl(g)}</div><div class="smb"><i style="width:${pct(g)}%"></i></div></div>`;
    return `<div class="smrow">${sm('smn', '🚫 بقلل', gn, lblN)}${sm('smp', '🌱 ببني', gp, lblP)}</div>` + (neg.length ? `<div class="tag tn">🚫 بقلل منها</div>${neg.map(habitCard).join('')}` : '') + (pos.length ? `<div class="tag tp">🌱 ببنيها</div>${pos.map(habitCard).join('')}` : '');
  }
  const sec = (cls, ico, title, sub, arr) => arr.length ? `<div class="sec ${cls}"><div class="st">${ico} ${title}</div><div class="ss">${sub}</div></div>${arr.map(habitCard).join('')}` : '';
  return sec('neg', '🚫', 'عادات بقلل منها', 'عايز أبطلها أو أقللها', neg) + sec('pos', '🌱', 'عادات ببنيها', 'عايز أعملها كل يوم', pos);
}
function viewToday() {
  const t = now(); const x = xpInfo();
  // pending cheers
  let cheers = '';
  S.habits.forEach(h => { const y = addDays(t, -1); const di = dayInfo(h, y); const key = h.id + dstr(y); if (di.state === 'plan' || di.state === 'post') { if (!CLEAN && di.ok && !S.celebrated[key]) cheers += `<div class="card" style="border-color:var(--acc)"><div class="hname">${esc(h.icon)} ${esc(h.name)}: امبارح خلص جوه الحد. برافو عليك 👏</div><div style="margin-top:10px"><button class="btn pri full" data-a="cheer" data-k="${esc(key)}">🎉 احتفل</button></div></div>`; } });
  const wk = weekLogs(S.habits.filter(h => h.type === 'neg').map(h => h.id)); const w = weakest(wk);
  const hint = w && wk.length >= 5 ? `<div class="note">⏰ أصعب ساعة عندك الأسبوع ده: <b>${hourLabel(w.i)}</b>. جهز بديل قبلها.</div>` : '';
  const anyNeg = S.habits.some(h => h.type === 'neg');
  return `${reminderBanner()}${cheers}${S.habits.length ? groups() : '<div class="empty">مفيش عادات لسه. ضيف أول عادة من الإعدادات.</div>'}${hint}<div class="quote">${esc(hq(anyNeg ? QUOTES_NEG : QUOTES_POS))}</div>`;
}
function viewReports() {
  const opts = [['all', 'الكل'], ...S.habits.map(h => [h.id, `${h.icon} ${h.name}`])];
  if (!opts.find(o => o[0] === repSel)) repSel = 'all';
  const sel = `<div class="seg">${opts.map(o => `<button data-a="rep" data-h="${esc(o[0])}" class="${repSel === o[0] ? 'on' : ''}">${esc(o[1])}</button>`).join('')}</div>`;
  if (repSel === 'all') {
    const negs = S.habits.filter(h => h.type === 'neg'); const wk = weekLogs(negs.map(h => h.id)); const w = weakest(wk); const x = xpInfo();
    let out = sel + `<h2>أصعب ساعات الأسبوع</h2><div class="card">`;
    if (w) out += `<div class="hname">أضعف ساعة: ${hourLabel(w.i)} (<bdi>${w.n}</bdi> مرة)</div><div class="sub">آخر 7 أيام، كل العادات اللي بتحاول تقللها</div>${hourChart(w.a, w.i)}<div style="margin-top:8px">${w.top.map(([v, k]) => `<span class="pill">${hourLabel(k)}: ${v}</span>`).join('')}</div><div class="note">نصيحة: قبل ${hourLabel(w.i)} بـ 10 دقايق، اعمل حاجة تانية: مشي أو مية أو مكالمة قصيرة.</div><button class="btn sm" data-a="ics" data-v="${w.i}">📅 ضيف تنبيه يومي قبلها بـ 30 دقيقة في تقويم الموبايل</button><div class="sub" style="margin-top:6px">التطبيق نفسه بيظهر لك تنبيه جوه الصفحة الرئيسية قبل الساعة دي لما تفتحه. التنبيه من التقويم هو اللي بيصحيك وهو مقفول.</div>`;
    else out += '<div class="empty">لسه مفيش تسجيلات كفاية. هتظهر هنا أصعب ساعاتك بعد كام يوم.</div>';
    out += '</div><h2>ملخص</h2><div class="card">';
    S.habits.forEach(h => { const st = stats(h); out += `<div class="rt"><span>${esc(h.icon)} ${esc(h.name)}</span><span>${h.type === 'neg' ? `وفّرت <bdi>${st.avoided}</bdi> ${esc(h.unit)}${st.saved ? ' · ' + money(st.saved) : ''}` : `أيام ناجحة <bdi>${st.okDays}</bdi>`} · 🔥<bdi>${st.streak}</bdi></span></div>`; });
    out += `</div><div class="card"><div class="rt"><span>إجمالي التوفير</span><b><bdi>${money(x.saved)}</bdi></b></div></div>`;
    return out;
  }
  const h = H(repSel); const st = stats(h); const neg = h.type === 'neg'; const logs = S.logs.filter(l => l.h === h.id); const wk = weekLogs([h.id]); const w = weakest(wk); const w2 = weakest(logs);
  let out = sel + `<div class="card"><div class="hrow"><div class="ico">${esc(h.icon)}</div><div class="hname">${esc(h.name)}</div></div><div class="chips"><div class="chip"><div class="t">سلسلة</div><div class="v"><bdi>${st.streak}</bdi> يوم</div></div><div class="chip"><div class="t">أيام ناجحة</div><div class="v"><bdi>${st.okDays}</bdi></div></div>${neg ? `<div class="chip"><div class="t">وفّرت</div><div class="v"><bdi>${st.saved ? money(st.saved) : st.avoided + ' ' + esc(h.unit)}</bdi></div></div>` : `<div class="chip"><div class="t">إجمالي</div><div class="v"><bdi>${logs.length}</bdi></div></div>`}</div></div>`;
  out += `<h2>آخر 14 يوم</h2><div class="card">${dayChart(h, 14)}<div class="sub">${neg ? 'الخط الدهبي هو الحد المسموح، الأحمر يوم اتعدى فيه' : 'الخط الدهبي هو هدف اليوم'}</div></div>`;
  out += `<h2>${neg ? 'أصعب ساعات الأسبوع' : 'أفضل أوقاتك'}</h2><div class="card">${w ? `<div class="hname">${neg ? 'أضعف ساعة' : 'أكتر ساعة بتنجز فيها'}: ${hourLabel(w.i)}</div>${hourChart(w.a, neg ? w.i : -1)}` : '<div class="empty">مفيش تسجيلات الأسبوع ده.</div>'}</div>`;
  if (neg) {
    const rc = {}; logs.forEach(l => { if (l.reason) rc[l.reason] = (rc[l.reason] || 0) + 1; }); const rs = Object.entries(rc).sort((a, b) => b[1] - a[1]); const mx = rs.length ? rs[0][1] : 1;
    out += `<h2>إيه اللي بيحرّكك؟</h2><div class="card">${rs.length ? rs.map(([r, n]) => `<div class="hbar"><span style="min-width:84px">${esc(r)}</span><div class="bar"><i style="width:${n / mx * 100}%"></i></div><b>${n}</b></div>`).join('') : '<div class="empty">بعد أي زلة اختار السبب، وهتشوف هنا إيه أكتر حاجة بتشدك.</div>'}</div>`;
    if (w2 && logs.length >= 8) out += `<div class="note">على كل الفترة: أضعف ساعة عندك ${hourLabel(w2.i)}.</div>`;
  }
  return out;
}
function viewRewards() {
  const x = xpInfo(); const pct = x.next ? (x.xp - x.base) / (x.next - x.base) : 1;
  return `<div class="card"><div class="hrow"><div class="ico">🏆</div><div style="flex:1"><div class="hname">المستوى <bdi>${x.lvl + 1}</bdi>: ${esc(x.name)}</div><div class="sub"><bdi>${x.xp}</bdi> نقطة${x.next ? ` · الجاي عند <bdi>${x.next}</bdi>` : ' · وصلت لآخر مستوى'}</div></div></div><div class="bar xp"><i style="width:${pct * 100}%"></i></div><div class="note">النقط: 20 لكل يوم جوه الحد، 50 زيادة ليوم الصفر، 10 لكل رغبة بتغلبها، 2 لكل سبب بتسجله.</div></div><h2>الإنجازات</h2><div class="badges">${BADGES.map(b => `<div class="bd ${S.badges[b.id] ? '' : 'off'}"><span>${b.i}</span>${esc(b.n)}<small>${esc(b.d)}</small></div>`).join('')}${Object.keys(S.badges).filter(k => k.indexOf('wk') === 0).map(k => `<div class="bd"><span>🎖️</span>تحدي أسبوع<small>${esc(S.badges[k])}</small></div>`).join('')}</div><h2>هدفك ورسالتك</h2>${goalCard()}${letterCard(true)}${challengeCard()}`;
}
function viewUrge() {
  const negs = S.habits.filter(h => h.type === 'neg'); const hid = (timer && timer.hid) || window.__urgeH || (negs[0] && negs[0].id) || '';
  const beat = (S.urges || []).filter(u => u.beat).length;
  return `${letterCard(false)}<div class="card"><h3>رغبة جامدة؟ استنى 5 دقايق</h3><div class="note">الرغبة بتوصل لآخرها وبعدين بتهدى. خلّي المؤقت يشتغل وتنفس معاه: دخول 4 عدات، خروج 6.</div>
  ${negs.length > 1 ? `<div class="seg">${negs.map(h => `<button data-a="urgesel" data-h="${h.id}" class="${hid === h.id ? 'on' : ''}">${esc(h.icon)} ${esc(h.name)}</button>`).join('')}</div>` : ''}
  <div class="breath" id="breath">جاهز</div><div class="timer" id="tm">05:00</div>
  <div class="acts" id="uact"></div></div><div class="note">رغبات غلبتها: <b><bdi>${beat}</bdi></b></div>`;
}
function viewSettings() {
  return `<div class="card"><h3>الشكل</h3><div class="seg">${[['auto', 'تلقائي'], ['light', 'فاتح'], ['dark', 'غامق']].map(([k, l]) => `<button data-a="theme" data-v="${k}" class="${S.theme === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <label>الصوت</label><div class="seg"><button data-a="sound" data-v="1" class="${S.sound ? 'on' : ''}">شغال</button><button data-a="sound" data-v="0" class="${!S.sound ? 'on' : ''}">ميوت</button></div></div>
  <h2>العادات</h2>${S.habits.map(h => `<div class="card"><div class="hrow"><div class="ico">${esc(h.icon)}</div><div style="flex:1"><div class="hname">${esc(h.name)}</div><div class="sub">${h.type === 'neg' ? 'بقلل' : 'ببني'} · <bdi>${h.times}</bdi> ${esc(h.unit)}/يوم · بدأت ${esc(h.start)}</div></div><button class="btn sm" data-a="edit" data-h="${h.id}">تعديل</button></div></div>`).join('')}
  <button class="btn pri full" data-a="add">+ عادة جديدة</button>
  <h2>نسخة احتياطية</h2><div class="card"><div class="note">بياناتك على جهازك بس. صدّر نسخة من وقت للتاني، واستوردها لو غيرت الموبايل.</div><div class="acts"><button class="btn" data-a="export">تصدير ملف</button><button class="btn" data-a="copy">نسخ النص</button></div><label>استيراد: الصق النص هنا أو اختار ملف</label><textarea id="imptxt" rows="3" dir="ltr"></textarea><div class="acts"><button class="btn" data-a="importtxt">استيراد من النص</button><button class="btn" data-a="importfile">اختيار ملف</button></div><input type="file" id="impfile" accept=".json,application/json" hidden></div>
  <div class="note">الخطة إرشاد عملي لتنظيم العادة، مش بديل عن استشارة طبية.</div>`;
}
function render() {
  document.body.className = 'v' + VARIANT; document.documentElement.setAttribute('data-theme', S.theme === 'auto' ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light') : S.theme);
  const x = xpInfo(); const t = now();
  const titles = { diet: 'الأكل', today: 'النهاردة', reports: 'التقارير', rewards: 'الإنجازات', urge: 'رغبة', settings: 'الإعدادات' };
  const body = { diet: viewDiet, today: viewToday, reports: viewReports, rewards: viewRewards, urge: viewUrge, settings: viewSettings }[tab]();
  $app.innerHTML = `<div class="top"><div><h1>${titles[tab]}</h1><div class="sub">${WD[t.getDay()]} ${t.getDate()}/${t.getMonth() + 1}</div></div><div class="lvl">🏆 ${esc(x.name)} · <bdi>${x.xp}</bdi></div></div>${body}`;
  $tabs.innerHTML = [['today', '🏠', 'النهاردة'], ['diet', '🥗', 'الأكل'], ['reports', '📊', 'التقارير'], ['rewards', '🏆', 'الإنجازات'], ['urge', '🧘', 'رغبة'], ['settings', '⚙️', 'الإعدادات']].map(([k, i, l]) => `<button data-a="tab" data-v="${k}" class="${tab === k ? 'on' : ''}"><span>${i}</span>${l}</button>`).join('');
  if (tab === 'urge') urgeUI();
}

// ---------- urge timer ----------
function urgeUI() {
  const act = document.getElementById('uact'); if (!act) return;
  if (!timer) { act.innerHTML = '<button class="btn pri full" data-a="ustart">ابدأ 5 دقايق</button>'; return; }
  if (timer.done) { act.innerHTML = '<button class="btn pri" data-a="ubeat">عدّت، غلبتها 💪</button><button class="btn" data-a="uslip">زليت</button>'; const b = document.getElementById('breath'); if (b) { b.textContent = 'برافو'; b.className = 'breath'; } const tm = document.getElementById('tm'); if (tm) tm.textContent = '00:00'; return; }
  act.innerHTML = '<button class="btn" data-a="ustop">وقف المؤقت</button>'; tickUrge();
}
function tickUrge() {
  if (!timer) return; const left = Math.max(0, Math.round((timer.end - Date.now()) / 1000));
  const tm = document.getElementById('tm'), b = document.getElementById('breath');
  if (left <= 0) { clearInterval(timer.iv); timer.done = true; playCheer(); if (tab === 'urge') urgeUI(); return; }
  if (tm) tm.textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`;
  const el = 300 - left, ph = el % 10;
  if (b) { const inh = ph < 4; b.textContent = inh ? 'شهيق' : 'زفير'; b.className = 'breath ' + (inh ? 'in' : 'out'); }
}

// ---------- actions ----------
function logSlip(hid, n) { return { id: uid(), h: hid, t: new Date().toISOString(), n }; }
function askReason(logId) {
  const m = document.getElementById('modal');
  m.innerHTML = `<div class="modal"><div class="sheet"><h2>إيه اللي حصل؟</h2><div class="note">${esc(pick(QUOTES_SLIP))} اختار السبب عشان نعرف إيه بيشدك (اختياري).</div><div class="seg">${REASONS.map(r => `<button data-a="reason" data-id="${logId}" data-v="${esc(r)}">${esc(r)}</button>`).join('')}</div><div class="acts"><button class="btn" data-a="reason" data-id="${logId}" data-v="">تخطي</button></div></div></div>`;
}
function openEditor(hid) {
  const h = hid ? H(hid) : null; const m = document.getElementById('modal');
  if (!h) { // template chooser
    m.innerHTML = `<div class="modal"><div class="sheet"><h2>عادة جديدة</h2><label>عايز تقلل حاجة؟</label><div class="seg">${TEMPLATES.map((t, i) => t.type === 'neg' ? `<button data-a="tpl" data-i="${i}">${t.icon} ${esc(t.name)}</button>` : '').join('')}</div><label>عايز تبني عادة حلوة؟</label><div class="seg">${TEMPLATES.map((t, i) => t.type === 'pos' ? `<button data-a="tpl" data-i="${i}">${t.icon} ${esc(t.name)}</button>` : '').join('')}</div><label>أو عادة من عندك</label><div class="seg"><button data-a="tpl" data-i="11">✨ عادة مخصصة</button></div><div class="acts"><button class="btn" data-a="closem">إلغاء</button></div></div></div>`; return;
  }
  editor(h, false);
}
function editor(h, isNew) {
  const m = document.getElementById('modal'); const neg = h.type === 'neg';
  m.innerHTML = `<div class="modal"><div class="sheet"><h2>${isNew ? 'عادة جديدة' : 'تعديل العادة'}</h2>
  <label>نوع العادة</label><div class="seg" id="f-type"><button data-a="ftype" data-v="neg" class="${neg ? 'on' : ''}">بقلل / بطلّع</button><button data-a="ftype" data-v="pos" class="${!neg ? 'on' : ''}">ببني عادة</button></div>
  <div class="two"><div><label>الأيقونة</label><input id="f-icon" value="${esc(h.icon)}" maxlength="4"></div><div><label>الاسم</label><input id="f-name" value="${esc(h.name)}"></div></div>
  <div class="two"><div><label>الوحدة (سيجارة، كوباية، دقيقة)</label><input id="f-unit" value="${esc(h.unit)}"></div><div><label>كل ضغطة = كام</label><input id="f-step" type="number" min="1" value="${h.step}"></div></div>
  <div class="two"><div><label id="l-times">${neg ? 'بتعمل كام في اليوم دلوقتي' : 'الهدف في اليوم (مرات)'}</label><input id="f-times" type="number" min="1" value="${h.times}"></div><div id="w-days" style="display:${neg ? 'block' : 'none'}"><label>أيام الخطة لحد الصفر</label><input id="f-days" type="number" min="3" max="60" value="${h.days}"></div></div>
  <label>تاريخ أول يوم</label><input id="f-start" type="date" value="${esc(h.start || dstr(addDays(now(), 1)))}">
  <div id="w-act" style="display:${neg ? 'none' : 'block'}"><label>أيام الأسبوع</label><div class="seg" id="f-act">${WD.map((d, i) => `<button data-a="fday" data-v="${i}" class="${(h.active || []).includes(i) ? 'on' : ''}">${d}</button>`).join('')}</div></div>
  <div id="w-neg" style="display:${neg ? 'block' : 'none'}"><div class="two"><div><label>الوحدات في العبوة</label><input id="f-pack" type="number" min="1" value="${h.pack || 1}"></div><div><label>سعر العبوة (€)</label><input id="f-price" type="number" step="0.01" min="0" value="${h.price || 0}"></div></div>
  <label>تأخير أول مرة في اليوم</label><div class="seg"><button data-a="fdel" data-v="1" class="${h.delays ? 'on' : ''}">شغال</button><button data-a="fdel" data-v="0" class="${!h.delays ? 'on' : ''}">مقفول</button></div><label>وقت الصحيان</label><input id="f-wake" type="time" value="${esc(h.wake || '07:00')}"></div>
  <div class="acts"><button class="btn pri" data-a="fsave" data-new="${isNew ? 1 : 0}">حفظ</button><button class="btn" data-a="closem">إلغاء</button></div>
  ${isNew ? '' : `<div class="acts"><button class="btn danger" data-a="fdelh">مسح العادة وتسجيلاتها</button></div>`}
  </div></div>`;
  window.__edit = { ...h, active: [...(h.active || [0, 1, 2, 3, 4, 5, 6])], isNew };
}
function collectEdit() {
  const e = window.__edit; const v = id => document.getElementById(id);
  e.icon = v('f-icon').value.trim() || '✨'; e.name = v('f-name').value.trim() || 'عادة'; e.unit = v('f-unit').value.trim() || 'مرة';
  e.step = Math.max(1, parseInt(v('f-step').value) || 1); e.times = Math.max(1, parseInt(v('f-times').value) || 1); e.days = Math.max(3, Math.min(60, parseInt(v('f-days').value) || 14));
  e.start = parseD(v('f-start').value) ? v('f-start').value : e.start; e.pack = Math.max(1, parseFloat(v('f-pack').value) || 1); e.price = Math.max(0, parseFloat(v('f-price').value) || 0); e.wake = v('f-wake').value || '07:00';
  return e;
}
function download(name, text) { const b = new Blob([text], { type: 'application/json' }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function doImport(txt) {
  try { const s = JSON.parse(txt); if (!s || !Array.isArray(s.habits) || !Array.isArray(s.logs)) throw 0; S = { v: 2, theme: 'auto', sound: true, urges: [], badges: {}, celebrated: {}, ...s }; schedCache.clear(); save(); render(); toast('تم الاستيراد ✓'); } catch (e) { toast('الملف مش صالح'); }
}
function afterChange() { save(); checkBadges(); render(); }

document.addEventListener('click', ev => {
  const b = ev.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, d = b.dataset; const mod = document.getElementById('modal');
  if (a.startsWith('d_') && dietClick(a, d, mod)) return;
  switch (a) {
    case 'goaledit': { const g = S.goal || {}; mod.innerHTML = `<div class="modal"><div class="sheet"><h2>🎯 هدف الفلوس</h2><label>اسم الهدف (مثلا: سماعات، رحلة، هدية)</label><input id="g-name" value="${esc(g.name || '')}"><label>المبلغ بالـ €</label><input id="g-amt" type="number" min="1" step="1" value="${g.amount || ''}"><div class="acts"><button class="btn pri" data-a="goalsave">حفظ</button><button class="btn" data-a="closem">إلغاء</button></div></div></div>`; break; }
    case 'goalsave': { const n = document.getElementById('g-name').value.trim(), a = parseFloat(document.getElementById('g-amt').value); if (n && a > 0) S.goal = { name: n, amount: a }; mod.innerHTML = ''; afterChange(); break; }
    case 'lettereditm': mod.innerHTML = `<div class="modal"><div class="sheet"><h2>💌 رسالة لنفسي</h2><div class="note">اكتب ليه بتبطل، بكلامك. هتظهرلك وقت أصعب ساعة وجوه مؤقت الرغبة.</div><textarea id="l-txt" rows="5">${esc(S.letter || '')}</textarea><div class="acts"><button class="btn pri" data-a="lettersave">حفظ</button><button class="btn" data-a="closem">إلغاء</button></div></div></div>`; break;
    case 'lettersave': S.letter = document.getElementById('l-txt').value.trim().slice(0, 600); mod.innerHTML = ''; afterChange(); break;
    case 'ics': download('hardest-hour.ics', makeICS(+d.v)); toast('افتح الملف عشان يتضاف للتقويم'); break;
    case 'seg': seg = d.v; render(); break;
    case 'tab': tab = d.v; render(); window.scrollTo(0, 0); break;
    case 'rep': repSel = d.h; render(); break;
    case 'theme': S.theme = d.v; save(); render(); break;
    case 'sound': S.sound = d.v === '1'; save(); render(); if (S.sound) playTick(); break;
    case 'log': { const h = H(d.h); const l = logSlip(h.id, h.step); S.logs.push(l); if (h.type === 'neg') { playSad(); afterChange(); askReason(l.id); } else { const di = dayInfo(h, now()); if (di.count >= h.times && di.count - h.step < h.times) { playCheer(); confetti(); toast(`برافو! خلصت هدف ${h.name} 🎉`); } else playTick(); afterChange(); } break; }
    case 'reason': { const l = S.logs.find(x => x.id === d.id); if (l && d.v) l.reason = d.v; mod.innerHTML = ''; save(); checkBadges(); render(); toast(pick(QUOTES_SLIP), 3800); break; }
    case 'undo': { const h = H(d.h); const ds = dstr(now()); const arr = S.logs.filter(l => l.h === h.id && dstr(new Date(l.t)) === ds); const last = arr[arr.length - 1]; if (last) S.logs.splice(S.logs.indexOf(last), 1); afterChange(); break; }
    case 'cheer': S.celebrated[d.k] = 1; playCheer(); confetti(); afterChange(); break;
    case 'urge': { tab = 'urge'; window.__urgeH = d.h; render(); window.scrollTo(0, 0); break; }
    case 'urgesel': if (timer && !timer.done) break; timer = null; window.__urgeH = d.h; render(); document.querySelectorAll('[data-a=urgesel]').forEach(x => x.classList.toggle('on', x.dataset.h === d.h)); break;
    case 'ustart': { const negs = S.habits.filter(h => h.type === 'neg'); const sel = document.querySelector('[data-a=urgesel].on'); const hid = window.__urgeH || (sel && sel.dataset.h) || (negs[0] && negs[0].id) || ''; timer = { end: Date.now() + 300000, hid, iv: setInterval(tickUrge, 500) }; playTick(); urgeUI(); break; }
    case 'ustop': if (timer) clearInterval(timer.iv); timer = null; render(); break;
    case 'ubeat': { S.urges = S.urges || []; S.urges.push({ t: new Date().toISOString(), h: timer && timer.hid, beat: true }); timer = null; playCheer(); confetti(); toast('غلبتها! +10 نقط 💪'); afterChange(); break; }
    case 'uslip': { const hid = timer && timer.hid; timer = null; const h = H(hid); if (h) { const l = logSlip(h.id, h.step); S.logs.push(l); playSad(); afterChange(); askReason(l.id); } else render(); break; }
    case 'add': openEditor(null); break;
    case 'edit': openEditor(d.h); break;
    case 'tpl': { const t = TEMPLATES[+d.i]; const h = { id: uid(), ...t, type: t.type === 'cus' ? 'pos' : t.type, start: dstr(addDays(now(), 1)), wake: '07:00', active: [0, 1, 2, 3, 4, 5, 6] }; if (t.type === 'cus') h.name = ''; editor(h, true); break; }
    case 'ftype': { const e = window.__edit; e.type = d.v; document.querySelectorAll('#f-type button').forEach(x => x.classList.toggle('on', x.dataset.v === d.v)); document.getElementById('w-act').style.display = d.v === 'pos' ? 'block' : 'none'; document.getElementById('w-neg').style.display = d.v === 'neg' ? 'block' : 'none'; document.getElementById('w-days').style.display = d.v === 'neg' ? 'block' : 'none'; document.getElementById('l-times').textContent = d.v === 'neg' ? 'بتعمل كام في اليوم دلوقتي' : 'الهدف في اليوم (مرات)'; break; }
    case 'fday': { const e = window.__edit; const i = +d.v; const k = e.active.indexOf(i); if (k >= 0) e.active.splice(k, 1); else e.active.push(i); b.classList.toggle('on'); break; }
    case 'fdel': { window.__edit.delays = d.v === '1'; b.parentNode.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); break; }
    case 'fsave': { const e = collectEdit(); const o = { ...e }; delete o.isNew; if (o.type === 'pos') { delete o.delays; delete o.smoking; if (!o.active.length) o.active = [0, 1, 2, 3, 4, 5, 6]; } const i = S.habits.findIndex(h => h.id === o.id); if (i >= 0) S.habits[i] = o; else S.habits.push(o); schedCache.clear(); mod.innerHTML = ''; afterChange(); break; }
    case 'fdelh': { const e = window.__edit; if (confirm('تمسح العادة وكل تسجيلاتها؟')) { S.habits = S.habits.filter(h => h.id !== e.id); S.logs = S.logs.filter(l => l.h !== e.id); mod.innerHTML = ''; afterChange(); } break; }
    case 'closem': mod.innerHTML = ''; break;
    case 'export': download(`quit-tracker-${dstr(now())}.json`, JSON.stringify(S)); toast('اتحفظ الملف'); break;
    case 'copy': (navigator.clipboard ? navigator.clipboard.writeText(JSON.stringify(S)) : Promise.reject()).then(() => toast('اتنسخ النص ✓'), () => { const t = document.getElementById('imptxt'); t.value = JSON.stringify(S); t.select(); toast('انسخ النص يدوي'); }); break;
    case 'importtxt': doImport(document.getElementById('imptxt').value); break;
    case 'importfile': document.getElementById('impfile').click(); break;
  }
});
document.addEventListener('change', ev => { if (ev.target.id === 'impfile' && ev.target.files[0]) { const r = new FileReader(); r.onload = () => doImport(String(r.result)); r.readAsText(ev.target.files[0]); } });

const $app = document.getElementById('app'), $tabs = document.getElementById('tabs');
render(); checkBadges(); render();
setInterval(() => { if (!document.getElementById('modal').innerHTML && tab !== 'urge' && tab !== 'settings' && tab !== 'diet') render(); }, 60000);
if ('serviceWorker' in navigator && !DEMO) navigator.serviceWorker.register('sw.js');
if (DEMO) { const q = new URLSearchParams(location.search).get('act'); if (q) q.split(',').forEach(tk => { const [a, v] = tk.split(':'); const el = document.querySelector(`[data-a="${a}"]${v ? `[data-h="${v}"],[data-a="${a}"][data-v="${v}"],[data-a="${a}"][data-i="${v}"]` : ''}`); if (el) el.click(); else console.log('NOEL ' + tk); }); }
