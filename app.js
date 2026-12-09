/* Keep the Fire Sacred, Joey's edition. Version 1.
   The animations are Christopher Hager's from Keep the Fire Sacred, recoloured ocean blue and brass.
   Content lives in data/plan.js, data/practices.js and data/tracker-schema.js. */
'use strict';
const NS = 'http://www.w3.org/2000/svg';
const RM = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = id => document.getElementById(id);
const ease = x => 0.5 - 0.5 * Math.cos(Math.PI * Math.min(1, Math.max(0, x)));
function el(tag, attrs, parent) { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => iso(new Date());
const parseD = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
const daysBetween = (a, b) => Math.round((parseD(b) - parseD(a)) / 86400000);
const addDays = (s, n) => { const t = new Date(parseD(s) + n * 86400000); return t.getUTCFullYear() + '-' + pad(t.getUTCMonth() + 1) + '-' + pad(t.getUTCDate()); };
const niceDate = s => { if (!s) return ''; const t = new Date(parseD(s)); return t.toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' }); };
const fmt = s => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + pad(s % 60); };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

/* ---------------- state ---------------- */
const KEY = 'ktfs-joey-v1';
function blank() {
  return {
    version: 1,
    settings: { startDate: PLAN.startDate, intervalDays: null, chosenReleaseDate: null, releaseAnchor: null,
      favoriteOutlets: TRACKER.defaultFavorites.slice(), parkedIdeas: TRACKER.defaultParked.slice(),
      createdAt: new Date().toISOString(), firstRunDone: false, bell: true },
    progress: { practicedDays: [] },
    daily: {}, sessions: [], releases: [], snowballs: [], weeklyReviews: []
  };
}
function normalize(s) {
  const b = blank();
  const o = Object.assign(b, s || {});
  o.settings = Object.assign(blank().settings, (s && s.settings) || {});
  o.progress = Object.assign({ practicedDays: [] }, (s && s.progress) || {});
  if (Array.isArray(o.daily)) { const m = {}; o.daily.forEach(d => { if (d && d.date) m[d.date] = d; }); o.daily = m; }
  ['sessions', 'releases', 'snowballs', 'weeklyReviews'].forEach(k => { if (!Array.isArray(o[k])) o[k] = []; });
  o.progress.practicedDays = (o.progress.practicedDays || []).filter(p => p && p.date).sort((a, b) => a.date < b.date ? -1 : 1);
  return o;
}
let ST;
try { ST = normalize(JSON.parse(localStorage.getItem(KEY) || 'null')); } catch (e) { ST = blank(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(ST)); } catch (e) { toast('Could not save on this device. Export your data.'); } }

function D(date) {
  date = date || today();
  if (!ST.daily[date]) ST.daily[date] = { date, mode: 'full', amDone: false, pmDone: false, baseline: null, triggers: [], creative: null,
    screenFree: null, floorChecks: [false, false, false], workAction: '', energyUp: null, sharpeningDone: false };
  return ST.daily[date];
}
function dayState() {
  const pd = ST.progress.practicedDays, t = today();
  const idx = pd.findIndex(p => p.date === t), doneToday = idx >= 0;
  const day = doneToday ? idx + 1 : pd.length + 1;
  const stepIdx = Math.min(8, Math.floor((Math.min(day, 90) - 1) / 10));
  return { day, doneToday, count: pd.length, stepIdx, phase: PLAN.phases[Math.floor(stepIdx / 3)], step: PLAN.steps[stepIdx], beyond: day > 90 };
}
function setFor(i, which) { let k = i; while (k > 0 && PLAN.steps[k][which] === 'same') k--; return PLAN.steps[k][which]; }
function playable(items) { return items.filter(it => !it.pending && PRACTICES[it.p] && PRACTICES[it.p].kind !== 'pending'); }
function daysSinceRelease() { const a = ST.settings.releaseAnchor; return a ? Math.max(0, daysBetween(a, today())) : null; }

function markPracticed(kind) {
  const t = today(); if (ST.progress.practicedDays.some(p => p.date === t)) return;
  ST.progress.practicedDays.push({ date: t, kind }); ST.progress.practicedDays.sort((a, b) => a.date < b.date ? -1 : 1);
  save(); const ds = dayState(); toast(`Day ${ds.day} practiced.`); render();
}
function undoToday() { const t = today(); ST.progress.practicedDays = ST.progress.practicedDays.filter(p => p.date !== t); save(); render(); }

/* ---------------- the body and its points (from the original) ---------------- */
const PTS = {
  perineum: [160, 322, 'Perineum'], sacrum: [128, 298, 'Sacrum'], mingmen: [123, 256, 'Ming Men'], t11: [124, 214, 'T11'],
  c7: [138, 142, 'C7'], jade: [148, 100, 'Jade Pillow'], crown: [164, 40, 'Crown'], third: [190, 60, 'Mid-eyebrow'],
  palate: [184, 86, 'Palate'], throat: [182, 124, 'Throat'], heart: [200, 178, 'Heart'], solar: [206, 222, 'Solar plexus'],
  navel: [206, 262, 'Navel'], sexual: [196, 298, 'Sexual center']
};
const NAMES = { perineum: 'the perineum', sacrum: 'the sacrum', mingmen: 'Ming Men, behind the navel', t11: 'T11, the middle of the back',
  c7: 'C7, the base of the neck', jade: 'the Jade Pillow, base of the skull', crown: 'the crown', third: 'the mid-eyebrow', palate: 'the palate',
  throat: 'the throat', heart: 'the heart', solar: 'the solar plexus', navel: 'the navel', sexual: 'the sexual center' };
const UP = ['perineum', 'sacrum', 'mingmen', 't11', 'c7', 'jade', 'crown'];
const DOWN = ['crown', 'third', 'palate', 'throat', 'heart', 'solar', 'navel', 'sexual', 'perineum'];
function crPath(names) { const p = names.map(n => PTS[n]); let d = `M${p[0][0]},${p[0][1]}`; for (let i = 0; i < p.length - 1; i++) { const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2; const c1 = [(p1[0] + (p2[0] - p0[0]) / 6).toFixed(1), (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1)]; const c2 = [(p2[0] - (p3[0] - p1[0]) / 6).toFixed(1), (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1)]; d += ` C${c1} ${c2} ${p2[0]},${p2[1]}`; } return d; }
let FIGN = 0;
function figure(svg, { labels = false, dotColor = '#fff3d6', glow = '#E6C483' } = {}) {
  const id = 'f' + (FIGN++);
  svg.setAttribute('viewBox', labels ? '20 10 300 370' : '40 10 260 370');
  const defs = el('defs', {}, svg);
  const g = el('radialGradient', { id: id + 'g' }, defs);
  el('stop', { offset: '0%', 'stop-color': glow, 'stop-opacity': '.95' }, g); el('stop', { offset: '100%', 'stop-color': glow, 'stop-opacity': '0' }, g);
  const a = el('radialGradient', { id: id + 'a', cx: '50%', cy: '55%', r: '55%' }, defs);
  el('stop', { offset: '0%', 'stop-color': '#5FB3C9', 'stop-opacity': '.16' }, a); el('stop', { offset: '100%', 'stop-color': '#5FB3C9', 'stop-opacity': '0' }, a);
  el('ellipse', { cx: 168, cy: 205, rx: 150, ry: 190, fill: `url(#${id}a)` }, svg);
  const body = el('g', {}, svg);
  el('path', { class: 'fig-body', d: 'M76,340 C70,320 104,312 150,316 L252,320 C280,322 288,346 264,356 C222,368 118,368 92,360 C82,356 78,348 76,340 Z' }, body);
  el('path', { class: 'fig-body', d: 'M166,34 C186,34 199,48 199,63 L207,75 L199,79 C199,90 192,98 182,101 L183,112 C201,120 212,140 212,166 C215,196 207,222 213,250 C221,276 225,302 217,328 L117,326 C111,300 120,272 119,232 C117,176 124,130 149,113 L149,99 C138,92 133,80 133,67 C133,49 147,34 166,34 Z' }, body);
  const back = el('path', { class: 'ch-back', d: crPath(UP) }, svg);
  const front = el('path', { class: 'ch-front', d: crPath(DOWN) }, svg);
  const glows = {}, dots = {};
  for (const n in PTS) { const [x, y, l] = PTS[n];
    glows[n] = el('circle', { cx: x, cy: y, r: 14, fill: `url(#${id}g)`, opacity: 0 }, svg);
    dots[n] = el('circle', { class: 'pt', cx: x, cy: y, r: 3.2 }, svg);
    if (labels && l) { const left = UP.includes(n) && n !== 'crown'; el('text', { class: 'pt-label', x: left ? x - 10 : x + 10, y: y + 3.5, 'text-anchor': left ? 'end' : 'start' }, svg).textContent = l; }
  }
  const trail = []; for (let i = 0; i < 7; i++) trail.push(el('circle', { r: 4 - i * .45, fill: dotColor, opacity: 0 }, svg));
  const halo = el('circle', { r: 18, fill: `url(#${id}g)`, opacity: 0 }, svg);
  const dot = el('circle', { r: 5, fill: dotColor, opacity: 0 }, svg);
  return { svg, id, back, front, glows, dots, trail, halo, dot, hist: [], upLen: back.getTotalLength(), downLen: front.getTotalLength() };
}
function show(F, x, y, o = 1) {
  F.dot.setAttribute('cx', x); F.dot.setAttribute('cy', y); F.dot.setAttribute('opacity', o); F.halo.setAttribute('cx', x); F.halo.setAttribute('cy', y); F.halo.setAttribute('opacity', o * .9);
  F.hist.unshift([x, y]); if (F.hist.length > 30) F.hist.pop();
  F.trail.forEach((c, i) => { const h = F.hist[(i + 1) * 3]; if (h) { c.setAttribute('cx', h[0]); c.setAttribute('cy', h[1]); c.setAttribute('opacity', o * (.55 - i * .07)); } });
  for (const n in F.glows) { const [px, py] = PTS[n]; F.glows[n].setAttribute('opacity', Math.max(0, 1 - Math.hypot(px - x, py - y) / 22) * o); }
}
function along(F, which, p) { const path = which === 'up' ? F.back : F.front; const len = which === 'up' ? F.upLen : F.downLen; const pt = path.getPointAtLength(len * p); return [pt.x, pt.y]; }
let GN = 0;
function grad(svg, color) { const id = 'sg' + (GN++); const d = el('defs', {}, svg); const g = el('radialGradient', { id }, d); el('stop', { offset: '0%', 'stop-color': color, 'stop-opacity': '.9' }, g); el('stop', { offset: '100%', 'stop-color': color, 'stop-opacity': '0' }, g); return `url(#${id})`; }

