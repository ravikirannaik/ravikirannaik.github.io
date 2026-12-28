---
layout: page
permalink: /chess/puzzles/
title: "Caro-Kann Puzzle Trainer"
description: "316 tactical puzzles for Black, mined from master-level Caro-Kann games and verified by Stockfish."
nav: false
---

<!-- ── External libraries (jQuery must come first for chessboard.js) ── -->
<link rel="stylesheet" href="https://unpkg.com/@chrisoakman/chessboardjs@1.0.0/dist/chessboard-1.0.0.min.css">
<script src="https://cdn.jsdelivr.net/npm/jquery@3.6.0/dist/jquery.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/chess.js@0.12.0/chess.min.js"></script>
<script src="https://unpkg.com/@chrisoakman/chessboardjs@1.0.0/dist/chessboard-1.0.0.min.js"></script>

<style>
/* ── Layout ───────────────────────────────────────────────────── */
.pt-wrap        { max-width: 860px; margin: 0 auto; }
.pt-grid        { display: flex; gap: 1.6rem; align-items: flex-start; flex-wrap: wrap; }
.pt-board-col   { flex: 0 0 auto; width: min(420px, 92vw); }
.pt-info-col    { flex: 1 1 240px; min-width: 220px; }

/* ── Board container ──────────────────────────────────────────── */
.pt-board-col   { width: 420px; max-width: 92vw; }
#puzzleBoard    { width: 100%; }
.board-wrap     { position: relative; }
.turn-badge     {
  display: inline-block; margin-top: 0.55rem;
  font-size: 0.82rem; font-weight: 700; letter-spacing: .03em;
  background: #1a1a2e; color: #fff;
  border-radius: 999px; padding: 0.25rem 0.8rem;
}

