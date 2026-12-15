/* SPS & HDT guide: the Case Room. An evidence wall of every framework joined by red string in session order,
   a case file per framework, the exam method, and the "Rank the rival rooms" subject switcher. */
(function () {
  const D = window.SPS, FW = D.frameworks, byId = Object.fromEntries(FW.map(f => [f.id, f]));
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const main = $('#main');
  const tilt = i => (((i * 37) % 7) - 3) * 0.55;
  const mod = id => D.modules.find(m => m.id === id);

  /* ---------- the wall ---------- */
  function card(f, i) {
    return `<a class="ic" href="#/f/${f.id}" data-id="${f.id}" style="--r:${tilt(i)}deg"><i class="pin" aria-hidden="true"></i><span class="ic-s">S${f.s}</span><b>${esc(f.short)}</b><span class="ic-q">${esc(f.q)}</span></a>`;
  }
  function wall() {
    let i = 0;
    const cols = D.modules.map(m => {
      const fs = FW.filter(f => f.m === m.id);
      const body = fs.length ? fs.map(f => card(f, i++)).join('')
        : `<a class="ic ic-last" href="#/method" data-id="m4" style="--r:${tilt(i++)}deg"><i class="pin" aria-hidden="true"></i><span class="ic-s">S15–16</span><b>The unseen case</b><span class="ic-q">A fresh case, groups of six. Run the whole pipeline, then pitch it answer first.</span></a>`;
      return `<section class="col" aria-label="${esc(m.n)}: ${esc(m.t)}"><header class="tab"><span>${esc(m.n)} · ${esc(m.s)}</span><b>${esc(m.t)}</b><em>${esc(m.q)}</em></header><div class="cards">${body}</div></section>`;
    }).join('');
    main.innerHTML = `
      <section class="hero">
        <div class="hero-l"><p class="kick">${esc(D.course.credits)} · ${esc(D.course.faculty)}</p>
          <h1>Every problem is a case.</h1>
          <p class="lede">${esc(D.course.line)} Follow the red string: it runs through all 17 frameworks in the order the course teaches them.</p>
          <div class="loop" aria-label="The abduction loop">${['Notice', 'Explain', 'Predict', 'Test', 'Rank'].map((s, k) => `<span style="--d:${k}">${s}</span>`).join('<i aria-hidden="true">→</i>')}</div></div>
        <aside class="receipt" aria-label="How the course is graded"><h2>Evidence on file</h2>${D.course.grading.map(g => `<div class="rc"><b>${g[1]}%</b><span><strong>${esc(g[0])}</strong>${esc(g[2])}</span></div>`).join('')}<p class="note">The end-term is a case: frameworks, root cause, risks and alternatives, then an answer-first recommendation.</p></aside>
      </section>
      <section class="board" aria-label="The evidence wall"><svg class="string" aria-hidden="true"><path/></svg>${cols}</section>`;
    const first = !wallSeen; wallSeen = true;
    requestAnimationFrame(() => drawString(first));
  }
  let animUntil = 0, wallSeen = false;
  function drawString(animate) {
    const board = $('.board'); if (!board) return;
    const svg = $('.string', board), path = $('path', svg), b = board.getBoundingClientRect();
    svg.setAttribute('viewBox', `0 0 ${b.width} ${b.height}`);
    const pts = $$('.ic .pin', board).map(p => { const r = p.getBoundingClientRect(); return [r.left + r.width / 2 - b.left, r.top + r.height / 2 - b.top]; });
    if (pts.length < 2) return;
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let k = 1; k < pts.length; k++) {
      const [x0, y0] = pts[k - 1], [x1, y1] = pts[k], sag = 18 + Math.hypot(x1 - x0, y1 - y0) * 0.12;
      d += ` Q${((x0 + x1) / 2).toFixed(1)} ${(Math.max(y0, y1) + sag).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`;
    }
    path.setAttribute('d', d);
    const L = path.getTotalLength();
    if (!animate && Date.now() < animUntil) { path.style.strokeDasharray = L + ' ' + L; return; }
    path.style.strokeDasharray = L + ' ' + L; path.style.transition = 'none';
    if (animate && !RM()) { animUntil = Date.now() + 2500; path.style.strokeDashoffset = L; path.getBoundingClientRect(); path.style.transition = 'stroke-dashoffset 2.4s cubic-bezier(.45,0,.25,1)'; path.style.strokeDashoffset = 0; }
    else path.style.strokeDashoffset = 0;
  }
  let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => drawString(false), 120); });

  /* ---------- a case file ---------- */
  function file(id) {
    const f = byId[id]; if (!f) return wall();
    const i = FW.indexOf(f), prev = FW[i - 1], next = FW[i + 1], m = mod(f.m);
    main.innerHTML = `
      <article class="folder">
        <div class="f-tab"><span>Case file ${String(i + 1).padStart(2, '0')} / ${FW.length}</span><span>Session ${f.s} · ${esc(m.t)}</span></div>
        <div class="f-sheet">
          <header class="f-head"><p class="kick">${esc(m.n)}</p><h1>${esc(f.n)}</h1><p class="f-q">${esc(f.q)}</p><p class="f-one">${esc(f.one)}</p></header>
          <section class="f-sec"><h2>How it works</h2><ol class="steps">${f.steps.map(s => `<li><b>${esc(s[0])}</b><span>${esc(s[1])}</span></li>`).join('')}</ol></section>
          <section class="f-sec two"><div class="qb good"><h3>Holds up</h3><ul>${f.good.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="qb weak"><h3>Falls apart</h3><ul>${f.weak.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></section>
          <section class="f-sec"><h2>Worked in class</h2><div class="exhibit"><span class="ex-l">Exhibit</span><h3>${esc(f.ex.t)}</h3>${f.ex.b.map(x => `<p>${esc(x)}</p>`).join('')}</div></section>
          <section class="f-sec two"><div class="memo exam"><h3>Exam move</h3><p>${esc(f.exam)}</p></div><div class="memo trap"><h3>Watch for</h3><p>${esc(f.trap)}</p></div></section>
          <nav class="f-nav" aria-label="Follow the string">${prev ? `<a href="#/f/${prev.id}"><small>← Back along the string</small>${esc(prev.n)}</a>` : '<a href="#/"><small>← Back to</small>The wall</a>'}${next ? `<a class="nx" href="#/f/${next.id}"><small>Follow the string →</small>${esc(next.n)}</a>` : '<a class="nx" href="#/method"><small>Follow the string →</small>The unseen case</a>'}</nav>
        </div>
      </article>`;
  }

  /* ---------- the cabinet ---------- */
  function files() {
    main.innerHTML = `<section class="page"><p class="kick">Case files</p><h1>Four drawers, seventeen files.</h1><p class="lede">What each module should let you do, and the file for every framework in it.</p>
      ${D.modules.map(m => { const fs = FW.filter(f => f.m === m.id); return `<section class="drawer"><header><span>${esc(m.n)} · ${esc(m.s)}</span><h2>${esc(m.t)}</h2><em>${esc(m.q)}</em></header><ul class="learn">${m.learn.map(x => `<li>${esc(x)}</li>`).join('')}</ul>${fs.length ? `<div class="labels">${fs.map(f => `<a href="#/f/${f.id}"><span>S${f.s}</span>${esc(f.n)}</a>`).join('')}</div>` : `<div class="labels"><a href="#/method"><span>S15–16</span>The exam method</a></div>`}</section>`; }).join('')}</section>`;
  }

  /* ---------- the exam method ---------- */
  function method() {
    main.innerHTML = `<section class="page"><p class="kick">The unseen case · group pitch and end-term</p><h1>Run the whole pipeline, then answer first.</h1>
      <p class="lede">Sessions 15–16 hand you a case you have never seen. The end-term does the same in writing. Work the five stages left to right, then present them top-down.</p>
      <ol class="pipe">${D.pipeline.map((p, k) => `<li style="--d:${k}"><span class="pn">${k + 1}</span><b>${esc(p.k)}</b><p>${esc(p.t)}</p><div>${p.f.map(id => `<a href="#/f/${id}">${esc(byId[id].short)}</a>`).join('')}</div></li>`).join('')}</ol>
      <section class="skeleton"><h2>An answer skeleton for a case question</h2><ol>
        <li><b>Answer first (SCQA).</b> Situation, Complication, Question, then your recommendation in one sentence under 30 words.</li>
        <li><b>The best explanation.</b> The surprise in one line, three rival explanations, the kill test for each, the winner and the runner-up.</li>
        <li><b>The real problem.</b> A problem statement from the canvas: who, when, the root problem, its cost, and why current workarounds fail.</li>
        <li><b>Structure and root cause.</b> A MECE issue tree, the Pareto few worth chasing, and a 5 Whys chain marked fact, interpretation or guess.</li>
        <li><b>Will it work?</b> A Theory of Change with the weakest link circled, the top three pre-mortem risks with owners, and the OODA decision rule.</li>
        <li><b>Close by audience.</b> Three non-overlapping reasons with evidence, tailored to who must act.</li></ol>
        <p class="note">Graded on: applying the right frameworks, finding likely root causes, weighing risks and alternatives, and justifying an answer-first recommendation.</p></section></section>`;
  }

  /* ---------- router ---------- */
  function route() {
    const h = location.hash.replace(/^#\/?/, ''), [a, b] = h.split('/');
    const S = window.SPS_STUDY;
    const tab = a === 'files' || a === 'f' ? 'files' : a === 'method' ? 'method' : a === 'topics' || a === 't' ? 'topics' : a === 'cases' || a === 'c' ? 'cases' : a === 'sheet' ? 'sheet' : a === 'howto' ? 'howto' : 'wall';
    $$('.tabs a').forEach(x => x.toggleAttribute('aria-current', x.dataset.tab === tab));
    if (S) S.stop();
    if (window.SPS_HOWTO_VIEW) SPS_HOWTO_VIEW.stop();
    if (a === 'f') { file(b); S && S.decorateFile(b); } else if (a === 'files') files(); else if (a === 'method') { method(); S && S.examBrief(); }
    else if (S && a === 'topics') S.topics(); else if (S && a === 't') S.topic(b);
    else if (S && a === 'cases') S.cases(); else if (S && a === 'c') S.kase(b);
    else if (S && a === 'sheet') S.sheet(); else if (a === 'howto' && window.SPS_HOWTO_VIEW) SPS_HOWTO_VIEW.view(); else wall();
    const T = { t: window.SPS_TOPICS, c: window.SPS_CASES }[a], hit = T && T.find(x => x.id === b);
    document.title = (a === 'f' && byId[b] ? byId[b].n + ' · ' : hit ? hit.title + ' · ' : '') + 'SPS & HDT · The Case Room';
    scrollTo(0, 0); main.focus({ preventScroll: true });
  }
  addEventListener('hashchange', e => (window.SPSNav ? window.SPSNav.go(route, e) : route()));

  /* ---------- Rank the rival rooms: subject switcher ---------- */
  const ROOMS = [
    { go: '../#oscm', n: 'OSCM', t: 'It is a flow problem', w: 'Find the bottleneck, size the stock, calm the bullwhip.' },
    { go: '../hbcv/', n: 'HBCV', t: 'It is a value problem', w: 'Growth only counts when returns beat the cost of capital.' },
    { go: '../semiotics/', n: 'Semiotics', t: 'It is a meaning problem', w: 'What the ad, the label or the billboard quietly says.' },
    { go: '../cbmd/', n: 'CBMD', t: 'It is a shopper problem', w: 'Why people choose what they choose.' },
    { go: '../#scsd', n: 'SCSD', t: 'It is a story problem', w: 'The finding is right, but nobody acts until the chart is clear.' }
  ];
  function rank() {
    if ($('.rk-wrap')) return;
    const w = document.createElement('div'); w.className = 'rk-wrap';
    w.innerHTML = `<div class="rk" role="dialog" aria-modal="true" aria-label="Switch subject: rank the rival rooms" tabindex="-1"><button class="rk-x" type="button" aria-label="Close">×</button>
      <p class="kick">Switch subject</p><h2>Rank the rival rooms</h2><p class="rk-s">The surprise: you have one free hour before the exam. Five rooms each claim to explain your next move. Rank one best available and the string pulls you there.</p>
      <svg class="rk-str" aria-hidden="true"><path/></svg><i class="rk-pin" aria-hidden="true"></i>
      <div class="rk-grid">${ROOMS.map((r, k) => `<article class="rk-c" data-k="${k}" style="--r:${tilt(k + 3)}deg"><i class="pin" aria-hidden="true"></i><small>Explanation ${'ABCDE'[k]} · ${esc(r.n)}</small><h3>${esc(r.t)}</h3><p>${esc(r.w)}</p><button type="button">Rank best available</button><span class="stamp" aria-hidden="true">Best available</span></article>`).join('')}</div>
      <button type="button" class="rk-stay">Stay on this case</button></div>`;
    document.body.appendChild(w);
    const close = () => { w.remove(); document.removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); $('.rk-x', w).onclick = close; $('.rk-stay', w).onclick = close; w.onclick = e => { if (e.target === w) close(); };
    let busy = false;
    $$('.rk-c', w).forEach(c => $('button', c).onclick = () => {
      if (busy) return; busy = true; const r = ROOMS[+c.dataset.k], go = () => { location.href = r.go; };
      if (RM()) return go();
      c.classList.add('best'); $$('.rk-c', w).forEach(x => x !== c && x.classList.add('out'));
      const box = $('.rk', w), bb = box.getBoundingClientRect(), a = $('.rk-pin', w).getBoundingClientRect(), p = $('.pin', c).getBoundingClientRect();
      const x0 = a.left + a.width / 2 - bb.left, y0 = a.top + a.height / 2 - bb.top, x1 = p.left + p.width / 2 - bb.left, y1 = p.top + p.height / 2 - bb.top;
      const svg = $('.rk-str', w), path = $('path', svg); svg.setAttribute('viewBox', `0 0 ${bb.width} ${bb.height}`);
      path.setAttribute('d', `M${x0} ${y0} Q${(x0 + x1) / 2} ${Math.max(y0, y1) + 40} ${x1} ${y1}`);
      const L = path.getTotalLength(); path.style.strokeDasharray = L; path.style.strokeDashoffset = L; path.getBoundingClientRect();
      path.style.transition = 'stroke-dashoffset .6s ease-out'; path.style.strokeDashoffset = 0;
      setTimeout(() => box.classList.add('pull'), 700); setTimeout(go, 1150);
    });
    $('.rk', w).focus({ preventScroll: true });
  }
  $('.swb').onclick = rank;
  window.SPS_SWITCH = rank;

  /* ---------- daylight / night shift ---------- */
  const thm = $('.thm');
  const setT = day => { if (day) document.documentElement.dataset.theme = 'day'; else delete document.documentElement.dataset.theme; thm.textContent = day ? '☾' : '☀'; thm.setAttribute('aria-label', day ? 'Switch to night shift' : 'Switch to daylight'); thm.title = day ? 'Theme: Daylight' : 'Theme: Night shift'; };
  setT(document.documentElement.dataset.theme === 'day');
  thm.onclick = () => { const day = document.documentElement.dataset.theme !== 'day'; setT(day); try { localStorage.setItem('sps-mode', day ? 'day' : 'night'); } catch (_) { } requestAnimationFrame(() => drawString(false)); };

  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => drawString(false));
  route();
})();