/* the floor rig: natural breath (b = 0 exhaled .. 1 inhaled), or a lift (v = 1) and a release (v = -1) */
function floorRig(s) {
  s.setAttribute('viewBox', '0 0 320 280'); const warm = grad(s, '#E6C483'), cool = grad(s, '#7CC4D6');
  el('path', { d: 'M92,20 C70,60 62,120 70,170 C74,200 66,220 80,250 L240,250 C254,220 246,200 250,170 C258,120 250,60 228,20 Z', fill: '#0F2A40' }, s);
  for (let i = 0; i < 5; i++) el('path', { d: `M${100 - i * 4},${42 + i * 16} Q160,${30 + i * 16} ${220 + i * 4},${42 + i * 16}`, fill: 'none', stroke: '#1D4262', 'stroke-width': 3, 'stroke-linecap': 'round' }, s);
  el('path', { d: 'M92,196 C96,226 120,238 132,248 M228,196 C224,226 200,238 188,248', fill: 'none', stroke: '#2A5272', 'stroke-width': 5, 'stroke-linecap': 'round' }, s);
  const belly = el('ellipse', { cx: 160, cy: 180, rx: 60, ry: 34, fill: '#5FB3C9', opacity: .08 }, s);
  const dia = el('path', { fill: 'none', stroke: '#C9A45C', 'stroke-width': 4, 'stroke-linecap': 'round' }, s);
  const floor = el('path', { fill: 'none', stroke: '#5FB3C9', 'stroke-width': 4, 'stroke-linecap': 'round' }, s);
  const lift = el('circle', { r: 16, fill: warm, opacity: 0 }, s), drop = el('circle', { r: 18, fill: cool, opacity: 0 }, s);
  el('text', { x: 244, y: 112, class: 'pt-label', 'text-anchor': 'start' }, s).textContent = 'diaphragm';
  el('text', { x: 246, y: 244, class: 'pt-label', 'text-anchor': 'start' }, s).textContent = 'floor';
  const aDia = el('path', { fill: '#C9A45C', opacity: .7 }, s), aFl = el('path', { fill: '#5FB3C9', opacity: .7 }, s);
  const arrow = (p, x, y, up) => p.setAttribute('d', up ? `M${x - 7},${y + 6} L${x},${y - 6} L${x + 7},${y + 6} Z` : `M${x - 7},${y - 6} L${x},${y + 6} L${x + 7},${y - 6} Z`);
  return (b, phaseUp, mode) => {
    if (mode === 'natural') {
      const dy = b * 26; dia.setAttribute('d', `M86,${112 + dy * .4} Q160,${62 + dy} 234,${112 + dy * .4}`);
      floor.setAttribute('d', `M106,234 Q160,${232 + b * 14 + 10} 214,234`);
      belly.setAttribute('rx', 60 + b * 16); belly.setAttribute('opacity', .06 + b * .1);
      arrow(aDia, 160, 40, !phaseUp); arrow(aFl, 160, 270, !phaseUp); aDia.setAttribute('opacity', .7); aFl.setAttribute('opacity', .7);
      lift.setAttribute('opacity', 0); drop.setAttribute('opacity', 0);
    } else {
      const v = b; dia.setAttribute('d', 'M86,112 Q160,70 234,112'); aDia.setAttribute('opacity', 0);
      floor.setAttribute('d', `M106,234 Q160,${246 - v * 18 + 10} 214,234`);
      arrow(aFl, 160, 270, phaseUp); aFl.setAttribute('opacity', Math.abs(v) > .05 ? .7 : .2);
      lift.setAttribute('cx', 160); lift.setAttribute('cy', 236 - Math.max(0, v) * 40); lift.setAttribute('opacity', Math.max(0, v));
      drop.setAttribute('cx', 160); drop.setAttribute('cy', 250 + Math.max(0, -v) * 14); drop.setAttribute('opacity', Math.max(0, -v));
    }
  };
}
function orbSvg(s, color) { s.setAttribute('viewBox', '0 0 300 300'); const f = grad(s, color || '#E6C483');
  el('circle', { cx: 150, cy: 150, r: 118, fill: 'none', stroke: '#1D4262' }, s);
  const halo = el('circle', { cx: 150, cy: 150, r: 60, fill: f }, s); const core = el('circle', { cx: 150, cy: 150, r: 10, fill: '#fff3d6' }, s);
  return { halo, core };
}
/* the breath guide: a small pair of lungs in the corner of the stage */
function breathGuide(stage) {
  const w = document.createElement('div'); w.className = 'breath'; stage.appendChild(w);
  const s = el('svg', { viewBox: '0 -6 100 98', 'aria-hidden': 'true' }, w);
  const word = document.createElement('div'); word.className = 'bw'; w.appendChild(word);
  const sub = document.createElement('div'); sub.className = 'bs'; w.appendChild(sub);
  el('path', { d: 'M50,2 L50,36 M50,36 Q44,40 38,46 M50,36 Q56,40 62,46', fill: 'none', stroke: '#3C6684', 'stroke-width': 3, 'stroke-linecap': 'round' }, s);
  const lungs = [[33, 'M46,44 C46,40 40,38 34,42 C24,48 18,62 18,74 C18,84 26,88 34,86 C42,84 46,78 46,70 Z'], [67, 'M54,44 C54,40 60,38 66,42 C76,48 82,62 82,74 C82,84 74,88 66,86 C58,84 54,78 54,70 Z']]
    .map(([cx, d]) => { const g = el('g', {}, s); return { g, cx, p: el('path', { d, 'stroke-width': 1.6 }, g) }; });
  const parts = [0, 1, 2, 3].map(() => el('circle', { r: 2.6, fill: '#fff3d6', opacity: 0 }, s));
  return (mode, p) => {
    w.classList.add('on'); let dir, col, wd, sb, amp = 1;
    if (mode === 'natural') { const c = p % 10; dir = c < 4 ? 1 : -1; p = c < 4 ? c / 4 : (c - 4) / 6; amp = .5; col = '#B8C2B0'; wd = 'Breathe normally'; sb = 'your own easy pace'; }
    else { dir = mode === 'in' ? 1 : -1; col = dir > 0 ? '#E6C483' : '#7CC4D6'; wd = dir > 0 ? '↓ Breathe in' : '↑ Breathe out'; sb = dir > 0 ? 'air down into the lungs' : 'air up and out'; }
    const e = ease(p), b = dir > 0 ? e : 1 - e, sc = .8 + .2 * (1 - amp) + .22 * amp * b;
    lungs.forEach(L => { L.g.setAttribute('transform', `translate(${L.cx},66) scale(${sc.toFixed(3)}) translate(${-L.cx},-66)`); L.p.setAttribute('fill', col); L.p.setAttribute('fill-opacity', (.1 + .45 * b * amp).toFixed(3)); L.p.setAttribute('stroke', col); });
    parts.forEach((c, k) => { let u = (p * 1.5 + k / 4) % 1; if (dir < 0) u = 1 - u; let x = 50, y;
      if (u < .55) y = -4 + u / .55 * 40; else { const v = (u - .55) / .45; x = 50 + (k % 2 ? 1 : -1) * v * 16; y = 36 + v * 26; }
      c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('opacity', ((mode === 'natural' ? .4 : .95) * Math.sin(Math.PI * u)).toFixed(2)); });
    word.style.color = col; if (word.textContent !== wd) word.textContent = wd; if (sub.textContent !== sb) sub.textContent = sb;
  };
}
function wpFracs(p, l, names) { const N = 400, pts = []; for (let i = 0; i <= N; i++) { const q = p.getPointAtLength(l * i / N); pts.push([q.x, q.y]); }
  let from = 0; return names.map(n => { const [x, y] = PTS[n]; let bi = from, bd = 1e9;
    for (let i = from; i <= N; i++) { const d = Math.hypot(pts[i][0] - x, pts[i][1] - y); if (d < bd) { bd = d; bi = i; } } from = bi; return bi / N; }); }
