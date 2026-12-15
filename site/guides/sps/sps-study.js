/* SPS & HDT study layer: the ten priority Topics (narrated read-along), the Cases desk with worked solutions,
   framework ↔ case links, the exam brief and the four-sheet cheat sheet. Views are called from route() in sps.js. */
(function () {
  const D = window.SPS, FW = D.frameworks, byF = Object.fromEntries(FW.map(f => [f.id, f]));
  const TP = window.SPS_TOPICS || [], CS = window.SPS_CASES || [], SH = window.SPS_SHEET || null;
  const byT = Object.fromEntries(TP.map(t => [t.id, t])), byC = Object.fromEntries(CS.map(c => [c.id, c]));
  const AUD = window.SPS_AUDIO || {};
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const main = () => $('#main');

  /* ---------- inline markup and blocks ---------- */
  function inl(s) {
    return esc(s)
      .replace(/\[\[([ftc]):([a-z0-9-]+)\|([^\]]+)\]\]/g, (m, k, id, t) => `<a class="lk lk-${k}" href="#/${k}/${id}">${t}</a>`)
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\*([^*]+)\*/g, '<i>$1</i>');
  }
  function tree(n, top) {
    const kids = n.k && n.k.length ? `<ul>${n.k.map(c => `<li>${tree(c)}</li>`).join('')}</ul>` : '';
    const node = `<span class="tn">${inl(n.t)}</span>${kids}`;
    return top ? `<div class="tree"><ul><li>${node}</li></ul></div>` : node;
  }
  function blocks(list, opt = {}) {
    let i = 0;
    return list.map(b => {
      const at = opt.idx ? ` data-b="${i++}"` : '';
      if (b.h) return `<h2 class="bh"${at}>${inl(b.h)}</h2>`;
      if (b.p) return `<p class="bp"${at}>${inl(b.p)}</p>`;
      if (b.ul) return `<ul class="bl"${at}>${b.ul.map(x => `<li>${inl(x)}</li>`).join('')}</ul>`;
      if (b.ol) return `<ol class="bl"${at}>${b.ol.map(x => `<li>${inl(x)}</li>`).join('')}</ol>`;
      if (b.table) return `<div class="tw"${at}><table class="bt"><thead><tr>${b.table.head.map(h => `<th>${inl(h)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${inl(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      if (b.tree) return `<div${at}>${tree(b.tree, true)}</div>`;
      if (b.box) {
        const lab = { exam: 'Exam move', trap: 'Watch for', eg: 'Worked example', note: 'Note' }[b.box];
        return `<aside class="bx bx-${b.box}"${at}><span class="bx-l">${esc(b.t || lab)}</span>${b.p ? `<p>${inl(b.p)}</p>` : ''}${b.ul ? `<ul>${b.ul.map(x => `<li>${inl(x)}</li>`).join('')}</ul>` : ''}</aside>`;
      }
      return '';
    }).join('');
  }
  const chipF = id => byF[id] ? `<a class="chip chip-f" href="#/f/${id}">${esc(byF[id].short)}</a>` : '';
  const chipC = id => byC[id] ? `<a class="chip chip-c" href="#/c/${id}"><small>S${byC[id].s}</small>${esc(byC[id].title)}</a>` : '';
  const chipT = id => byT[id] ? `<a class="chip chip-t" href="#/t/${id}"><small>${byT[id].n}</small>${esc(byT[id].title)}</a>` : '';

  /* framework → cases and topics (computed both ways so the links always agree) */
  const casesForF = id => CS.filter(c => c.fw.includes(id)).map(c => c.id);
  const topicForF = id => TP.find(t => t.fw.includes(id));
  const casesForT = t => [...new Set([...(t.cases || []), ...CS.filter(c => (c.tp || []).includes(t.id)).map(c => c.id)])];

  /* ---------- Topics ---------- */
  function topics() {
    main().innerHTML = `<section class="page"><p class="kick">The ten that matter · end-term 16 December</p><h1>Ten topics, in plain words.</h1>
      <p class="lede">The priority list for the paper, explained the way you would explain it to a friend the night before, with the class example, the exam layout and the traps. Each one is narrated: press play and read along.</p>
      <div class="tgrid">${TP.map(t => `<a class="tcard" href="#/t/${t.id}"><span class="tno">${String(t.n).padStart(2, '0')}</span><span class="ts">${esc(t.s)}${AUD[t.id] ? ' · <i class="nar">narrated</i>' : ''}</span><b>${esc(t.title)}</b><span class="th">${esc(t.hook)}</span></a>`).join('')}</div></section>`;
  }
  function topic(id) {
    const t = byT[id]; if (!t) return topics();
    const i = TP.indexOf(t), prev = TP[i - 1], next = TP[i + 1], cs = casesForT(t);
    main().innerHTML = `<article class="folder lesson">
      <div class="f-tab"><span>Topic ${String(t.n).padStart(2, '0')} / ${TP.length}</span><span>${esc(t.s)}</span></div>
      <div class="f-sheet">
        <header class="f-head"><p class="kick">Priority topic</p><h1>${esc(t.title)}</h1><p class="f-one">${esc(t.hook)}</p>
          <div class="lk-row"><span>Framework file</span>${t.fw.map(chipF).join('')}</div></header>
        ${AUD[t.id] ? `<div class="player" role="group" aria-label="Narration"><button class="pl-b" type="button" aria-label="Play narration">▶</button><div class="pl-m"><b>Listen and read along</b><div class="pl-bar"><i></i></div></div><span class="pl-t">0:00 / ${fmt(AUD[t.id].dur)}</span><button class="pl-s" type="button" aria-label="Playback speed">1×</button></div>` : ''}
        <div class="lbody">${blocks(t.blocks, { idx: true })}</div>
        <section class="f-sec"><h2>Practise it on these cases</h2><div class="chips">${cs.map(chipC).join('') || '<p class="muted">Use the unseen case in the Exam method tab.</p>'}</div></section>
        <nav class="f-nav" aria-label="Topics">${prev ? `<a href="#/t/${prev.id}"><small>← Previous topic</small>${esc(prev.title)}</a>` : '<a href="#/topics"><small>← Back to</small>All ten topics</a>'}${next ? `<a class="nx" href="#/t/${next.id}"><small>Next topic →</small>${esc(next.title)}</a>` : '<a class="nx" href="#/cases"><small>Next →</small>The cases desk</a>'}</nav>
      </div></article>`;
    if (AUD[t.id]) player(t.id);
  }

  /* ---------- narration player (paragraph-level read-along) ---------- */
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  let A = null, raf = 0;
  function stop() { if (A) { A.pause(); A = null; } cancelAnimationFrame(raf); }
  function player(id) {
    stop();
    const meta = AUD[id], segs = meta.segs, root = main();
    const btn = $('.pl-b', root), bar = $('.pl-bar i', root), tl = $('.pl-t', root), sp = $('.pl-s', root), track = $('.pl-bar', root);
    const els = $$('[data-b]', root); let cur = -1, rate = 1;
    const a = new Audio(`audio/${id}.mp3`); a.preload = 'metadata'; A = a;
    const mark = () => {
      const t = a.currentTime, k = segs.findIndex(s => t >= s[1] && t < s[2]);
      const b = k >= 0 ? segs[k][0] : -1;
      if (b !== cur) {
        els.forEach(e => e.classList.remove('reading')); cur = b;
        const el = els.find(e => +e.dataset.b === b);
        if (el) { el.classList.add('reading'); const r = el.getBoundingClientRect(); if (r.top < 80 || r.bottom > innerHeight - 40) el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
      }
      bar.style.width = (100 * t / (a.duration || meta.dur)) + '%'; tl.textContent = `${fmt(t)} / ${fmt(a.duration || meta.dur)}`;
      if (!a.paused) raf = requestAnimationFrame(mark);
    };
    btn.onclick = () => { if (a.paused) { a.play(); } else a.pause(); };
    a.onplay = () => { btn.textContent = '❚❚'; btn.setAttribute('aria-label', 'Pause narration'); raf = requestAnimationFrame(mark); };
    a.onpause = a.onended = () => { btn.textContent = '▶'; btn.setAttribute('aria-label', 'Play narration'); cancelAnimationFrame(raf); mark(); };
    sp.onclick = () => { rate = rate === 1 ? 1.25 : rate === 1.25 ? 1.5 : rate === 1.5 ? 0.85 : 1; a.playbackRate = rate; a.preservesPitch = true; sp.textContent = rate + '×'; };
    track.onclick = e => { const r = track.getBoundingClientRect(); a.currentTime = (e.clientX - r.left) / r.width * (a.duration || meta.dur); mark(); };
    els.forEach(el => { el.addEventListener('dblclick', () => { const s = segs.find(x => x[0] === +el.dataset.b); if (s) { a.currentTime = s[1]; a.play(); } }); });
  }
  addEventListener('hashchange', () => { if (!/^#\/t\//.test(location.hash)) stop(); });
  document.addEventListener('keydown', e => { if (A && e.code === 'Space' && !e.target.matches('input,textarea,button,a')) { e.preventDefault(); $('.pl-b') && $('.pl-b').click(); } });

  /* ---------- Cases ---------- */
  let filt = '';
  function cases(f) {
    if (f !== undefined) filt = f;
    const used = [...new Set(CS.flatMap(c => c.fw))].filter(id => byF[id]).sort((a, b) => FW.indexOf(byF[a]) - FW.indexOf(byF[b]));
    const list = filt ? CS.filter(c => c.fw.includes(filt)) : CS;
    const sessions = [...new Set(list.map(c => c.s))];
    main().innerHTML = `<section class="page"><p class="kick">The cases desk · Sessions 1–14</p><h1>Every case, solved.</h1>
      <p class="lede">Each case from the course with the questions asked in class, written as exam questions with marks, and an answer you could write by hand. Filter by framework to see every case that uses it.</p>
      <nav class="filt" aria-label="Filter by framework"><button type="button" data-f="" class="${filt ? '' : 'on'}">All ${CS.length}</button>${used.map(id => `<button type="button" data-f="${id}" class="${filt === id ? 'on' : ''}">${esc(byF[id].short)} <small>${casesForF(id).length}</small></button>`).join('')}</nav>
      ${sessions.map(s => `<section class="cs-s"><h2 class="cs-h">Session ${s}</h2><div class="cgrid">${list.filter(c => c.s === s).map(c => `<a class="ccard" href="#/c/${c.id}"><span class="ck">${esc(c.kind)} · ${esc(c.when)}</span><b>${esc(c.title)}</b><span class="cq">${c.qs.length} question${c.qs.length > 1 ? 's' : ''} · ${c.qs.reduce((n, q) => n + q.m, 0)} marks of practice</span><span class="cf">${c.fw.map(id => byF[id] ? `<i>${esc(byF[id].short)}</i>` : '').join('')}</span></a>`).join('')}</div></section>`).join('')}</section>`;
    $$('.filt button').forEach(b => b.onclick = () => { cases(b.dataset.f); });
  }
  function kase(id) {
    const c = byC[id]; if (!c) return cases();
    const i = CS.indexOf(c), prev = CS[i - 1], next = CS[i + 1];
    main().innerHTML = `<article class="folder case">
      <div class="f-tab"><span>Case ${String(i + 1).padStart(2, '0')} / ${CS.length}</span><span>Session ${c.s} · ${esc(c.kind)}</span></div>
      <div class="f-sheet">
        <header class="f-head"><p class="kick">${esc(c.when)}</p><h1>${esc(c.title)}</h1>
          <div class="lk-row"><span>Frameworks applied</span>${c.fw.map(chipF).join('')}</div>
          ${(c.tp || []).length ? `<div class="lk-row"><span>Read the topic</span>${c.tp.map(chipT).join('')}</div>` : ''}</header>
        <section class="exhibit facts"><span class="ex-l">Facts on file</span><ul>${c.facts.map(x => `<li>${inl(x)}</li>`).join('')}</ul></section>
        ${c.qs.map((q, k) => `<section class="qa"><div class="qcard"><span class="qn">Q${k + 1} · ${q.m} marks</span><p>${inl(q.q)}</p><span class="qw">Aim for about ${wordsFor(q.m)} words or one page with a table</span></div><div class="ans">${blocks(q.a)}</div></section>`).join('')}
        ${c.also && c.also.length ? `<section class="f-sec"><h2>If the exam asks for a different framework on this case</h2><ul class="also">${c.also.map(([f, t]) => `<li>${chipF(f)}<span>${inl(t)}</span></li>`).join('')}</ul></section>` : ''}
        <nav class="f-nav" aria-label="Cases">${prev ? `<a href="#/c/${prev.id}"><small>← Previous case</small>${esc(prev.title)}</a>` : '<a href="#/cases"><small>← Back to</small>All cases</a>'}${next ? `<a class="nx" href="#/c/${next.id}"><small>Next case →</small>${esc(next.title)}</a>` : '<a class="nx" href="#/method"><small>Next →</small>Exam method</a>'}</nav>
      </div></article>`;
  }
  const wordsFor = m => m <= 4 ? '100–140' : m <= 6 ? '150–210' : m <= 8 ? '200–280' : m <= 10 ? '250–350' : m <= 12 ? '300–420' : '350–490';

  /* ---------- extra panel inside each framework file ---------- */
  function decorateFile(id) {
    const sheet = $('.folder .f-sheet'); if (!sheet || $('.f-links', sheet)) return;
    const t = topicForF(id), cs = casesForF(id);
    const el = document.createElement('section'); el.className = 'f-sec f-links';
    el.innerHTML = `<h2>Applied in the cases</h2>${cs.length ? `<div class="chips">${cs.map(chipC).join('')}</div>` : '<p class="muted">No class case uses this one directly; practise it on the unseen case.</p>'}${t ? `<p class="f-topic">Priority topic: ${chipT(t.id)} <span class="muted">the full plain-words lesson${AUD[t.id] ? ', narrated' : ''}.</span></p>` : ''}`;
    const nav = $('.f-nav', sheet); sheet.insertBefore(el, nav);
  }

  /* ---------- exam brief, added to the Exam method page ---------- */
  const PICK = [
    ["“Why did X happen?” / “What explains…?”", ["abduction", "hyptree", "whys"], "Abduction for rival explanations; hypothesis tree if you can commit to one; 5 Whys if it is a recurring failure."],
    ["“Define / frame the problem” / “Who is most affected?”", ["canvas"], "Seven boxes plus the one-paragraph statement. Say whose canvas it is."],
    ["“What should they prioritise / fix first?”", ["pareto"], "Name the outcome and measure, table with cumulative %, the ~80% line."],
    ["“Classify / structure / break down…”", ["mece", "issuetree"], "MECE tree with a stated split rule; issue tree if it starts with a question."],
    ["“Should they do X?” / “Compare options”", ["decision", "assumptions"], "Decision tree with chance nodes, then the critical assumption that could flip it."],
    ["“What must be true?” / “What are they assuming?”", ["assumptions", "triangulation"], "Assumption list, 2×2 map, hypotheses with thresholds, a triangulation check."],
    ["“What biases…?”", ["biases"], "Bias · decision in the case with date · what it overlooked."],
    ["“Will the plan work?” / “What should they measure?”", ["toc"], "Ladder with if-then-because links, weakest link circled, one metric per step."],
    ["“What could go wrong?” / “Risks and mitigation”", ["premortem"], "Assume failure, grouped reasons, the L/I/ease/priority/owner table."],
    ["“Respond fast to a changing market”", ["ooda"], "Observe facts, Orient (the new reading), Decide with a rule, Act and loop."],
    ["“Recommend / pitch / write to the board”", ["scqa", "pyramid"], "Answer first in under 30 words, SCQA, three non-overlapping reasons with evidence, by audience."]
  ];
  function examBrief() {
    const page = $('.page'); if (!page || $('.brief', page)) return;
    const el = document.createElement('section'); el.className = 'brief';
    el.innerHTML = `<h2>The paper on 16 December</h2>
      <div class="bgrid"><div><b>3 hours</b><span>offline, pen and paper</span></div><div><b>50 marks</b><span>50% of the course</span></div><div><b>6 questions</b><span>all compulsory, 4–14 marks each</span></div><div><b>1 case</b><span>about 3–4 pages, sessions 1–14</span></div><div><b>4 sheets</b><span>both sides, name and roll number on each, stapled</span></div><div><b>No MCQs</b><span>application, not recall</span></div></div>
      <h3>Budget your time by marks</h3>
      <p>Read the case for 20 minutes and mark the facts with numbers and dates. That leaves 160 minutes for 50 marks: about <b>3 minutes a mark</b>, so a 14-mark question gets about 40 minutes and a 4-mark one about 12. Keep the last 10 minutes to check you used case facts in every answer. Where a word limit is given, obey it exactly; where none is given, about 25–35 words a mark is a sensible length.</p>
      <div class="tw"><table class="bt"><thead><tr><th>Marks</th><th>Minutes</th><th>Shape of answer</th></tr></thead><tbody>
        <tr><td>4</td><td>~12</td><td>One framework, one table or tree, a one-line so-what.</td></tr>
        <tr><td>6–8</td><td>~20–25</td><td>Framework with every component filled from the case, a verdict, one caveat.</td></tr>
        <tr><td>10–12</td><td>~30–36</td><td>Full framework, evidence column, a recommendation, the assumption that could change it.</td></tr>
        <tr><td>14</td><td>~40</td><td>Two linked frameworks (for example pre-mortem plus ToC, or hypothesis tree plus 5 Whys), recommendation answer first, owners and measures.</td></tr></tbody></table></div>
      <h3>Read the question, pick the tool</h3>
      <div class="tw"><table class="bt pick"><thead><tr><th>If the question says…</th><th>Reach for</th><th>Write</th></tr></thead><tbody>${PICK.map(r => `<tr><td>${esc(r[0])}</td><td>${r[1].map(chipF).join('')}</td><td>${esc(r[2])}</td></tr>`).join('')}</tbody></table></div>
      <h3>Five habits that earn marks</h3>
      <ol class="bl"><li><b>Use the case’s numbers.</b> Every box, branch or row should carry a fact, a figure or a date from the case.</li><li><b>Name the framework and draw it.</b> A labelled table or tree is faster to mark than paragraphs.</li><li><b>Separate evidence from inference.</b> Mark guesses as guesses; it shows judgement.</li><li><b>Close with a so-what.</b> One line: the decision, the owner, the next test.</li><li><b>Stay in the moment of the case.</b> If the question is set in 2022, do not use what happened in 2024.</li></ol>`;
    page.insertBefore(el, $('.pipe', page));
  }

  /* ---------- the four-sheet cheat sheet ---------- */
  function sheet() {
    if (!SH) return topics();
    main().innerHTML = `<section class="page sheetpage"><p class="kick">Your four permitted sheets · both sides</p><h1>The cheat sheet, ready to print.</h1>
      <p class="lede">Eight sides, one per pair of frameworks, plus the exam method. Print double-sided on A4, write your name and roll number on each sheet, and staple. Copy it by hand if you prefer: writing it out is revision in itself.</p>
      <p class="noprint"><button class="pbtn" type="button" onclick="print()">Print the four sheets</button></p>
      <div class="sheets">${SH.map((sd, k) => `<section class="side"><header><span>Sheet ${Math.floor(k / 2) + 1} · ${k % 2 ? 'back' : 'front'}</span><span class="nm">Name ____________ Roll no. ______</span></header><h2>${esc(sd.t)}</h2><div class="scols">${sd.c.map(col => `<div class="scol">${col.map(b => b.h ? `<h3>${inl(b.h)}</h3>` : b.p ? `<p>${inl(b.p)}</p>` : b.ul ? `<ul>${b.ul.map(x => `<li>${inl(x)}</li>`).join('')}</ul>` : b.table ? `<table><thead><tr>${b.table.head.map(h => `<th>${inl(h)}</th>`).join('')}</tr></thead><tbody>${b.table.rows.map(r => `<tr>${r.map(x => `<td>${inl(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '').join('')}</div>`).join('')}</div></section>`).join('')}</div></section>`;
  }

  window.SPS_STUDY = { topics, topic, cases, kase, sheet, decorateFile, examBrief, stop };

  /* quick-find registration for the navigation layer, if present */
  const reg = () => window.SPSNav && SPSNav.register && SPSNav.register([
    ...TP.map(t => ({ href: '#/t/' + t.id, title: t.title, sub: t.hook, tag: 'Topic' })),
    ...CS.map(c => ({ href: '#/c/' + c.id, title: c.title, sub: 'Session ' + c.s + ' · ' + c.fw.map(f => byF[f] ? byF[f].short : f).join(', '), tag: 'Case' })),
    { href: '#/sheet', title: 'Cheat sheet', sub: 'The four permitted sheets, printable', tag: 'Exam' }
  ]);
  reg(); addEventListener('load', reg);
})();
