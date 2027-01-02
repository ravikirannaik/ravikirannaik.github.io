---
title: Advanced Labour Economics (MSc)
description: MSc-level Advanced Labour Economics at FLAME University — wage regulation, human capital, unemployment policy, payroll taxes, and the identification strategies researchers use to study them, anchored throughout in Boeri & van Ours and the primary literature.
term: Spring 2027
category: Postgraduate
importance: 1
course_nav: false
---

<style>
/* ── Fable design layer (scoped to this page) ───────────────────── */
.fable {
  --fb-blue:   #0c3f6a;   /* FLAME blue   */
  --fb-orange: #fab500;   /* FLAME orange */
  --fb-faint:  #787c82;
  --fb-m1: #d4e8f0; --fb-m2: #cde0c9; --fb-m3: #f5c9a6; --fb-m4: #f7cfd8; --fb-m5: #d8cfe8;
}
.fable h2 {
  border-bottom: none;
  color: var(--fb-blue);
  font-variant: small-caps;
  letter-spacing: 0.02em;
  font-size: 1.45rem;
}
.fable h2::before {
  content: ""; display: inline-block; width: 1.5em; height: 0.17em;
  background: var(--fb-orange); margin-right: 0.55em; vertical-align: 0.22em;
}
.fable h3 {
  color: var(--fb-blue); font-variant: small-caps; letter-spacing: 0.02em;
  font-size: 1.05rem; margin-top: 1.6rem;
}
.fable .fb-lede {
  font-style: italic; font-size: 1.03rem; line-height: 1.65;
  border: none; background: none; padding: 0.4rem 0 0;
}
.fable .fb-rule { border: none; border-top: 2px solid var(--fb-orange); margin: 1.3rem 0 0.4rem; }
/* at-a-glance grid */
.fb-glance { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.2rem; margin-top: 0.6rem; }
.fb-glance table { width: 100%; font-size: 0.92rem; }
.fb-glance td { padding: 0.3rem 0; border-bottom: 1px solid var(--global-divider-color); vertical-align: top; }
.fb-glance td:first-child {
  color: var(--fb-faint); font-size: 0.8rem; font-variant: small-caps;
  letter-spacing: 0.03em; width: 7.5rem; padding-right: 0.8rem;
}
/* two-column objective/outcome lists */
.fb-twocol { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.2rem; }
.fb-twocol ul { padding-left: 1.15rem; font-size: 0.93rem; }
.fb-twocol li { padding: 0.18rem 0; }
/* semester timeline bar */
.fb-timeline { display: flex; width: 100%; margin: 0.8rem 0 0.25rem; border-radius: 4px; overflow: hidden; }
.fb-timeline span {
  flex: 1 1 20%; text-align: center; padding: 0.42rem 0;
  font-weight: 700; font-size: 0.85rem; color: var(--fb-blue);
}
.fb-caption { font-size: 0.8rem; color: var(--fb-faint); }
/* semester map: sessions + dates side by side */
.fb-mapwrap { display: grid; grid-template-columns: 3fr 2fr; gap: 1.6rem; margin-top: 1rem; align-items: start; }
.fb-mapwrap table { width: 100%; font-size: 0.86rem; border-collapse: collapse; }
.fb-mapwrap th {
  text-align: left; padding: 0.35rem 0.5rem; color: var(--fb-blue);
  border-top: 2px solid var(--fb-blue); border-bottom: 1px solid var(--global-divider-color);
  font-variant: small-caps; letter-spacing: 0.02em;
}
.fb-mapwrap td { padding: 0.3rem 0.5rem; border-bottom: 1px solid var(--global-divider-color); }
.fb-chip { display: inline-block; width: 0.7em; height: 0.7em; border-radius: 2px; margin-right: 0.4em; }
/* module blocks */
.fb-mod { margin-top: 2rem; scroll-margin-top: 7.5rem; }
.fb-modstrip {
  display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap;
  gap: 0.5rem; padding: 0.45rem 0.85rem; border-radius: 4px;
}
.fb-modstrip b { color: var(--fb-blue); }
.fb-modstrip .fb-meta { font-size: 0.8rem; color: var(--global-text-color); }
.fb-q { font-style: italic; color: var(--fb-blue); margin: 0.65rem 0 0.35rem; font-size: 1.02rem; }
.fb-desc { font-size: 0.93rem; margin: 0 0 0.5rem; }
.fb-reads { font-size: 0.84rem; line-height: 1.55; color: var(--global-text-color); margin: 0.25rem 0 0; }
.fb-rlabel {
  font-variant: small-caps; letter-spacing: 0.04em; color: var(--fb-faint);
  font-weight: 600; margin-right: 0.35em;
}
/* evaluation bar */
.fb-evalbar { display: flex; width: 100%; margin: 0.9rem 0 0.4rem; border-radius: 4px; overflow: hidden; }
.fb-evalbar span {
  text-align: center; padding: 0.4rem 0; font-weight: 700; font-size: 0.82rem; color: #fff;
}
.fb-evalbar .e1 { flex: 0 0 30%; background: #0c3f6a; }
.fb-evalbar .e2 { flex: 0 0 20%; background: #496f8f; }
.fb-evalbar .e3 { flex: 0 0 20%; background: #859fb5; }
.fb-evalbar .e4 { flex: 0 0 20%; background: #b6c5d2; color: var(--fb-blue); }
.fb-evalbar .e5 { flex: 0 0 10%; background: #fbc433; color: var(--fb-blue); }
.fb-evallegend { font-size: 0.83rem; color: var(--global-text-color); }
.fb-evallegend .fb-chip { vertical-align: baseline; }
/* component synopses */
.fb-comp { margin-top: 1rem; }
.fb-comp .fb-head { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem; }
.fb-comp .fb-head b { color: var(--global-text-color); }
.fb-comp .fb-head span { font-size: 0.8rem; color: var(--fb-faint); }
.fb-comp p { font-size: 0.92rem; margin: 0.15rem 0 0; }
/* texts */
.fb-book { margin-top: 1rem; }
.fb-book .fb-head { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 0.4rem; }
.fb-book .fb-head span { font-size: 0.8rem; color: var(--fb-faint); }
.fb-book p { font-size: 0.92rem; margin: 0.15rem 0 0; }
.fb-fine { font-size: 0.83rem; color: var(--fb-faint); margin-top: 0.9rem; }
@media (max-width: 720px) {
  .fb-glance, .fb-twocol, .fb-mapwrap { grid-template-columns: 1fr; }
  .fb-evalbar span { font-size: 0.7rem; }
}
html[data-theme="dark"] .fable { --fb-faint: #9aa0a6; }
html[data-theme="dark"] .fb-modstrip,
html[data-theme="dark"] .fb-timeline span,
html[data-theme="dark"] .fb-chip,
html[data-theme="dark"] .fb-evalbar span { filter: brightness(0.82) saturate(0.85); }
</style>

<div class="macro-outline fable" markdown="1">

<nav class="mc-nav">
  <a href="#course-details">At a Glance</a>
  <a href="#objectives">Objectives</a>
  <a href="#schedule">Semester Map</a>
  <a href="#modules">Modules</a>
  <a href="#grading">Evaluation</a>
  <a href="#textbooks">Texts</a>
  <a href="#course-policies">Policies</a>
  <a href="#materials">Materials</a>
</nav>

<p class="fb-lede">
How do labour-market institutions — minimum wages, working-hours rules, unemployment benefits, active labour market policies, payroll taxes — shape outcomes for workers and firms, and how do we credibly identify their causal effects? Every session runs the same sequence: <strong>a question → a theoretical prediction → an identification strategy.</strong>
</p>

<hr class="fb-rule">

## At a Glance {#course-details}

<div class="fb-glance">
<table><tbody>
<tr><td>Course</td><td>ECON 507 · Advanced Labour Economics</td></tr>
<tr><td>Program</td><td>MSc Economics · FLAME University</td></tr>
<tr><td>Credits</td><td>4-0-0 · 60 hours</td></tr>
<tr><td>Assessment</td><td>CIA 70% · End Term 30%</td></tr>
<tr><td>Prerequisites</td><td>Intermediate Microeconomics, Introduction to Econometrics</td></tr>
</tbody></table>
<table><tbody>
<tr><td>Instructor</td><td>Dr. Ravikiran Naik</td></tr>
<tr><td>Office</td><td>Room 108, Amrita Shergill Building</td></tr>
<tr><td>Email</td><td><a href="mailto:ravikiran.naik@flame.edu.in">ravikiran.naik@flame.edu.in</a></td></tr>
<tr><td>Sessions</td><td>Mon 2:15–4:10 PM · Wed 11:00 AM–12:55 PM</td></tr>
<tr><td>Office hours</td><td><a href="https://calendly.com/ravikiran-naik-flame/meet-dr-ravikiran">By appointment</a></td></tr>
</tbody></table>
</div>

<small>*I reserve the right to make changes to this syllabus, including topics and due dates; changes are announced as early as possible. You are expected to read this outline in full.*</small>

## Objectives & Outcomes {#objectives}

<div class="fb-twocol" markdown="1">
<div markdown="1">
### What this course aims to do

- **Master** core models of labour supply, demand, and equilibrium under competitive and non-competitive conditions, and the role of institutions in imperfect markets.
- **Apply** human capital frameworks to education, training, and wage determination, with emphasis on credibly identifying causal returns to schooling.
- **Analyse** wage and hours regulation — minimum wages, overtime rules, short-time work — using theory and evidence.
- **Evaluate** unemployment insurance, active labour market policies, and payroll taxation, drawing on experimental and quasi-experimental evidence.
- **Critically assess** identification strategies — DiD, IV, RDD — applied to canonical policy questions.
</div>
<div markdown="1">
### What you should be able to do

- Derive labour supply and demand curves, and characterise how institutions alter competitive and monopsonistic equilibria.
- Apply the Mincer equation and identify the causal return to schooling using IV and related strategies.
- Analyse employment and wage effects of minimum wages and hours regulation under competitive and monopsony conditions.
- Evaluate the effects of benefits, ALMPs, and payroll taxes on employment and welfare.
- Appraise DiD, IV, and RDD as applied to canonical labour market policy questions.
</div>
</div>

## Semester Map {#schedule}

<div class="fb-timeline">
  <span style="background:var(--fb-m1);">M1</span>
  <span style="background:var(--fb-m2);">M2</span>
  <span style="background:var(--fb-m3);">M3</span>
  <span style="background:var(--fb-m4);">M4</span>
  <span style="background:var(--fb-m5);">M5</span>
</div>
<p class="fb-caption">Weeks 1–15 · Mon 4 Jan – Wed 21 Apr 2027</p>

<div class="fb-mapwrap">
<table>
  <thead><tr><th>Wk</th><th>Dates</th><th>Module</th></tr></thead>
  <tbody>
    <tr><td>1</td><td>Mon 4 Jan · Wed 6 Jan</td><td><span class="fb-chip" style="background:var(--fb-m1);"></span>M1 Foundations</td></tr>
    <tr><td>2</td><td>Mon 11 Jan · Wed 13 Jan</td><td><span class="fb-chip" style="background:var(--fb-m1);"></span>M1 Foundations</td></tr>
    <tr><td>3</td><td>Mon 18 Jan · Wed 20 Jan</td><td><span class="fb-chip" style="background:var(--fb-m1);"></span>M1 Foundations</td></tr>
    <tr><td>4</td><td>Mon 25 Jan · Wed 27 Jan</td><td><span class="fb-chip" style="background:var(--fb-m2);"></span>M2 Human Capital</td></tr>
    <tr><td>5</td><td>Mon 1 Feb · Wed 3 Feb</td><td><span class="fb-chip" style="background:var(--fb-m2);"></span>M2 Human Capital</td></tr>
    <tr><td>6</td><td>Mon 8 Feb · Wed 10 Feb</td><td><span class="fb-chip" style="background:var(--fb-m2);"></span>M2 Human Capital</td></tr>
    <tr><td>7</td><td>Mon 15 Feb · Wed 17 Feb</td><td><span class="fb-chip" style="background:var(--fb-m3);"></span>M3 Regulation</td></tr>
    <tr><td>8</td><td>Mon 1 Mar · Wed 3 Mar</td><td><span class="fb-chip" style="background:var(--fb-m3);"></span>M3 Regulation</td></tr>
    <tr><td>9</td><td>Mon 8 Mar</td><td><span class="fb-chip" style="background:var(--fb-m3);"></span>M3 Regulation</td></tr>
    <tr><td>10</td><td>Mon 15 Mar · Wed 17 Mar</td><td><span class="fb-chip" style="background:var(--fb-m4);"></span>M4 Unemployment</td></tr>
    <tr><td>11</td><td>Wed 24 Mar</td><td><span class="fb-chip" style="background:var(--fb-m4);"></span>M4 Unemployment</td></tr>
    <tr><td>12</td><td>Mon 29 Mar · Wed 31 Mar</td><td><span class="fb-chip" style="background:var(--fb-m4);"></span>M4 Unemployment</td></tr>
    <tr><td>13</td><td>Mon 5 Apr</td><td><span class="fb-chip" style="background:var(--fb-m5);"></span>M5 Fiscal & Design</td></tr>
    <tr><td>14</td><td>Mon 12 Apr</td><td><span class="fb-chip" style="background:var(--fb-m5);"></span>M5 Fiscal & Design</td></tr>
    <tr><td>15</td><td>Wed 21 Apr</td><td><span class="fb-chip" style="background:var(--fb-m5);"></span>M5 Review & Synthesis</td></tr>
  </tbody>
</table>
<table>
  <thead><tr><th colspan="2">Important dates</th></tr></thead>
  <tbody>
    <tr><td><strong>Week 5</strong></td><td>Quiz 1 (Modules 1–2)</td></tr>
    <tr><td><strong>Week 7</strong></td><td>Podcast Analysis due · Wed 17 Feb</td></tr>
    <tr><td><strong>Week 9</strong></td><td>Quiz 2 (Module 3)</td></tr>
    <tr><td><strong>Week 13</strong></td><td>Quiz 3 (Modules 4–5)</td></tr>
    <tr><td>—</td><td>STATA assignment dates announced on MOODLE</td></tr>
    <tr><td><strong>Exam period</strong></td><td>End Term Examination</td></tr>
  </tbody>
</table>
</div>

## Five Modules, Five Questions {#modules}

Each module is organised around one question, the theory that predicts an answer, and the evidence that tests it. All papers are posted on MOODLE and updated throughout.

<div class="fb-mod">
<div class="fb-modstrip" style="background:var(--fb-m1);"><b>Module 1 · Labour Market Foundations</b><span class="fb-meta">Weeks 1–3 · 12 hours</span></div>
<p class="fb-q">Why do real labour markets depart from the competitive benchmark?</p>
<p class="fb-desc">Labour supply — preferences, budget constraints, and the participation decision; labour demand — production technology and the firm's hiring decision; competitive market equilibrium; the reservation wage and the value of a job; why labour markets depart from the competitive benchmark and what institutions do in response. <em>(Borjas Ch. 1–4; Boeri & van Ours Ch. 1)</em></p>
<p class="fb-reads"><span class="fb-rlabel">Supply</span>Heckman (1974) "Shadow Prices, Market Wages, and Labor Supply" <em>Econometrica</em> · Blundell & MaCurdy (1999) "Labor Supply: A Review of Alternative Approaches" <em>Handbook</em> · Chetty et al. (2013) "Does Indivisible Labor Explain the Difference Between Micro and Macro Elasticities?" <em>NBER Macro Annual</em></p>
<p class="fb-reads"><span class="fb-rlabel">Demand</span>Hamermesh (1986) "The Demand for Labor in the Long Run" <em>Handbook</em> · Lichter, Peichl & Siegloch (2015) "The Own-Wage Elasticity of Labor Demand" <em>JEL</em> · Autor, Levy & Murnane (2003) "The Skill Content of Recent Technological Change" <em>QJE</em></p>
</div>

<div class="fb-mod">
<div class="fb-modstrip" style="background:var(--fb-m2);"><b>Module 2 · Wages and Human Capital</b><span class="fb-meta">Weeks 4–6 · 12 hours</span></div>
<p class="fb-q">Does schooling cause higher earnings — and how would you prove it?</p>
<p class="fb-desc">Human capital theory — schooling, training, and the Mincer earnings equation; the firm's training decision and who pays; returns to education — identification challenges and the instrumental variables approach; skill-biased technological change and the tasks framework; compensating wage differentials and the hedonic wage model. <em>(Boeri & van Ours Ch. 8)</em></p>
<p class="fb-reads"><span class="fb-rlabel">Returns</span>Mincer (1974) <em>Schooling, Experience, and Earnings</em> Ch. 1–2 · Card (1995) "Using Geographic Variation in College Proximity…" <em>NBER WP 4832</em> · Card (1999) "The Causal Effect of Education on Earnings" <em>Handbook</em> · Oreopoulos & Petronijevic (2013) "Making College Worth It" <em>JEP</em></p>
<p class="fb-reads"><span class="fb-rlabel">Inequality</span>Katz & Murphy (1992) "Changes in Relative Wages" <em>QJE</em> · Autor, Katz & Kearney (2008) "Trends in U.S. Wage Inequality" <em>ReStat</em> · Autor (2019) "Work of the Past, Work of the Future" <em>AEA P&P</em> · Rosen (1974) "Hedonic Prices and Implicit Markets" <em>JPE</em> · Viscusi & Aldy (2003) "The Value of a Statistical Life" <em>JRU</em> · Maestas et al. (2023) "The Value of Working Conditions in the United States" <em>AER</em></p>
</div>

<div class="fb-mod">
<div class="fb-modstrip" style="background:var(--fb-m3);"><b>Module 3 · Wage and Hours Regulation</b><span class="fb-meta">Weeks 7–9 · 8 hours</span></div>
<p class="fb-q">Do minimum wages cost jobs?</p>
<p class="fb-desc">Minimum wages — theory under competitive and monopsonistic labour markets, natural experiments, and the employment-effects debate; regulation of working hours — overtime pay, part-time work, and short-time work schemes; institutional interactions and policy design. <em>(Boeri & van Ours Ch. 2, 5; Ch. 3 optional)</em></p>
<p class="fb-reads"><span class="fb-rlabel">Minimum wages</span>Card & Krueger (1994) "Minimum Wages and Employment" <em>AER</em> · Neumark & Wascher (2007) "Minimum Wages and Employment" <em>Foundations & Trends in Microeconomics</em> · Cengiz et al. (2019) "The Effect of Minimum Wages on Low-Wage Jobs" <em>QJE</em></p>
<p class="fb-reads"><span class="fb-rlabel">Hours</span>Pencavel (2015) "The Productivity of Working Hours" <em>EJ</em> · Mas & Pallais (2017) "Valuing Alternative Work Arrangements" <em>AER</em></p>
<p class="fb-reads"><span class="fb-rlabel">Unions (opt.)</span>Freeman & Medoff (1984) <em>What Do Unions Do?</em> Ch. 1, 3 · Card (1996) "The Effect of Unions on the Structure of Wages" <em>Econometrica</em> · Farber et al. (2021) "Unions and Inequality Over the Twentieth Century" <em>QJE</em></p>
</div>

<div class="fb-mod">
<div class="fb-modstrip" style="background:var(--fb-m4);"><b>Module 4 · Unemployment and Active Labour Market Policy</b><span class="fb-meta">Weeks 10–12 · 8 hours</span></div>
<p class="fb-q">Does unemployment insurance lengthen unemployment — and is that bad?</p>
<p class="fb-desc">Unemployment benefits — moral hazard versus liquidity effects, reservation wages, and spell duration; active labour market policies — job search assistance, training programmes, and the experimental evidence on what works; evaluation challenges and identification strategies for programme effects. <em>(Boeri & van Ours Ch. 11, 12; Ch. 10 optional)</em></p>
<p class="fb-reads"><span class="fb-rlabel">Search & UI</span>Diamond (1982) "Wage Determination and Efficiency in Search Equilibrium" <em>ReStud</em> · Mortensen (1986) "Job Search and Labor Market Analysis" <em>Handbook</em> · Rogerson, Shimer & Wright (2005) "Search-Theoretic Models of the Labor Market" <em>JEL</em> · Mueller, Spinnewijn & Topa (2021) "Job Seekers' Perceptions and Employment Prospects" <em>AER</em> · Moffitt (1985) "Unemployment Insurance and the Distribution of Unemployment Spells" <em>JoE</em> · Krueger & Meyer (2002) "Labor Supply Effects of Social Insurance" <em>Handbook of Public Economics</em> · Chetty (2008) "Moral Hazard Versus Liquidity and Optimal Unemployment Insurance" <em>JPE</em></p>
<p class="fb-reads"><span class="fb-rlabel">ALMP</span>LaLonde (1986) "Evaluating the Econometric Evaluations of Training Programs" <em>AER</em> · Card, Kluve & Weber (2018) "What Works? A Meta Analysis of Recent Active Labor Market Program Evaluations" <em>JPE</em></p>
</div>

<div class="fb-mod">
<div class="fb-modstrip" style="background:var(--fb-m5);"><b>Module 5 · Fiscal Levers and Research Design</b><span class="fb-meta">Weeks 13–15 · 10 hours</span></div>
<p class="fb-q">Who actually pays payroll taxes — and how do we know?</p>
<p class="fb-desc">Payroll taxes — incidence, wedge effects, and in-work benefits; synthesis of research design methods — difference-in-differences, instrumental variables, and regression discontinuity — and their application to the institutions studied in this course. <em>(Boeri & van Ours Ch. 13 + Applied)</em></p>
<p class="fb-reads"><span class="fb-rlabel">Core</span>Gruber (1997) "The Incidence of Payroll Taxation: Evidence from Chile" <em>JOLE</em> · Angrist & Pischke (2010) "The Credibility Revolution in Empirical Economics" <em>JEP</em> · Bertrand, Duflo & Mullainathan (2004) "How Much Should We Trust Differences-in-Differences Estimates?" <em>QJE</em> · Imbens & Lemieux (2008) "Regression Discontinuity Designs: A Guide to Practice" <em>Journal of Econometrics</em></p>
</div>

## Evaluation {#grading}

This is a demanding course, and the grading rewards genuine understanding. To keep standards comparable, I reserve the right to adjust marks upwards to standardise the median score — marks are never adjusted down.

<div class="fb-evalbar">
  <span class="e1">30%</span><span class="e2">20%</span><span class="e3">20%</span><span class="e4">20%</span><span class="e5">10%</span>
</div>
<p class="fb-evallegend">
<span class="fb-chip" style="background:#0c3f6a;"></span>End Term Exam ·
<span class="fb-chip" style="background:#496f8f;"></span>Quizzes (best 2 of 3) ·
<span class="fb-chip" style="background:#859fb5;"></span>Podcast Analysis ·
<span class="fb-chip" style="background:#b6c5d2;"></span>STATA Data Analysis (×2) ·
<span class="fb-chip" style="background:#fbc433;"></span>Participation
</p>

<div class="fb-comp">
<div class="fb-head"><b>End Term Examination · 30%</b><span>exam period · closed book</span></div>
<p>Comprehensive, with emphasis on Modules 3–5: essay questions, analytical problems, and short answers. Governed solely by the Office of Examination's regulations.</p>
</div>
<div class="fb-comp">
<div class="fb-head"><b>Quizzes · 20% (best 2 of 3)</b><span>Weeks 5, 9, 13 · in class · closed book</span></div>
<p>Each quiz covers material since the previous one. No make-ups; with a valid documented reason given in advance, that quiz is treated as the dropped score.</p>
</div>
<div class="fb-comp">
<div class="fb-head"><b>Podcast Analysis · 20%</b><span>due Wed 17 Feb · groups of three</span></div>
<p>An analytical essay on one episode of <em>The Mixtape with Scott</em>, integrating the guest's work with course theory — summary, specific focus, analysis, integration with course content, and personal insight. Minimum 2 pages, double-spaced; full specification and episode list on MOODLE.</p>
</div>
<div class="fb-comp">
<div class="fb-head"><b>STATA Data Analysis · 20%</b><span>two assignments · groups of three</span></div>
<p>Pre-cleaned microdata tied to class topics, statistical tasks in Stata, and 3–4 discussion questions requiring written economic reasoning about your own output: what the coefficient means, how it changes if the identifying assumption fails, and what a robustness check would look like.</p>
</div>
<div class="fb-comp">
<div class="fb-head"><b>Class Participation · 10%</b><span>ongoing</span></div>
<p>Graded on thoughtful engagement in paper discussions — not on volume or on being right. The goal is to think out loud together.</p>
</div>

<div class="mc-grade-wrap" style="margin-top:1.4rem;">
  <div class="mc-bench">
    <strong>Grading Scale</strong>
    <div class="gs-list">
      <div class="gs-row"><span class="gs-grade">O</span><div class="gs-track"><div class="gs-fill" style="width:85%;background:#b7ddd0;">85+</div></div></div>
      <div class="gs-row"><span class="gs-grade">A+</span><div class="gs-track"><div class="gs-fill" style="width:75%;background:#cde0c9;">75+</div></div></div>
      <div class="gs-row"><span class="gs-grade">A</span><div class="gs-track"><div class="gs-fill" style="width:65%;background:#f7e3a1;">65+</div></div></div>
      <div class="gs-row"><span class="gs-grade">B+</span><div class="gs-track"><div class="gs-fill" style="width:55%;background:#f5c9a6;">55+</div></div></div>
      <div class="gs-row"><span class="gs-grade">P</span><div class="gs-track"><div class="gs-fill" style="width:40%;background:#eeb4c8;">40+</div></div></div>
    </div>
  </div>
</div>

<p class="fb-fine"><strong>Formative coursework</strong> — non-graded in-class questions and discussion exercises monitor learning and feed back into teaching. <strong>Late work:</strong> deadlines are firm — late Podcast and STATA submissions lose 10% of the component's marks per day and are not accepted more than three days after the deadline, except with a documented, valid reason discussed in advance. Grades follow the stated rubric — not attendance, appearance, gender, or ethnicity; low grades do not imply rejection of the student, and hard work does not guarantee high marks.</p>

## Texts & Workload {#textbooks}

<div class="fb-book">
<div class="fb-head"><b>Boeri & van Ours — <em>The Economics of Imperfect Labor Markets</em>, 2nd ed., Princeton University Press</b><span>required · Modules 2–5</span></div>
<p>The primary text. Organised institution by institution — each chapter moves from cross-country evidence, to theory, to empirical identification, to policy. Well suited to a course whose central question is always: what does this institution do, and how do we know?</p>
</div>
<div class="fb-book">
<div class="fb-head"><b>Borjas — <em>Labor Economics</em>, 8th ed., McGraw-Hill</b><span>companion · Module 1</span></div>
<p>Establishes the competitive benchmark — labour supply, demand, and equilibrium — and the theoretical vocabulary that Boeri & van Ours then extends and challenges.</p>
</div>
<div class="fb-book">
<div class="fb-head"><b>Acemoglu & Autor — <em>Lectures in Labor Economics</em>, MIT</b><span>reference · <a href="https://economics.mit.edu/sites/default/files/inline-files/Lectures%20in%20Labor%20Economics.pdf" target="_blank" rel="noopener">free PDF ↗</a></span></div>
<p>Graduate-level notes on human capital, wage inequality, and the tasks framework, for students who want a more formal treatment of Module 2.</p>
</div>

Expect **60–80 pages of reading per week** — a textbook chapter plus two or three assigned papers, posted on MOODLE. You are responsible for **all assigned content, even if not covered explicitly in class**. Classes strictly follow this outline, though I may occasionally deviate within a broader topic where you would benefit. Lecture slides are shared after each module is completed; they indicate what a session broadly covers and are no substitute for attending and reading.

## Ground Rules {#course-policies}

### Participation

Attending lectures, engaging actively in discussions, and completing the assigned readings before class are expected. I will often ask questions and call on people; it is completely fine not to know an answer immediately — the goal is to think out loud together. If a classmate or I have the floor, please be attentive and avoid side conversations. Be kind and respectful when addressing others.

### Electronics & Recording

Laptops and tablets are **prohibited during class sessions**. Audio and video recording in class, during examinations, and in office hours is **strictly prohibited** without explicit written permission — this covers phones, smart glasses, smartwatches, and any wearable capable of capturing audio or video. Violations are referred to the University's Disciplinary Committee. Students with documented disabilities who require device accommodations should contact me with professional documentation; approved accommodations are limited strictly to academic use.

### Use of Generative AI

This is a **no-AI class for all graded work**. Generative-AI tools may not produce any part of your submitted work; doing so is an academic-integrity violation. That said, you are **encouraged to use AI tools — Claude, ChatGPT, Gemini, NotebookLM — for your own learning**: to explain difficult concepts, test your understanding, or explore ideas outside assessed work. They make confident mistakes, so verifying anything they tell you is your own responsibility — treat AI output as a starting point to check against the textbook and papers, never as an authoritative source.

### Communication & Email

Before sending me a message, ask yourself: *can I find this myself — in the syllabus, on MOODLE, or by asking a classmate?* If yes, find it yourself first; this builds the professional instincts you will need from day one of your career. **What belongs in an email:** substantive questions you have genuinely thought through but cannot resolve alone, or personal concerns — these I welcome. **What does not:** deadline reminders, grade percentages, anything answerable in thirty seconds from this page or MOODLE. Include **"ECON 507 Advanced Labour Economics"** in the subject line; I reply within 24 hours on working days — if you have not heard back, resend or remind me in class. For logistical questions that may help others, use the **MOODLE forum**.

## Institutional Policies {#institutional}

*These policies reflect current FLAME University regulations and may be updated as institutional guidelines evolve. Students are responsible for the most current version via the [FLAME University Handbook](https://drive.google.com/file/d/1f7dzW6cfqjJFq1Yx-A9Q4LIbB-HZ7e29/view).*

### Attendance

A **minimum of 75% attendance** is required for End Term eligibility, per FLAME University policy. Attendance is based solely on **physical presence**; there is no make-up attendance through extra work — the 25% leeway is specifically designed to cover all medical and personal contingencies. Approved exemptions (if any) are handled administratively — the actual attendance record is never adjusted. In a **prolonged medical emergency** (more than one week), inform me immediately — not after grades are released. You are responsible for catching up on all missed coursework.

### Academic Honesty

All work you submit must be your own. Plagiarism, collusion, fabrication of results, and contract cheating are serious violations handled under FLAME University's academic-integrity regulations. Whenever you draw on a source — a textbook, article, dataset, or website — cite it clearly and consistently; if unsure what needs a citation, ask before submitting. Violations carry an **automatic deduction of 5 points**; more severe infractions incur a straight 0 on the component. Claiming ignorance of these rules is not an acceptable defence.

### Classroom Conduct

Arrive on time, engage respectfully, and keep phones silenced and out of sight. Persistent disruption after a reminder may carry a small grade penalty. Standards of conduct are governed by the [FLAME University Handbook (pp. 28–29)](https://drive.google.com/file/d/1f7dzW6cfqjJFq1Yx-A9Q4LIbB-HZ7e29/view), which takes precedence over anything summarised here; a faculty member may ask a student to leave for indiscipline.

### Accessibility & Accommodations

I am committed to an inclusive classroom. Students with a disability or any condition affecting participation or assessment are entitled to **reasonable accommodations**. Contact the relevant FLAME student-support office and me, in confidence, as early in the semester as possible. All requests are treated confidentially.

### Student Wellbeing & Support

**Your wellbeing matters more than any single grade.** If personal, health, or financial difficulties are affecting your studies, please reach out — to me, or to FLAME University's counselling and student-support services. Seeking help early makes a difference, and doing so will never count against you.

## Course Materials {#materials}

Slides and reading packets are posted on MOODLE after each module. The table below mirrors what is available here as materials become ready.

<table class="mc-sched mc-matrix">
  <thead>
    <tr><th>Module</th><th>Slides</th><th>Reading Packet</th><th>Problems</th></tr>
  </thead>
  <tbody>
    <tr>
      <td class="mod-cell" style="--mc-c:#d4e8f0;"><span class="mod-no">M1</span><span class="mod-name">Labour Market Foundations</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
    </tr>
    <tr>
      <td class="mod-cell" style="--mc-c:#cde0c9;"><span class="mod-no">M2</span><span class="mod-name">Wages and Human Capital</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
    </tr>
    <tr>
      <td class="mod-cell" style="--mc-c:#f5c9a6;"><span class="mod-no">M3</span><span class="mod-name">Wage and Hours Regulation</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
    </tr>
    <tr>
      <td class="mod-cell" style="--mc-c:#f7cfd8;"><span class="mod-no">M4</span><span class="mod-name">Unemployment and Active Policy</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
    </tr>
    <tr>
      <td class="mod-cell" style="--mc-c:#d8cfe8;"><span class="mod-no">M5</span><span class="mod-name">Fiscal Levers and Research Design</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
      <td><span class="na">&times;</span></td>
    </tr>
  </tbody>
</table>

<small>Slides indicate what a session broadly covers; they are not a substitute for attending and reading the assigned papers. Reading packets are distributed on MOODLE at the start of each module.</small>

<blockquote style="max-width:640px;margin:3rem auto 0;padding:0.25rem 0 0.25rem 1.25rem;border-left:3px solid var(--fb-orange);font-size:1.05rem;line-height:1.7;">
  <p style="margin:0 0 0.5rem;">The best way to do research is to ask a question you care about and then find the best data to answer it.</p>
  <span style="display:block;font-size:0.9rem;color:var(--fb-blue);">&mdash; David Card</span>
</blockquote>

</div>

<script>
(function () {
  var nav = document.querySelector('.mc-nav');
  if (!nav || !('IntersectionObserver' in window)) return;
  var links = Array.prototype.slice.call(nav.querySelectorAll('a'));
  var map = {};
  var targets = links.map(function (a) {
    var href = a.getAttribute('href') || '';
    if (href.charAt(0) !== '#') return null;
    var el = document.getElementById(href.slice(1));
    if (el) map[el.id] = a;
    return el;
  }).filter(Boolean);
  if (!targets.length) return;
  var obs = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var a = map[e.target.id];
      if (!a) return;
      links.forEach(function (l) { l.classList.remove('active'); l.removeAttribute('aria-current'); });
      a.classList.add('active');
      a.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });
  targets.forEach(function (t) { obs.observe(t); });
})();
</script>