/* a timed run of floor segments, shared by the pelvic and release practices */
function runSegs(seg, draw, cue, br) {
  return t => { let a = 0; for (let k = 0; k < seg.length; k++) { const s = seg[k]; if (t < a + s.d || k === seg.length - 1) {
    const prev = k ? seg[k - 1].v : 0; const r = Math.min(1, (t - a) / Math.min(s.d, .45)); draw(prev + (s.v - prev) * ease(r), s.v > prev, 'lift');
    if (s.br) br(s.br, Math.min(1, (t - a) / s.d)); else br('natural', t);
    cue(s.t + (s.c ? ` · ${Math.max(1, Math.ceil(a + s.d - t)) + (s.g || 0)}` : '')); return; } a += s.d; } };
}

const ANIM = {
  smile(svg, cue, o, br) {
    const F = figure(svg, { dotColor: '#fff0dc', glow: '#E6C483' });
    const L = {
      front: ['Front line', crPath(['third', 'palate', 'throat', 'heart', 'solar', 'navel', 'sexual']), [['third', 'the eyes'], ['palate', 'the face'], ['throat', 'the throat'], ['heart', 'the heart'], ['solar', 'the organs: lungs, liver, kidneys'], ['navel', 'the belly'], ['sexual', 'the sexual organs']]],
      middle: ['Middle line', 'M184,90 C186,130 190,180 196,230 C198,250 202,256 206,262', [[0, 'the mouth', 'gather saliva and smile into it'], [.45, 'the chest'], [1, 'the belly']]],
      back: ['Back line', crPath(['jade', 'c7', 't11', 'mingmen', 'sacrum']), [['jade', 'the base of the skull'], ['c7', 'the neck'], ['t11', 'the middle of the back'], ['mingmen', 'the kidneys'], ['sacrum', 'the sacrum']]]
    };
    const IN = 4, OUT = 6, seg = [];
    (o.lines || ['front']).forEach(k => {
      const [nm, d, wp] = L[k]; const p = el('path', { d, fill: 'none' }, F.svg), l = p.getTotalLength();
      const named = wp.filter(w => typeof w[0] !== 'number').map(w => w[0]); const nf = named.length ? wpFracs(p, l, named) : []; let ni = 0;
      const fr = wp.map(w => typeof w[0] === 'number' ? w[0] : nf[ni++]);
      wp.forEach((w, i) => {
        seg.push({ d: IN, ph: 'in', p, l, a: fr[i], b: fr[i], t: `${nm} · breathe in · ${w[2] || 'smile into ' + w[1]}` });
        if (i < wp.length - 1) seg.push({ d: OUT, ph: 'out', p, l, a: fr[i], b: fr[i + 1], t: `${nm} · breathe out · ${k === 'middle' && i === 0 ? 'swallow, then follow it down to ' + wp[i + 1][1] : 'let the smile flow down to ' + wp[i + 1][1]}` });
        else seg.push({ d: OUT, ph: 'out', p, l, a: fr[i], b: fr[i], fade: 1, t: `${nm} · breathe out · let it rest in ${w[1]}` });
      });
    });
    seg.push({ d: IN, ph: 'in', nav: 1, t: 'Breathe in · gather the smile at the navel' });
    seg.push({ d: OUT, ph: 'out', nav: 1, fade: 1, t: 'Breathe out · store it there, then begin again' });
    const tot = seg.reduce((s, x) => s + x.d, 0);
    return t => { t %= tot; let a = 0; for (const s of seg) { if (t < a + s.d) { const r = (t - a) / s.d; br(s.ph, r); let x, y;
      if (s.nav) [x, y] = PTS.navel; else { const q = s.p.getPointAtLength(s.l * (s.a + (s.b - s.a) * ease(r))); x = q.x; y = q.y; }
      show(F, x, y, s.ph === 'in' ? .55 + .45 * ease(r) : (s.fade ? 1 - .6 * ease(r) : 1)); cue(s.t); return; } a += s.d; } };
  },
  belly(svg, cue, o, br) {
    const draw = floorRig(svg); const inh = o.inh || 4, exh = o.exh || 6, cyc = inh + exh;
    return t => { const n = Math.floor(t / cyc), c = t % cyc, k = (n % 10) + 1;
      const of = o.rounds ? ` (${n + 1} of ${o.rounds})` : '';
      if (o.rounds && n >= o.rounds) { draw(0, false, 'natural'); br('natural', t); cue(`${o.rounds} breaths done · rest and breathe normally`); return; }
      if (c < inh) { draw(ease(c / inh), true, 'natural'); br('in', c / inh); cue(`Breath ${k} of 10${of} · in, about 70 percent · belly expands, floor softens and widens`); }
      else { draw(1 - ease((c - inh) / exh), false, 'natural'); br('out', (c - inh) / exh); cue(`Breath ${k} of 10${of} · out, slowly · belly relaxes, floor rises by itself`); } };
  },
  pelvic(svg, cue, o, br) {
    const draw = floorRig(svg), seg = [], R = o.rounds || 1;
    for (let r = 1; r <= R; r++) {
      const RL = R > 1 ? `Round ${r} of ${R} · ` : '';
      for (let i = 1; i <= o.pulses; i++) { seg.push({ d: .5, v: 1, t: `${RL}Pulse ${i} of ${o.pulses} · lift` }); seg.push({ d: .5, v: 0, t: `${RL}Pulse ${i} of ${o.pulses} · let go` }); }
      if (o.pulses) seg.push({ d: 5, v: 0, t: `${RL}Rest, breathe`, c: 1 });
      for (let i = 1; i <= o.holds; i++) { const H = `${RL}Hold ${i} of ${o.holds}`, up = Math.min(o.hold, 5), dn = Math.min(o.rel, 4);
        seg.push({ d: up, v: 1, br: 'out', t: `${H} · breathe out, lift and hold`, c: 1, g: o.hold - up });
        if (o.hold > up) seg.push({ d: o.hold - up, v: 1, t: `${H} · keep holding, breathe softly`, c: 1 });
        seg.push({ d: dn, v: 0, br: 'in', t: `${H} · breathe in, let it drop completely`, c: 1, g: o.rel - dn });
        if (o.rel > dn) seg.push({ d: o.rel - dn, v: 0, t: `${H} · stay soft, breathe`, c: 1 }); }
      for (let i = 1; i <= (o.rk || 0); i++) { const fr = i % 2 ? 'front' : 'rear';
        seg.push({ d: o.rkHold || 5, v: -1, t: `${RL}Reverse Kegel ${i} of ${o.rk} · ${fr} · let the floor soften and widen`, c: 1 });
        seg.push({ d: o.rkRest || 5, v: 0, t: `${RL}Rest, natural breath`, c: 1 }); }
    }
    seg.push({ d: 1e6, v: 0, t: 'Done · breathe and soften everything' });
    return runSegs(seg, draw, cue, br);
  },
  release(svg, cue, o, br) {
    const draw = floorRig(svg), seg = [];
    for (let i = 1; i <= o.reps; i++) { const f = i % 2;
      seg.push({ d: o.hold, v: -1, t: `Rep ${i} of ${o.reps} · ${f ? 'front' : 'rear'} · let the ${f ? 'front' : 'back'} of the floor gently bulge and widen`, c: 1 });
      seg.push({ d: o.rest, v: 0, t: `Rep ${i} of ${o.reps} · rest, natural breath`, c: 1 }); }
    seg.push({ d: 1e6, v: 0, t: 'Set done · rest and breathe normally' });
    return runSegs(seg, draw, cue, br);
  },
  way(svg, cue, o, br) {
    const F = figure(svg); const route = o.route, B = o.breaths || 3, IN = 4, OUT = 6, TR = o.travel || 4;
    const p = el('path', { d: crPath(route), fill: 'none' }, F.svg), L = p.getTotalLength(), fr = wpFracs(p, L, route);
    const seg = [];
    const nextStop = i => { for (let j = i + 1; j < route.length; j++) if (o.stops.includes(route[j])) return route[j]; return route[route.length - 1]; };
    route.forEach((n, i) => {
      const last = i === route.length - 1;
      if (!(o.loop && last) && o.stops.includes(n)) for (let b = 1; b <= B; b++) {
        seg.push({ d: IN, ph: 'in', path: p, l: L, a: fr[i], b: fr[i], t: `Rest at ${NAMES[n]} · breath ${b} of ${B} · in` });
        seg.push({ d: OUT, ph: 'out', path: p, l: L, a: fr[i], b: fr[i], t: `Rest at ${NAMES[n]} · breath ${b} of ${B} · out` }); }
      if (!last) seg.push({ d: TR, ph: 'nat', path: p, l: L, a: fr[i], b: fr[i + 1], t: `Moving on to ${NAMES[nextStop(i)]}` });
    });
    if (o.settle) {
      const q = el('path', { d: crPath(['crown', 'third', 'palate', 'throat', 'heart', 'solar', 'navel']), fill: 'none' }, F.svg), ql = q.getTotalLength();
      seg.push({ d: 8, ph: 'nat', path: q, l: ql, a: 0, b: 1, t: 'Let it settle down the front to the navel, no stops' });
      seg.push({ d: IN, ph: 'in', path: q, l: ql, a: 1, b: 1, t: 'Rest at the navel · in' });
      seg.push({ d: OUT, ph: 'out', path: q, l: ql, a: 1, b: 1, t: 'Rest at the navel · out · then around again' });
    }
    const tot = seg.reduce((s, x) => s + x.d, 0);
    return t => { t %= tot; let a = 0; for (const s of seg) { if (t < a + s.d) { const r = (t - a) / s.d;
      if (s.ph === 'nat') br('natural', t); else br(s.ph, r);
      const pt = s.path.getPointAtLength(s.l * (s.a + (s.b - s.a) * ease(r)));
      show(F, pt.x, pt.y, s.ph === 'in' ? .6 + .4 * ease(r) : s.ph === 'out' ? 1 - .3 * ease(r) : 1); cue(s.t); return; } a += s.d; } };
  },
  orbit(svg, cue, o, br) {
    const F = figure(svg); const T = o.T || 6;
    return t => { const c = t % (2 * T), n = Math.floor(t / (2 * T)) + 1; let x, y;
      if (c < T) { [x, y] = along(F, 'up', ease(c / T)); if (o.natural) br('natural', t); else br('in', c / T); cue(`Orbit ${n} · ${o.natural ? 'the mind leads' : 'inhale'} · rise up the spine`); }
      else { [x, y] = along(F, 'down', ease((c - T) / T)); if (o.natural) br('natural', t); else br('out', (c - T) / T); cue(`Orbit ${n} · ${o.natural ? 'the mind leads' : 'exhale'} · descend the front`); }
      show(F, x, y); };
  },
  cool(svg, cue, o, br) {
    const F = figure(svg, { dotColor: '#e3f6fa', glow: '#7CC4D6' });
    const cp = el('path', { d: 'M186,330 C176,330 168,326 160,322 C148,316 136,308 128,298', fill: 'none' }, F.svg), cl = cp.getTotalLength();
    return t => { const Lp = 66, c = t % Lp, r = Math.floor(t / Lp) + 1;
      if (c < 54) { const n = Math.floor(c / 6) + 1, k = c % 6;
        if (k < 3) { const p = cp.getPointAtLength(cl * ease(k / 3)); show(F, p.x, p.y); br('in', k / 3); cue(`Round ${r} · draw ${n} of 9 · inhale, draw up gently, cool, to the sacrum`); }
        else { const [x, y] = PTS.sacrum; show(F, x, y, 1 - .5 * ease((k - 3) / 3)); br('out', (k - 3) / 3); cue(`Round ${r} · draw ${n} of 9 · exhale, lower and soften`); } }
      else { const u = c - 54; let x, y; br('natural', t);
        if (u < 6.6) { [x, y] = along(F, 'up', .12 + .88 * ease(u / 6.6)); cue('Lead the cool up the spine to the crown'); }
        else { [x, y] = along(F, 'down', .66 * ease((u - 6.6) / 5.4)); cue('Down the front, home to the navel'); } show(F, x, y); } };
  },
  navel(svg, cue, o, br) {
    svg.setAttribute('viewBox', '0 0 260 260'); const f = grad(svg, '#E6C483');
    el('circle', { cx: 130, cy: 130, r: 110, fill: '#0A2134', stroke: '#1D4262' }, svg);
    el('text', { x: 130, y: 22, class: 'pt-label', 'text-anchor': 'middle' }, svg).textContent = 'heart';
    el('text', { x: 130, y: 246, class: 'pt-label', 'text-anchor': 'middle' }, svg).textContent = 'pubic bone';
    el('circle', { cx: 130, cy: 130, r: 5, fill: '#C9A45C' }, svg);
    const tr = el('path', { fill: 'none', stroke: '#C9A45C', 'stroke-width': 1.6, opacity: .55 }, svg), h = el('circle', { r: 16, fill: f }, svg), d = el('circle', { r: 4.5, fill: '#fff3d6' }, svg);
    const P = (k, dir, r) => { const a = dir * k * 2 * Math.PI - Math.PI / 2; return [130 + r * Math.cos(a), 130 + r * Math.sin(a)]; };
    return t => { const T = (t / 1.1) % 66; let pts = [], x, y; br('natural', t);
      if (T < 36) { [x, y] = P(T, 1, T / 36 * 92 + 4); for (let k = Math.max(0, T - 2.2); k <= T; k += .04) pts.push(P(k, 1, k / 36 * 92 + 4)); cue(`Outward, clockwise · ${Math.floor(T) + 1} of 36`); }
      else if (T < 60) { const u = T - 36; [x, y] = P(u, -1, 96 - u / 24 * 92); for (let k = Math.max(0, u - 2.2); k <= u; k += .04) pts.push(P(k, -1, 96 - k / 24 * 92)); cue(`Inward, the other way · ${Math.floor(u) + 1} of 24`); }
      else { x = 130; y = 130; cue('Stored · rest here and smile into it'); }
      tr.setAttribute('d', pts.length ? 'M' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' L') : ''); [d, h].forEach(c => { c.setAttribute('cx', x); c.setAttribute('cy', y); }); };
  },
  work(svg, cue, o, br) { const g = orbSvg(svg, '#E6C483'); const cues = ['Name the first concrete action', 'One line, below', 'When the set ends, start the 25-minute block', 'Then begin'];
    return t => { const c = t % 10, s = c < 4 ? ease(c / 4) : 1 - ease((c - 4) / 6); g.halo.setAttribute('r', 40 + 70 * s); g.core.setAttribute('r', 8 + 6 * s); br('natural', t); cue(cues[Math.floor(t / 10) % cues.length]); }; },
  name(svg, cue, o, br) { const g = orbSvg(svg, '#7CC4D6'); const cues = ['Look back over the day', 'What raised the fire?', 'Tap it below, or "Nothing clear"', 'Then rest'];
    return t => { const c = t % 14, s = c < 6 ? ease(c / 6) : 1 - ease((c - 6) / 8); g.halo.setAttribute('r', 40 + 70 * s); g.core.setAttribute('r', 8 + 6 * s); br('natural', t); cue(cues[Math.floor(t / 14) % cues.length]); }; }
};