/* ── Info panel ───────────────────────────────────────────────── */
.pt-counter     { font-size: 1.5rem; font-weight: 700; color: #111; margin-bottom: .2rem; }
.pt-counter span{ color: #aaa; font-weight: 400; font-size: 1.1rem; }
.pt-var-badge   {
  display: inline-block; font-size: 0.75rem; font-weight: 700;
  letter-spacing: .06em; text-transform: uppercase;
  border-radius: 4px; padding: 2px 8px; margin-bottom: .4rem;
}
.var-Advance          { background:#dbeafe; color:#1d4ed8; }
.var-Classical        { background:#dcfce7; color:#15803d; }
.var-Exchange         { background:#fef3c7; color:#b45309; }
.var-Tartakower-Nf6   { background:#ede9fe; color:#6d28d9; }
.var-Classical-Nd7    { background:#ccfbf1; color:#0f766e; }
.var-Panov-Botvinnik  { background:#fce7f3; color:#9d174d; }
.var-default          { background:#f3f4f6; color:#374151; }

.pt-source      { font-size: 0.78rem; color: #777; margin-bottom: .9rem; line-height: 1.5; }
.eco-pill       {
  display: inline-block; font-size: 0.72rem; font-weight: 700;
  background: #e5e7eb; color: #374151; border-radius: 4px; padding: 1px 6px;
  margin-left: 4px; vertical-align: middle;
}

/* ── Feedback ─────────────────────────────────────────────────── */
.pt-feedback    {
  min-height: 2.2rem; font-size: 0.95rem; font-weight: 600;
  border-radius: 6px; padding: 0.4rem 0.75rem; margin-bottom: .6rem;
  transition: all .2s;
}
.fb-correct     { background: #dcfce7; color: #15803d; }
.fb-wrong       { background: #fee2e2; color: #b91c1c; }
.fb-solution    { background: #eff6ff; color: #1d4ed8; }
.fb-idle        { background: transparent; color: transparent; }

.pt-solution    { font-size: 0.82rem; color: #555; margin-bottom: .8rem; min-height: 1.2rem; }
.pt-solution strong { color: #111; }

/* ── Buttons ──────────────────────────────────────────────────── */
.pt-btn-row     { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .9rem; }
.pt-btn         {
  font-size: 0.82rem; font-weight: 600; cursor: pointer;
  border: 1px solid #d1d5db; border-radius: 6px; padding: 0.3rem 0.75rem;
  background: #f9fafb; color: #111; transition: background .15s;
}
.pt-btn:hover   { background: #e5e7eb; }
.pt-btn.primary { background: #111; color: #fff; border-color: #111; }
.pt-btn.primary:hover { background: #333; }

/* ── Score + filter ───────────────────────────────────────────── */
.pt-score       { font-size: 0.82rem; color: #555; margin-bottom: .7rem; }
.pt-score .ok   { color: #15803d; font-weight: 700; }
.pt-score .tot  { color: #374151; font-weight: 700; }
.pt-filter      { font-size: 0.82rem; }
.pt-filter select {
  font-size: 0.82rem; border: 1px solid #d1d5db; border-radius: 6px;
  padding: 0.25rem 0.5rem; background: #f9fafb;
}
.pt-progress    {
  width: 100%; height: 4px; background: #e5e7eb;
  border-radius: 2px; margin: .5rem 0 1rem;
  overflow: hidden;
}
.pt-progress-bar{ height: 100%; background: #111; transition: width .3s; }
</style>

<div class="pt-wrap">

<p class="text-muted" style="font-size:.88rem; margin-bottom:1.1rem;">
  316 positions from master-level Caro-Kann games, verified by Stockfish. <strong>Black to move</strong> in every puzzle. Try to find the best move before revealing the solution.
</p>

<div class="pt-grid">

  <!-- Board column -->
  <div class="pt-board-col">
    <div class="board-wrap">
      <div id="puzzleBoard"></div>
    </div>
    <div class="turn-badge">♟ Black to move</div>
  </div>

  <!-- Info column -->
  <div class="pt-info-col">

    <div class="pt-counter">
      <span id="puzzleNum">1</span>
      <span>/ <span id="totalNum">316</span></span>
    </div>

    <div class="pt-progress">
      <div class="pt-progress-bar" id="progressBar" style="width:0%"></div>
    </div>

    <div id="varBadge" class="pt-var-badge var-default">—</div>

    <div class="pt-source">
      <span id="srcGame">—</span>
      <span id="ecoTag" class="eco-pill">—</span><br>
      <span id="srcSite" style="font-size:.74rem"></span>
    </div>

    <!-- Feedback -->
    <div class="pt-feedback fb-idle" id="feedback">&nbsp;</div>

    <!-- Solution line -->
    <div class="pt-solution" id="solutionLine"></div>

    <!-- Buttons -->
    <div class="pt-btn-row">
      <button class="pt-btn primary" onclick="showSolution()">Show Solution</button>
      <button class="pt-btn" onclick="resetPuzzle()">↺ Reset</button>
    </div>
    <div class="pt-btn-row">
      <button class="pt-btn" onclick="prevPuzzle()">← Prev</button>
      <button class="pt-btn" onclick="nextPuzzle()">Next →</button>
      <button class="pt-btn" onclick="randomPuzzle()">⚄ Random</button>
    </div>

    <!-- Score -->
    <div class="pt-score">
      Score: <span class="ok" id="scoreCorrect">0</span> correct /
      <span class="tot" id="scoreTried">0</span> attempted
    </div>

    <!-- Filter -->
    <div class="pt-filter">
      <label for="varFilter" style="font-weight:600">Filter by variation:</label><br>
      <select id="varFilter" onchange="applyFilter()">
        <option value="">All variations (316)</option>
        <option value="Advance">Advance (82)</option>
        <option value="Classical">Classical (84)</option>
        <option value="Exchange">Exchange (69)</option>
        <option value="Tartakower-Nf6">Tartakower / Nf6 (81)</option>
        <option value="Classical-Nd7">Classical-Nd7</option>
        <option value="Panov-Botvinnik">Panov-Botvinnik</option>
      </select>
    </div>

  </div><!-- /info col -->
</div><!-- /grid -->
</div><!-- /wrap -->

<script>
$(document).ready(function () {
(function () {
  // ── State ────────────────────────────────────────────────────
  var ALL      = [];
  var filtered = [];
  var idx      = 0;
  var correct  = 0;
  var tried    = 0;
  var solved   = false;   // correct move found this puzzle
  var revealed = false;   // solution shown by button
  var board, chess;

  // ── Helpers ──────────────────────────────────────────────────
  function varClass(v) {
    var map = {
      'Advance':'Advance','Classical':'Classical','Exchange':'Exchange',
      'Tartakower-Nf6':'Tartakower-Nf6','Classical-Nd7':'Classical-Nd7',
      'Panov-Botvinnik':'Panov-Botvinnik'
    };
    return 'var-' + (map[v] || 'default');
  }

  function setFeedback(type, msg) {
    var el = document.getElementById('feedback');
    el.className = 'pt-feedback fb-' + type;
    el.textContent = msg;
  }

  function setSolution(p) {
    document.getElementById('solutionLine').innerHTML =
      '<strong>Best:</strong> ' + p.bestSan + ' (' + p.score + ')'
      + (p.line ? '<br><strong>Line:</strong> ' + p.line : '');
  }

  function updateScore() {
    document.getElementById('scoreCorrect').textContent = correct;
    document.getElementById('scoreTried').textContent   = tried;
  }

  function updateProgress() {
    var pct = filtered.length ? ((idx + 1) / filtered.length * 100).toFixed(1) : 0;
    document.getElementById('progressBar').style.width = pct + '%';
  }

  // ── Load a puzzle ────────────────────────────────────────────
  function loadPuzzle(i) {
    if (!filtered.length) return;
    i = Math.max(0, Math.min(i, filtered.length - 1));
    idx     = i;
    solved  = false;
    revealed= false;

    var p = filtered[idx];
    chess = new Chess(p.fen);
    board.position(p.fen, false);
    board.orientation('black');

    document.getElementById('puzzleNum').textContent = idx + 1;
    document.getElementById('totalNum').textContent  = filtered.length;

    var vb = document.getElementById('varBadge');
    vb.className = 'pt-var-badge ' + varClass(p.variation);
    vb.textContent = p.variation;

    var yr = (p.date || '').substring(0,4);
    document.getElementById('srcGame').textContent =
      p.white + ' vs ' + p.black + (yr && yr !== '????' ? ', ' + yr : '');
    document.getElementById('ecoTag').textContent  = p.eco || '?';
    document.getElementById('srcSite').textContent = p.site || '';

    setFeedback('idle', ' ');
    document.getElementById('solutionLine').innerHTML = '';
    updateProgress();
  }

  // ── Board callbacks ──────────────────────────────────────────
  function onDragStart(source, piece) {
    // Only let Black pieces be dragged; block if already solved/revealed
    if (chess.turn() !== 'b') return false;
    if (piece.search(/^w/) !== -1) return false;
    if (solved || revealed) return false;
  }

  function onDrop(source, target) {
    var move = chess.move({ from: source, to: target, promotion: 'q' });
    if (move === null) return 'snapback';

    var p        = filtered[idx];
    var played   = source + target;
    var expected = p.bestUci ? p.bestUci.substring(0, 4) : '';

    tried++;
    updateScore();

    if (played === expected) {
      correct++;
      solved = true;
      updateScore();
      setFeedback('correct', '✓ Correct! ' + p.bestSan + ' (' + p.score + ')');
      setSolution(p);
    } else {
      setFeedback('wrong', '✗ Not the best — try again');
      setTimeout(function () {
        chess = new Chess(p.fen);
        board.position(p.fen, false);
        setFeedback('idle', ' ');
      }, 900);
      return 'snapback';
    }
  }

  function onSnapEnd() {
    board.position(chess.fen());
  }

  // ── Button actions ───────────────────────────────────────────
  window.showSolution = function () {
    var p = filtered[idx];
    revealed = true;
    setFeedback('solution', 'Best: ' + p.bestSan + ' (' + p.score + ')');
    setSolution(p);
  };

  window.resetPuzzle = function () {
    var p = filtered[idx];
    chess = new Chess(p.fen);
    board.position(p.fen, false);
    solved = revealed = false;
    setFeedback('idle', ' ');
    document.getElementById('solutionLine').innerHTML = '';
  };

  window.nextPuzzle   = function () { loadPuzzle(idx + 1); };
  window.prevPuzzle   = function () { loadPuzzle(idx - 1); };
  window.randomPuzzle = function () { loadPuzzle(Math.floor(Math.random() * filtered.length)); };

  window.applyFilter = function () {
    var val = document.getElementById('varFilter').value;
    filtered = val ? ALL.filter(function(p){ return p.variation === val; }) : ALL.slice();
    idx = 0;
    loadPuzzle(0);
  };

  // ── Init ─────────────────────────────────────────────────────
  var boardCfg = {
    draggable:   true,
    position:    'start',
    orientation: 'black',
    onDragStart: onDragStart,
    onDrop:      onDrop,
    onSnapEnd:   onSnapEnd,
    pieceTheme:  'https://chessboardjs.com/img/chesspieces/wikipedia/{piece}.png'
  };

  board = Chessboard('puzzleBoard', boardCfg);
  board.resize();

  $(window).resize(function () { board.resize(); });

  // Load puzzle data
  $.getJSON('/assets/interactive/chess/puzzles.json', function (data) {
    ALL      = data;
    filtered = data.slice();
    loadPuzzle(0);
  }).fail(function () {
    document.getElementById('feedback').textContent = 'Failed to load puzzles.';
  });
}());
}); // document.ready
</script>
