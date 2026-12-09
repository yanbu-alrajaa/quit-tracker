// ---------- diet section (additive; own state S.diet) ----------
let dseg = 'day', dmeal = null;
const MEALS = [['b', 'فطار', .25], ['l', 'غدا', .35], ['d', 'عشا', .25], ['s', 'سناكس', .15]];
function mk(ds, m) { return dday(ds).e.filter(e => (e.m || 'b') === m).reduce((t, e) => t + ((fk(e.f) || { k: 0 }).k), 0); }
function DD() { if (!S.diet) S.diet = { limit: 1800, goals: { water: 8, veg: 4, pro: 3 }, days: {}, weights: [] }; const D = S.diet; D.goals = D.goals || { water: 8, veg: 4, pro: 3 }; D.days = D.days || {}; D.weights = D.weights || []; return D; }
function dday(ds) { const D = DD(); return D.days[ds] || { e: [], w: 0, v: 0, p: 0 }; }
function dget(ds) { const D = DD(); if (!D.days[ds]) D.days[ds] = { e: [], w: 0, v: 0, p: 0 }; return D.days[ds]; }
function fk(f) { return FOODS.find(x => x.id === f); }
function dkcal(ds) { return dday(ds).e.reduce((s, e) => s + ((fk(e.f) || { k: 0 }).k), 0); }
function gauge(eat, lim) {
  const L = Math.PI * 80, p = Math.min(1, eat / lim), over = eat > lim;
  return `<svg viewBox="0 0 200 112" width="100%" style="max-width:300px;display:block;margin:0 auto"><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="rgba(255,255,255,.28)" stroke-width="16" stroke-linecap="round"/><path d="M20 100 A80 80 0 0 1 180 100" fill="none" stroke="${over ? '#ffb3b3' : '#fff'}" stroke-width="16" stroke-linecap="round" stroke-dasharray="${(L * p).toFixed(1)} ${L.toFixed(1)}"/></svg>`;
}
function dbar(v, mx, col, a) {
  const pc = Math.min(100, mx ? v / mx * 100 : 0);
  return `<div class="gl"><div class="gt"><b>${a.l}</b><span><bdi>${v}</bdi> من <bdi>${mx}</bdi> ${a.u}</span></div><div class="gr"><div class="bar" style="flex:1"><i style="width:${pc}%;background:${col}"></i></div><button class="plus" style="background:${col}" data-a="d_goal" data-v="${a.k}" aria-label="زيادة">+</button><button class="minus" data-a="d_goalm" data-v="${a.k}" aria-label="نقص">−</button></div></div>`;
}
function weightChart(pts) {
  if (!pts.length) return `<div class="sub" style="text-align:center;padding:18px">لسه مفيش وزن متسجل. سجّل أول وزن.</div>`;
  const w = 360, h = 150, vals = pts.map(p => p.kg), mx = Math.max(...vals), mn = Math.min(...vals) - .4;
  const y = v => h - 22 - (v - mn) / (mx - mn + .4) * (h - 52);
  const xs = pts.map((_, i) => pts.length === 1 ? w / 2 : 24 + i * (w - 48) / (pts.length - 1));
  return `<svg width="100%" viewBox="0 0 ${w} ${h}" style="direction:ltr"><polyline points="${pts.map((p, i) => xs[i] + ',' + y(p.kg)).join(' ')}" fill="none" stroke="var(--acc)" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${pts.map((p, i) => `<circle cx="${xs[i]}" cy="${y(p.kg)}" r="4.5" fill="var(--acc)"/><text x="${xs[i]}" y="${y(p.kg) - 9}" font-size="11" text-anchor="middle" fill="var(--ink2)">${p.kg}</text><text x="${xs[i]}" y="${h - 4}" font-size="9.5" text-anchor="middle" fill="var(--ink2)">${p.d.slice(5).replace('-', '/')}</text>`).join('')}</svg>`;
}
function plate(items) {
  const n = items.length, pos = [];
  if (n === 1) pos.push([0, 0]);
  else { const out = Math.min(n, 6), inner = n - out; for (let i = 0; i < out; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / out; pos.push([Math.cos(a) * 27, Math.sin(a) * 27]); } for (let i = 0; i < inner; i++) { const a = -Math.PI / 2 + i * 2 * Math.PI / inner; pos.push([Math.cos(a) * (inner > 1 ? 10 : 0), Math.sin(a) * (inner > 1 ? 10 : 0)]); } }
  const sz = n <= 1 ? 110 : n <= 3 ? 72 : n <= 4 ? 64 : n <= 6 ? 56 : 44;
  return `<div class="plate"><div class="plate-in">${n ? items.map((f, i) => `<span class="pitem" style="left:calc(50% + ${pos[i][0]}% - ${sz / 2}px);top:calc(50% + ${pos[i][1]}% - ${sz / 2}px);width:${sz}px;height:${sz}px">${fimg(f, sz)}</span>`).join('') : '<div class="pempty">الطبق فاضي<br><small>ضيف أكل من القايمة</small></div>'}</div></div>`;
}
function viewDiet() {
  const D = DD(), ds = dstr(now()), day = dday(ds), eat = dkcal(ds), lim = D.limit, left = lim - eat;
  const seg = `<div class="dseg">${[['day', 'اليوم'], ['week', 'الأسبوع'], ['wt', 'الوزن']].map(([k, l]) => `<button data-a="d_seg" data-v="${k}" class="${dseg === k ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  if (dseg === 'wt') {
    const ws = D.weights.slice().sort((a, b) => a.d < b.d ? -1 : 1).slice(-8), last = ws[ws.length - 1], first = ws[0];
    const dl = ws.length > 1 ? (last.kg - first.kg) : 0;
    return `<div class="dhero">${seg}<div class="dsub" style="margin-top:14px">${last ? 'آخر وزن' : 'الوزن'}</div><div class="dbig"><bdi>${last ? last.kg : '--'}</bdi> <small>كجم</small></div>${ws.length > 1 ? `<div class="dsub">${dl <= 0 ? 'نزلت' : 'زوّدت'} <bdi>${Math.abs(dl).toFixed(1)}</bdi> كجم من أول تسجيل</div>` : ''}</div>
    <div class="card"><h3>الوزن كل أسبوع</h3>${weightChart(ws)}<button class="btn pri full" data-a="d_wtm" style="margin-top:10px">سجّل وزن الأسبوع ده</button></div>
    ${ws.length ? `<div class="card"><h3>التسجيلات</h3>${D.weights.slice().sort((a, b) => a.d < b.d ? 1 : -1).map(w => `<div class="erow"><span><bdi>${w.d}</bdi></span><b><bdi>${w.kg}</bdi> كجم</b><button class="x" data-a="d_wdel" data-v="${w.d}">×</button></div>`).join('')}</div>` : ''}`;
  }
  if (dseg === 'week') {
    const days = []; for (let i = 6; i >= 0; i--) { const d = addDays(now(), -i), k = dstr(d); days.push({ k, wd: WD[d.getDay()], sh: d.getDate() + '/' + (d.getMonth() + 1), v: dkcal(k) }); }
    const mx = Math.max(lim, ...days.map(x => x.v)) * 1.05, tot = days.filter(x => x.v).length, avg = tot ? Math.round(days.reduce((s, x) => s + x.v, 0) / tot) : 0;
    return `<div class="dhero">${seg}<div class="dsub" style="margin-top:14px">متوسط السعرات في اليوم</div><div class="dbig"><bdi>${avg}</bdi> <small>سعرة</small></div><div class="dsub">الحد اليومي <bdi>${lim}</bdi></div></div>
    <div class="card"><h3>آخر 7 أيام</h3><div class="bars">${days.map(x => `<div class="b"><i class="${x.v > lim ? 'hot' : ''}" style="height:${x.v / mx * 100}%"></i><u style="bottom:${lim / mx * 100}%"></u></div>`).join('')}</div><div class="bl">${days.map(x => `<span>${x.sh}</span>`).join('')}</div><div class="sub" style="margin-top:6px">الخط المنقط هو حدك اليومي. الأحمر يعني عديت الحد.</div></div>
    <div class="card"><h3>الأيام</h3>${days.slice().reverse().map(x => `<div class="erow"><span>${x.wd}</span><b><bdi>${x.v}</bdi> سعرة</b></div>`).join('')}</div>`;
  }
  if (dmeal) {
    const M = MEALS.find(x => x[0] === dmeal), budget = Math.round(lim * M[2] / 10) * 10, tot = mk(ds, dmeal), done = (day.done || {})[dmeal];
    const its = day.e.map((e, i) => ({ e, i })).filter(x => (x.e.m || 'b') === dmeal);
    const rows = its.length ? its.map(({ e, i }) => { const f = fk(e.f); return f ? `<div class="erow"><span class="fimg s">${fimg(f, 30)}</span><span>${esc(f.n)} <small class="sub">${f.gr} ${f.u || 'جم'}</small></span><b><bdi>${f.k}</bdi> سعرة</b><button class="x" data-a="d_del" data-v="${i}" aria-label="شيل">×</button></div>` : ''; }).join('') : `<div class="sub" style="text-align:center;padding:10px">الوجبة فاضية. اختار من القايمة تحت.</div>`;
    return `<div class="dhero"><button class="lim" data-a="d_back" style="margin:0 0 8px">‹ رجوع</button><div class="dsub">طبق ${M[1]}</div>${plate(its.map(x => fk(x.e.f)).filter(Boolean))}<div class="dbig"><bdi>${tot}</bdi> <small>سعرة</small></div><div class="dsub">الميزانية المقترحة <bdi>${budget}</bdi> سعرة · الإجمالي اليوم <bdi>${eat}</bdi> من <bdi>${lim}</bdi></div></div>
    <div class="card"><h3>وجبتك</h3>${rows}<button class="btn ${done ? '' : 'pri'} full" data-a="d_done" style="margin-top:10px">${done ? 'تم الأكل ✓ (اضغط للتراجع)' : 'خلصت الوجبة'}</button></div>
    <h2>ضيف أكل</h2>${Object.keys(FOODS_GROUPS).map(g => `<div class="card flist"><h3>${FOODS_GROUPS[g]}</h3>${FOODS.filter(f => f.g === g).map(f => `<div class="frow"><span class="fimg">${fimg(f, 40)}</span><div style="flex:1"><div class="fn">${esc(f.n)}</div><div class="sub">${esc(f.s)} · <bdi>${f.gr}</bdi> ${f.u || 'جم'} · <bdi>${f.k}</bdi> سعرة</div></div><button class="plus" data-a="d_add" data-v="${f.id}" aria-label="ضيف">+</button></div>`).join('')}</div>`).join('')}
    <div class="note">السعرات والأوزان تقريبية. السعرات من USDA FoodData Central، والأوزان مقاسات بيتية تقديرية. الأكل المصري زي الفول والطعمية والملوخية متقدر بأقرب صنف.</div>`;
  }
  const tiles = MEALS.map(([k, n, sh]) => { const t = mk(ds, k), bg = Math.round(lim * sh / 10) * 10, n2 = day.e.filter(e => (e.m || 'b') === k).length, dn = (day.done || {})[k]; return `<button class="mtile" data-a="d_meal" data-v="${k}"><div class="mt1"><b>${n}</b><span class="mchk ${dn ? 'on' : ''}">${dn ? '✓' : ''}</span></div><div class="mk"><bdi>${t}</bdi> <small>سعرة</small></div><div class="mini">${day.e.filter(e => (e.m || 'b') === k).slice(0, 5).map(e => fk(e.f)).filter(Boolean).map(f => fimg(f, 24)).join('')}</div><div class="bar"><i style="width:${Math.min(100, t / bg * 100)}%;${t > bg ? 'background:var(--bad)' : ''}"></i></div><div class="sub">${n2 ? n2 + ' أصناف' : 'اضغط وجهّز'} · <bdi>${bg}</bdi></div></button>`; }).join('');
  return `<div class="dhero">${seg}<div style="position:relative;margin-top:8px">${gauge(eat, lim)}<div class="gnum"><div class="dbig2"><bdi>${Math.abs(left)}</bdi></div><div class="dsub">${left >= 0 ? 'سعرة فاضلة' : 'سعرة زيادة عن الحد'}</div></div></div><div class="dsub" style="text-align:center;margin-top:2px">مخطط <bdi>${eat}</bdi> من <bdi>${lim}</bdi> <button class="lim" data-a="d_limm">تعديل</button></div></div>
  <h2>وجبات النهاردة</h2><div class="mgrid">${tiles}</div>
  <div class="card"><h3>أهداف النهاردة</h3>${dbar(day.w, D.goals.water, '#3B8FD9', { k: 'w', l: 'مية', u: 'كوباية' })}${dbar(day.v, D.goals.veg, '#2E9E5B', { k: 'v', l: 'خضار', u: 'حصة' })}${dbar(day.p, D.goals.pro, '#F08A24', { k: 'p', l: 'بروتين', u: 'وجبة' })}</div>
  <div class="note">السعرات تقريبية ومحسوبة من أصناف الوجبات اللي جهّزتها.</div>`;
}
function dietClick(a, d, mod) {
  const D = DD(), ds = dstr(now());
  switch (a) {
    case 'd_meal': dmeal = d.v; render(); window.scrollTo(0, 0); return true;
    case 'd_back': dmeal = null; render(); window.scrollTo(0, 0); return true;
    case 'd_done': { const x = dget(ds); x.done = x.done || {}; x.done[dmeal] = !x.done[dmeal]; save(); render(); if (x.done[dmeal]) toast('بالهنا والشفا'); return true; }
    case 'd_seg': dseg = d.v; dmeal = null; render(); window.scrollTo(0, 0); return true;
    case 'd_add': dget(ds).e.push({ id: uid(), f: +d.v, m: dmeal || 'b', t: new Date().toISOString() }); save(); { const y = window.scrollY; render(); window.scrollTo(0, y); } { const l = D.limit - dkcal(ds); if (l < 0 && l + (fk(+d.v) || { k: 0 }).k >= 0) toast('وصلت للحد اليومي'); } tone([440], 'sine', .08, 0, .05); return true;
    case 'd_del': dget(ds).e.splice(+d.v, 1); save(); { const y = window.scrollY; render(); window.scrollTo(0, y); } return true;
    case 'd_goal': { const x = dget(ds); x[d.v]++; save(); const y = window.scrollY; render(); window.scrollTo(0, y); const g = { w: 'water', v: 'veg', p: 'pro' }[d.v]; if (x[d.v] === D.goals[g]) { playCheer(); toast('خلصت الهدف ✓'); } return true; }
    case 'd_goalm': { const x = dget(ds); if (x[d.v] > 0) x[d.v]--; save(); const y = window.scrollY; render(); window.scrollTo(0, y); return true; }
    case 'd_limm': mod.innerHTML = `<div class="modal"><div class="sheet"><h2>الحد اليومي والأهداف</h2><label>الحد اليومي (سعرة)</label><input id="d-lim" type="number" min="800" max="5000" step="50" value="${D.limit}"><div class="two"><div><label>مية (كوباية)</label><input id="d-w" type="number" min="1" max="30" value="${D.goals.water}"></div><div><label>خضار (حصة)</label><input id="d-v" type="number" min="1" max="15" value="${D.goals.veg}"></div></div><label>بروتين (وجبة)</label><input id="d-p" type="number" min="1" max="10" value="${D.goals.pro}"><div class="acts"><button class="btn pri" data-a="d_limsave">حفظ</button><button class="btn" data-a="closem">إلغاء</button></div></div></div>`; return true;
    case 'd_limsave': { const g = id => parseInt(document.getElementById(id).value, 10); const l = g('d-lim'), w = g('d-w'), v = g('d-v'), p = g('d-p'); if (l >= 800 && l <= 5000) D.limit = l; if (w > 0) D.goals.water = w; if (v > 0) D.goals.veg = v; if (p > 0) D.goals.pro = p; mod.innerHTML = ''; save(); render(); return true; }
    case 'd_wtm': { const last = D.weights.slice().sort((a, b) => a.d < b.d ? -1 : 1).pop(); mod.innerHTML = `<div class="modal"><div class="sheet"><h2>وزن الأسبوع ده</h2><label>الوزن بالكيلو</label><input id="d-kg" type="number" step="0.1" min="30" max="300" value="${last ? last.kg : ''}" inputmode="decimal"><label>التاريخ</label><input id="d-wd" type="date" value="${ds}"><div class="acts"><button class="btn pri" data-a="d_wsave">حفظ</button><button class="btn" data-a="closem">إلغاء</button></div></div></div>`; return true; }
    case 'd_wsave': { const kg = parseFloat(document.getElementById('d-kg').value), dd = document.getElementById('d-wd').value || ds; if (kg >= 30 && kg <= 300) { D.weights = D.weights.filter(w => w.d !== dd); D.weights.push({ d: dd, kg: Math.round(kg * 10) / 10 }); } mod.innerHTML = ''; save(); render(); return true; }
    case 'd_wdel': D.weights = D.weights.filter(w => w.d !== d.v); save(); render(); return true;
  }
  return false;
}
