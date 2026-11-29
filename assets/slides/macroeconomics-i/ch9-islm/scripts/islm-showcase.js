/* ═══════════════════════════════════════════════════════════════════════════
   islm-showcase.js — live, fragment-driven diagrams for the Ch 9 showcase deck
   ---------------------------------------------------------------------------
   Every curve is computed from ONE economy (the §9-6 worked exercise):
     C = 300 + 0.75(Y − T) − 300r     I = 200 − 200r      T = t0 + 0.2Y (t0=100)
     L = 0.5Y − 500(r + πᵉ)           Ȳ = 2500  G = 600  M = 133,200  πᵉ = 0.05
   ⇒ IS: r = (500 − .75t0 + G + dI − 0.4Y)/500        (= 2.05 − 0.0008Y)
   ⇒ LM: r = 0.001Y − πᵉ − M/(500P) + md/500         (P=120 ⇒ 0.001Y − 2.27)
   Long-run GE at the base: Y = 2500, r = 5%, P = 111.

   Authoring: put  <div class="fx" data-fx="NAME"></div>  in a slide. The engine
   builds the widget, appends one hidden `.fx-step` fragment per animation step,
   and replays the right state on every fragment / slide change. Add
   `data-sync` to tie step k to the slide's k-th ordinary fragment (bullet).
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg';
  const COL = { fe: '#B7791F', is: '#A6192E', lm: '#2B6CB0', ad: '#5B3F8C', as: '#2F7D52', sv: '#2F7D52', iv: '#C05621', text: '#1E2B45', muted: '#6B7590' };
  const INK = '#0C2340';
  let UID = 0; const uid = p => (p || 'u') + '-' + (++UID);
  const PRINT = /print-pdf/.test(location.search);

  /* ─────────── tiny DOM helpers ─────────── */
  function S(tag, a, parent) { const e = document.createElementNS(NS, tag); if (a) for (const k in a) if (a[k] != null) e.setAttribute(k, a[k]); if (parent) parent.appendChild(e); return e; }
  function H(tag, a, parent, html) { const e = document.createElement(tag); if (a) for (const k in a) { if (k === 'class') e.className = a[k]; else if (k === 'style') e.style.cssText = a[k]; else e.setAttribute(k, a[k]); } if (html != null) e.innerHTML = html; if (parent) parent.appendChild(e); return e; }
  function T(parent, x, y, txt, a) { const t = S('text', Object.assign({ x, y }, a || {}), parent); t.textContent = txt; return t; }
  function svgIn(root, w, h, before) { const s = S('svg', { viewBox: `0 0 ${w} ${h}`, preserveAspectRatio: 'xMidYMid meet' }); before ? root.insertBefore(s, before) : root.appendChild(s); return s; }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const op = (e, v) => { e.style.opacity = v == null ? 1 : v; };
  const fmt = {
    pct: v => { const s = (v * 100).toFixed(1); return (s === '-0.0' ? '0.0' : s) + '%'; },
    pct0: v => Math.round(v * 100) + '%',
    int: v => Math.round(v).toLocaleString('en-US'),
    d1: v => (Math.round(v * 10) / 10).toFixed(1),
  };
  function drawP(path, k) {
    if (k == null || k >= 0.999) { path.style.strokeDasharray = ''; path.style.strokeDashoffset = ''; return; }
    path.setAttribute('pathLength', 1); path.style.strokeDasharray = '1 1'; path.style.strokeDashoffset = String(1 - Math.max(0, k));
  }
  function Dot(parent, color, r) {
    r = r || 9; const g = S('g', { class: 'fx-dot', style: `color:${color}` }, parent);
    S('circle', { r: r * 2.3, class: 'halo', fill: color }, g); S('circle', { r, fill: color, class: 'core' }, g); S('circle', { r: r * .4, fill: '#FFFFFF' }, g);
    g.at = (x, y) => g.setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)})`); g.style.opacity = 0; return g;
  }

  /* ─────────── the economy ─────────── */
  const BASE = { G: 600, M: 133200, P: 111, pie: 0.05, Ybar: 2500, dI: 0, md: 0, t0: 100 };
  const A0 = p => 500 - 0.75 * (p.t0 == null ? 100 : p.t0) + p.G + (p.dI || 0);   // autonomous demand (=1025 at base)
  const E = {
    IS: (Y, p) => (A0(p) - 0.4 * Y) / 500,
    LM: (Y, p) => 0.001 * Y - p.pie - p.M / (500 * p.P) + (p.md || 0) / 500,
    AD: (P, p) => (A0(p) / 500 + p.pie + p.M / (500 * P) - (p.md || 0) / 500) / 0.0018,
    eq(p) { const Y = E.AD(p.P, p); return { Y, r: E.IS(Y, p) }; },
    PLR(p) { const d = 0.0018 * p.Ybar - A0(p) / 500 - p.pie + (p.md || 0) / 500; return d > 0.05 ? p.M / (500 * d) : 400; },
    C: (Y, r, p) => 300 + 0.75 * (Y - ((p && p.t0 != null ? p.t0 : 100) + 0.2 * Y)) - 300 * r,
    I: (r, p) => 200 + ((p && p.dI) || 0) - 200 * r,
    S: (Y, r, p) => 0.4 * Y - 300 + 0.75 * (p.t0 == null ? 100 : p.t0) - p.G + 300 * r,
    L: (Y, r, p) => 0.5 * Y - 500 * (r + p.pie) + (p.md || 0),
  };
  window.ISLM_ECON = E;

  /* ─────────── Scene: tween a flat parameter object, re-render every frame ─────────── */
  class Scene {
    constructor(init, render) { this.p = Object.assign({}, init); this.render = render; this.raf = 0; this.w = 0; if (Object.keys(init).length) render(this.p); }
    stop() { cancelAnimationFrame(this.raf); clearTimeout(this.w); }
    set(t) { this.stop(); Object.assign(this.p, t); this.render(this.p); }
    to(t, dur, done) {
      this.stop(); dur = dur == null ? 1000 : dur;
      const from = Object.assign({}, this.p), keys = Object.keys(t), t0 = performance.now();
      keys.forEach(k => { if (typeof t[k] !== 'number') this.p[k] = t[k]; });
      const tick = now => {
        const u = dur <= 0 ? 1 : Math.min(1, (now - t0) / dur), e = ease(u);
        keys.forEach(k => { if (typeof t[k] === 'number') { const f = typeof from[k] === 'number' ? from[k] : t[k]; this.p[k] = lerp(f, t[k], e); } });
        this.render(this.p);
        if (u < 1) this.raf = requestAnimationFrame(tick); else if (done) done();
      };
      this.raf = requestAnimationFrame(tick);
    }
    seq(stages, done) {
      let i = 0; const nxt = () => {
        if (i >= stages.length) { if (done) done(); return; }
        const st = stages[i++];
        if (st.fn) { st.fn(this); nxt(); }
        else if (st.wait) { this.w = setTimeout(nxt, st.wait); }
        else this.to(st.t, st.d, nxt);
      };
      this.stop(); nxt();
    }
  }
  // states[k]: an object (target) or an array of stages [{t, d}|{wait}|{fn}]
  function Stepper(scene, init, states) {
    const norm = st => Array.isArray(st) ? st : [{ t: st, d: 950 }];
    const merged = k => { const o = Object.assign({}, init); for (let i = 0; i <= k; i++) norm(states[i]).forEach(s => { if (s.t) Object.assign(o, s.t); }); return o; };
    let cur = -1;
    return {
      steps: states.length - 1, merged,
      go(k, mode) {
        k = clamp(k, 0, states.length - 1);
        if (mode === 'instant' || (mode === 'intro' && k > 0)) { scene.set(merged(k)); }
        else if (mode === 'intro') { scene.set(init); scene.seq(norm(states[0])); }
        else if (k === cur + 1) { if (cur >= 0) scene.set(merged(cur)); scene.seq(norm(states[k])); }
        else if (k !== cur) scene.to(merged(k), 750);
        cur = k;
      },
      cur: () => cur,
    };
  }

  /* ─────────── Chart: axes + scales + path builders ─────────── */
  class Chart {
    constructor(svg, o) {
      Object.assign(this, { x: 80, y: 40, w: 600, h: 420, xd: [0, 1], yd: [0, 1], xl: '', yl: '', xt: null, yt: null, fx: v => v, fy: v => v, title: '' }, o);
      (svg.__charts = svg.__charts || []).push(this);
      const g = this.g = S('g', { class: 'fx-chart' }, svg);
      const defs = S('defs', null, g), cid = uid('clip'), mid = uid('arr');
      const cp = S('clipPath', { id: cid }, defs); S('rect', { x: this.x + 1, y: this.y - 6, width: this.w + 6, height: this.h + 5 }, cp);
      const mk = S('marker', { id: mid, viewBox: '0 0 10 10', refX: 5, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto-start-reverse' }, defs);
      S('path', { d: 'M0,0 L10,5 L0,10 z', fill: 'rgba(12,35,64,.75)' }, mk);
      const gg = S('g', null, g);
      if (this.xt) this.xt.forEach(v => { S('line', { x1: this.sx(v), x2: this.sx(v), y1: this.y, y2: this.y + this.h, class: 'fx-gl' }, gg); T(gg, this.sx(v), this.y + this.h + 26, this.fx(v), { class: 'fx-tick', 'text-anchor': 'middle' }); });
      if (this.yt) this.yt.forEach(v => { S('line', { y1: this.sy(v), y2: this.sy(v), x1: this.x, x2: this.x + this.w, class: 'fx-gl' }, gg); T(gg, this.x - 10, this.sy(v) + 6, this.fy(v), { class: 'fx-tick', 'text-anchor': 'end' }); });
      S('path', { d: `M${this.x},${this.y + this.h}V${this.y - 18}`, class: 'fx-axis', 'marker-end': `url(#${mid})` }, g);
      S('path', { d: `M${this.x},${this.y + this.h}H${this.x + this.w + 18}`, class: 'fx-axis', 'marker-end': `url(#${mid})` }, g);
      T(g, this.x - 6, this.y - 30, this.yl, { class: 'fx-axl' });
      T(g, this.x + this.w + 18, this.y + this.h + (this.xt ? 56 : 34), this.xl, { class: 'fx-axl', 'text-anchor': 'end' });
      if (this.title) T(g, this.x, this.y - 58, this.title, { class: 'fx-title' });
      this.plot = S('g', { 'clip-path': `url(#${cid})` }, g);
      this.top = S('g', null, g);
    }
    sx(v) { return this.x + (v - this.xd[0]) / (this.xd[1] - this.xd[0]) * this.w; }
    sy(v) { return this.y + this.h - (v - this.yd[0]) / (this.yd[1] - this.yd[0]) * this.h; }
    path(cls, parent) { return S('path', { class: cls || '', fill: 'none' }, parent || this.plot); }
    _pts(pts) { let d = ''; let pen = false; pts.forEach(([px, py]) => { const ok = py > this.y - 60 && py < this.y + this.h + 60 && px > this.x - 60 && px < this.x + this.w + 60; if (ok) { d += (pen ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1); pen = true; } else if (pen) pen = false; }); return d || 'M0,0'; }
    fnY(f, n) { n = n || 64; const p = []; for (let i = 0; i <= n; i++) { const xv = lerp(this.xd[0], this.xd[1], i / n); p.push([this.sx(xv), this.sy(f(xv))]); } return this._pts(p); }
    fnX(g, n) { n = n || 64; const p = []; for (let i = 0; i <= n; i++) { const yv = lerp(this.yd[0], this.yd[1], i / n); p.push([this.sx(g(yv)), this.sy(yv)]); } return this._pts(p); }
    vline(xv) { return `M${this.sx(xv).toFixed(1)},${this.y - 4}V${this.y + this.h}`; }
    hline(yv) { return `M${this.x},${this.sy(yv).toFixed(1)}H${this.x + this.w}`; }
    guide(xv, yv) { const X = this.sx(xv), Y = this.sy(yv); return `M${X},${Y}V${this.y + this.h}M${X},${Y}H${this.x}`; }
    inside(xv, yv) { return xv >= this.xd[0] && xv <= this.xd[1] && yv >= this.yd[0] && yv <= this.yd[1]; }
    // label at the right-most visible point of y=f(x)
    labelY(t, f, txt, v, dy, left) {
      t.textContent = txt; let pt = null;
      for (let k = 0; k <= 160; k++) { const i = left ? k : 160 - k; const X = lerp(this.xd[0], this.xd[1], i / 160), R = f(X); if (R >= this.yd[0] && R <= this.yd[1]) { pt = [X, R]; break; } }
      if (!pt || !txt) { op(t, 0); return; }
      let px = this.sx(pt[0]) + (left ? 14 : 10), py = this.sy(pt[1]) + (dy || 0) + (left ? (f(pt[0] + 1) < f(pt[0]) ? 26 : -12) : 0);
      py = clamp(py, this.y + 22, this.y + this.h - 38);
      t.setAttribute('x', px.toFixed(1)); t.setAttribute('y', py.toFixed(1)); op(t, v);
    }
    // label at the top-most visible point of x=g(y)
    labelX(t, g, txt, v, where) {
      t.textContent = txt; let pt = null;
      const order = where === 'bottom' ? [...Array(161).keys()] : [...Array(161).keys()].reverse();
      for (const i of order) { const Yv = lerp(this.yd[0], this.yd[1], i / 160), X = g(Yv); if (X >= this.xd[0] && X <= this.xd[1]) { pt = [X, Yv]; break; } }
      if (!pt || !txt) { op(t, 0); return; }
      t.setAttribute('x', (this.sx(pt[0]) + 10).toFixed(1)); t.setAttribute('y', clamp(this.sy(pt[1]) + (where === 'bottom' ? -8 : 22), this.y + 20, this.y + this.h - 8).toFixed(1)); op(t, v);
    }
  }
  const V = (p, k, d) => (p[k] == null ? d : p[k]);

  /* ─────────── reusable panels ─────────── */
  // (Y, r) plane: FE, IS, LM + ghosts, equilibrium dot, guides, trail
  function ISLMPanel(svg, box, o) {
    o = o || {};
    const ch = new Chart(svg, Object.assign({ xd: [2150, 2850], yd: [-0.15, 0.35], xl: 'Output, Y', yl: 'Real interest rate, r' },
      o.num ? { xt: [2200, 2300, 2400, 2500, 2600, 2700, 2800], yt: [-0.1, 0, 0.1, 0.2, 0.3], fy: fmt.pct0 } : {}, box));
    const e = {};
    ['gFE', 'gIS', 'gLM'].forEach(k => e[k] = ch.path('fx-ghost ' + k.slice(1).toLowerCase()));
    e.fe = ch.path('fx-c fe'); e.is = ch.path('fx-c is'); e.lm = ch.path('fx-c lm');
    e.trail = ch.path('fx-trail');
    e.guide = ch.path('fx-guide', ch.top);
    e.lgFE = T(ch.top, 0, 0, '', { class: 'fx-cl fe ghost' }); e.lgIS = T(ch.top, 0, 0, '', { class: 'fx-cl is ghost' }); e.lgLM = T(ch.top, 0, 0, '', { class: 'fx-cl lm ghost' });
    e.lFE = T(ch.top, 0, 0, 'FE', { class: 'fx-cl fe' }); e.lIS = T(ch.top, 0, 0, 'IS', { class: 'fx-cl is' }); e.lLM = T(ch.top, 0, 0, 'LM', { class: 'fx-cl lm' });
    e.tX = T(ch.top, 0, 0, '', { class: 'fx-tag', 'text-anchor': 'middle' }); e.tY = T(ch.top, 0, 0, '', { class: 'fx-tag', 'text-anchor': 'end' });
    e.tgt = Dot(ch.top, COL.fe, 7); e.lT = T(ch.top, 0, 0, '', { class: 'fx-ann' });
    e.E = Dot(ch.top, INK, 9); e.lE = T(ch.top, 0, 0, 'E', { class: 'fx-pl' });
    let trail = [];
    function render(p) {
      const kF = V(p, 'kFE', 1), kI = V(p, 'kIS', 1), kL = V(p, 'kLM', 1);
      e.fe.setAttribute('d', ch.vline(p.Ybar)); op(e.fe, V(p, 'oFE', 1)); drawP(e.fe, kF);
      e.is.setAttribute('d', ch.fnY(Y => E.IS(Y, p))); op(e.is, V(p, 'oIS', 1)); drawP(e.is, kI);
      e.lm.setAttribute('d', ch.fnY(Y => E.LM(Y, p))); op(e.lm, V(p, 'oLM', 1)); drawP(e.lm, kL);
      const feLeft = p.gFE != null && V(p, 'oGFE', 0) > 0 && p.gFE > p.Ybar + 1;
      e.lFE.textContent = V(p, 'lFE', 'FE'); e.lFE.setAttribute('x', ch.sx(p.Ybar) + (feLeft ? -10 : 10)); e.lFE.setAttribute('text-anchor', feLeft ? 'end' : 'start'); e.lFE.setAttribute('y', ch.y + 22); op(e.lFE, V(p, 'oFE', 1) * (kF > .9 ? 1 : 0));
      ch.labelY(e.lIS, Y => E.IS(Y, p), V(p, 'lIS', 'IS'), V(p, 'oIS', 1) * (kI > .9 ? 1 : 0), -6);
      ch.labelY(e.lLM, Y => E.LM(Y, p), V(p, 'lLM', 'LM'), V(p, 'oLM', 1) * (kL > .9 ? 1 : 0), 4);
      // ghosts
      if (p.gFE != null) { e.gFE.setAttribute('d', ch.vline(p.gFE)); e.lgFE.textContent = V(p, 'lgFE', ''); const gl = p.gFE > p.Ybar + 1; e.lgFE.setAttribute('x', ch.sx(p.gFE) + (gl ? 10 : -10)); e.lgFE.setAttribute('y', ch.y + 22); e.lgFE.setAttribute('text-anchor', gl ? 'start' : 'end'); }
      op(e.gFE, p.gFE != null ? V(p, 'oGFE', 0) : 0); op(e.lgFE, p.gFE != null ? V(p, 'oGFE', 0) : 0);
      if (p.gIS) { const q = Object.assign({}, p, p.gIS); e.gIS.setAttribute('d', ch.fnY(Y => E.IS(Y, q))); ch.labelY(e.lgIS, Y => E.IS(Y, q), V(p, 'lgIS', ''), V(p, 'oGIS', 0), 0, true); } else op(e.lgIS, 0);
      op(e.gIS, p.gIS ? V(p, 'oGIS', 0) : 0);
      if (p.gLM) { const q = Object.assign({}, p, p.gLM); e.gLM.setAttribute('d', ch.fnY(Y => E.LM(Y, q))); ch.labelY(e.lgLM, Y => E.LM(Y, q), V(p, 'lgLM', ''), V(p, 'oGLM', 0), 0, true); } else op(e.lgLM, 0);
      op(e.gLM, p.gLM ? V(p, 'oGLM', 0) : 0);
      // equilibrium (IS ∩ LM)
      const q = E.eq(p), ex = ch.sx(q.Y), ey = ch.sy(q.r), oE = V(p, 'oE', 0);
      e.E.at(ex, ey); op(e.E, oE); e.lE.textContent = V(p, 'lE', 'E'); e.lE.setAttribute('x', ex + 16); e.lE.setAttribute('y', ey - 16); op(e.lE, oE);
      e.guide.setAttribute('d', ch.guide(q.Y, q.r)); op(e.guide, V(p, 'oGuide', 0));
      const tx = V(p, 'tagX', ''), ty = V(p, 'tagY', '');
      e.tX.textContent = tx === '#' ? fmt.int(q.Y) : tx; e.tX.setAttribute('x', ex); e.tX.setAttribute('y', ch.y + ch.h + (o.num ? 52 : 30)); op(e.tX, V(p, 'oGuide', 0));
      e.tY.textContent = ty === '#' ? fmt.pct(q.r) : ty; e.tY.setAttribute('x', ch.x - (o.num ? 52 : 12)); e.tY.setAttribute('y', ey + 6); op(e.tY, V(p, 'oGuide', 0));
      // full-employment target (FE ∩ IS)
      const oT = V(p, 'oT', 0);
      if (oT > 0) { const tr = E.IS(p.Ybar, p); e.tgt.at(ch.sx(p.Ybar), ch.sy(tr)); e.lT.textContent = V(p, 'lT', ''); e.lT.setAttribute('x', ch.sx(p.Ybar) - 14); e.lT.setAttribute('y', ch.sy(tr) - 18); e.lT.setAttribute('text-anchor', 'end'); }
      op(e.tgt, oT); op(e.lT, oT);
      // trail: 0 off/clear · 1 record · 2 frozen
      const tm = V(p, 'trail', 0);
      if (tm === 0) { trail = []; e.trail.setAttribute('d', 'M0,0'); op(e.trail, 0); }
      else { if (tm === 1) { const last = trail[trail.length - 1]; if (!last || Math.hypot(last[0] - ex, last[1] - ey) > 1.5) trail.push([ex, ey]); } e.trail.setAttribute('d', trail.length > 1 ? 'M' + trail.map(a => a[0].toFixed(1) + ',' + a[1].toFixed(1)).join('L') : 'M0,0'); op(e.trail, .9); }
      if (o.after) o.after(p, q);
    }
    return { ch, e, render };
  }

  // (S/I, r) plane — the goods market behind IS
  function SIPanel(svg, box) {
    const ch = new Chart(svg, Object.assign({ xd: [100, 320], yd: [-0.15, 0.35], xl: 'Saving, Investment', yl: 'r' }, box));
    const e = { gS: ch.path('fx-ghost sv'), S: ch.path('fx-c sv'), I: ch.path('fx-c iv'), lS: T(ch.top, 0, 0, '', { class: 'fx-cl sv' }), lgS: T(ch.top, 0, 0, '', { class: 'fx-cl sv ghost' }), lI: T(ch.top, 0, 0, 'I', { class: 'fx-cl iv' }), A: Dot(ch.top, INK, 8), lA: T(ch.top, 0, 0, '', { class: 'fx-pl' }) };
    function render(p) {
      const Y = p.Ysi, Sx = r => E.S(Y, r, p), Ix = r => E.I(r, p);
      e.S.setAttribute('d', ch.fnX(Sx)); drawP(e.S, V(p, 'kS', 1)); op(e.S, V(p, 'oS', 1));
      e.I.setAttribute('d', ch.fnX(Ix)); drawP(e.I, V(p, 'kI', 1)); op(e.I, V(p, 'oI', 1));
      ch.labelX(e.lS, Sx, V(p, 'lS', 'S'), V(p, 'kS', 1) > .9 ? V(p, 'oS', 1) : 0);
      ch.labelX(e.lI, Ix, 'I', V(p, 'kI', 1) > .9 ? V(p, 'oI', 1) : 0, 'bottom');
      if (p.gYsi != null) { const gq = Object.assign({}, p, { G: V(p, 'gGsi', p.G) }); const gS = r => E.S(p.gYsi, r, gq); e.gS.setAttribute('d', ch.fnX(gS)); ch.labelX(e.lgS, gS, V(p, 'lgS', ''), V(p, 'oGS', 0), 'bottom'); } else op(e.lgS, 0);
      op(e.gS, p.gYsi != null ? V(p, 'oGS', 0) : 0);
      const r = E.IS(Y, p), x = Ix(r); e.A.at(ch.sx(x), ch.sy(r)); op(e.A, V(p, 'oA', 0));
      e.lA.textContent = V(p, 'lA', ''); e.lA.setAttribute('x', ch.sx(x) + 14); e.lA.setAttribute('y', ch.sy(r) - 14); op(e.lA, V(p, 'oA', 0));
      return { x, r, px: ch.sx(x), py: ch.sy(r) };
    }
    return { ch, e, render };
  }

  // (M/P, r) plane — the asset market behind LM
  function MMPanel(svg, box) {
    const ch = new Chart(svg, Object.assign({ xd: [1000, 1400], yd: [-0.15, 0.35], xl: 'Real money, M/P', yl: 'r' }, box));
    const e = { gMs: ch.path('fx-ghost fe'), gL: ch.path('fx-ghost lm'), Ms: ch.path('fx-c fe'), L: ch.path('fx-c lm'), lMs: T(ch.top, 0, 0, 'M/P', { class: 'fx-cl fe' }), lL: T(ch.top, 0, 0, '', { class: 'fx-cl lm' }), lgL: T(ch.top, 0, 0, '', { class: 'fx-cl lm ghost' }), A: Dot(ch.top, INK, 8), lA: T(ch.top, 0, 0, '', { class: 'fx-pl' }) };
    function render(p) {
      const Y = p.Ymm, ms = p.M / p.P, Lx = r => E.L(Y, r, p);
      e.Ms.setAttribute('d', ch.vline(ms)); drawP(e.Ms, V(p, 'kMs', 1)); op(e.Ms, V(p, 'oMs', 1));
      e.lMs.setAttribute('x', ch.sx(ms) + 10); e.lMs.setAttribute('y', ch.y + 22); op(e.lMs, V(p, 'kMs', 1) > .9 ? V(p, 'oMs', 1) : 0);
      e.L.setAttribute('d', ch.fnX(Lx)); drawP(e.L, V(p, 'kL', 1)); op(e.L, V(p, 'oL', 1));
      ch.labelX(e.lL, Lx, V(p, 'lL', 'L'), V(p, 'kL', 1) > .9 ? V(p, 'oL', 1) : 0, 'bottom');
      if (p.gMs != null) e.gMs.setAttribute('d', ch.vline(p.gMs)); op(e.gMs, p.gMs != null ? V(p, 'oGMs', 0) : 0);
      if (p.gYmm != null) { const gq = Object.assign({}, p, { md: V(p, 'gmd', p.md) }); const gL = r => E.L(p.gYmm, r, gq); e.gL.setAttribute('d', ch.fnX(gL)); ch.labelX(e.lgL, gL, V(p, 'lgL', ''), V(p, 'oGL', 0)); } else op(e.lgL, 0);
      op(e.gL, p.gYmm != null ? V(p, 'oGL', 0) : 0);
      const r = E.LM(Y, p); e.A.at(ch.sx(ms), ch.sy(r)); op(e.A, V(p, 'oA', 0));
      e.lA.textContent = V(p, 'lA', ''); e.lA.setAttribute('x', ch.sx(ms) + 14); e.lA.setAttribute('y', ch.sy(r) - 14); op(e.lA, V(p, 'oA', 0));
      return { r, px: ch.sx(ms), py: ch.sy(r) };
    }
    return { ch, e, render };
  }

  // (Y, P) plane: AD, SRAS (horizontal at p.P), LRAS (vertical at Ybar)
  function ADASPanel(svg, box, o) {
    o = o || {};
    const ch = new Chart(svg, Object.assign({ xd: [2150, 2850], yd: [95, 135], xl: 'Output, Y', yl: 'Price level, P' },
      o.num ? { xt: [2200, 2300, 2400, 2500, 2600, 2700, 2800], yt: [100, 110, 120, 130], fy: v => v } : {}, box));
    const e = { gAD: ch.path('fx-ghost ad'), gSR: ch.path('fx-ghost as'), AD: ch.path('fx-c ad'), SR: ch.path('fx-c as'), LR: ch.path('fx-c fe'),
      trail: ch.path('fx-trail'), guide: ch.path('fx-guide', ch.top),
      lAD: T(ch.top, 0, 0, 'AD', { class: 'fx-cl ad' }), lgAD: T(ch.top, 0, 0, '', { class: 'fx-cl ad ghost' }), lSR: T(ch.top, 0, 0, 'SRAS', { class: 'fx-cl as' }), lgSR: T(ch.top, 0, 0, '', { class: 'fx-cl as ghost' }), lLR: T(ch.top, 0, 0, 'LRAS', { class: 'fx-cl fe' }),
      tX: T(ch.top, 0, 0, '', { class: 'fx-tag', 'text-anchor': 'middle' }), tY: T(ch.top, 0, 0, '', { class: 'fx-tag', 'text-anchor': 'end' }),
      X: Dot(ch.top, INK, 9), lX: T(ch.top, 0, 0, '', { class: 'fx-pl' }) };
    let trail = [];
    function render(p) {
      const adP = P => E.AD(P, p);
      e.AD.setAttribute('d', ch.fnX(adP)); drawP(e.AD, V(p, 'kAD', 1)); op(e.AD, V(p, 'oAD', 1));
      ch.labelX(e.lAD, adP, V(p, 'lAD', 'AD'), V(p, 'kAD', 1) > .9 ? V(p, 'oAD', 1) : 0);
      if (p.gAD) { const q = Object.assign({}, p, p.gAD); const g = P => E.AD(P, q); e.gAD.setAttribute('d', ch.fnX(g)); ch.labelX(e.lgAD, g, V(p, 'lgAD', ''), V(p, 'oGAD', 0), 'bottom'); } else op(e.lgAD, 0);
      op(e.gAD, p.gAD ? V(p, 'oGAD', 0) : 0);
      e.SR.setAttribute('d', ch.hline(p.P)); drawP(e.SR, V(p, 'kSR', 1)); op(e.SR, V(p, 'oSR', 1));
      e.lSR.textContent = V(p, 'lSR', 'SRAS'); e.lSR.setAttribute('x', ch.x + ch.w + 8); e.lSR.setAttribute('y', ch.sy(p.P) + 9); op(e.lSR, V(p, 'kSR', 1) > .9 ? V(p, 'oSR', 1) : 0);
      if (p.gSR != null) { e.gSR.setAttribute('d', ch.hline(p.gSR)); e.lgSR.textContent = V(p, 'lgSR', ''); e.lgSR.setAttribute('x', ch.x + ch.w + 8); e.lgSR.setAttribute('y', ch.sy(p.gSR) + 9); }
      op(e.gSR, p.gSR != null ? V(p, 'oGSR', 0) : 0); op(e.lgSR, p.gSR != null ? V(p, 'oGSR', 0) : 0);
      e.LR.setAttribute('d', ch.vline(p.Ybar)); drawP(e.LR, V(p, 'kLR', 1)); op(e.LR, V(p, 'oLR', 1));
      e.lLR.setAttribute('x', ch.sx(p.Ybar) + 10); e.lLR.setAttribute('y', ch.y + 22); op(e.lLR, V(p, 'kLR', 1) > .9 ? V(p, 'oLR', 1) : 0);
      const Y = adP(p.P), px = ch.sx(Y), py = ch.sy(p.P), oX = V(p, 'oX', 0);
      e.X.at(px, py); op(e.X, oX); e.lX.textContent = V(p, 'lX', ''); e.lX.setAttribute('x', px + 16); e.lX.setAttribute('y', py - 16); op(e.lX, oX);
      e.guide.setAttribute('d', ch.guide(Y, p.P)); op(e.guide, V(p, 'oGuide', 0));
      const tx = V(p, 'tagX', ''), ty = V(p, 'tagY', '');
      e.tX.textContent = tx === '#' ? fmt.int(Y) : tx; e.tX.setAttribute('x', px); e.tX.setAttribute('y', ch.y + ch.h + (o.num ? 52 : 30)); op(e.tX, V(p, 'oGuide', 0));
      e.tY.textContent = ty === '#' ? fmt.d1(p.P) : ty; e.tY.setAttribute('x', ch.x - (o.num ? 52 : 12)); e.tY.setAttribute('y', py + 6); op(e.tY, V(p, 'oGuide', 0));
      const tm = V(p, 'trail', 0);
      if (tm === 0) { trail = []; op(e.trail, 0); }
      else { if (tm === 1) trail.push([px, py]); e.trail.setAttribute('d', trail.length > 1 ? 'M' + trail.map(a => a[0].toFixed(1) + ',' + a[1].toFixed(1)).join('L') : 'M0,0'); op(e.trail, .9); }
      if (o.after) o.after(p, Y);
    }
    return { ch, e, render };
  }

  /* ─────────── UI helpers ─────────── */
  function ui(root) { return H('div', { class: 'fx-ui' }, root); }
  function slider(box, o) {
    const lab = H('label', null, box); H('b', null, lab, o.sym || '');
    if (o.name) H('span', null, lab, o.name);
    const inp = H('input', { type: 'range', min: o.min, max: o.max, step: o.step || 1, value: o.value, style: `--th:${o.color || INK}` }, lab);
    const out = H('output', null, lab);
    const show = v => { out.textContent = o.fmt ? o.fmt(+v) : v; };
    inp.addEventListener('input', () => { show(inp.value); o.on(+inp.value); });
    inp.addEventListener('change', () => inp.blur());
    show(o.value);
    return { set(v) { inp.value = v; show(v); }, el: inp };
  }
  function button(box, txt, fn, hot) { const b = H('button', { class: 'fx-btn' + (hot ? ' hot' : '') }, box, txt); b.addEventListener('click', e => { e.stopPropagation(); fn(); b.blur(); }); return b; }
  function readout(root, items, cols) {
    const g = H('div', { class: 'readout', style: `--rc:${cols || items.length}` }, root); const m = {};
    items.forEach(([k, lab]) => { const d = H('div', { class: 'ro' }, g); H('span', null, d, lab); m[k] = H('b', null, d, '—'); });
    return m;
  }

  /* ═══════════════════════ REGISTRY ═══════════════════════ */
  const REG = {};
  const reg = (n, f) => { REG[n] = f; };

  /* ---------- section divider (no steps) ---------- */
  const GLYPH = {
    intro: [['M20,250 C90,120 150,120 210,250 S330,380 400,250 S520,120 580,190', 'var(--fe)']],
    fe: [['M300,30 V470', 'var(--fe)']],
    is: [['M60,70 C200,230 380,360 560,440', 'var(--is)']],
    lm: [['M60,440 C220,380 400,240 560,60', 'var(--lm)']],
    ge: [['M315,30 V470', 'var(--fe)'], ['M70,80 C200,220 400,360 560,440', 'var(--is)'], ['M70,430 C220,370 400,230 560,70', 'var(--lm)']],
    price: [['M70,440 C220,380 400,240 560,60', 'var(--lm)'], ['M140,470 C290,410 470,270 600,110', 'var(--lm)'], ['M200,250 C260,180 380,180 420,240 S350,340 300,300', 'var(--fe)']],
    stock: [['M310,30 V470', 'var(--fe)'], ['M70,80 C200,220 400,360 560,440', 'var(--is)'], ['M70,430 C220,370 400,230 560,70', 'var(--lm)']],
    calc: [['M60,420 L560,120', 'var(--is)'], ['M60,120 L560,420', 'var(--lm)'], ['M310,30 V470', 'var(--fe)']],
    adas: [['M80,70 C200,240 380,370 560,430', 'var(--ad)'], ['M40,270 H580', 'var(--as)'], ['M330,30 V470', 'var(--fe)']],
  };
  reg('divider', (root, d) => {
    const g = GLYPH[d.glyph || 'ge'] || GLYPH.ge;
    root.style.setProperty('--a1', d.a1 || COL.fe); root.style.setProperty('--a2', d.a2 || COL.is);
    const tx = H('div', { class: 'dv-txt' }, root);
    H('div', { class: 'dv-num' }, tx, d.num || '');
    H('div', { class: 'dv-name' }, tx, d.name || '');
    H('div', { class: 'dv-sub' }, tx, d.sub || '');
    H('div', { class: 'dv-bar' }, tx);
    const dots = H('div', { class: 'dv-dots' }, tx); const n = +(d.total || 0), here = +(d.idx || -1);
    for (let i = 0; i < n; i++) H('span', { class: i < here ? 'done' : i === here ? 'here' : '' }, dots);
    const sv = S('svg', { class: 'dv-glyph', viewBox: '0 0 620 500' }, root);
    g.forEach(([dd, c]) => S('path', { d: dd, pathLength: 1, style: `stroke:${c};filter:drop-shadow(0 0 14px ${c})` }, sv));
    if ((d.glyph || 'ge') === 'ge' || d.glyph === 'stock') {
      const ps = sv.querySelectorAll('path'), a = ps[1], b = ps[2]; let best = [1e9, 310, 252];
      try { const La = a.getTotalLength(), Lb = b.getTotalLength(); for (let i = 0; i <= 200; i++) { const pa = a.getPointAtLength(La * i / 200); for (let j = 0; j <= 200; j += 2) { const pb = b.getPointAtLength(Lb * j / 200); const dd = Math.hypot(pa.x - pb.x, pa.y - pb.y); if (dd < best[0]) best = [dd, (pa.x + pb.x) / 2, (pa.y + pb.y) / 2]; } } } catch (e) { }
      S('circle', { cx: best[1].toFixed(1), cy: best[2].toFixed(1), r: 14, fill: INK, style: 'filter:drop-shadow(0 0 16px #fff)' }, sv);
    }
    return {};
  });

  /* ---------- hero: three curves converge; particles flow into E ---------- */
  reg('hero', (root) => {
    const W = 1792, Hh = 992;   // slide 1600×900 + hero bleed
    const svg = S('svg', { class: 'hero-curves', viewBox: `0 0 ${W} ${Hh}`, preserveAspectRatio: 'none' }, root);
    const Ex = 1290, Ey = 520;
    const curves = [
      { c: COL.fe, d: `M${Ex},60 L${Ex},${Hh - 60}`, f: t => [Ex, lerp(60, Hh - 60, t)] },
      { c: COL.is, d: `M930,150 Q1100,430 ${Ex},${Ey} T1700,860`, f: null },
      { c: COL.lm, d: `M930,880 Q1080,620 ${Ex},${Ey} T1700,170`, f: null },
    ];
    curves.forEach(cv => { cv.el = S('path', { d: cv.d, pathLength: 1, style: `stroke:${cv.c};filter:drop-shadow(0 0 16px ${cv.c})` }, svg); });
    const dot = H('div', { class: 'hero-E', style: `left:${Ex / W * 100}%;top:${Ey / Hh * 100}%` }, root);
    [['FE', COL.fe, Ex + 18, 100], ['IS', COL.is, 1640, 880], ['LM', COL.lm, 1650, 170]].forEach(([t, c, x, y]) => H('div', { class: 'hero-lab', style: `left:${x / W * 100}%;top:${y / Hh * 100}%;color:${c};text-shadow:0 0 18px ${c}` }, root, t));
    const cv = H('canvas', null, root); const ctx = cv.getContext('2d');
    let raf = 0, parts = [], t0 = 0;
    function fit() { const r = root.getBoundingClientRect(); cv.width = Math.max(10, r.width * devicePixelRatio); cv.height = Math.max(10, r.height * devicePixelRatio); }
    function spawn() {
      const k = Math.floor(Math.random() * 3), el = curves[k].el, L = el.getTotalLength();
      const fromStart = Math.random() < .5; const s = fromStart ? Math.random() * .25 : 1 - Math.random() * .25;
      parts.push({ k, el, L, s, dir: fromStart ? 1 : -1, v: .0012 + Math.random() * .0018, c: curves[k].c, z: 1 + Math.random() * 2.2 });
    }
    function frame(now) {
      if (!t0) t0 = now; const el = now - t0;
      ctx.clearRect(0, 0, cv.width, cv.height);
      if (el > 2400 && parts.length < 140) for (let i = 0; i < 3; i++) spawn();
      const sx = cv.width / W, sy = cv.height / Hh;
      parts = parts.filter(p => {
        p.s += p.v * p.dir;
        // each curve passes through E at its middle (s = 0.5 for IS/LM, (Ey-60)/(H-120) for FE)
        const mid = p.k === 0 ? (Ey - 60) / (Hh - 120) : 0.5;
        if ((p.dir > 0 && p.s >= mid) || (p.dir < 0 && p.s <= mid)) return false;
        const d = Math.abs(p.s - mid), a = clamp(d * 6, 0, 1) * clamp((0.5 - Math.abs(p.s - .5)) * 8, 0, 1);
        const pt = p.el.getPointAtLength(p.s * p.L);
        ctx.beginPath(); ctx.arc(pt.x * sx, pt.y * sy, p.z * devicePixelRatio, 0, 6.283);
        ctx.fillStyle = p.c; ctx.globalAlpha = .85 * (1 - a * .2) * clamp(d * 10, 0, 1); ctx.shadowColor = p.c; ctx.shadowBlur = 12 * devicePixelRatio; ctx.fill();
        return true;
      });
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    }
    return {
      enter() { fit(); parts = []; t0 = 0; cancelAnimationFrame(raf); if (!PRINT) raf = requestAnimationFrame(frame); },
      leave() { cancelAnimationFrame(raf); },
    };
  });

  /* ---------- classical world vs real world (time series) ---------- */
  reg('gap', (root) => {
    const svg = svgIn(root, 900, 520);
    const ch = new Chart(svg, { x: 70, y: 40, w: 760, h: 400, xd: [0, 12], yd: [0, 1], xl: 'Time', yl: 'Output' });
    const tr = x => .34 + .035 * x, act = x => tr(x) + .085 * Math.sin(x * 1.05 + .4) - .07 * Math.exp(-Math.pow(x - 7.1, 2) / 1.6);
    const shade = S('path', { fill: 'rgba(56,211,242,.18)', stroke: 'none' }, ch.plot);
    let sd = ''; { const pts = []; for (let i = 0; i <= 200; i++) { const x = 12 * i / 200; pts.push([x, act(x)]); } let open = false; pts.forEach(([x, y]) => { if (y < tr(x)) { sd += (open ? 'L' : 'M') + ch.sx(x) + ',' + ch.sy(tr(x)); open = true; } else open = false; }); }
    // build a closed shaded polygon for each dip
    { let d = '', seg = []; for (let i = 0; i <= 240; i++) { const x = 12 * i / 240; if (act(x) < tr(x)) seg.push(x); else if (seg.length) { d += 'M' + seg.map(v => ch.sx(v) + ',' + ch.sy(tr(v))).join('L') + 'L' + seg.slice().reverse().map(v => ch.sx(v) + ',' + ch.sy(act(v))).join('L') + 'Z'; seg = []; } } shade.setAttribute('d', d); }
    const pT = ch.path('fx-c fe'); pT.setAttribute('d', ch.fnY(tr)); pT.style.strokeDasharray = '';
    const pA = ch.path('fx-c wh'); pA.setAttribute('d', ch.fnY(act, 200));
    const lT = T(ch.top, ch.sx(9.6), ch.sy(tr(9.6)) - 18, 'Ȳ  (classical: output always here)', { class: 'fx-ann', fill: COL.fe, 'text-anchor': 'middle', style: 'fill:#B7791F' });
    const lA = T(ch.top, ch.sx(2.2), ch.sy(act(2.2)) - 26, 'actual output', { class: 'fx-ann', 'text-anchor': 'middle' });
    const lG = T(ch.top, ch.sx(7.1), ch.sy(act(7.1)) + 46, 'recession: demand-driven gap', { class: 'fx-ann', 'text-anchor': 'middle', style: 'fill:#2B6CB0' });
    const sc = new Scene({ kT: 0, kA: 0, oS: 0, oG: 0 }, p => { drawP(pT, p.kT); drawP(pA, p.kA); op(pT, p.kT > 0 ? 1 : 0); op(pA, p.kA > 0 ? 1 : 0); op(lT, p.kT > .9 ? 1 : 0); op(lA, p.kA > .9 ? 1 : 0); op(shade, p.oS); op(lG, p.oG); });
    return Stepper(sc, { kT: 0, kA: 0, oS: 0, oG: 0 }, [{ kT: 0 }, [{ t: { kT: 1 }, d: 1400 }], [{ t: { kA: 1 }, d: 2000 }, { t: { oS: 1 }, d: 600 }], { oG: 1 }]);
  });

  /* ---------- three markets → one picture ---------- */
  reg('three', (root) => {
    const svg = svgIn(root, 1500, 560, root.firstChild);
    const mk = (x, title, yl, xl, eqLab, clr) => {
      const ch = new Chart(svg, { x, y: 70, w: 360, h: 330, xd: [0, 1], yd: [0, 1], xl, yl, title });
      const s = ch.path('fx-c ' + clr[0]); s.setAttribute('d', `M${ch.sx(.08)},${ch.sy(.12)} L${ch.sx(.92)},${ch.sy(.88)}`);
      const d = ch.path('fx-c ' + clr[1]); d.setAttribute('d', `M${ch.sx(.08)},${ch.sy(.88)} L${ch.sx(.92)},${ch.sy(.12)}`);
      const g = S('path', { class: 'fx-guide', d: ch.guide(.5, .5) }, ch.top);
      const dot = Dot(ch.top, INK, 8); dot.at(ch.sx(.5), ch.sy(.5));
      const tg = T(ch.top, ch.x - 10, ch.sy(.5) + 7, eqLab, { class: 'fx-tag', 'text-anchor': 'end' });
      return { ch, s, d, g, dot, tg };
    };
    const P = [mk(70, '① Labor market · Ch 3', 'w', 'N', 'w*', ['as', 'iv']), mk(570, '② Goods market · Ch 4', 'r', 'S, I', 'r*', ['sv', 'iv']), mk(1070, '③ Asset market · Ch 7', 'i', 'M/P', 'i*', ['fe', 'lm'])];
    const out = T(svg, 250, 470, '⇒ N* ⇒ Ȳ', { class: 'fx-ann', 'text-anchor': 'middle', style: 'font-size:24px;fill:#B7791F' });
    const shared = T(svg, 750, 548, 'r is the ONLY price shared by two markets:  i = r + πᵉ', { class: 'fx-ann', 'text-anchor': 'middle', style: 'font-size:24px;fill:#0C2340' });
    const link = S('path', { class: 'fx-link', d: 'M700,240 C800,170 1080,170 1180,240', style: 'stroke:#fff;opacity:0' }, svg);
    const arrows = T(svg, 750, 505, 'classical dichotomy:  ① → ② → ③  (money pins P last)', { class: 'fx-ann', 'text-anchor': 'middle', style: 'font-size:22px;fill:#5B3F8C' });
    // merged IS–LM overlay
    const M = ISLMPanel(svg, { x: 470, y: 70, w: 560, h: 380 });
    const all = [...P.flatMap(q => [q.s, q.d, q.g, q.dot, q.tg])];
    const sc = new Scene({}, p => {
      P.forEach(q => { [q.s, q.d].forEach(e => { drawP(e, p.k); op(e, (p.k > 0 ? 1 : 0) * (1 - p.m)); }); q.ch.g.style.opacity = 1 - p.m; });
      P.forEach((q, i) => { const v = i === 0 ? p.e1 : p.e2; [q.g, q.dot, q.tg].forEach(e => op(e, v * (1 - p.m))); });
      op(out, p.e1 * (1 - p.m)); op(arrows, p.cd * (1 - p.m)); op(link, p.sh * (1 - p.m)); op(shared, p.sh);
      M.ch.g.style.opacity = p.m; M.render(Object.assign({}, BASE, { kFE: p.mk, kIS: p.mk, kLM: p.mk, oE: p.mk > .95 ? 1 : 0 }));
      shared.setAttribute('y', 548);
    });
    const init = { k: 0, e1: 0, e2: 0, cd: 0, sh: 0, m: 0, mk: 0 };
    return Stepper(sc, init, [[{ t: { k: 1 }, d: 1600 }], { e1: 1 }, { e2: 1 }, { cd: 1 }, [{ t: { sh: 1 }, d: 700 }, { wait: 900 }, { t: { m: 1 }, d: 900 }, { t: { mk: 1 }, d: 1800 }]]);
  });

  /* ---------- business-cycle phases ---------- */
  reg('bcycle', (root) => {
    const svg = svgIn(root, 1200, 520, root.firstChild);
    const ch = new Chart(svg, { x: 80, y: 40, w: 1040, h: 380, xd: [0, 10], yd: [0, 1], xl: 'Time', yl: 'Aggregate economic activity' });
    const tr = x => .3 + .045 * x, act = x => tr(x) + .12 * Math.sin((x - .6) * 1.23);
    const peaks = [], troughs = []; for (let i = 0; i <= 400; i++) { const x = 10 * i / 400, a = act(x) - tr(x); const xa = 10 * (i - 1) / 400, xb = 10 * (i + 1) / 400; if (i > 0 && i < 400) { const pa = act(xa) - tr(xa), pb = act(xb) - tr(xb); if (a > pa && a > pb) peaks.push(x); if (a < pa && a < pb) troughs.push(x); } }
    const bands = S('g', null, ch.plot);
    const all = [...peaks.map(x => [x, 'P']), ...troughs.map(x => [x, 'T'])].sort((a, b) => a[0] - b[0]);
    for (let i = 0; i < all.length - 1; i++) { const [x0, k0] = all[i], [x1] = all[i + 1]; S('rect', { x: ch.sx(x0), y: ch.y, width: ch.sx(x1) - ch.sx(x0), height: ch.h, fill: k0 === 'P' ? 'rgba(255,90,106,.13)' : 'rgba(75,227,166,.10)' }, bands); T(bands, (ch.sx(x0) + ch.sx(x1)) / 2, ch.y + 26, k0 === 'P' ? 'contraction' : 'expansion', { class: 'fx-ann', 'text-anchor': 'middle', style: `fill:${k0 === 'P' ? '#8B1A1A' : '#2F7D52'};font-size:17px` }); }
    const pT = ch.path('fx-c fe'); pT.setAttribute('d', ch.fnY(tr)); pT.classList.add('dash');
    const pA = ch.path('fx-c wh'); pA.setAttribute('d', ch.fnY(act, 300));
    const lT = T(ch.top, ch.sx(0.3), ch.sy(tr(0.3)) + 40, 'normal growth path', { class: 'fx-ann', 'text-anchor': 'start', style: 'fill:#B7791F' });
    const marks = S('g', null, ch.top);
    all.forEach(([x, k]) => { const d = Dot(marks, k === 'P' ? COL.is : COL.lm, 8); d.at(ch.sx(x), ch.sy(act(x))); d.style.opacity = 1; T(marks, ch.sx(x), ch.sy(act(x)) + (k === 'P' ? -22 : 40), k === 'P' ? 'Peak' : 'Trough', { class: 'fx-pl', 'text-anchor': 'middle', style: 'font-size:20px' }); });
    const cyc = S('g', null, ch.top);
    if (peaks.length > 1) { const a = ch.sx(peaks[0]), b = ch.sx(peaks[1]), y = ch.y + ch.h - 30; S('path', { d: `M${a},${y - 10}V${y}H${b}V${y - 10}`, class: 'fx-axis', style: 'stroke:#5B3F8C' }, cyc); T(cyc, (a + b) / 2, y + 26, 'one full cycle (peak → peak)', { class: 'fx-ann', 'text-anchor': 'middle', style: 'fill:#5B3F8C' }); }
    const sc = new Scene({}, p => { drawP(pT, p.kT); op(pT, p.kT > 0 ? .9 : 0); drawP(pA, p.kA); op(pA, p.kA > 0 ? 1 : 0); op(lT, p.kT > .9 ? 1 : 0); op(bands, p.b); op(marks, p.m); op(cyc, p.c); });
    return Stepper(sc, { kT: 0, kA: 0, b: 0, m: 0, c: 0 }, [[{ t: { kT: 1 }, d: 1200 }], [{ t: { kA: 1 }, d: 2400 }], [{ t: { b: 1 }, d: 700 }, { t: { m: 1 }, d: 700 }], { c: 1 }]);
  });

  /* ---------- the business-cycle orchestra (facts table, animated) ---------- */
  reg('orchestra', (root) => {
    const rows = [
      ['Industrial production', 1, 0, 1, 'Procyclical', 'Coincident'],
      ['Consumption', 1, 0, .6, 'Procyclical', 'Coincident'],
      ['Investment (more volatile)', 1, .35, 1.7, 'Procyclical', 'Coincident / Leading'],
      ['Employment', 1, 0, .85, 'Procyclical', 'Coincident'],
      ['Unemployment', -1, 0, .9, 'Countercyclical', '—'],
      ['Avg. labor productivity', 1, .7, .7, 'Procyclical', 'Leading'],
      ['Money supply', 1, .9, .8, 'Procyclical', 'Leading'],
      ['Inflation', 1, -.9, .7, 'Procyclical', 'Lagging'],
      ['Stock prices', 1, .8, 1.1, 'Procyclical', 'Leading'],
      ['Nominal interest rate', 1, -.8, .75, 'Procyclical', 'Lagging'],
      ['Real interest rate', 0, 0, .5, 'Acyclical', '—'],
    ];
    const W = 1500, RH = 54, top = 50, Hh = top + rows.length * RH + 10;
    const svg = svgIn(root, W, Hh); const x0 = 380, x1 = 1060;
    T(svg, 10, 30, 'VARIABLE', { class: 'fx-title' }); T(svg, x0, 30, 'MOVEMENT VS. THE CYCLE  (grey = output)', { class: 'fx-title' }); T(svg, 1090, 30, 'DIRECTION', { class: 'fx-title' }); T(svg, 1310, 30, 'TIMING', { class: 'fx-title' });
    const now = S('line', { x1: (x0 + x1) / 2, x2: (x0 + x1) / 2, y1: top - 6, y2: Hh - 6, stroke: 'rgba(12,35,64,.25)', 'stroke-dasharray': '3 6' }, svg);
    const R = rows.map((r, i) => {
      const y = top + i * RH + RH / 2;
      S('line', { x1: 0, x2: W, y1: y + RH / 2, y2: y + RH / 2, stroke: 'rgba(31,42,68,.10)', 'stroke-width': 1 }, svg);
      T(svg, 16, y + 7, r[0], { class: 'on', style: 'font:600 19px "Source Sans 3";fill:#0C2340' });
      const ref = S('path', { fill: 'none', stroke: 'rgba(12,35,64,.28)', 'stroke-width': 2 }, svg);
      const c = r[1] > 0 ? COL.lm : r[1] < 0 ? COL.is : COL.muted;
      const ln = S('path', { fill: 'none', stroke: c, 'stroke-width': 3.5, style: '' }, svg);
      const dc = r[4] === 'Procyclical' ? COL.lm : r[4] === 'Countercyclical' ? COL.is : COL.muted;
      T(svg, 1175, y + 7, r[4], { 'text-anchor': 'middle', style: `font:700 17px "Source Sans 3";fill:${dc}` });
      const tc = /Leading/.test(r[5]) ? COL.fe : /Lagging/.test(r[5]) ? COL.ad : /Coincident/.test(r[5]) ? COL.as : COL.muted;
      T(svg, 1390, y + 7, r[5], { 'text-anchor': 'middle', style: `font:700 16px "Source Sans 3";fill:${tc}` });
      return { y, ref, ln, s: r[1], lead: r[2], amp: r[3], i };
    });
    let raf = 0, t0 = 0;
    const noise = (t, i) => .35 * Math.sin(t * 2.7 + i * 1.3) + .25 * Math.sin(t * 4.1 + i * 2.1) + .2 * Math.sin(t * 6.3 + i);
    function frame(ts) {
      if (!t0) t0 = ts; const tt = (ts - t0) / 1000 * .9;
      R.forEach(r => {
        let d1 = '', d2 = '';
        for (let k = 0; k <= 90; k++) {
          const u = k / 90, x = lerp(x0, x1, u), t = tt + u * 9;
          const ref = Math.sin(t), v = r.s === 0 ? .55 * noise(t, r.i) : r.s * Math.sin(t + r.lead) * clamp(r.amp, .4, 1.25) + .08 * noise(t, r.i);
          d1 += (k ? 'L' : 'M') + x.toFixed(1) + ',' + (r.y - ref * 18).toFixed(1);
          d2 += (k ? 'L' : 'M') + x.toFixed(1) + ',' + (r.y - v * 18).toFixed(1);
        }
        r.ref.setAttribute('d', d1); r.ln.setAttribute('d', d2);
      });
      raf = requestAnimationFrame(frame);
    }
    return { enter() { cancelAnimationFrame(raf); t0 = 0; raf = requestAnimationFrame(frame); }, leave() { cancelAnimationFrame(raf); }, go(k, mode) { if (mode === 'instant') frame(performance.now()); } };
  });

  /* ---------- FE: r does not move the labor market ---------- */
  reg('fe-indep', (root) => {
    const svg = svgIn(root, 1200, 520);
    const L = new Chart(svg, { x: 70, y: 76, w: 440, h: 360, xd: [0, 1], yd: [0, 1], xl: 'Labor, N', yl: 'Real wage, w', title: 'Labor market' });
    const nd = L.path('fx-c iv'), ns = L.path('fx-c as'); nd.setAttribute('d', `M${L.sx(.08)},${L.sy(.9)}L${L.sx(.92)},${L.sy(.12)}`); ns.setAttribute('d', `M${L.sx(.08)},${L.sy(.12)}L${L.sx(.92)},${L.sy(.9)}`);
    T(L.top, L.sx(.92) + 8, L.sy(.12), 'Nᵈ', { class: 'fx-cl iv' }); T(L.top, L.sx(.92) + 8, L.sy(.9) + 10, 'Nˢ', { class: 'fx-cl as' });
    const d0 = Dot(L.top, INK, 8); d0.at(L.sx(.5), L.sy(.51)); d0.style.opacity = 1; S('path', { class: 'fx-guide', d: L.guide(.5, .51) }, L.top);
    T(L.top, L.sx(.5), L.y + L.h + 30, 'N̄', { class: 'fx-tag', 'text-anchor': 'middle' });
    const stamp = T(L.top, L.sx(.5), L.y + 40, 'unmoved by r', { class: 'fx-ann', 'text-anchor': 'middle', style: 'fill:#2F7D52;font-size:22px' });
    const M = ISLMPanel(svg, { x: 680, y: 76, w: 440, h: 360, xd: [2150, 2850], title: 'Output vs the real rate' });
    const arrow = S('path', { d: 'M530,256 C580,226 620,226 660,256', class: 'fx-link' }, svg); T(svg, 595, 216, 'N̄ ⇒ Ȳ', { class: 'fx-ann', 'text-anchor': 'middle', style: 'fill:#B7791F' });
    let r = .05, auto = true, raf = 0, t0 = 0;
    const draw = () => { M.render(Object.assign({}, BASE, { oIS: 0, oLM: 0, oE: 0 })); M.e.E.at(M.ch.sx(2500), M.ch.sy(r)); op(M.e.E, 1); M.e.lE.textContent = 'r = ' + fmt.pct(r); M.e.lE.setAttribute('x', M.ch.sx(2500) + 18); M.e.lE.setAttribute('y', M.ch.sy(r) + 8); op(M.e.lE, 1); op(M.e.lLM, 0); op(M.e.lIS, 0); };
    const u = ui(root); const sl = slider(u, { sym: 'r', name: 'real interest rate — drag me', min: -0.1, max: 0.3, step: 0.005, value: r, color: COL.lm, fmt: fmt.pct, on: v => { auto = false; r = v; draw(); } });
    const tick = ts => { if (!t0) t0 = ts; if (auto) { r = .1 + .15 * Math.sin((ts - t0) / 900); sl.set(r); draw(); } raf = requestAnimationFrame(tick); };
    draw();
    return { enter() { auto = true; t0 = 0; cancelAnimationFrame(raf); if (!PRINT) raf = requestAnimationFrame(tick); }, leave() { cancelAnimationFrame(raf); } };
  });

  /* ---------- FE line draws ---------- */
  reg('fe-line', (root) => {
    const svg = svgIn(root, 1000, 540, root.firstChild);
    const M = ISLMPanel(svg, { x: 90, y: 50, w: 780, h: 400 });
    const chips = S('g', null, M.ch.top);
    ['technology  A', 'capital  K', 'labor  N̄'].forEach((t, i) => T(chips, M.ch.sx(2500) + 26, M.ch.y + 110 + i * 40, '← ' + t, { class: 'fx-ann', style: 'fill:#B7791F' }));
    const sc = new Scene({}, p => { M.render(Object.assign({}, BASE, { kFE: p.k, oIS: 0, oLM: 0, oGuide: 0 })); op(chips, p.c); M.e.tX.textContent = 'Ȳ'; M.e.tX.setAttribute('x', M.ch.sx(2500)); M.e.tX.setAttribute('y', M.ch.y + M.ch.h + 32); op(M.e.tX, p.t); });
    return Stepper(sc, { k: 0, c: 0, t: 0 }, [{ k: 0 }, [{ t: { k: 1 }, d: 1300 }, { t: { t: 1 }, d: 400 }], { c: 1 }]);
  });

  /* ---------- FE: production-function sliders ---------- */
  reg('fe-prod', (root) => {
    root.style.display = 'grid'; root.style.gridTemplateColumns = '1.35fr 1fr'; root.style.gap = '1em'; root.style.alignItems = 'center';
    const svg = svgIn(root, 1000, 520);
    const M = ISLMPanel(svg, { x: 90, y: 40, w: 780, h: 390 }, { num: true });
    const st = { A: 1, K: 1, N: 1 };
    const Yb = () => 2500 * st.A * Math.pow(st.K, .3) * Math.pow(st.N, .7);
    const box = H('div', { class: 'card' }, root);
    const f = H('div', { class: 'mono', style: 'font-size:.7em;color:#fff;margin-bottom:.3em' }, box);
    const u = ui(box);
    const draw = () => { const y = Yb(); M.render(Object.assign({}, BASE, { Ybar: y, gFE: 2500, oGFE: Math.abs(y - 2500) > 2 ? .5 : 0, lgFE: 'FE₀', lFE: 'FE', oIS: .12, oLM: .12 })); f.innerHTML = `Ȳ = A · K<sup>0.3</sup> · N<sup>0.7</sup> = <span style="color:#B7791F">${fmt.int(y)}</span>`; };
    [['A', 'productivity'], ['K', 'capital'], ['N', 'labor']].forEach(([k, n]) => slider(u, { sym: k, name: n, min: .8, max: 1.2, step: .01, value: 1, color: COL.fe, fmt: v => '×' + v.toFixed(2), on: v => { st[k] = v; draw(); } }));
    draw(); return {};
  });

  /* ---------- FE shifts right / left ---------- */
  reg('fe-shift', (root) => {
    const svg = svgIn(root, 1000, 540, root.firstChild);
    const M = ISLMPanel(svg, { x: 90, y: 50, w: 780, h: 400 });
    const sc = new Scene({}, p => M.render(Object.assign({}, BASE, p, { oIS: .15, oLM: .15 })));
    const init = { Ybar: 2500, gFE: 2500, oGFE: 0, lgFE: 'FE₁', lFE: 'FE₁', kFE: 0 };
    return Stepper(sc, init, [[{ t: { kFE: 1 }, d: 1100 }], { Ybar: 2650, oGFE: .55, lFE: 'FE₂' }, { Ybar: 2350, lFE: 'FE₃' }]);
  });

  /* ---------- IS derivation (S–I panel linked to the (Y, r) panel) ---------- */
  reg('is-derive', (root) => {
    const svg = svgIn(root, 1500, 560, root.firstChild);
    const L = SIPanel(svg, { x: 80, y: 50, w: 520, h: 420 });
    const R = ISLMPanel(svg, { x: 820, y: 50, w: 560, h: 420 });
    const link = S('path', { class: 'fx-link' }, svg);
    const p1 = Dot(R.ch.top, COL.is, 7), p2 = Dot(R.ch.top, COL.is, 7);
    const t1 = T(R.ch.top, 0, 0, '(Y₁, r₁)', { class: 'fx-ann' }), t2 = T(R.ch.top, 0, 0, '(Y₂, r₂)', { class: 'fx-ann' });
    const cur = Dot(R.ch.top, INK, 8);
    const sc = new Scene({}, p => {
      const a = L.render(p);
      R.render(Object.assign({}, p, { oLM: 0, oFE: 0, oE: 0 }));
      const y1 = 2400, y2 = 2550;
      p1.at(R.ch.sx(y1), R.ch.sy(E.IS(y1, BASE))); op(p1, p.oP1); t1.setAttribute('x', R.ch.sx(y1) + 14); t1.setAttribute('y', R.ch.sy(E.IS(y1, BASE)) - 14); op(t1, p.oP1);
      p2.at(R.ch.sx(y2), R.ch.sy(E.IS(y2, BASE))); op(p2, p.oP2); t2.setAttribute('x', R.ch.sx(y2) + 14); t2.setAttribute('y', R.ch.sy(E.IS(y2, BASE)) - 14); op(t2, p.oP2);
      const cx = R.ch.sx(p.Ysi), cy = R.ch.sy(E.IS(p.Ysi, p)); cur.at(cx, cy); op(cur, p.oA);
      link.setAttribute('d', `M${a.px},${a.py}L${cx},${cy}`); op(link, p.oA);
    });
    const init = Object.assign({}, BASE, { Ysi: 2400, kS: 0, kI: 0, oA: 0, oP1: 0, oP2: 0, kIS: 0, gYsi: 2400, oGS: 0, lS: 'S(Y₁)', lgS: 'S(Y₁)', gIS: { G: 600 }, oGIS: 0, lgIS: 'IS₁', lIS: 'IS' });
    const u = ui(root);
    const sl = slider(u, { sym: 'Y', name: 'output — move along IS', min: 2250, max: 2700, step: 5, value: 2400, color: COL.is, fmt: fmt.int, on: v => sc.set({ Ysi: v, lS: 'S(Y)' }) });
    const st = Stepper(sc, init, [
      {},
      [{ t: { kS: 1 }, d: 1100 }],
      [{ t: { kI: 1 }, d: 1100 }],
      [{ t: { oA: 1 }, d: 500 }, { t: { oP1: 1 }, d: 500 }],
      [{ t: { oGS: .5 }, d: 300 }, { t: { Ysi: 2550, lS: 'S(Y₂)' }, d: 1500 }],
      [{ t: { oP2: 1 }, d: 400 }, { t: { kIS: 1 }, d: 1400 }],
      [{ t: { Ysi: 2300, lS: 'S(Y)' }, d: 1300 }, { t: { Ysi: 2650 }, d: 1600 }, { t: { Ysi: 2550, lS: 'S(Y₂)' }, d: 900 }],
      [{ t: { oGIS: .55, lIS: 'IS₂' }, d: 300 }, { t: { G: 680 }, d: 1500 }],
    ]);
    const go = st.go; st.go = (k, m) => { go(k, m); sl.set(Math.round(st.merged(k).Ysi)); };
    return st;
  });

  /* ---------- ↑G shifts IS ---------- */
  reg('is-g', (root) => {
    const svg = svgIn(root, 1500, 560, root.firstChild);
    const L = SIPanel(svg, { x: 80, y: 50, w: 520, h: 420 });
    const R = ISLMPanel(svg, { x: 820, y: 50, w: 560, h: 420 });
    const link = S('path', { class: 'fx-link' }, svg);
    const sc = new Scene({}, p => { const a = L.render(Object.assign({}, p, { Ysi: 2500 })); R.render(p); const cx = R.ch.sx(2500), cy = R.ch.sy(E.IS(2500, p)); link.setAttribute('d', `M${a.px},${a.py}L${cx},${cy}`); op(link, p.oLink); });
    const init = Object.assign({}, BASE, { oA: 1, oLink: 1, gYsi: 2500, gGsi: 600, oGS: 0, lS: 'S', lgS: 'S₁', gIS: { G: 600 }, oGIS: 0, lgIS: 'IS₁', lIS: 'IS', oLM: 0, oFE: .25, oE: 0, lE: "E'" });
    const u = ui(root);
    const sl = slider(u, { sym: 'G', name: 'government purchases', min: 450, max: 800, step: 5, value: 600, color: COL.is, fmt: fmt.int, on: v => sc.set({ G: v, oGS: .5, oGIS: .55, lIS: 'IS₂', lS: 'S₂' }) });
    const st = Stepper(sc, init, [{}, [{ t: { oGS: .5, oGIS: .55 }, d: 300 }, { t: { G: 700, lIS: 'IS₂', lS: 'S₂' }, d: 1600 }], [{ t: { oLM: 1, oE: 1 }, d: 900 }]]);
    const go = st.go; st.go = (k, m) => { go(k, m); sl.set(st.merged(k).G); };
    return st;
  });

  /* ---------- bond price ⇄ yield seesaw ---------- */
  reg('bond', (root) => {
    const svg = svgIn(root, 900, 470, root.firstChild);
    const g = S('g', { transform: 'translate(450,300)' }, svg);
    S('path', { d: 'M-60,90 L0,0 L60,90 Z', fill: 'rgba(12,35,64,.08)', stroke: 'rgba(12,35,64,.4)', 'stroke-width': 2 }, g);
    const beam = S('g', null, g);
    S('rect', { x: -360, y: -9, width: 720, height: 18, rx: 9, fill: 'url(#bgrad)' }, beam);
    const defs = S('defs', null, svg); const lg = S('linearGradient', { id: 'bgrad' }, defs); S('stop', { offset: 0, 'stop-color': COL.fe }, lg); S('stop', { offset: 1, 'stop-color': COL.lm }, lg);
    const lb = S('g', { transform: 'translate(-300,-14)' }, beam), rb = S('g', { transform: 'translate(300,-14)' }, beam);
    const box = (gg, c) => { S('rect', { x: -120, y: -110, width: 240, height: 100, rx: 18, fill: 'rgba(255,255,255,.96)', stroke: c, 'stroke-width': 2.5, style: `filter:drop-shadow(0 0 14px ${c})` }, gg); };
    box(lb, COL.fe); box(rb, COL.lm);
    const lt = T(lb, 0, -72, 'BOND PRICE', { class: 'fx-title', 'text-anchor': 'middle' }), lv = T(lb, 0, -30, '', { 'text-anchor': 'middle', style: 'font:800 36px JetBrains Mono;fill:#B7791F' });
    const rt = T(rb, 0, -72, 'YIELD', { class: 'fx-title', 'text-anchor': 'middle' }), rv = T(rb, 0, -30, '', { 'text-anchor': 'middle', style: 'font:800 36px JetBrains Mono;fill:#2B6CB0' });
    const eqn = T(svg, 450, 450, '', { 'text-anchor': 'middle', style: 'font:600 24px JetBrains Mono;fill:#3D4B66' });
    T(svg, 450, 40, 'pays $10,000 in one year — fixed', { 'text-anchor': 'middle', class: 'fx-ann', style: 'font-size:22px;fill:#0C2340' });
    const sc = new Scene({ P: 9800 }, p => {
      const y = 10000 / p.P - 1; const ang = clamp((y - .03) * 380, -18, 18);
      beam.setAttribute('transform', `rotate(${ang.toFixed(2)})`); lb.setAttribute('transform', `translate(-300,-14) rotate(${-ang.toFixed(2)})`); rb.setAttribute('transform', `translate(300,-14) rotate(${-ang.toFixed(2)})`);
      lv.textContent = '$' + fmt.int(p.P); rv.textContent = (y * 100).toFixed(2) + '%';
      eqn.textContent = `yield = 10,000 / ${fmt.int(p.P)} − 1 = ${(y * 100).toFixed(2)}%`;
    });
    const u = ui(root); const sl = slider(u, { sym: 'P', name: 'bond price', min: 9000, max: 9950, step: 1, value: 9800, color: COL.fe, fmt: v => '$' + fmt.int(v), on: v => sc.set({ P: v }) });
    const st = Stepper(sc, { P: 9800 }, [{}, { P: 9615 }, { P: 9524 }, {}]);
    const go = st.go; st.go = (k, m) => { go(k, m); sl.set(st.merged(k).P); };
    return st;
  });

  /* ---------- LM derivation (money market linked to (Y, r)) ---------- */
  reg('lm-derive', (root) => {
    const svg = svgIn(root, 1500, 560, root.firstChild);
    const L = MMPanel(svg, { x: 80, y: 50, w: 520, h: 420 });
    const R = ISLMPanel(svg, { x: 820, y: 50, w: 560, h: 420 });
    const link = S('path', { class: 'fx-link' }, svg);
    const p1 = Dot(R.ch.top, COL.lm, 7), p2 = Dot(R.ch.top, COL.lm, 7), cur = Dot(R.ch.top, INK, 8);
    const t1 = T(R.ch.top, 0, 0, '(Y₁, r₁)', { class: 'fx-ann' }), t2 = T(R.ch.top, 0, 0, '(Y₂, r₂)', { class: 'fx-ann' });
    const sc = new Scene({}, p => {
      const a = L.render(p); R.render(Object.assign({}, p, { oIS: 0, oFE: 0, oE: 0 }));
      const y1 = 2400, y2 = 2550; const b = Object.assign({}, BASE);
      p1.at(R.ch.sx(y1), R.ch.sy(E.LM(y1, b))); op(p1, p.oP1); t1.setAttribute('x', R.ch.sx(y1) + 14); t1.setAttribute('y', R.ch.sy(E.LM(y1, b)) + 30); op(t1, p.oP1);
      p2.at(R.ch.sx(y2), R.ch.sy(E.LM(y2, b))); op(p2, p.oP2); t2.setAttribute('x', R.ch.sx(y2) + 14); t2.setAttribute('y', R.ch.sy(E.LM(y2, b)) + 30); op(t2, p.oP2);
      const cx = R.ch.sx(p.Ymm), cy = R.ch.sy(E.LM(p.Ymm, p)); cur.at(cx, cy); op(cur, p.oA); link.setAttribute('d', `M${a.px},${a.py}L${cx},${cy}`); op(link, p.oA);
    });
    const init = Object.assign({}, BASE, { Ymm: 2400, kMs: 0, kL: 0, oA: 0, oP1: 0, oP2: 0, kLM: 0, gYmm: 2400, oGL: 0, lL: 'L(Y₁)', lgL: 'L(Y₁)', gLM: { M: BASE.M }, oGLM: 0, lgLM: 'LM₁', lLM: 'LM', gMs: 1200, oGMs: 0 });
    const u = ui(root); const sl = slider(u, { sym: 'Y', name: 'output — move along LM', min: 2250, max: 2700, step: 5, value: 2400, color: COL.lm, fmt: fmt.int, on: v => sc.set({ Ymm: v, lL: 'L(Y)' }) });
    const st = Stepper(sc, init, [
      {},
      [{ t: { kMs: 1 }, d: 900 }, { t: { kL: 1 }, d: 1000 }, { t: { oA: 1 }, d: 400 }, { t: { oP1: 1 }, d: 400 }],
      [{ t: { oGL: .5 }, d: 300 }, { t: { Ymm: 2550, lL: 'L(Y₂)' }, d: 1500 }, { t: { oP2: 1 }, d: 300 }, { t: { kLM: 1 }, d: 1300 }],
      [{ t: { Ymm: 2300, lL: 'L(Y)' }, d: 1300 }, { t: { Ymm: 2650 }, d: 1500 }, { t: { Ymm: 2550, lL: 'L(Y₂)' }, d: 900 }],
      [{ t: { oGLM: .55, oGMs: .5, lLM: 'LM₂' }, d: 300 }, { t: { M: 144300 }, d: 1500 }],
    ]);
    const go = st.go; st.go = (k, m) => { go(k, m); sl.set(Math.round(st.merged(k).Ymm)); };
    return st;
  });

  /* ---------- LM shifts: real money supply (ms) or money demand (md) ---------- */
  reg('lm-shift', (root, d) => {
    const mode = d.mode || 'ms';
    const svg = svgIn(root, 1500, 560, root.firstChild);
    const L = MMPanel(svg, { x: 80, y: 50, w: 520, h: 420 });
    const R = ISLMPanel(svg, { x: 820, y: 50, w: 560, h: 420 });
    const link = S('path', { class: 'fx-link' }, svg);
    const sc = new Scene({}, p => { const a = L.render(p); R.render(p); const cx = R.ch.sx(p.Ymm), cy = R.ch.sy(E.LM(p.Ymm, p)); link.setAttribute('d', `M${a.px},${a.py}L${cx},${cy}`); op(link, 1); });
    const init = Object.assign({}, BASE, { Ymm: 2500, oA: 1, gLM: { M: BASE.M, md: 0 }, oGLM: 0, lgLM: 'LM₁', lLM: 'LM₁', gMs: 1200, oGMs: 0, gYmm: 2500, gmd: 0, oGL: 0, lgL: 'L₁', lL: 'L', oIS: 0, oFE: 0, oE: 0 });
    const u = ui(root);
    let st;
    if (mode === 'ms') {
      const sl = slider(u, { sym: 'M/P', name: 'real money supply', min: 1050, max: 1380, step: 5, value: 1200, color: COL.fe, fmt: fmt.int, on: v => sc.set({ M: v * 111, oGLM: .55, oGMs: .5, lLM: 'LM₂' }) });
      st = Stepper(sc, init, [{}, [{ t: { oGLM: .55, oGMs: .5 }, d: 300 }, { t: { M: 1300 * 111, lLM: 'LM₂' }, d: 1600 }], [{ t: { oIS: .9, oE: 1 }, d: 900 }]]);
      const go = st.go; st.go = (k, m) => { go(k, m); sl.set(Math.round(st.merged(k).M / 111)); };
    } else {
      const sl = slider(u, { sym: 'L', name: 'money-demand shift', min: -80, max: 120, step: 2, value: 0, color: COL.lm, fmt: v => (v > 0 ? '+' : '') + v, on: v => sc.set({ md: v, oGLM: .55, oGL: .5, lLM: 'LM₂', lL: 'L₂' }) });
      st = Stepper(sc, init, [{}, [{ t: { oGLM: .55, oGL: .5 }, d: 300 }, { t: { md: 75, lLM: 'LM₂', lL: 'L₂' }, d: 1600 }], [{ t: { oIS: .9, oE: 1 }, d: 900 }]]);
      const go = st.go; st.go = (k, m) => { go(k, m); sl.set(st.merged(k).md); };
    }
    return st;
  });

  /* ---------- money growth vs inflation race ---------- */
  reg('race', (root) => {
    const svg = svgIn(root, 1000, 470);
    const ch = new Chart(svg, { x: 80, y: 40, w: 520, h: 360, xd: [0, 10], yd: [-1.2, 1.2], xl: 'Years', yl: 'log level (rel. to start)' });
    const lm = ch.path('fx-c fe'), lp = ch.path('fx-c is'), lr = ch.path('fx-c lm');
    const tm = T(ch.top, 0, 0, 'M', { class: 'fx-cl fe' }), tp = T(ch.top, 0, 0, 'P', { class: 'fx-cl is' }), tr = T(ch.top, 0, 0, 'M/P', { class: 'fx-cl lm' });
    const M = ISLMPanel(svg, { x: 690, y: 40, w: 260, h: 360, xd: [2150, 2850] });
    const box = ui(root); const st = { mu: .03, pi: .05 };
    const cap = H('div', { class: 'status', style: 'margin-top:.4em' }, root);
    const draw = () => {
      const mu = st.mu, pi = st.pi, g = mu - pi;
      lm.setAttribute('d', ch.fnY(t => mu * t)); lp.setAttribute('d', ch.fnY(t => pi * t)); lr.setAttribute('d', ch.fnY(t => g * t));
      ch.labelY(tm, t => mu * t, 'M', 1, mu >= pi ? -16 : 28); ch.labelY(tp, t => pi * t, 'P', 1, pi > mu ? -16 : 28); ch.labelY(tr, t => g * t, 'M/P', 1, 6);
      const shift = clamp(g * 2.2, -.45, .45);
      M.render(Object.assign({}, BASE, { M: BASE.M * Math.exp(shift), gLM: { M: BASE.M }, oGLM: .45, lgLM: '', lLM: 'LM', oIS: .15, oFE: .15, oE: 0 }));
      cap.className = 'status ' + (g < -0.001 ? 'boom' : g > 0.001 ? 'slump' : 'ok');
      cap.innerHTML = `Real money growth = μ − π = ${(mu * 100).toFixed(0)}% − ${(pi * 100).toFixed(0)}% = <b>${(g * 100).toFixed(0)}%</b> per year ⇒ ` + (g < -0.001 ? 'real M/P <b>falls</b> ⇒ LM drifts <b>up-left</b> (stealth tightening)' : g > 0.001 ? 'real M/P <b>rises</b> ⇒ LM drifts <b>down-right</b>' : 'real M/P constant ⇒ LM <b>stays put</b>');
    };
    const s1 = slider(box, { sym: 'μ', name: 'money growth', min: -.3, max: .7, step: .01, value: st.mu, color: COL.fe, fmt: fmt.pct0, on: v => { st.mu = v; draw(); } });
    const s2 = slider(box, { sym: 'π', name: 'inflation', min: -.3, max: .7, step: .01, value: st.pi, color: COL.is, fmt: fmt.pct0, on: v => { st.pi = v; draw(); } });
    const preset = (a, b) => { st.mu = a; st.pi = b; s1.set(a); s2.set(b); draw(); };
    button(box, '3% vs 5%', () => preset(.03, .05)); button(box, 'Turkey: 30% vs 60%', () => preset(.3, .6)); button(box, 'Balanced 5% = 5%', () => preset(.05, .05));
    draw(); return {};
  });

  /* ---------- general equilibrium: the master diagram ---------- */
  reg('geq', (root) => {
    const svg = svgIn(root, 1000, 560, root.firstChild); svg.style.width = '64%';
    const M = ISLMPanel(svg, { x: 100, y: 50, w: 760, h: 410 }, { num: true });
    const box = H('div', { class: 'card', style: 'position:absolute;right:0;top:4%;width:33%;opacity:0;transition:opacity .6s' }, root);
    H('h4', null, box, 'General equilibrium');
    const ro = readout(box, [['Y', 'Output Y'], ['r', 'Real rate r'], ['i', 'Nominal i'], ['P', 'Price level P'], ['C', 'Consumption C'], ['I', 'Investment I']], 2);
    const sc = new Scene({}, p => {
      M.render(Object.assign({}, BASE, p));
      const q = E.eq(BASE); ro.Y.textContent = fmt.int(q.Y); ro.r.textContent = fmt.pct(q.r); ro.i.textContent = fmt.pct(q.r + .05); ro.P.textContent = '111'; ro.C.textContent = fmt.int(E.C(q.Y, q.r)); ro.I.textContent = fmt.int(E.I(q.r)); box.style.opacity = p.oE;
    });
    return Stepper(sc, { kFE: 0, kIS: 0, kLM: 0, oE: 0, oGuide: 0, tagX: '#', tagY: '#' }, [{}, [{ t: { kFE: 1 }, d: 1100 }], [{ t: { kIS: 1 }, d: 1100 }], [{ t: { kLM: 1 }, d: 1100 }], [{ t: { oE: 1, oGuide: 1 }, d: 800 }]]);
  });

  /* ---------- temporary supply shock ---------- */
  reg('shock', (root) => {
    const svg = svgIn(root, 1000, 560, root.firstChild);
    const chip = H('div', { class: 'pchip', style: 'right:2%;top:-3%' }, root);
    const M = ISLMPanel(svg, { x: 100, y: 50, w: 760, h: 410 }, { after: p => { chip.textContent = 'P = ' + fmt.d1(p.P); } });
    const sc = new Scene({}, p => M.render(p));
    const init = Object.assign({}, BASE, { oE: 1, oGuide: 1, lE: 'E₁', lFE: 'FE₁', lLM: 'LM₁', tagX: 'Ȳ₁', tagY: 'r₁', gFE: 2500, oGFE: 0, lgFE: 'FE₁', gLM: { P: 111 }, oGLM: 0, lgLM: 'LM₁', oT: 0, lT: '' });
    return Stepper(sc, init, [
      {},
      [{ t: { oGFE: .5, lFE: 'FE₂' }, d: 300 }, { t: { Ybar: 2400 }, d: 1500 }, { t: { oT: 1, lT: 'where all 3 must meet' }, d: 600 }],
      [{ t: { oGLM: .5, lLM: 'LM₂' }, d: 300 }, { t: { P: 120, lE: 'E₂', tagX: 'Ȳ₂', tagY: 'r₂' }, d: 2400 }, { t: { oT: 0 }, d: 400 }],
    ]);
  });

  /* ---------- hot potato ---------- */
  reg('potato', (root) => {
    const cv = H('canvas', { style: 'width:100%;height:auto;display:block' }, root); const W = 1500, Hh = 560; cv.width = W * 2; cv.height = Hh * 2; const ctx = cv.getContext('2d'); ctx.scale(2, 2);
    const N = 12, cx = 560, cy = 262, rx = 410, ry = 190;
    const agents = [...Array(N)].map((_, i) => ({ x: cx + rx * Math.cos(i / N * 6.283 - 1.57), y: cy + ry * Math.sin(i / N * 6.283 - 1.57), coins: 2 }));
    let flying = [], passes = 0, raf = 0, t0 = 0, phase = 0, r = 5, bp = 100, last = 0, timers = [], alive = false;
    const TARGET = 46;
    const u = ui(root); button(u, '↻  Replay the hot potato', () => start(), true);
    function start() { timers.forEach(clearTimeout); timers = []; agents.forEach(a => a.coins = 2); flying = []; passes = 0; t0 = 0; phase = 0; r = 5; bp = 100; last = 0; alive = true; cancelAnimationFrame(raf); raf = requestAnimationFrame(frame); }
    const fly = (from, to, kind, onDone) => flying.push({ x0: from.x, y0: from.y, x1: to.x, y1: to.y, t: 0, kind, onDone, h: 60 + Math.random() * 60 });
    function frame(ts) {
      if (!t0) t0 = ts; const el = ts - t0;
      // phase 0: central bank injects 24 coins
      if (phase === 0 && el > 600) { phase = 1; for (let k = 0; k < 24; k++) timers.push(setTimeout(() => { const a = agents[k % N]; fly({ x: cx, y: cy }, a, 'coin', () => a.coins++); }, k * 70)); }
      if (phase === 1 && el > 3000 && timers.length === 24 && !flying.length) phase = 2;
      if (phase === 2 && ts - last > 140 && passes < TARGET) {
        last = ts; const want = 2 + 2 * passes / TARGET;
        const rich = agents.filter(a => a.coins > want + .5); if (rich.length) {
          const a = rich[Math.floor(Math.random() * rich.length)]; const poor = agents.filter(b => b !== a && b.coins < want + .5); const b = (poor.length ? poor : agents.filter(x => x !== a))[Math.floor(Math.random() * (poor.length || N - 1))];
          a.coins--; passes++; fly(a, b, 'coin', () => b.coins++); fly(b, a, 'bond');
        } else passes = TARGET;
      }
      r = 5 - 3.2 * passes / TARGET; bp = 100 + 3.5 * passes / TARGET;
      ctx.clearRect(0, 0, W, Hh);
      // central bank
      ctx.save(); ctx.translate(cx, cy); ctx.fillStyle = 'rgba(255,194,75,.12)'; ctx.strokeStyle = '#B7791F'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 54, 0, 6.283); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B7791F'; ctx.font = '700 15px JetBrains Mono'; ctx.textAlign = 'center'; ctx.fillText('CENTRAL', 0, -4); ctx.fillText('BANK', 0, 16); ctx.restore();
      // agents
      agents.forEach((a, i) => {
        ctx.save(); ctx.translate(a.x, a.y);
        ctx.fillStyle = 'rgba(12,35,64,.06)'; ctx.strokeStyle = 'rgba(12,35,64,.35)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, 30, 0, 6.283); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#1E2B45'; ctx.beginPath(); ctx.arc(0, -8, 7, 0, 6.283); ctx.fill(); ctx.beginPath(); ctx.ellipse(0, 10, 12, 8, 0, 3.14, 6.283); ctx.fill();
        for (let k = 0; k < a.coins; k++) { ctx.fillStyle = '#B7791F'; ctx.shadowColor = '#B7791F'; ctx.shadowBlur = 8; ctx.beginPath(); ctx.arc(-30 + (k % 6) * 12, 44 + Math.floor(k / 6) * 12, 5, 0, 6.283); ctx.fill(); }
        ctx.restore();
      });
      // flyers
      flying = flying.filter(f => {
        f.t += .028; const t = Math.min(1, f.t), x = lerp(f.x0, f.x1, t), y = lerp(f.y0, f.y1, t) - Math.sin(t * 3.1416) * f.h;
        ctx.save(); ctx.shadowBlur = 14;
        if (f.kind === 'coin') { ctx.fillStyle = '#B7791F'; ctx.shadowColor = '#B7791F'; ctx.beginPath(); ctx.arc(x, y, 7, 0, 6.283); ctx.fill(); }
        else { ctx.fillStyle = '#2B6CB0'; ctx.shadowColor = '#2B6CB0'; ctx.fillRect(x - 9, y - 6, 18, 12); }
        ctx.restore();
        if (t >= 1) { f.onDone && f.onDone(); return false; } return true;
      });
      // gauges
      const gx = 1080; ctx.textAlign = 'left';
      ctx.fillStyle = '#6B7590'; ctx.font = '700 15px JetBrains Mono'; ctx.fillText('BOND PURCHASES', gx, 120); ctx.fillText('BOND PRICE INDEX', gx, 240); ctx.fillText('REAL INTEREST RATE', gx, 360);
      ctx.fillStyle = INK; ctx.font = '800 40px JetBrains Mono'; ctx.fillText(String(passes), gx, 166); ctx.fillStyle = '#B7791F'; ctx.fillText(bp.toFixed(1) + ' ↑', gx, 286); ctx.fillStyle = '#2B6CB0'; ctx.fillText(r.toFixed(1) + '% ↓', gx, 406);
      ctx.fillStyle = 'rgba(12,35,64,.08)'; ctx.fillRect(gx, 300, 360, 8); ctx.fillStyle = '#B7791F'; ctx.fillRect(gx, 300, 360 * (passes / TARGET), 8);
      ctx.font = '600 17px "Source Sans 3"'; ctx.fillStyle = '#3D4B66';
      const msg = phase < 2 ? 'The central bank creates money — everyone now holds more than they want…' : passes < TARGET ? 'Each holder spends the excess on bonds — but the money just lands with the seller. Pass it on!' : 'Settled: r has fallen far enough that people WILLINGLY hold the extra money.';
      ctx.fillText(msg, 40, 552);
      ctx.fillStyle = '#B7791F'; ctx.beginPath(); ctx.arc(1090, 470, 6, 0, 6.283); ctx.fill(); ctx.fillStyle = '#3D4B66'; ctx.fillText('money', 1104, 476); ctx.fillStyle = '#2B6CB0'; ctx.fillRect(1180, 464, 16, 12); ctx.fillStyle = '#3D4B66'; ctx.fillText('bond', 1204, 476);
      if (alive) raf = requestAnimationFrame(frame);
    }
    return { enter() { if (PRINT) return; start(); }, leave() { alive = false; timers.forEach(clearTimeout); cancelAnimationFrame(raf); },
      go(k, mode) { if (mode !== 'instant') return; alive = false; agents.forEach(a => a.coins = 4); flying = []; passes = TARGET; phase = 2; t0 = 1; frame(5000); } };
  });

  /* ---------- monetary expansion: E₁ → B → E₁ ---------- */
  reg('monexp', (root) => {
    const svg = svgIn(root, 1000, 560, root.firstChild);
    const chip = H('div', { class: 'pchip', style: 'right:2%;top:-3%' }, root);
    const M = ISLMPanel(svg, { x: 100, y: 50, w: 760, h: 410 }, { after: p => { chip.textContent = 'P = ' + fmt.d1(p.P) + '   M = ' + fmt.int(p.M); } });
    const sc = new Scene({}, p => M.render(p));
    const M2 = BASE.M * 1.06;
    const init = Object.assign({}, BASE, { oE: 1, oGuide: 1, lE: 'E₁', lLM: 'LM₁', tagX: 'Ȳ', tagY: 'r₁', gLM: { M: BASE.M, P: 111 }, oGLM: 0, lgLM: 'LM₁', trail: 0 });
    return Stepper(sc, init, [
      {},
      [{ t: { oGLM: .5, trail: 1 }, d: 300 }, { t: { M: M2, lLM: 'LM₂', lE: 'B', tagX: 'Y > Ȳ', tagY: 'r₂' }, d: 1800 }],
      [{ t: { trail: 1 }, d: 10 }, { t: { P: 111 * 1.06, lLM: 'LM₃ = LM₁', lE: 'E₁', tagX: 'Ȳ', tagY: 'r₁' }, d: 2600 }, { t: { trail: 2 }, d: 10 }],
    ]);
  });

  /* ---------- neutrality bars ---------- */
  reg('neutral', (root) => {
    const wrap = H('div', { class: 'nbars' }, root);
    const mk = (cls, title, color, items) => { const g = H('div', { class: 'grp ' + cls }, wrap); H('h4', { style: `color:${color}` }, g, title); return items.map(n => { const r = H('div', { class: 'row' }, g); H('div', { class: 'nm' }, r, n); const tr = H('div', { class: 'tr' }, r); const f = H('div', { class: 'fill' }, tr); H('div', { class: 'base' }, tr); const v = H('div', { class: 'v' }, r, '100'); return { r, f, v }; }); };
    const R = mk('real', 'Real variables', COL.lm, ['Output Y', 'Employment N', 'Real rate r', 'Real wage w']);
    const N = mk('nom', 'Nominal variables', COL.fe, ['Money M', 'Price level P', 'Nominal wage W', 'Nominal GDP PY']);
    const sc = new Scene({}, p => {
      R.forEach((x, i) => { x.r.classList.toggle('lit', i < 3 ? p.lr > .5 : p.lw > .5); x.v.textContent = '100'; });
      const val = (i) => 100 + 10 * (i < 2 ? p.mp : p.wy);
      N.forEach((x, i) => { const v = val(i); x.f.style.width = (66 * v / 100) + '%'; x.v.textContent = v.toFixed(0); });
    });
    return Stepper(sc, { lr: 0, mp: 0, lw: 0, wy: 0 }, [{}, { lr: 1 }, [{ t: { mp: 1 }, d: 1500 }], { lw: 1 }, [{ t: { wy: 1 }, d: 1500 }]]);
  });

  /* ---------- trend money growth ⇒ trend inflation ---------- */
  reg('trend', (root) => {
    const svg = svgIn(root, 900, 420);
    const ch = new Chart(svg, { x: 70, y: 30, w: 740, h: 320, xd: [0, 20], yd: [0, 1.2], xl: 'Years', yl: 'log level' });
    const pm = ch.path('fx-c fe'), pp = ch.path('fx-c is'), pr = ch.path('fx-c lm');
    pm.setAttribute('d', ch.fnY(t => .15 + .05 * t)); pp.setAttribute('d', ch.fnY(t => .05 + .05 * t)); pr.setAttribute('d', ch.fnY(t => .1));
    const l1 = T(ch.top, ch.sx(20) + 8, ch.sy(1.15), 'M  (+5%/yr)', { class: 'fx-cl fe', style: 'font-size:22px' }), l2 = T(ch.top, ch.sx(20) + 8, ch.sy(1.05) + 16, 'P  (+5%/yr)', { class: 'fx-cl is', style: 'font-size:22px' }), l3 = T(ch.top, ch.sx(20) + 8, ch.sy(.1) + 8, 'M/P  flat', { class: 'fx-cl lm', style: 'font-size:22px' });
    const sc = new Scene({}, p => { drawP(pm, p.a); drawP(pp, p.b); drawP(pr, p.c); op(pm, p.a > 0 ? 1 : 0); op(pp, p.b > 0 ? 1 : 0); op(pr, p.c > 0 ? 1 : 0); op(l1, p.a > .95 ? 1 : 0); op(l2, p.b > .95 ? 1 : 0); op(l3, p.c > .95 ? 1 : 0); });
    return Stepper(sc, { a: 0, b: 0, c: 0 }, [{}, [{ t: { a: 1 }, d: 1400 }], [{ t: { b: 1 }, d: 1400 }], [{ t: { c: 1 }, d: 1200 }]]);
  });

  /* ---------- Classical vs Keynesian: speed of price adjustment ---------- */
  reg('speed', (root) => {
    const svg = svgIn(root, 1500, 560);
    const M = ISLMPanel(svg, { x: 90, y: 40, w: 600, h: 440 });
    const cy = new Chart(svg, { x: 820, y: 40, w: 600, h: 190, xd: [0, 24], yd: [2470, 2600], xl: 'quarters', yl: 'Output Y', title: '' });
    const cp = new Chart(svg, { x: 820, y: 320, w: 600, h: 160, xd: [0, 24], yd: [110, 119], xl: 'quarters', yl: 'Price level P' });
    S('path', { class: 'fx-ghost fe', d: cy.hline(2500), style: 'opacity:.7' }, cy.plot); T(cy.top, cy.x + cy.w + 6, cy.sy(2500) + 6, 'Ȳ', { class: 'fx-cl fe', style: 'font-size:22px' });
    S('path', { class: 'fx-ghost fe', d: cp.hline(111 * 1.06), style: 'opacity:.7' }, cp.plot); T(cp.top, cp.x + cp.w + 6, cp.sy(117.66) + 6, 'P*', { class: 'fx-cl fe', style: 'font-size:22px' });
    const runs = []; const mkRun = (c) => ({ y: cy.path('fx-c', cy.plot), p: cp.path('fx-c', cp.plot), c });
    const live = mkRun(); const ghosts = [mkRun(), mkRun()];
    [live, ...ghosts].forEach((r, i) => { r.y.style.stroke = r.p.style.stroke = i === 0 ? INK : 'rgba(12,35,64,.28)'; r.y.style.strokeWidth = r.p.style.strokeWidth = i === 0 ? 4 : 3; });
    const lab = T(cy.top, cy.x + 20, cy.y + 22, '', { class: 'fx-ann', style: 'fill:#0C2340' });
    let lam = 1.2, raf = 0, sim = null, hist = [];
    const u = ui(root);
    const sl = slider(u, { sym: 'λ', name: 'price-adjustment speed', min: .1, max: 6, step: .05, value: lam, color: COL.fe, fmt: v => v.toFixed(2), on: v => { lam = v; } });
    button(u, '🐢  Keynesian (slow)', () => { lam = .25; sl.set(lam); run(); }); button(u, '⚡  Classical (fast)', () => { lam = 5; sl.set(lam); run(); }); button(u, '▶  Run', () => run(), true);
    const toPath = (ch, arr, k) => arr.length > 1 ? 'M' + arr.map(a => ch.sx(a.t).toFixed(1) + ',' + ch.sy(a[k]).toFixed(1)).join('L') : 'M0,0';
    function run() {
      if (sim && sim.pts.length > 2) { hist.unshift(sim.pts); hist = hist.slice(0, 2); }
      ghosts.forEach((g, i) => { const h = hist[i]; g.y.setAttribute('d', h ? toPath(cy, h, 'Y') : 'M0,0'); g.p.setAttribute('d', h ? toPath(cp, h, 'P') : 'M0,0'); });
      sim = { P: 111, t: 0, pts: [], lam }; const p = Object.assign({}, BASE, { M: BASE.M * 1.06 });
      lab.textContent = (lam < 1 ? 'Keynesian-ish' : lam > 3 ? 'Classical-ish' : 'in between') + `  ·  λ = ${lam.toFixed(2)}`;
      cancelAnimationFrame(raf); let last = 0;
      const step = ts => {
        if (!last) last = ts; const dt = Math.min(.05, (ts - last) / 1000) * 5; last = ts;   // 5 quarters / second
        const Y = E.AD(sim.P, Object.assign(p, { P: sim.P }));
        sim.pts.push({ t: sim.t, Y, P: sim.P });
        sim.P += sim.lam * sim.P * (Y - p.Ybar) / p.Ybar * dt; sim.t += dt;
        M.render(Object.assign({}, p, { P: sim.P, oE: 1, lE: '', gLM: { M: BASE.M, P: 111 }, oGLM: .4, lgLM: 'LM₁', trail: 1 }));
        live.y.setAttribute('d', toPath(cy, sim.pts, 'Y')); live.p.setAttribute('d', toPath(cp, sim.pts, 'P'));
        if (sim.t < 24) raf = requestAnimationFrame(step);
      };
      M.render(Object.assign({}, p, { trail: 0 }));
      raf = requestAnimationFrame(step);
    }
    M.render(Object.assign({}, BASE, { oE: 1 }));
    return { enter() { if (!PRINT) setTimeout(run, 500); }, leave() { cancelAnimationFrame(raf); } };
  });

  /* ---------- THE LAB: full IS–LM sandbox ---------- */
  reg('lab', (root) => {
    const grid = H('div', { style: 'display:grid;grid-template-columns:1.55fr 1fr;gap:1em;align-items:start' }, root);
    const left = H('div', null, grid), right = H('div', null, grid);
    const svg = svgIn(left, 1000, 600);
    const M = ISLMPanel(svg, { x: 100, y: 40, w: 800, h: 470 }, { num: true });
    const st = Object.assign({}, BASE); let ghost = Object.assign({}, BASE);
    const panel = H('div', { class: 'card', style: 'padding:.5em .8em' }, right);
    H('h4', null, panel, 'Policy & shocks');
    const u = H('div', { class: 'fx-ui', style: 'flex-direction:column;align-items:stretch;gap:.25em;font-size:.5em' }, panel);
    const sl = {};
    const defs = [
      ['G', 'G', 'govt purchases', 400, 800, 5, COL.is, fmt.int],
      ['t0', 'T₀', 'lump-sum taxes', 0, 300, 5, COL.is, fmt.int],
      ['dI', 'Iᵃ', 'investment mood', -120, 120, 5, COL.is, v => (v > 0 ? '+' : '') + v],
      ['M', 'M', 'money supply', 110000, 165000, 300, COL.lm, fmt.int],
      ['md', 'Lᵃ', 'money demand', -100, 120, 5, COL.lm, v => (v > 0 ? '+' : '') + v],
      ['pie', 'πᵉ', 'expected inflation', 0, .12, .005, COL.lm, fmt.pct],
      ['Ybar', 'Ȳ', 'full-employment Y', 2300, 2700, 5, COL.fe, fmt.int],
      ['P', 'P', 'price level (sticky)', 90, 140, .5, INK, fmt.d1],
    ];
    defs.forEach(([k, sym, name, a, b, s, c, f]) => { sl[k] = slider(u, { sym, name, min: a, max: b, step: s, value: st[k], color: c, fmt: f, on: v => { st[k] = v; draw(); } }); sl[k].el.parentNode.style.justifyContent = 'space-between'; });
    const bx = H('div', { class: 'fx-ui', style: 'font-size:.5em;margin-top:.5em' }, panel);
    const ro = readout(right, [['Y', 'Y'], ['r', 'r'], ['i', 'i'], ['C', 'C'], ['I', 'I'], ['gap', 'gap']], 3);
    const status = H('div', { class: 'status', style: 'margin-top:.4em' }, right);
    let raf = 0, sc = null;
    function draw() {
      const q = E.eq(st);
      M.render(Object.assign({}, st, { oE: 1, oGuide: 1, tagX: '#', tagY: '#', gIS: { G: ghost.G, t0: ghost.t0, dI: ghost.dI }, gLM: { M: ghost.M, md: ghost.md, pie: ghost.pie, P: ghost.P }, gFE: ghost.Ybar,
        oGIS: Math.abs(E.IS(2500, st) - E.IS(2500, Object.assign({}, st, { G: ghost.G, t0: ghost.t0, dI: ghost.dI }))) > .001 ? .45 : 0,
        oGLM: Math.abs(E.LM(2500, st) - E.LM(2500, Object.assign({}, st, { M: ghost.M, md: ghost.md, pie: ghost.pie, P: ghost.P }))) > .001 ? .45 : 0,
        oGFE: Math.abs(st.Ybar - ghost.Ybar) > 1 ? .45 : 0, lgIS: '', lgLM: '', lgFE: '' }));
      ro.Y.textContent = fmt.int(q.Y); ro.r.textContent = fmt.pct(q.r); ro.i.textContent = fmt.pct(q.r + st.pie);
      ro.C.textContent = fmt.int(E.C(q.Y, q.r, st)); ro.I.textContent = fmt.int(E.I(q.r, st));
      const g = (q.Y - st.Ybar) / st.Ybar; ro.gap.textContent = (g > 0 ? '+' : '') + (g * 100).toFixed(1) + '%';
      status.className = 'status ' + (g > .004 ? 'boom' : g < -.004 ? 'slump' : 'ok');
      status.innerHTML = g > .004 ? '🔥 <b>Boom</b>: Y &gt; Ȳ — demand exceeds potential, so prices will <b>rise</b> (LM shifts up-left).' : g < -.004 ? '🧊 <b>Slump</b>: Y &lt; Ȳ — output below potential, so prices will <b>fall</b> (LM shifts down-right).' : '✅ <b>General equilibrium</b>: FE, IS and LM meet — no pressure on prices.';
    }
    function sync() { Object.keys(sl).forEach(k => sl[k].set(+(+st[k]).toFixed(4))); }
    function animateTo(target, dur, done) {
      cancelAnimationFrame(raf); const from = Object.assign({}, st), t0 = performance.now(); dur = dur || 1400;
      const tick = now => { const u2 = Math.min(1, (now - t0) / dur), e = ease(u2); Object.keys(target).forEach(k => st[k] = lerp(from[k], target[k], e)); draw(); sync(); if (u2 < 1) raf = requestAnimationFrame(tick); else done && done(); };
      raf = requestAnimationFrame(tick);
    }
    const shock = (t) => { ghost = Object.assign({}, st); animateTo(t); };
    button(bx, '▶ Let prices adjust', () => { ghost = Object.assign({}, st); animateTo({ P: clamp(E.PLR(st), 60, 220) }, 2600); }, true);
    button(bx, 'Fiscal stimulus', () => shock({ G: Math.min(800, st.G + 100) }));
    button(bx, 'Print 10% more money', () => shock({ M: st.M * 1.1 }));
    button(bx, 'Oil shock', () => shock({ Ybar: st.Ybar - 100 }));
    button(bx, 'Dash for cash', () => shock({ md: st.md + 80 }));
    button(bx, 'Animal spirits crash', () => shock({ dI: st.dI - 80 }));
    button(bx, '↺ Reset', () => { ghost = Object.assign({}, BASE); animateTo(Object.assign({}, BASE), 900); });
    draw();
    return { leave() { cancelAnimationFrame(raf); } };
  });

  /* ---------- worked exercise plots ---------- */
  reg('wx', (root, d) => {
    const mode = d.mode || 'sr';
    const svg = svgIn(root, 1000, 560, root.firstChild);
    if (mode === 'adas') {
      const chip = H('div', { class: 'pchip', style: 'right:2%;top:-3%' }, root);
      const A = ADASPanel(svg, { x: 110, y: 50, w: 760, h: 410 }, { num: true, after: (p, Y) => { chip.textContent = `Y = 1166⅔ + 148,000/${fmt.d1(p.P)} = ${fmt.int(Y)}`; chip.style.opacity = p.oX; } });
      const sc = new Scene({}, p => A.render(p));
      const init = Object.assign({}, BASE, { P: 120, kAD: 0, kSR: 0, kLR: 0, oSR: 1, oLR: 1, oX: 0, oGuide: 0, tagX: '#', tagY: '#', lX: 'SR', lSR: 'SRAS  P = 120', gSR: 120, oGSR: 0, lgSR: '', trail: 0 });
      return Stepper(sc, init, [{}, [{ t: { kAD: 1 }, d: 1300 }], [{ t: { kSR: 1 }, d: 900 }, { t: { oX: 1, oGuide: 1 }, d: 500 }], [{ t: { kLR: 1 }, d: 900 }, { t: { oGSR: .5, lSR: 'P = 111', lX: 'LR', trail: 1 }, d: 300 }, { t: { P: 111 }, d: 2200 }, { t: { trail: 2 }, d: 10 }]]);
    }
    const chip = H('div', { class: 'pchip', style: 'right:2%;top:-3%' }, root);
    const M = ISLMPanel(svg, { x: 110, y: 50, w: 760, h: 410 }, { num: true, after: p => { chip.textContent = 'P = ' + fmt.d1(p.P); } });
    const gap = S('g', null, M.ch.top); const gy = M.ch.y + M.ch.h - 40;
    S('path', { d: `M${M.ch.sx(2400)},${gy}H${M.ch.sx(2500)}`, class: 'fx-axis', style: 'stroke:#2B6CB0' }, gap); T(gap, M.ch.sx(2450), gy - 12, 'gap = 100', { class: 'fx-ann', 'text-anchor': 'middle', style: 'fill:#2B6CB0' });
    const sc = new Scene({}, p => { M.render(p); op(gap, p.oGap || 0); });
    if (mode === 'sr') {
      const init = Object.assign({}, BASE, { P: 120, kIS: 0, kLM: 0, oFE: 0, kFE: 0, oE: 0, oGuide: 0, tagX: '#', tagY: '#', lIS: 'IS', lLM: 'LM', oGap: 0 });
      return Stepper(sc, init, [{}, [{ t: { kIS: 1 }, d: 1200 }], [{ t: { kLM: 1 }, d: 1200 }], [{ t: { oE: 1, oGuide: 1 }, d: 700 }, { t: { oFE: .6, kFE: 1, lFE: 'Ȳ' }, d: 900 }, { t: { oGap: 1 }, d: 500 }]]);
    }
    const init = Object.assign({}, BASE, { P: 120, oE: 1, oGuide: 1, tagX: '#', tagY: '#', lE: 'SR', lIS: 'IS', lLM: 'LM₁₂₀', oGap: 1, gLM: { P: 120 }, oGLM: 0, lgLM: 'LM₁₂₀', trail: 0 });
    return Stepper(sc, init, [{}, [{ t: { oGap: 0, oGLM: .5, trail: 1 }, d: 400 }, { t: { P: 111, lLM: 'LM₁₁₁', lE: 'LR' }, d: 2600 }, { t: { trail: 2 }, d: 10 }]]);
  });

  /* ---------- SR → LR dumbbell summary ---------- */
  reg('dumbbell', (root) => {
    const rows = [['Output', 'Y', 2400, 2500, 2300, 2600, fmt.int, v => '+' + v], ['Price level', 'P', 120, 111, 100, 130, v => v, v => v], ['Real rate', 'r', .13, .05, 0, .2, fmt.pct0, v => (v * 100).toFixed(0) + ' pp'], ['Nominal rate', 'i', .18, .10, 0, .25, fmt.pct0, v => (v * 100).toFixed(0) + ' pp'], ['Consumption', 'C', 1626, 1710, 1550, 1800, fmt.int, v => '+' + v], ['Investment', 'I', 174, 190, 150, 210, fmt.int, v => '+' + v]];
    const db = H('div', { class: 'db' }, root);
    const hd = H('div', { class: 'row', style: 'height:2.4em;align-items:start' }, db); H('div', null, hd, ''); H('div', { class: 'small', style: 'font-size:.85em;color:#6B7590' }, hd, '<span style="color:#2B6CB0">●</span> short run (P = 120) &nbsp;&nbsp; <span style="color:#B7791F">●</span> long run (P = 111)'); H('div', null, hd, '');
    rows.forEach(([n, s, a, b, lo, hi, f, df]) => {
      const r = H('div', { class: 'row' }, db); H('div', { class: 'lb' }, r, `${n} <small>(${s})</small>`); const tk = H('div', { class: 'tk' }, r);
      const pa = (a - lo) / (hi - lo) * 100, pb = (b - lo) / (hi - lo) * 100;
      const seg = H('div', { class: 'seg', style: `left:${Math.min(pa, pb)}%;width:${Math.abs(pb - pa)}%` }, tk);
      H('div', { class: 'd sr', style: `left:${pa}%` }, tk, `<i>${f(a)}</i>`); H('div', { class: 'd lr', style: `left:${pb}%` }, tk, `<i>${f(b)}</i>`);
      const dv = b - a; H('div', { class: 'dl', style: `color:${dv > 0 ? '#2F7D52' : '#2B6CB0'}` }, r, (dv > 0 ? '▲ ' : '▼ ') + df(Math.abs(+(dv).toFixed(4))));
    });
    return { steps: 1, go(k) { db.classList.toggle('s1', k >= 1); } };
  });

  /* ---------- AD derivation: IS–LM above, AD below ---------- */
  function linked(root) {
    const svg = svgIn(root, 1000, 880, root.firstChild);
    const top = ISLMPanel(svg, { x: 110, y: 40, w: 760, h: 330 });
    const bot = ADASPanel(svg, { x: 110, y: 480, w: 760, h: 330 });
    const drop = S('path', { class: 'fx-link' }, svg);
    return { svg, top, bot, drop };
  }
  reg('ad-derive', (root) => {
    const L = linked(root);
    const p1 = Dot(L.bot.ch.top, COL.ad, 7), p2 = Dot(L.bot.ch.top, COL.ad, 7);
    const t1 = T(L.bot.ch.top, 0, 0, '(Y₁, P₁)', { class: 'fx-ann' }), t2 = T(L.bot.ch.top, 0, 0, '(Y₂, P₂)', { class: 'fx-ann' });
    const sc = new Scene({}, p => {
      L.top.render(p); L.bot.render(Object.assign({}, p, { oSR: 0, oLR: 0 }));
      const q = E.eq(p), x = L.top.ch.sx(q.Y); L.drop.setAttribute('d', `M${x},${L.top.ch.sy(q.r)}L${x},${L.bot.ch.sy(p.P)}`); op(L.drop, p.oE);
      const y1 = E.AD(111, BASE), y2 = E.AD(125, BASE);
      p1.at(L.bot.ch.sx(y1), L.bot.ch.sy(111)); op(p1, p.oP1); t1.setAttribute('x', L.bot.ch.sx(y1) + 14); t1.setAttribute('y', L.bot.ch.sy(111) + 30); op(t1, p.oP1);
      p2.at(L.bot.ch.sx(y2), L.bot.ch.sy(125)); op(p2, p.oP2); t2.setAttribute('x', L.bot.ch.sx(y2) + 14); t2.setAttribute('y', L.bot.ch.sy(125) - 14); op(t2, p.oP2);
    });
    const init = Object.assign({}, BASE, { oFE: 0, oE: 0, oX: 0, kAD: 0, oP1: 0, oP2: 0, lLM: 'LM(P₁)', gLM: { P: 111 }, oGLM: 0, lgLM: 'LM(P₁)', lE: '', lX: '' });
    const u = ui(root); const sl = slider(u, { sym: 'P', name: 'price level — trace AD', min: 98, max: 132, step: .5, value: 111, color: COL.ad, fmt: fmt.d1, on: v => sc.set({ P: v, oX: 1, oE: 1, lLM: 'LM(P)' }) });
    const st = Stepper(sc, init, [
      {},
      [{ t: { oE: 1, oX: 1 }, d: 700 }, { t: { oP1: 1 }, d: 400 }],
      [{ t: { oGLM: .5 }, d: 300 }, { t: { P: 125, lLM: 'LM(P₂)' }, d: 1600 }, { t: { oP2: 1 }, d: 400 }],
      [{ t: { kAD: 1 }, d: 1400 }, { t: { P: 100, lLM: 'LM(P)' }, d: 1500 }, { t: { P: 111 }, d: 1100 }],
    ]);
    const go = st.go; st.go = (k, m) => { go(k, m); sl.set(st.merged(k).P); };
    return st;
  });
  reg('ad-g', (root) => {
    const L = linked(root);
    const sc = new Scene({}, p => { L.top.render(p); L.bot.render(Object.assign({}, p, { oSR: 0, oLR: 0 })); const q = E.eq(p), x = L.top.ch.sx(q.Y); L.drop.setAttribute('d', `M${x},${L.top.ch.sy(q.r)}L${x},${L.bot.ch.sy(p.P)}`); op(L.drop, 1); });
    const init = Object.assign({}, BASE, { oFE: 0, oE: 1, oX: 1, lE: '', lX: '', gIS: { G: 600 }, oGIS: 0, lgIS: 'IS₁', lIS: 'IS', gAD: { G: 600 }, oGAD: 0, lgAD: 'AD₁', lAD: 'AD', lSR: '' });
    return Stepper(sc, init, [{}, [{ t: { oGIS: .5, oGAD: .5, lIS: 'IS₂', lAD: 'AD₂' }, d: 300 }, { t: { G: 690 }, d: 1800 }], {}]);
  });

  /* ---------- AS curves / AD–AS equilibrium / neutrality ---------- */
  reg('adas', (root, d) => {
    const mode = d.mode || 'as';
    const svg = svgIn(root, 1000, 560, root.firstChild);
    const chip = H('div', { class: 'pchip', style: 'right:2%;top:-3%;opacity:0' }, root);
    const A = ADASPanel(svg, { x: 110, y: 50, w: 760, h: 410 }, { after: p => { chip.textContent = 'P = ' + fmt.d1(p.P); chip.style.opacity = p.oChip || 0; } });
    const sc = new Scene({}, p => A.render(p));
    if (mode === 'as') {
      const init = Object.assign({}, BASE, { oAD: 0, kSR: 0, kLR: 0, lSR: 'SRAS', oX: 0 });
      return Stepper(sc, init, [{}, [{ t: { kSR: 1 }, d: 1200 }], [{ t: { kLR: 1 }, d: 1200 }]]);
    }
    if (mode === 'eq') {
      const init = Object.assign({}, BASE, { kAD: 0, kSR: 0, kLR: 0, oX: 0, lX: 'E', oGuide: 0, tagX: 'Ȳ', tagY: 'P*' });
      return Stepper(sc, init, [{}, [{ t: { kAD: 1 }, d: 1200 }], [{ t: { kSR: 1 }, d: 900 }, { t: { oX: 1 }, d: 400 }], [{ t: { kLR: 1 }, d: 1000 }, { t: { oGuide: 1 }, d: 500 }], {}]);
    }
    if (mode === 'self') {
      const init = Object.assign({}, BASE, { oX: 1, lX: 'E', oChip: 1, gAD: { M: BASE.M }, oGAD: 0, lgAD: '', gSR: 111, oGSR: 0, lgSR: '', trail: 0 });
      return Stepper(sc, init, [
        {},
        [{ t: { trail: 0 }, d: 10 }],
        [{ t: { oGAD: .45, oGSR: .45, lAD: 'AD₂' }, d: 300 }, { t: { M: BASE.M * 1.08, lX: 'boom' }, d: 1100 }, { t: { trail: 1, lSR: 'SRAS ↑' }, d: 10 }, { t: { P: 111 * 1.08, lX: 'E′' }, d: 1300 }, { t: { trail: 2 }, d: 10 }],
        [{ t: { trail: 0, M: BASE.M, P: 111, gSR: 111, oGSR: 0, oGAD: 0, lAD: 'AD', lSR: 'SRAS', lX: 'E' }, d: 900 }, { t: { oGAD: .45, oGSR: .45, lAD: 'AD₂' }, d: 300 }, { t: { M: BASE.M * .93, lX: 'slump' }, d: 1100 }, { t: { trail: 1, lSR: 'SRAS ↓' }, d: 10 }, { t: { P: 111 * .93, lX: 'E′' }, d: 4200 }, { t: { trail: 2 }, d: 10 }],
        {},
      ]);
    }
    // neutrality: AD₁ → AD₂ (+10% M) → B → SRAS rises → C
    const init = Object.assign({}, BASE, { oX: 1, lX: 'E', oChip: 1, oGuide: 0, gAD: { M: BASE.M }, oGAD: 0, lgAD: 'AD₁', lAD: 'AD₁', gSR: 111, oGSR: 0, lgSR: 'SRAS₁', lSR: 'SRAS₁', trail: 0 });
    return Stepper(sc, init, [
      {},
      [{ t: { oGAD: .5 }, d: 300 }, { t: { M: BASE.M * 1.1, lAD: 'AD₂', lX: 'B' }, d: 1600 }],
      [{ t: { oGSR: .5, lSR: 'SRAS₂', trail: 1 }, d: 300 }, { t: { P: 111 * 1.1, lX: 'C' }, d: 2400 }, { t: { trail: 2 }, d: 10 }],
      {},
    ]);
  });

  /* ═══════════════════════ ENGINE ═══════════════════════ */
  const INST = [];
  const stepsVisible = sl => sl.querySelectorAll('.fx-step.visible').length;
  function caps(i) { const k = stepsVisible(i.slide); const list = i.root.querySelectorAll(':scope > .fx-caps > *'); list.forEach((c, j) => c.classList.toggle('on', j === Math.min(k, list.length - 1))); }
  function countUps(frag) {
    const list = frag.classList.contains('countup') ? [frag] : [...frag.querySelectorAll('.countup')];
    list.forEach(el => {
      const to = +el.dataset.to, dec = +(el.dataset.dec || 0), pre = el.dataset.pre || '', t0 = performance.now(), dur = 1100;
      const tick = now => { const u = Math.min(1, (now - t0) / dur), v = to * ease(u); el.textContent = pre + v.toLocaleString('en-US', { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (u < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
  }
  // section label + lecture badge propagate from each divider to the slides after it;
  // they are shown next to the slide number, not above the title
  function decorateSection(s, ctx) {
    const dv = s.querySelector('.divider');
    if (dv) { ctx.label = dv.dataset.label || ''; ctx.lec = dv.dataset.lec || ''; s.classList.add('divider-slide'); s.dataset.lec = ctx.lec; s.dataset.sec = ctx.label; return; }
    const noK = s.classList.contains('no-kicker');
    s.dataset.lec = noK ? '' : ctx.lec; s.dataset.sec = noK ? '' : ctx.label;
    const h2 = s.querySelector(':scope > h2');
    if (h2 && h2.textContent.trim() && !s.querySelector(':scope > .body')) {
      const body = H('div', { class: 'body' }); const move = [];
      let n = h2.nextSibling; while (n) { const nx = n.nextSibling; if (!(n.nodeType === 1 && (n.matches('aside.notes, .notes, .fx-step')))) move.push(n); n = nx; }
      move.forEach(m => body.appendChild(m)); h2.after(body); s.classList.add('flow-slide');
      const els = [...body.children]; if (els.length === 1 && els[0].tagName === 'UL') body.classList.add('list');
    }
    if (s.querySelector(':scope > .body > .fx.fig-full')) s.classList.add('fig-slide');
  }
  const corner = s => [s.dataset.sec, s.dataset.lec].filter(Boolean).join(' · ');
  function decorate() {
    const ctx = { label: '', lec: '' };
    document.querySelectorAll('.reveal .slides > section').forEach(s => decorateSection(s, ctx));
    const stamp = () => { const sn = document.querySelector('.reveal .slide-number'), cur = Reveal.getCurrentSlide(); if (sn && cur) sn.setAttribute('data-lec', corner(cur)); };
    Reveal.on('slidechanged', stamp); stamp();
  }
  const TIGHT = ['fe-line', 'fe-shift', 'fe-prod', 'shock', 'monexp', 'adas', 'ad-derive', 'ad-g', 'wx', 'geq', 'is-derive', 'is-g', 'lm-derive', 'lm-shift', 'gap', 'trend', 'fe-indep', 'race', 'lab'];
  function tighten(root) {
    if (!TIGHT.includes(root.dataset.fx)) return;
    root.querySelectorAll('svg').forEach(svg => {
      const cs = svg.__charts; if (!cs || !cs.length) return;
      const x0 = Math.min(...cs.map(c => c.x)) - 78, y0 = Math.min(...cs.map(c => c.y - (c.title ? 74 : 56))), x1 = Math.max(...cs.map(c => c.x + c.w)) + 118, y1 = Math.max(...cs.map(c => c.y + c.h + (c.xt ? 66 : 44)));
      const vb = svg.viewBox.baseVal; const nx = Math.max(vb.x, x0), ny = Math.max(vb.y, y0), nw = Math.min(vb.x + vb.width, x1) - nx, nh = Math.min(vb.y + vb.height, y1) - ny;
      if (nw > 50 && nh > 50) svg.setAttribute('viewBox', `${nx} ${ny} ${nw} ${nh}`);
    });
  }
  function strip(slide) {
    const lis = [...slide.querySelectorAll('.caps-strip > ul > li.fragment')]; if (!lis.length) return;
    const vis = lis.filter(l => l.classList.contains('visible')); const on = vis[vis.length - 1];
    lis.forEach(l => l.classList.toggle('cap-on', l === on));
  }
  function fit(slide) {
    const fig = slide.querySelector('.fx.fig-full'), body = slide.querySelector(':scope > .body'); if (!fig || !body || !body.clientHeight) return;
    let w = 98; fig.style.width = w + '%';
    while (body.scrollHeight > body.clientHeight + 1 && w > 30) { w -= 2; fig.style.width = w + '%'; }
  }
  function boot() {
    decorate();
    document.querySelectorAll('.reveal [data-fx]').forEach(root => {
      const f = REG[root.dataset.fx]; if (!f) { console.warn('[fx] unknown widget', root.dataset.fx); return; }
      const slide = root.closest('section');
      let api; try { api = f(root, root.dataset) || {}; } catch (err) { console.error('[fx]', root.dataset.fx, err); return; }
      INST.push({ root, slide, api }); tighten(root);
      const n = api.steps || 0, made = [];
      for (let i = 0; i < n; i++) made.push(H('div', { class: 'fragment fx-step', 'aria-hidden': 'true' }, slide));
      if (root.dataset.sync !== undefined && n) {
        const others = [...slide.querySelectorAll('.fragment:not(.fx-step)')];
        const off = +(root.dataset.off || 0); others.forEach((o, j) => o.setAttribute('data-fragment-index', j + off));
        const at = root.dataset.at ? root.dataset.at.split(',').map(Number) : null;
        made.forEach((m, i) => m.setAttribute('data-fragment-index', at ? at[i] : i));
      }
    });
    Reveal.sync();
    if (PRINT || Reveal.isPrintingPDF && Reveal.isPrintingPDF()) { INST.forEach(i => { try { i.api.go && i.api.go(99, 'instant'); } catch (e) { console.error(e); } }); return; }
    const enter = i => { try { i.api.enter && i.api.enter(); i.api.go && i.api.go(stepsVisible(i.slide), 'intro'); caps(i); } catch (e) { console.error('[fx]', e); } };
    const cur = Reveal.getCurrentSlide(); fit(cur); strip(cur); INST.forEach(i => { if (i.slide === cur) enter(i); });
    Reveal.on('slidechanged', e => {
      fit(e.currentSlide); strip(e.currentSlide);
      INST.forEach(i => { if (i.slide === e.previousSlide && i.api.leave) i.api.leave(); });
      INST.forEach(i => { if (i.slide === e.currentSlide) enter(i); });
    });
    const onFrag = e => {
      const sl = e.fragment.closest('section'); strip(sl);
      INST.forEach(i => { if (i.slide === sl) { if (i.api.go) i.api.go(stepsVisible(sl)); caps(i); } });
      if (e.type === 'fragmentshown') (e.fragments || [e.fragment]).forEach(countUps);
    };
    Reveal.on('fragmentshown', onFrag); Reveal.on('fragmenthidden', onFrag);
    // ── sync with the web notes (notes-web/notes-ch9.html) ──
    const isPreview = /[?&]receiver/.test(location.search) || window !== window.top;
    if (!isPreview) {
      let nchan = null; try { nchan = new BroadcastChannel('islm-react-deck'); } catch (e) { }
      let notesWin = null;
      const post = () => {
        const sl = Reveal.getCurrentSlide(); if (!sl) return;
        const msg = { type: 'pos', i: Reveal.getIndices().h, step: sl.querySelectorAll('.fragment.visible:not(.fx-step)').length, steps: sl.querySelectorAll('.fragment:not(.fx-step)').length };
        try { nchan && nchan.postMessage(msg); } catch (e) { }
        try { if (notesWin && !notesWin.closed) notesWin.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
        try { if (window.opener && window.opener !== window) window.opener.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
      };
      Reveal.on('slidechanged', post); Reveal.on('fragmentshown', post); Reveal.on('fragmenthidden', post);
      const onMsg = d => { if (!d) return; if (d.type === 'jump' && typeof d.i === 'number') Reveal.slide(d.i, 0); if (d.type === 'hello') post(); };
      nchan && nchan.addEventListener('message', e => onMsg(e.data));
      addEventListener('message', e => { if (e.data && e.data.islm) onMsg(e.data); });
      Reveal.addKeyBinding({ keyCode: 87, key: 'W', description: 'Open the web notes' }, () => { notesWin = window.open(new URL('../notes-web/notes-ch9.html', location.href).href, 'islm-notes'); setTimeout(post, 1200); });
      post();
    }
    window.FX = { INST, REG, E, BASE };
  }

  /* ═══════════════════════ STANDALONE HOST (used by the React deck) ═══════════════════════
     window.ISLM_FX_HOST lets any page drive the same widgets without Reveal:
       decorateAll(sections) · mount(section) → number of steps · show(section, n) · unmount(section) */
  function fragGroups(sec) {
    const frs = [...sec.querySelectorAll('.fragment')], idx = new Map(), loose = [];
    frs.forEach(f => { if (f.hasAttribute('data-fragment-index')) { const k = +f.getAttribute('data-fragment-index'); if (!idx.has(k)) idx.set(k, []); idx.get(k).push(f); } else loose.push([f]); });
    return [...[...idx.keys()].sort((a, b) => a - b).map(k => idx.get(k)), ...loose];
  }
  const HOST = {
    decorateAll(sections) { const ctx = { label: '', lec: '' }; sections.forEach(s => decorateSection(s, ctx)); },
    decorate(sec, ctx) { decorateSection(sec, ctx); },
    corner,
    mount(sec) {
      sec.__fx = [];
      sec.querySelectorAll('[data-fx]').forEach(root => {
        const f = REG[root.dataset.fx]; if (!f) return;
        let api; try { api = f(root, root.dataset) || {}; } catch (err) { console.error('[fx]', root.dataset.fx, err); return; }
        const inst = { root, slide: sec, api }; sec.__fx.push(inst); tighten(root);
        const n = api.steps || 0, made = [];
        for (let i = 0; i < n; i++) made.push(H('div', { class: 'fragment fx-step', 'aria-hidden': 'true' }, sec));
        if (root.dataset.sync !== undefined && n) {
          const others = [...sec.querySelectorAll('.fragment:not(.fx-step)')];
          const off = +(root.dataset.off || 0); others.forEach((o, j) => o.setAttribute('data-fragment-index', j + off));
          const at = root.dataset.at ? root.dataset.at.split(',').map(Number) : null;
          made.forEach((m, i) => m.setAttribute('data-fragment-index', at ? at[i] : i));
        }
      });
      sec.__groups = fragGroups(sec);
      fit(sec);
      return sec.__groups.length;
    },
    show(sec, n, entering) {
      const G = sec.__groups || [];
      G.forEach((g, i) => g.forEach(f => { const was = f.classList.contains('visible'); f.classList.toggle('visible', i < n); f.classList.toggle('current-fragment', i === n - 1); if (!was && i < n && !entering) countUps(f); }));
      (sec.__fx || []).forEach(i => { try { if (entering) { i.api.enter && i.api.enter(); i.api.go && i.api.go(stepsVisible(sec), 'intro'); } else if (i.api.go) i.api.go(stepsVisible(sec)); caps(i); } catch (e) { console.error('[fx]', e); } });
      strip(sec);
    },
    unmount(sec) { (sec.__fx || []).forEach(i => { try { i.api.leave && i.api.leave(); } catch (e) { } }); },
  };
  window.ISLM_FX_HOST = HOST;
  (function wait() { if (window.ISLM_FX_STANDALONE) return; if (typeof Reveal === 'undefined' || !Reveal.isReady || !Reveal.isReady()) { setTimeout(wait, 80); return; } (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(boot); })();
})();
