/* ═══════════════════════════════════════════════════════════════════════════
   notes-sync.js — makes the web notes follow (and drive) the slide decks
   ---------------------------------------------------------------------------
   * listens for {type:'pos', i, step} from the Quarto deck or the React deck
     (BroadcastChannel 'islm-react-deck', or postMessage when opened with W)
   * scrolls to the matching section, gold-marks it, highlights the live point
   * "▶ Slide N" badges on headings jump the deck to that slide
   * mounts each live figure (same engine as the slides) with step controls
   ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const MAP = window.NOTES_MAP || { slide2sec: [], sec2slide: {}, titles: [] };
  const HOST = window.ISLM_FX_HOST;
  let chan = null; try { chan = new BroadcastChannel('islm-react-deck'); } catch (e) { }
  let deckWin = null;
  const send = msg => {
    try { chan && chan.postMessage(msg); } catch (e) { }
    try { if (window.opener) window.opener.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
    try { if (deckWin && !deckWin.closed) deckWin.postMessage({ islm: 1, ...msg }, '*'); } catch (e) { }
  };
  const openDeck = () => { deckWin = window.open(new URL('../slides-qmd/ch9-islm-showcase.html', location.href).href, 'islm-deck'); };

  /* ── live figures: mount when scrolled near, show the finished figure, add step controls ── */
  function mountFig(sec) {
    if (!HOST) return;
    let n = 0; try { n = HOST.mount(sec); } catch (e) { console.error(e); return; }
    let k = n; HOST.show(sec, k, true);
    if (!n) return;
    const fig = sec.closest('.nfig'), bar = document.createElement('div');
    bar.className = 'nfig-ctl';
    bar.innerHTML = '<button type="button" data-a="play">▶ Play</button><button type="button" data-a="prev" aria-label="Previous step">‹</button><span></span><button type="button" data-a="next" aria-label="Next step">›</button>';
    fig.appendChild(bar);
    const lab = bar.querySelector('span'), upd = () => { lab.textContent = `step ${k} of ${n}`; };
    let timer = 0; upd();
    bar.addEventListener('click', ev => {
      const a = ev.target.dataset && ev.target.dataset.a; if (!a) return;
      clearTimeout(timer);
      if (a === 'play') { k = 0; HOST.show(sec, 0, true); upd(); const step = () => { if (k < n) { k++; HOST.show(sec, k, false); upd(); timer = setTimeout(step, 1900); } }; timer = setTimeout(step, 900); }
      if (a === 'prev' && k > 0) { k--; HOST.show(sec, k, false); }
      if (a === 'next' && k < n) { k++; HOST.show(sec, k, false); }
      upd();
    });
  }
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting && !e.target.__m) { e.target.__m = 1; mountFig(e.target); } }), { rootMargin: '300px' }) : null;
  document.querySelectorAll('.nsec').forEach(s => io ? io.observe(s) : mountFig(s));

  /* ── slide badges on every subsection ── */
  document.querySelectorAll('main section.level3[id]').forEach(sec => {
    const h = sec.querySelector(':scope > h3'); if (!h) return;
    const i = MAP.sec2slide[sec.id];
    const b = document.createElement('button'); b.type = 'button';
    if (i == null) { b.className = 'slide-badge off'; b.textContent = 'notes only'; b.title = 'This part is covered in the notes, not on the slides'; }
    else { b.className = 'slide-badge'; b.textContent = `▶ Slide ${i + 1}`; b.title = 'Show this slide on the projector'; b.addEventListener('click', () => send({ type: 'jump', i })); }
    h.appendChild(b);
  });

  /* ── follow the deck ── */
  let follow = true, lastSec = null, lastPos = null;
  const pill = document.createElement('div'); pill.className = 'sync-pill'; pill.setAttribute('role', 'status');
  pill.innerHTML = '<i></i><span>Not connected to the slides</span><button type="button" class="open">Open slides</button><button type="button" class="ghost">Pause</button>';
  document.body.appendChild(pill);
  const txt = pill.querySelector('span'), btn = pill.querySelector('button.ghost');
  pill.querySelector('button.open').addEventListener('click', openDeck);
  btn.addEventListener('click', () => { follow = !follow; btn.textContent = follow ? 'Pause' : 'Follow'; btn.className = follow ? 'ghost' : ''; if (follow && lastPos) onPos(lastPos, true); });

  function onPos(d, force) {
    lastPos = d; pill.classList.add('on');
    txt.textContent = `Slide ${d.i + 1}${MAP.titles[d.i] ? ' · ' + MAP.titles[d.i].replace(/\\\(|\\\)/g, '').slice(0, 42) : ''}`;
    if (!follow) return;
    const sid = MAP.slide2sec[d.i]; if (!sid) return;
    const sec = document.getElementById(sid); if (!sec) return;
    document.querySelectorAll('section.level3.live').forEach(x => x !== sec && x.classList.remove('live'));
    document.querySelectorAll('.pb.now').forEach(x => x.classList.remove('now'));
    sec.classList.add('live');
    const pts = d.step > 0 ? [...sec.querySelectorAll(`.pb[data-p="${d.step}"]`)] : [];
    pts.forEach(x => x.classList.add('now'));
    const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    if (sid !== lastSec || force) { sec.scrollIntoView({ behavior: smooth, block: 'start' }); lastSec = sid; }
    else if (pts[0]) pts[0].scrollIntoView({ behavior: smooth, block: 'nearest' });
  }
  const handle = d => { if (d && d.type === 'pos' && typeof d.i === 'number') onPos(d); };
  addEventListener('message', ev => { if (ev.data && ev.data.islm) handle(ev.data); });
  chan && chan.addEventListener('message', ev => handle(ev.data));
  send({ type: 'hello' });
})();