/* ---------------- sound and screen ---------------- */
let AC = null, WL = null;
function bell() { if (!ST.settings.bell) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const t = AC.currentTime;
  [[432, .22], [648, .1], [864, .06]].forEach(([fq, v]) => { const o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = fq; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + 3.5); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + 3.6); }); } catch (e) {} }
function wake() { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) {}
  try { navigator.wakeLock && navigator.wakeLock.request('screen').then(w => WL = w).catch(() => {}); } catch (e) {} }
function sleepOk() { try { WL && WL.release(); } catch (e) {} WL = null; }

/* ---------------- chips ---------------- */
function chipGroup(host, opts, selected, multi, onChange, cls) {
  host.innerHTML = '';
  opts.forEach(op => { const id = typeof op === 'string' ? op : op.id, label = typeof op === 'string' ? op : op.label;
    const b = document.createElement('button'); b.type = 'button'; b.className = 'chip' + (cls ? ' ' + cls : '') + ((multi ? selected.includes(id) : selected === id) ? ' on' : ''); b.textContent = label;
    b.onclick = () => { let v; if (multi) { v = selected.includes(id) ? selected.filter(x => x !== id) : selected.concat(id); } else { v = selected === id ? null : id; } selected = v; onChange(v); chipGroup(host, opts, v, multi, onChange, cls); };
    host.appendChild(b); });
}
function triggerChips(host, d) {
  host.innerHTML = '';
  const main = document.createElement('div'); main.className = 'chips'; host.appendChild(main);
  const subHost = document.createElement('div'); subHost.className = 'chips'; host.appendChild(subHost);
  const draw = () => {
    chipGroup(main, TRACKER.triggers.map(t => ({ id: t.id, label: t.label })), d.triggers.filter(x => !x.includes(':')), true, v => {
      d.triggers = v.concat(d.triggers.filter(x => x.includes(':') && v.includes(x.split(':')[0]))); save(); draw(); });
    const em = TRACKER.triggers.find(t => t.sub);
    if (em && d.triggers.includes(em.id)) chipGroup(subHost, em.sub.map(s => ({ id: em.id + ':' + s, label: s })), d.triggers, true, v => { d.triggers = v; save(); }, 'sub');
    else subHost.innerHTML = '';
  };
  draw();
}

