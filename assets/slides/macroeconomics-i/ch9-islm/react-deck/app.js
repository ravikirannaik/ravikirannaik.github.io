/* ═══════════════════════════════════════════════════════════════════════════
   React deck for Ch 9 · IS–LM
   ---------------------------------------------------------------------------
   Slides:   react-deck/slides.js (built from the Quarto deck by
             scripts/build-react-deck.py, so the .qmd stays the single source)
   Diagrams: scripts/islm-showcase.js through window.ISLM_FX_HOST, the same
             engine the Quarto deck uses, so every animation behaves identically
   Keys:     → / Space next · ← back · Home / End · O overview · N notes
             S presenter window · F full screen · ? help · Esc close
   ═══════════════════════════════════════════════════════════════════════════ */
const { useState, useEffect, useRef, useLayoutEffect, useCallback } = React;
const html = htm.bind(React.createElement);
const HOST = window.ISLM_FX_HOST, DECK = window.DECK, SL = DECK.slides, N = SL.length;
const QS = new URLSearchParams(location.search), PRESENTER = QS.has('presenter'), EMBED = QS.has('embed');
const BASE = location.href.split('#')[0].split('?')[0];
let chan = null; try { chan = 'BroadcastChannel' in window ? new BroadcastChannel('islm-react-deck') : null; } catch (e) { }
let presenterWin = null, notesWin = null;
const send = msg => {
  try { chan && chan.postMessage(msg); } catch (e) { }
  try { if (presenterWin && !presenterWin.closed) presenterWin.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
  try { if (notesWin && !notesWin.closed) notesWin.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
  try { if (PRESENTER && window.opener) window.opener.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
};
const listen = h => {
  const w = ev => { if (ev.data && ev.data.islm) h(ev.data); };
  const c = ev => h(ev.data);
  addEventListener('message', w); chan && chan.addEventListener('message', c);
  return () => { removeEventListener('message', w); chan && chan.removeEventListener('message', c); };
};
const W = 1700, H = 956;

// section label and lecture badge in force before each slide (they come from the dividers)
const attrOf = (tag, k) => { const m = tag.match(new RegExp(`data-${k}="([^"]*)"`)); return m ? m[1].replace(/&amp;/g, '&') : ''; };
const CTX = [], NAME = [];
{
  let ctx = { label: '', lec: '' };
  SL.forEach(s => {
    CTX.push({ ...ctx });
    const m = s.html.match(/<div class="divider"[^>]*>/);
    if (m) { ctx = { label: attrOf(m[0], 'label'), lec: attrOf(m[0], 'lec') }; NAME.push(attrOf(m[0], 'name') || 'Section'); }
    else NAME.push(s.title || (/qbig/.test(s.html) ? 'Questions?' : /class="hero"/.test(s.html) ? 'Title' : 'Slide'));
  });
}
const mathIn = el => { try { renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch (e) { } };

/* ─────────── one slide: Quarto HTML + the shared diagram engine ─────────── */
function Slide({ i, step, dir, onMount }) {
  const ref = useRef(), shown = useRef(null);
  const s = SL[i];
  useLayoutEffect(() => {
    const sec = ref.current;
    Object.entries(s.attrs).forEach(([k, v]) => sec.setAttribute(k, v));
    sec.innerHTML = s.html;
    HOST.decorate(sec, { ...CTX[i] });
    mathIn(sec);
    const n = HOST.mount(sec);
    const start = step === 'end' ? n : Math.min(step, n);
    HOST.show(sec, start, true);
    shown.current = start;
    onMount(n, HOST.corner(sec), start);
    return () => HOST.unmount(sec);
  }, []);
  useEffect(() => {
    if (step === 'end' || shown.current === null || step === shown.current) return;
    HOST.show(ref.current, step, false); shown.current = step;
  }, [step]);
  const t = s.attrs['data-transition'];
  const anim = dir < 0 ? 'anim-back' : t === 'zoom' ? 'anim-zoom' : 'anim-fade';
  return html`<section ref=${ref} id=${s.id} class=${`${s.cls} present ${anim}`} style=${{ display: 'block' }}></section>`;
}

/* ─────────── the deck ─────────── */
function Deck() {
  const fromHash = () => { const m = location.hash.match(/^#(\d+)$/); return { i: m ? Math.min(N - 1, Math.max(0, +m[1] - 1)) : 0, step: 0 }; };
  const [pos, setPos] = useState(fromHash);
  const [meta, setMeta] = useState({ steps: 0, corner: '' });
  const [dir, setDir] = useState(1);
  const [ui, setUi] = useState({ over: false, notes: false, help: false });
  const [scale, setScale] = useState(1);
  const metaRef = useRef(meta); metaRef.current = meta;
  const notesRef = useRef();

  useEffect(() => { const f = () => setScale(Math.min(innerWidth / W, innerHeight / H)); f(); addEventListener('resize', f); return () => removeEventListener('resize', f); }, []);
  useEffect(() => { if (EMBED) return; history.replaceState(null, '', '#' + (pos.i + 1)); send({ type: 'pos', i: pos.i, step: pos.step === 'end' ? metaRef.current.steps : pos.step, steps: metaRef.current.steps }); }, [pos, meta]);

  const go = useCallback((i, step = 0) => { setDir(i >= pos.i ? 1 : -1); setPos({ i: Math.max(0, Math.min(N - 1, i)), step }); }, [pos.i]);
  const next = useCallback(() => setPos(p => {
    const st = metaRef.current.steps, cur = p.step === 'end' ? st : p.step;
    if (cur < st) return { i: p.i, step: cur + 1 };
    if (p.i < N - 1) { setDir(1); return { i: p.i + 1, step: 0 }; }
    return p;
  }), []);
  const prev = useCallback(() => setPos(p => {
    const cur = p.step === 'end' ? metaRef.current.steps : p.step;
    if (cur > 0) return { i: p.i, step: cur - 1 };
    if (p.i > 0) { setDir(-1); return { i: p.i - 1, step: 'end' }; }
    return p;
  }), []);
  const onMount = useCallback((steps, corner, start) => { setMeta({ steps, corner }); setPos(p => p.step === 'end' ? { i: p.i, step: start } : p); }, []);

  const openPresenter = () => { const w = window.open(BASE + '?presenter=1', 'islm-presenter', 'width=1400,height=860'); if (w) { presenterWin = w; setUi(u => ({ ...u, notes: false, help: false, over: false })); } };
  useEffect(() => {
    if (EMBED) return;
    const k = e => {
      if (e.target && e.target.matches && e.target.matches('input, textarea, select')) return;
      const key = e.key;
      if (['ArrowRight', ' ', 'PageDown', 'Enter', 'ArrowDown'].includes(key)) { e.preventDefault(); next(); }
      else if (['ArrowLeft', 'PageUp', 'Backspace', 'ArrowUp'].includes(key)) { e.preventDefault(); prev(); }
      else if (key === 'Home') { setDir(-1); setPos({ i: 0, step: 0 }); }
      else if (key === 'End') { setDir(1); setPos({ i: N - 1, step: 0 }); }
      else if (key === 'o' || key === 'O') setUi(u => ({ ...u, over: !u.over }));
      else if (key === 'n' || key === 'N') setUi(u => ({ ...u, notes: !u.notes }));
      else if (key === 's' || key === 'S') openPresenter();
      else if (key === 'w' || key === 'W') { notesWin = window.open(new URL('../notes-web/notes-ch9.html', BASE).href, 'islm-notes'); }
      else if (key === '?') setUi(u => ({ ...u, help: !u.help }));
      else if (key === 'Escape') setUi({ over: false, notes: false, help: false });
      else if (key === 'f' || key === 'F') (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => { });
    };
    addEventListener('keydown', k); return () => removeEventListener('keydown', k);
  }, [next, prev]);
  useEffect(() => listen(d => { if (EMBED) { if (d.type === 'goto') { setDir(1); setPos({ i: d.i, step: d.step }); } return; } if (d.type === 'nav') d.d > 0 ? next() : prev(); if (d.type === 'jump' && typeof d.i === 'number') { setDir(1); setPos({ i: Math.max(0, Math.min(N - 1, d.i)), step: 0 }); } if (d.type === 'hello') { setUi(u => ({ ...u, notes: false })); } if (d.type === 'hello') send({ type: 'pos', i: pos.i, step: pos.step === 'end' ? metaRef.current.steps : pos.step, steps: metaRef.current.steps }); }), [next, prev, pos]);
  useEffect(() => { if (ui.notes && notesRef.current) mathIn(notesRef.current); }, [ui.notes, pos.i]);

  const s = SL[pos.i], stepNow = pos.step === 'end' ? meta.steps : pos.step;
  const progress = (pos.i + (meta.steps ? stepNow / (meta.steps + 1) : 0) + 1) / N * 100;
  return html`
    <div class="viewport">
      <div class="stage" style=${{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <div class="reveal"><div class="slides">
          <${Slide} key=${pos.i} i=${pos.i} step=${pos.step} dir=${dir} onMount=${onMount} />
        </div></div>

        <div class="dk-num">${meta.corner ? html`<b>${meta.corner}</b> · ` : ''}${pos.i + 1} / ${N}</div>
        <div class="dk-progress" style=${{ width: progress + '%' }}></div>
      </div>
    </div>
    ${ui.notes && html`<div class="dk-notes" ref=${notesRef}><h4>Notes · slide ${pos.i + 1} — ${NAME[pos.i]}</h4><div dangerouslySetInnerHTML=${{ __html: s.notes || '<p>No notes for this slide.</p>' }}></div></div>`}
    ${ui.over && html`<div class="dk-over" role="dialog" aria-label="All slides"><h3>${N} slides · click to jump · Esc to close</h3><div class="dk-grid">
      ${SL.map((x, j) => html`<button key=${j} class=${'dk-card' + (j === pos.i ? ' cur' : '') + (/class="divider"/.test(x.html) ? ' dv' : '')} onClick=${() => { go(j); setUi(u => ({ ...u, over: false })); }}>
        <small>${j + 1}${CTX[j].lec ? ' · ' + CTX[j].lec : ''}</small>${NAME[j]}</button>`)}
    </div></div>`}
    ${ui.help && html`<div class="dk-help"><div><kbd>→</kbd>next step / slide</div><div><kbd>←</kbd>back</div><div><kbd>O</kbd>all slides</div><div><kbd>N</kbd>notes</div><div><kbd>S</kbd>speaker view</div><div><kbd>W</kbd>web notes (follow the slides)</div><div><kbd>Home</kbd>/<kbd>End</kbd>first / last slide</div><div><kbd>F</kbd>full screen</div><div><kbd>Esc</kbd>close panels</div></div>`}
  `;
}

/* ─────────── speaker view (like Quarto's): current + upcoming slide, timer, clock, notes ─────────── */
function Preview({ target, label }) {
  const ref = useRef(); const [ready, setReady] = useState(false);
  const first = useRef(target ? target.i + 1 : 1);
  useEffect(() => { if (ready && target && ref.current) ref.current.contentWindow.postMessage({ islm: 1, type: 'goto', i: target.i, step: target.step }, '*'); }, [ready, target && target.i, target && target.step]);
  return html`<div class="pv-prev"><span class="pv-tag">${label}</span>
    ${target ? html`<iframe ref=${ref} title=${label} tabindex="-1" src=${BASE + '?embed=1#' + first.current} onLoad=${() => setTimeout(() => setReady(true), 250)}></iframe>` : html`<div class="pv-end">End of deck</div>`}</div>`;
}
function Presenter() {
  const [pos, setPos] = useState({ i: 0, step: 0, steps: 0 });
  const [t0, setT0] = useState(Date.now()); const [, tick] = useState(0);
  const ref = useRef();
  useEffect(() => { const off = listen(d => { if (d.type === 'pos') setPos(d); }); send({ type: 'hello' }); const id = setInterval(() => tick(x => x + 1), 1000); return () => { clearInterval(id); off(); }; }, []);
  useEffect(() => { if (ref.current) mathIn(ref.current); }, [pos.i]);
  useEffect(() => { const k = e => { if (['ArrowRight', ' ', 'PageDown'].includes(e.key)) { e.preventDefault(); send({ type: 'nav', d: 1 }); } if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); send({ type: 'nav', d: -1 }); } }; addEventListener('keydown', k); return () => removeEventListener('keydown', k); }, []);
  const el = Math.floor((Date.now() - t0) / 1000), pad = n => String(n).padStart(2, '0');
  const hh = pad(Math.floor(el / 3600)), mm = pad(Math.floor(el / 60) % 60), ss = pad(el % 60);
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const up = pos.step < pos.steps ? { i: pos.i, step: pos.step + 1 } : pos.i + 1 < N ? { i: pos.i + 1, step: 0 } : null;
  const s = SL[pos.i];
  return html`<div class="pv">
    <div class="pv-left">
      <${Preview} label="Current" target=${{ i: pos.i, step: pos.step }} />
      <${Preview} label=${up && up.i === pos.i ? 'Upcoming · next step' : 'Upcoming'} target=${up} />
    </div>
    <div class="pv-right">
      <div class="pv-time">
        <div><div class="pv-lab">Time</div><div class="pv-el" onClick=${() => setT0(Date.now())} title="Click to reset"><span class=${el < 3600 ? 'dim' : ''}>${hh}:</span><span class=${el < 60 ? 'dim' : ''}>${mm}:</span>${ss}</div></div>
        <div class="pv-clock">${now}</div>
      </div>
      <div class="pv-meta">Slide ${pos.i + 1} / ${N} · step ${pos.step} of ${pos.steps}<span>${CTX[pos.i].label}${CTX[pos.i].lec ? ' · ' + CTX[pos.i].lec : ''}</span></div>
      <div class="pv-notes" ref=${ref}><h2>${NAME[pos.i]}</h2>
        <div dangerouslySetInnerHTML=${{ __html: s.notes || '<p class="pv-none">No notes for this slide.</p>' }}></div></div>
      <div class="pv-foot"><button onClick=${() => send({ type: 'nav', d: -1 })}>‹ Back</button><button class="pri" onClick=${() => send({ type: 'nav', d: 1 })}>Next ›</button><span>← → work here too · click the timer to reset it</span></div>
    </div>
  </div>`;
}

ReactDOM.createRoot(document.getElementById('root')).render(html`<${PRESENTER ? Presenter : Deck} />`);