/* ---------------- render ---------------- */
function render() { renderToday(); renderPath(); renderHeld(); renderSettings(); }

function relLine() {
  const n = daysSinceRelease(), s = ST.settings, bits = [];
  if (n != null) bits.push(`<b>${n}</b> day${n === 1 ? '' : 's'} since the last release`);
  if (s.intervalDays) bits.push(`interval you set: ${s.intervalDays} days`);
  if (s.chosenReleaseDate) { const k = daysBetween(today(), s.chosenReleaseDate); bits.push(k > 0 ? `chosen date in ${k} day${k === 1 ? '' : 's'}` : k === 0 ? 'chosen date: today' : `chosen date was ${niceDate(s.chosenReleaseDate)}`); }
  return bits.length ? `<div class="rel">${bits.join(' · ')}</div>` : '';
}

function setCard(which, title, items, doneFlag) {
  const list = items.map((it, j) => {
    const pr = PRACTICES[it.p] || { title: it.p };
    if (it.pending || pr.kind === 'pending') return `<li class="pend"><span class="n">·</span>${esc(pr.title)}<span class="m"><span class="verify">Chris to confirm</span></span></li>`;
    return null;
  });
  const play = playable(items); let k = 0;
  const lis = items.map((it, j) => { if (list[j]) return list[j]; const pr = PRACTICES[it.p]; const idx = k++;
    return `<li data-set="${which}" data-k="${idx}"><span class="n">${idx + 1}</span>${esc(pr.title)}<span class="m">${it.min} min</span></li>`; }).join('');
  const mins = play.reduce((a, it) => a + it.min, 0);
  return `<div class="card set"><h2>${title}${doneFlag ? ' <span class="tick">✓</span>' : ''}<span class="mins">${mins} min</span></h2>
    <ul class="steps">${lis}</ul>
    <button class="btn full${doneFlag ? ' ghost' : ''}" data-set="${which}" data-k="0">${doneFlag ? 'Run it again' : 'Begin the ' + title.toLowerCase()}</button></div>`;
}

function renderToday() {
  const ds = dayState(), d = D(), s = ST.settings;
  const ph = ds.phase, st = ds.step;
  let hero;
  if (ds.beyond) {
    hero = `<div class="kicker">Ninety practiced days</div><div class="day"><h1>Day <em>${ds.day}</em></h1></div>
      <div class="ph">The ninety are done, and everything you logged is kept. Keep practising the Phase 3 sets for as long as they serve you.</div>`;
  } else {
    hero = `<div class="kicker">Phase ${ph.n} · ${esc(ph.name)}</div>
      <div class="day"><h1>Day <em>${ds.day}</em> of 90</h1></div>
      <div class="ph">Step ${st.id} · days ${st.days}${st.new ? ' · ' + esc(st.new) : ''}</div>`;
  }
  const pct = Math.min(100, ds.count / 90 * 100);
  hero += `<div class="pbar" role="img" aria-label="${ds.count} of 90 days practiced"><i style="width:${pct}%"></i></div><div class="pticks"><span>Phase 1</span><span>Phase 2</span><span>Phase 3</span></div>`;
  if (ds.doneToday) hero += `<span class="done-today">Day ${ds.day} practiced ✓</span> <button class="btn ghost small" style="margin-left:6px;padding:5px 10px" onclick="undoToday()">Undo</button>`;
  if (today() < s.startDate && !ds.count) hero += `<div class="rel">Your start date is ${niceDate(s.startDate)}. Practising before it counts too.</div>`;
  hero += relLine();
  $('hero').innerHTML = hero;

  document.querySelectorAll('#modes button').forEach(b => b.classList.toggle('on', b.dataset.mode === d.mode));

  let sets = '';
  if (d.mode === 'minimum') {
    sets = setCard('min', 'Minimum day', PLAN.minimum.set, ds.doneToday && d.minDone).replace('</ul>', `</ul><p class="soft" style="font-size:14px;margin:0 0 10px">Eight minutes, and the day counts. ${esc(PLAN.minimum.note)}</p>`);
  } else if (d.mode === 'free') {
    sets = `<div class="card set"><h2>Free day</h2><p class="soft" style="font-size:15px">No set today. Tap Done and the day counts as practiced.</p>
      <button class="btn full" ${ds.doneToday ? 'disabled' : ''} onclick="markPracticed('free')">${ds.doneToday ? 'Counted ✓' : 'Done'}</button></div>`;
  } else {
    sets = setCard('am', 'Morning set', setFor(ds.stepIdx, 'am'), d.amDone) + setCard('pm', 'Evening set', setFor(ds.stepIdx, 'pm'), d.pmDone);
  }
  $('sets').innerHTML = sets;

  const ex = d.mode === 'minimum' ? [] : (st.extras || []);
  $('extras').innerHTML = ex.map(x => `<div class="card"><div class="kicker">This step adds</div><h2 style="font-size:17px;margin-top:4px">${esc(x.title)}</h2>
    <div class="muted" style="font-size:13.5px">${esc(x.when)}</div><p class="soft" style="font-size:14.5px;margin:6px 0">${esc(x.text)}</p>
    ${x.verify ? `<p style="font-size:13.5px;margin:6px 0"><span class="verify">Chris to confirm</span>${esc(x.verify)}</p>` : ''}
    ${x.stop ? `<div class="stoprule"><b>Stop rule</b>${esc(x.stop)}</div>` : ''}
    <div class="soon">The guided session arrives in Version ${x.v || 2}.</div></div>`).join('');

  renderCheck(ds, d);
}

function renderCheck(ds, d) {
  const c = $('check');
  c.innerHTML = `<div class="kicker">Today's check</div>
    <div class="field"><label for="cFire">Fire today, before practice (optional)</label>
      <div class="slider"><input type="range" id="cFire" min="1" max="10" step="1" value="${d.baseline || 3}" aria-label="Fire today, 1 to 10"><output id="cFireOut">${d.baseline || '–'}</output></div></div>
    <div class="field"><label>Creative energy (optional)</label><div class="chips" id="cCreative"></div></div>
    <div class="field"><label>Screen-free today</label><div class="chips" id="cScreen"></div><div id="cSlip"></div></div>
    <div class="field"><label>Floor check · three a day, about ten seconds</label>
      <p class="smallprint" style="margin:0 0 6px">Gripping the floor, as if holding back urine? Drop the jaw, soften the belly, one slow breath, and let the floor release. No pushing.</p>
      <div class="floor3" id="cFloor"></div></div>
    <details style="margin-top:10px"><summary class="lab" style="cursor:pointer">What raised the fire (optional)</summary><div id="cTrig"></div></details>
    ${ds.doneToday ? '' : `<button class="btn ghost full" style="margin-top:12px" onclick="markPracticed(D().mode==='full'?'marked':D().mode)">Mark today practiced</button>`}`;
  const r = $('cFire'); r.oninput = () => { $('cFireOut').textContent = r.value; }; r.onchange = () => { d.baseline = +r.value; save(); };
  chipGroup($('cCreative'), TRACKER.creative, d.creative, false, v => { d.creative = v; save(); });
  const slip = () => { $('cSlip').innerHTML = d.screenFree === false ? `<div class="note"><b>Logged. It is information.</b> Note the state before, if you like, in "What raised the fire" below. Then practise the next morning exactly as planned. No penance and no extra reps.</div>` : ''; };
  chipGroup($('cScreen'), [{ id: 'yes', label: 'Yes' }, { id: 'no', label: 'No' }], d.screenFree === true ? 'yes' : d.screenFree === false ? 'no' : null, false, v => { d.screenFree = v === 'yes' ? true : v === 'no' ? false : null; save(); slip(); });
  slip();
  const fl = $('cFloor'); ['Morning', 'Midday', 'Evening'].forEach((nm, i) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = (d.floorChecks[i] ? '✓ ' : '') + nm; b.className = d.floorChecks[i] ? 'on' : '';
    b.onclick = () => { d.floorChecks[i] = !d.floorChecks[i]; save(); renderCheck(dayState(), d); }; fl.appendChild(b); });
  triggerChips($('cTrig'), d);
}

function renderPath() {
  const ds = dayState();
  $('pathList').innerHTML = PLAN.phases.map((ph, pi) => {
    const steps = PLAN.steps.slice(pi * 3, pi * 3 + 3).map((st, si) => {
      const idx = pi * 3 + si, here = idx === ds.stepIdx && !ds.beyond;
      const line = items => items.map(it => { const pr = PRACTICES[it.p] || { title: it.p }; return (it.pending || pr.kind === 'pending') ? `${esc(pr.title)} <span class="verify">Chris to confirm</span>` : `${esc(pr.title)} (${it.min})`; }).join(', ');
      return `<div class="stepbox"><h3>Step ${st.id} · days ${st.days}${here ? '<span class="here">You are here</span>' : ''}</h3>
        ${st.new ? `<p>${esc(st.new)}</p>` : ''}
        <p><b>Morning:</b> ${line(setFor(idx, 'am'))}</p>
        <p><b>Evening:</b> ${line(setFor(idx, 'pm'))}</p>
        ${(st.extras || []).length ? `<ul>${st.extras.map(x => `<li>${esc(x.title)} · ${esc(x.when)}${x.verify ? ' <span class="verify">Chris to confirm</span>' : ''}</li>`).join('')}</ul>` : ''}</div>`;
    }).join('');
    return `<details class="phase"${Math.floor(ds.stepIdx / 3) === pi ? ' open' : ''}><summary>Phase ${ph.n} · ${esc(ph.name)} · days ${ph.days}<span>${esc(ph.question)}</span></summary>
      <p class="soft" style="font-size:14.5px;margin:0 0 6px">${esc(ph.theme)}</p>${steps}</details>`;
  }).join('') + `<details class="phase"><summary>Minimum day · 8 minutes<span>Counts as a practiced day.</span></summary><div class="stepbox"><p>${PLAN.minimum.set.map(it => `${esc(PRACTICES[it.p].title)} (${it.min})`).join(', ')}. ${esc(PLAN.minimum.note)}</p></div></details>`;
  $('rhythm').innerHTML = PLAN.rhythm.map(r => `<li>${esc(r)}</li>`).join('');
}

const HELD_STEPS = [
  '<b>Smile at it.</b> The Inner Smile, three breaths, aimed at the sexual center.',
  '<b>Mark it.</b> It is in the log now. It is information, and the information is the point.',
  '<b>Ask what the state was.</b> Tired, scrolling, lonely, overfull, celebrating? The fire leaks through the door that was already open.',
  '<b>Collect at the navel</b> that same night, 36 and 24, before sleep.',
  '<b>Practise the next morning exactly as planned.</b> Same step, same set. No penance, no extra reps.'
];
function renderHeld() {
  $('heldSteps').innerHTML = HELD_STEPS.map(s => `<li>${s}</li>`).join('');
  const rs = ST.releases.slice().sort((a, b) => a.datetime < b.datetime ? 1 : -1);
  const ctx = id => (TRACKER.releaseContext.find(c => c.id === id) || { label: id }).label;
  $('releaseHistory').innerHTML = `<div class="kicker">The log</div>` + (rs.length ? `<ul class="smallprint" style="padding-left:18px;margin:8px 0">${rs.map(r => `<li>${esc(niceDate(r.datetime.slice(0, 10)))} · ${esc(ctx(r.context))}${r.stateBefore.length ? ' · ' + esc(r.stateBefore.join(', ')) : ''}${r.note ? ' · ' + esc(r.note) : ''}</li>`).join('')}</ul>` : `<p class="smallprint">Nothing logged.</p>`);
}

const FIRST_TEXT = [
  '<p><b>What this is.</b> Your ninety days, after the practices of <a href="https://www.universal-tao.com/" target="_blank" rel="noopener">Mantak Chia and the Universal Healing Tao</a>. One screen a day: a short morning set, a short evening set, and taps to log.</p>',
  '<p><b>Tradition and physiology.</b> Pelvic floor strength and release, breath pacing and timed arousal control are ordinary physiology. The energy map, the Microcosmic Orbit and the gates are a living Taoist tradition, not laboratory findings. Each practice says which it is. Nothing here promises a result.</p>',
  '<p><b>Urges keep coming.</b> Strong urges are expected to continue, well past day 90. An urge is not a sign the practice has stopped working.</p>',
  '<p><b>Two things that help.</b> A site blocker on your devices, and one person who knows the goal. If urges ever feel compulsive or out of control, a therapist who works with compulsive sexual behavior can help.</p>',
  '<p><b>When to see a doctor.</b> See a doctor or a pelvic floor physical therapist for pelvic or testicular pain that persists, a lump or swelling, blood in urine or semen, pain with ejaculation, erection problems, or ejaculatory difficulty that does not improve with training. See a doctor before the draw and orbit practices if you have high blood pressure or a heart condition.</p>',
  '<p><b>Your data.</b> Everything stays on this device, in this browser. Export it weekly from Settings.</p>'
];
function renderSettings() {
  const s = ST.settings;
  $('sStart').value = s.startDate || ''; const n = daysSinceRelease(); $('sDays').value = n == null ? '' : n;
  $('sInt').value = s.intervalDays || ''; $('sChosen').value = s.chosenReleaseDate || '';
  chipGroup($('favChips'), TRACKER.outlets.map(o => ({ id: o.id, label: o.label })), s.favoriteOutlets, true, v => { if (v.length > 3) { toast('Three favourites at most.'); renderSettings(); return; } s.favoriteOutlets = v; save(); });
  $('sParked').value = (s.parkedIdeas || []).join('\n');
  $('safetyText').innerHTML = FIRST_TEXT.slice(1, 5).join('') + `<p><b>Left out on purpose.</b> Genital weights and devices, the full-body Big Draw, and any breath hold with bearing down.</p>`;
  $('sSound') && ($('sSound').textContent = s.bell ? 'Chime on' : 'Chime off');
}
function saveSettings() {
  const s = ST.settings;
  if ($('sStart').value) s.startDate = $('sStart').value;
  const n = $('sDays').value.trim();
  if (n === '') { s.releaseAnchor = null; } else if (+n !== daysSinceRelease()) { s.releaseAnchor = addDays(today(), -Math.max(0, Math.floor(+n))); }
  const iv = $('sInt').value.trim(); s.intervalDays = iv ? Math.max(1, Math.floor(+iv)) : null;
  s.chosenReleaseDate = $('sChosen').value || null;
  save(); render(); toast('Saved.');
}
function saveMenu() { ST.settings.parkedIdeas = $('sParked').value.split('\n').map(x => x.trim()).filter(Boolean).slice(0, 30); save(); toast('Menu saved.'); }

/* ---------------- the practice player ---------------- */
const P = { on: false, which: null, items: [], i: 0, el: 0, at: 0, target: 0, running: true, reached: false, done: new Set(), step: null, raf: null, last: 0 };
function itemsFor(which) { const ds = dayState(); return playable(which === 'min' ? PLAN.minimum.set : setFor(ds.stepIdx, which)); }
const SET_NAME = { am: 'Morning set', pm: 'Evening set', min: 'Minimum day' };
function beginSet(which, k) {
  P.which = which; P.items = itemsFor(which); if (!P.items.length) return;
  P.on = true; P.done = new Set(); wake();
  $('sess').classList.add('on'); $('sess').classList.remove('ended'); document.body.style.overflow = 'hidden'; document.body.classList.add('insess');
  stepTo(k || 0); P.last = performance.now(); if (!P.raf) P.raf = requestAnimationFrame(tick);
}
function howFor(it, pr, o) {
  let how = pr.how.slice();
  if (it.full && pr.howFull) how = [pr.how[0], pr.how[1], ...pr.howFull, pr.how[3]];
  if (pr.kind === 'pelvic') how.push(`This step: ${o.pulses} quick pulses, then ${o.holds} holds of ${o.hold} seconds with a ${o.rel}-second release after each, then ${o.rk} reverse Kegels.`);
  if (pr.kind === 'release') how.push(`This step: ${o.reps} reps, ${o.hold}-second holds, ${o.rest}-second rests.`);
  return how;
}
function stepTo(i) {
  if (i < 0) return;
  if (i >= P.items.length) return finishSet();
  $('sess').classList.remove('ended'); P.i = i;
  const it = P.items[i], pr = PRACTICES[it.p], o = Object.assign({}, pr.o || {}, it.o || {});
  P.target = it.min * 60; P.el = 0; P.at = 0; P.running = true; P.reached = false;
  $('sessLbl').textContent = `Day ${dayState().day} · ${SET_NAME[P.which]}`;
  $('sessDots').innerHTML = P.items.map((x, j) => `<button class="${j === i ? 'on' : ''} ${P.done.has(j) ? 'done' : ''}" onclick="stepTo(${j})">${j + 1} · ${esc(PRACTICES[x.p].title.split(':')[0].split(' (')[0])}</button>`).join('');
  $('sessStep').textContent = `Step ${i + 1} of ${P.items.length} · ${it.min} minute${it.min === 1 ? '' : 's'}`;
  $('sessTitle').textContent = pr.title;
  $('sessStop').innerHTML = pr.stop ? `<div class="stoprule"><b>Stop rule</b>${esc(pr.stop)}</div>` : '';
  $('sessLabel').textContent = pr.label || '';
  $('sessHow').innerHTML = howFor(it, pr, o).map(h => `<li>${esc(h)}</li>`).join('');
  $('sessOf').textContent = 'left of ' + fmt(P.target); $('sessTimer').classList.remove('done'); $('sessDone').classList.remove('ready');
  $('sessPause').textContent = 'Pause'; $('sessBack').disabled = i === 0;
  $('sessDone').textContent = i === P.items.length - 1 ? 'Done ✓ · finish the set' : 'Done ✓';
  const stage = $('sessStage'); stage.innerHTML = ''; const svg = el('svg', { role: 'img', 'aria-label': pr.title }, stage);
  const cueEl = $('sessCue');
  P.step = ANIM[pr.kind](svg, txt => { if (cueEl.textContent !== txt) cueEl.textContent = txt; }, o, breathGuide(stage));
  renderExtra(pr);
  $('sess').scrollTop = 0;
}
function renderExtra(pr) {
  const x = $('sessExtra'); x.innerHTML = ''; const d = D();
  if (pr.kind === 'work') {
    x.innerHTML = `<div class="field"><label for="wAct">The first concrete action</label><input type="text" id="wAct" maxlength="140" placeholder="One line"></div>
      <div class="field"><label>Did the energy feel like it moved up?</label><div class="chips" id="wUp"></div></div>`;
    $('wAct').value = d.workAction || ''; $('wAct').oninput = e => { d.workAction = e.target.value.slice(0, 140); save(); };
    chipGroup($('wUp'), TRACKER.energyUp, d.energyUp, false, v => { d.energyUp = v; save(); });
  } else if (pr.kind === 'name') {
    x.innerHTML = `<div class="field"><label>What raised the fire today</label><div id="nTrig"></div></div>
      <div class="field"><label for="nFire">Today's number (optional)</label><div class="slider"><input type="range" id="nFire" min="1" max="10" value="${d.baseline || 3}"><output id="nFireOut">${d.baseline || '–'}</output></div></div>`;
    triggerChips($('nTrig'), d);
    const r = $('nFire'); r.oninput = () => { $('nFireOut').textContent = r.value; }; r.onchange = () => { d.baseline = +r.value; save(); };
  }
}
function togglePause() { P.running = !P.running; $('sessPause').textContent = P.running ? 'Pause' : 'Resume'; }
function repeatStep() { stepTo(P.i); }
function skipStep() { stepTo(P.i + 1); }
function doneStep() { P.done.add(P.i); stepTo(P.i + 1); }
function toggleBell() { ST.settings.bell = !ST.settings.bell; save(); $('sessSound').textContent = ST.settings.bell ? 'Chime on' : 'Chime off'; }
function tick(now) {
  const dt = Math.max(0, Math.min(.1, (now - P.last) / 1000)); P.last = now;
  if (P.on && P.step) {
    if (P.running) { P.at += dt; if (!P.reached) { P.el += dt; if (P.el >= P.target) { P.el = P.target; P.reached = true; bell(); $('sessTimer').classList.add('done'); $('sessDone').classList.add('ready'); } } }
    P.step(RM && !P.running ? P.at : P.at);
    $('sessEl').textContent = fmt(P.target - P.el); $('sessBar').style.width = (P.el / P.target * 100) + '%';
  }
  P.raf = P.on ? requestAnimationFrame(tick) : null;
}
function finishSet() {
  P.step = null; const d = D(), which = P.which; const ds0 = dayState();
  const mins = P.items.reduce((a, it) => a + it.min, 0);
  if (which === 'am') d.amDone = true; if (which === 'pm') d.pmDone = true; if (which === 'min') d.minDone = true;
  save();
  let counted = false;
  if (!ds0.doneToday && ((which === 'min') || (d.amDone && d.pmDone))) { ST.progress.practicedDays.push({ date: today(), kind: which === 'min' ? 'minimum' : 'full' }); ST.progress.practicedDays.sort((a, b) => a.date < b.date ? -1 : 1); save(); counted = true; }
  const ds = dayState();
  $('sess').classList.add('ended');
  $('endKicker').textContent = SET_NAME[which] + ' complete';
  $('endTitle').innerHTML = `Day ${ds.day} · <em>about ${mins} minutes held</em>`;
  $('endNote').textContent = counted ? `Day ${ds.day} counts as practiced.` : ds.doneToday ? `Day ${ds.day} is already marked.` : which === 'am' ? 'The evening set completes the day.' : 'The morning set completes the day.';
  $('endBtns').innerHTML = (which === 'am' ? `<button class="btn sea" onclick="closeSet();openTimer({kick:'Send it to work',title:D().workAction||'The first concrete action',how:'Twenty-five minutes on the most important creative task.',min:25})">Start the 25-minute work block</button>` : '') + `<button class="btn ${which === 'am' ? 'ghost' : ''}" onclick="closeSet()">Close</button>`;
  $('sess').scrollTop = 0; render();
}
function closeSet() { P.on = false; P.step = null; $('sess').classList.remove('on'); document.body.style.overflow = ''; document.body.classList.remove('insess'); sleepOk(); render(); }

/* ---------------- fire rises: ninety seconds, then the menu ---------------- */
const USEQ = (() => { const s = [{ d: 6, n: 'Stop', t: 'Feet on the floor. Tongue to the roof of the mouth.', o: () => .8 }];
  for (let i = 1; i <= 9; i++) { s.push({ d: 3, n: `Cool draw ${i} of 9`, t: 'Inhale. Draw it up, cool, to the sacrum.', o: p => .6 + .5 * ease(p) }); s.push({ d: 3, n: `Cool draw ${i} of 9`, t: 'Exhale. Let it rest at the sacrum.', o: p => 1.1 - .5 * ease(p) }); }
  s.push({ d: 6, n: 'One orbit', t: 'Inhale, slowly up the spine to the crown.', o: p => .6 + .6 * ease(p) });
  s.push({ d: 6, n: 'One orbit', t: 'Exhale, down the front, to the navel.', o: p => 1.2 - .6 * ease(p) });
  s.push({ d: 12, n: 'Store it', t: 'Both hands on the navel. Three slow breaths.', o: p => .8 + .15 * Math.sin(p * Math.PI * 6) });
  s.push({ d: 8, n: 'Ask', t: 'What do I actually need right now? Where am I in the body?', o: () => .75 }); return s; })();
const UTOT = USEQ.reduce((a, s) => a + s.d, 0);
let uRaf = null, uPaused = false;
function openUrge() {
  $('urge').classList.add('on'); $('urgeRun').style.display = ''; $('urgeMenu').style.display = 'none'; wake();
  const t0 = performance.now(); cancelAnimationFrame(uRaf);
  (function f(now) { const t = (now - t0) / 1000; let acc = 0;
    for (const s of USEQ) { if (t < acc + s.d) { const p = (t - acc) / s.d; $('uStep').textContent = s.n; $('uSay').textContent = s.t; $('uOrb').style.transform = `scale(${s.o(p)})`; $('uProg').style.width = (t / UTOT * 100) + '%'; uRaf = requestAnimationFrame(f); return; } acc += s.d; }
    $('uProg').style.width = '100%'; urgeToMenu(); })(t0);
}
function urgeToMenu() {
  cancelAnimationFrame(uRaf); $('urgeRun').style.display = 'none'; $('urgeMenu').style.display = '';
  const favs = ST.settings.favoriteOutlets, all = TRACKER.outlets;
  const order = favs.map(id => all.find(o => o.id === id)).filter(Boolean).concat(all.filter(o => !favs.includes(o.id)));
  const draw = more => { const list = more ? order : order.slice(0, 6);
    $('menuList').innerHTML = list.map(o => `<button class="${favs.includes(o.id) ? 'fav' : ''}" onclick="pickOutlet('${o.id}')"><b>${esc(o.label)} · ${o.min} min</b><span>${esc(o.how)}</span></button>`).join('') +
      (!more && order.length > 6 ? `<button onclick="this.parentNode.dataset.more=1;moreMenu()"><b>More</b><span>${order.length - 6} more</span></button>` : ''); };
  window.moreMenu = () => draw(true); draw(false);
  $('menuSafety').textContent = TRACKER.outletSafety; $('urge').scrollTop = 0;
}
function closeUrge() { cancelAnimationFrame(uRaf); $('urge').classList.remove('on'); if (!P.on) sleepOk(); }
function pickOutlet(id) {
  const o = TRACKER.outlets.find(x => x.id === id); if (!o) return;
  const rec = { id: uid(), datetime: new Date().toISOString(), trigger: null, before: null, after: null, outlet: id, minutes: o.min, completed: false, note: '', source: 'fire' };
  ST.snowballs.push(rec); save(); closeUrge();
  openTimer({ kick: 'Take it somewhere', title: o.label, how: o.how, min: o.min, onDone: () => { rec.completed = true; save(); } });
}

/* ---------------- a plain timer ---------------- */
const TM = { total: 0, left: 0, running: true, last: 0, raf: null, onDone: null, rang: false };
function openTimer({ kick, title, how, min, onDone }) {
  $('tKick').textContent = kick || 'Timer'; $('tTitle').textContent = title || ''; $('tHow').textContent = how || '';
  TM.total = TM.left = min * 60; TM.running = true; TM.onDone = onDone || null; TM.rang = false; $('tPause').textContent = 'Pause';
  $('timerOv').classList.add('on'); wake(); TM.last = performance.now(); cancelAnimationFrame(TM.raf);
  (function f(now) { const dt = Math.min(.25, (now - TM.last) / 1000); TM.last = now; if (TM.running) TM.left = Math.max(0, TM.left - dt);
    $('tTime').textContent = fmt(TM.left); $('tProg').style.width = ((1 - TM.left / TM.total) * 100) + '%';
    if (TM.left <= 0 && !TM.rang) { TM.rang = true; bell(); $('tKick').textContent = 'Time'; }
    TM.raf = requestAnimationFrame(f); })(TM.last);
}
function timerPause() { TM.running = !TM.running; $('tPause').textContent = TM.running ? 'Pause' : 'Resume'; }
function timerDone() { cancelAnimationFrame(TM.raf); $('timerOv').classList.remove('on'); if (TM.onDone) TM.onDone(); TM.onDone = null; if (!P.on) sleepOk(); }

/* ---------------- release log ---------------- */
const RL = { ctx: null, state: [] };
function openRelease() {
  RL.ctx = null; RL.state = []; const n = new Date(); n.setSeconds(0, 0);
  $('rWhen').value = iso(n) + 'T' + pad(n.getHours()) + ':' + pad(n.getMinutes()); $('rNote').value = '';
  const ctxDraw = () => chipGroup($('rCtx'), TRACKER.releaseContext, RL.ctx, false, v => { RL.ctx = v; $('rSave').disabled = !v; });
  ctxDraw(); $('rSave').disabled = true;
  chipGroup($('rState'), TRACKER.stateBefore, RL.state, true, v => { RL.state = v; });
  $('relForm').style.display = ''; $('relDone').style.display = 'none'; $('relOv').classList.add('on'); $('relOv').scrollTop = 0;
}
function saveRelease() {
  if (!RL.ctx) return;
  const when = $('rWhen').value || (today() + 'T12:00');
  const rec = { id: uid(), datetime: when, context: RL.ctx, stateBefore: RL.state.slice(), note: $('rNote').value.slice(0, 140) };
  const s = ST.settings, planned = s.chosenReleaseDate;
  if (planned) rec.chosenDate = planned;
  ST.releases.push(rec); s.releaseAnchor = when.slice(0, 10);
  if (planned) s.chosenReleaseDate = null;
  save();
  const ds = dayState(), ctx = TRACKER.releaseContext.find(c => c.id === rec.context).label;
  $('relSummary').innerHTML = `Logged: ${esc(niceDate(when.slice(0, 10)))}, ${esc(ctx.toLowerCase())}.` +
    (planned ? ` Your chosen date was ${esc(niceDate(planned))}; it is kept beside this entry and cleared from Today.` : '') +
    ` Days since release starts again from today. Your program stays on Day ${ds.day}, and every practised day and log is kept.`;
  $('relSteps').innerHTML = HELD_STEPS.map(s => `<li>${s}</li>`).join('');
  $('relForm').style.display = 'none'; $('relDone').style.display = ''; $('relOv').scrollTop = 0; render();
}
function closeRelease() { $('relOv').classList.remove('on'); showTab('today'); }

/* ---------------- first run ---------------- */
function maybeFirstRun() {
  if (ST.settings.firstRunDone) return;
  $('firstText').innerHTML = FIRST_TEXT.join(''); $('fStart').value = ST.settings.startDate || PLAN.startDate; $('firstRun').classList.add('on');
}
function finishFirstRun() {
  const s = ST.settings; if ($('fStart').value) s.startDate = $('fStart').value;
  const n = $('fDays').value.trim(); if (n !== '') s.releaseAnchor = addDays(today(), -Math.max(0, Math.floor(+n)));
  s.firstRunDone = true; save(); $('firstRun').classList.remove('on'); render(); window.scrollTo(0, 0);
}

/* ---------------- data ---------------- */
function exportObj() { const o = JSON.parse(JSON.stringify(ST)); o.daily = Object.values(o.daily).sort((a, b) => a.date < b.date ? -1 : 1); o.exportedAt = new Date().toISOString(); o.app = 'keep-the-fire-sacred-joey'; return o; }
function download(name, text, type) { const b = new Blob([text], { type }); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); }
function exportJSON() { download(`keep-the-fire-sacred-joey-${today()}.json`, JSON.stringify(exportObj(), null, 2), 'application/json'); toast('Exported.'); }
function csvCell(v) { v = Array.isArray(v) ? v.join('; ') : v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function buildCSV() {
  const H = ['record', 'date', 'time', 'practiced', 'mode', 'am_done', 'pm_done', 'fire', 'creative', 'screen_free', 'floor_checks', 'triggers', 'work_action', 'energy_up', 'context', 'state_before', 'chosen_date', 'outlet', 'minutes', 'completed', 'note'];
  const rows = [H]; const pk = {}; ST.progress.practicedDays.forEach(p => pk[p.date] = p.kind);
  const dates = Array.from(new Set(Object.keys(ST.daily).concat(Object.keys(pk)))).sort();
  dates.forEach(dt => { const d = ST.daily[dt] || {}; rows.push(['day', dt, '', pk[dt] || '', d.mode || '', d.amDone ? 1 : 0, d.pmDone ? 1 : 0, d.baseline, d.creative, d.screenFree == null ? '' : d.screenFree ? 'yes' : 'no', (d.floorChecks || []).filter(Boolean).length, d.triggers, d.workAction, d.energyUp, '', '', '', '', '', '', '']); });
  ST.releases.forEach(r => rows.push(['release', r.datetime.slice(0, 10), r.datetime.slice(11, 16), '', '', '', '', '', '', '', '', '', '', '', r.context, r.stateBefore, r.chosenDate || '', '', '', '', r.note]));
  ST.snowballs.forEach(s => { const t = new Date(s.datetime); rows.push(['outlet', iso(t), pad(t.getHours()) + ':' + pad(t.getMinutes()), '', '', '', '', '', '', '', '', '', '', '', '', '', '', s.outlet, s.minutes, s.completed ? 1 : 0, s.note]); });
  return rows.map(r => r.map(csvCell).join(',')).join('\r\n');
}
function exportCSV() { download(`keep-the-fire-sacred-joey-${today()}.csv`, buildCSV(), 'text/csv'); toast('Exported.'); }
function importJSON(text) {
  let o; try { o = JSON.parse(text); } catch (e) { toast('That file is not valid JSON.'); return false; }
  if (!o || !o.settings || !o.progress) { toast('That file is not a Keep the Fire Sacred export.'); return false; }
  if (!confirm('Replace everything on this device with the imported file?')) return false;
  ST = normalize(o); ST.settings.firstRunDone = true; save(); render(); toast('Imported.'); return true;
}
$('importFile').addEventListener('change', e => { const f = e.target.files[0]; if (!f) return; const r = new FileReader(); r.onload = () => importJSON(r.result); r.readAsText(f); e.target.value = ''; });
function resetAll() { if (!confirm('Erase every log and setting on this device? Export first if you want to keep them.')) return; ST = blank(); save(); render(); maybeFirstRun(); }

/* ---------------- shell ---------------- */
let toastT = null;
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2600); }
function showTab(name) { document.querySelectorAll('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab === name)); document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + name)); window.scrollTo(0, 0); }
document.querySelectorAll('.tabs button').forEach(b => b.onclick = () => showTab(b.dataset.tab));
document.querySelectorAll('#modes button').forEach(b => b.onclick = () => { D().mode = b.dataset.mode; save(); renderToday(); });
document.addEventListener('click', e => { const t = e.target.closest('[data-set]'); if (t) { e.preventDefault(); beginSet(t.dataset.set, +t.dataset.k); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if ($('timerOv').classList.contains('on')) return; if ($('urge').classList.contains('on')) return closeUrge(); if (P.on) return closeSet(); }
  if (!P.on || $('sess').classList.contains('ended') || /INPUT|TEXTAREA/.test((e.target || {}).tagName)) return;
  if (e.key === ' ') { e.preventDefault(); togglePause(); } else if (e.key === 'ArrowRight') skipStep(); else if (e.key === 'ArrowLeft') stepTo(P.i - 1);
});
document.addEventListener('visibilitychange', () => { if (!document.hidden && !P.on) render(); });
$('sessSound').textContent = ST.settings.bell ? 'Chime on' : 'Chime off';
render(); maybeFirstRun();
