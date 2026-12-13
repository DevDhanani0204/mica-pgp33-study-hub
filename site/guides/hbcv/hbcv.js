/* HBCV Value Desk engine */
(function () {
  'use strict';
  const HB = window.HB;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slug = s => String(s).toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 48);
  const store = {
    get(k, d) { try { const v = localStorage.getItem('hbcv-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('hbcv-' + k, JSON.stringify(v)); } catch (e) { } }
  };
  const SUBS = [['concept', 'a', 'Concept & intuition'], ['method', 'b', 'Method & answer layout'], ['worked', 'c', 'Class cases, solved'], ['practice', 'd', 'Practice & quiz']];
  const topicById = id => HB.topics.find(t => t.id === id);
  const done = new Set(store.get('done', []));
  HB.go = (href) => { if (location.hash === href) route(); else location.hash = href; };
  HB.toast = (msg) => { const t = document.createElement('div'); t.className = 'toast'; t.textContent = msg; document.body.appendChild(t); setTimeout(() => t.remove(), 2200); };

  /* ---------- rail ---------- */
  function buildRail() {
    const nav = $('#railNav'); let h = '';
    h += `<h4>Start</h4>`;
    h += ri('#/start', '›', 'Start here: paper, layout, method finder');
    h += ri('#/cases', '⧉', 'Case Lab: every case in exam format');
    HB.modules.forEach(m => {
      h += `<h4>${esc(m.title)} <small>${esc(m.sessions)}</small></h4>`;
      HB.topics.filter(t => t.mod === m.id).forEach(t => { h += ri('#/t/' + t.id, String(t.n).padStart(2, '0'), t.title, t.id); });
    });
    h += `<h4>Tools</h4>`;
    h += ri('#/lab', 'ƒ', 'Formula Lab and calculators');
    h += ri('#/glossary', 'A', 'Glossary A to Z');
    h += ri('#/cards', '▣', 'Flashcards');
    h += ri('#/quiz', '?', 'Quiz: mixed questions');
    nav.innerHTML = h;
    paintProgress();
  }
  function ri(href, n, label, id) {
    return `<a class="ri" href="${href}" data-href="${href}"><span class="rn">${n}</span><span>${esc(label)}</span>${id ? `<span class="tick${done.has(id) ? ' done' : ''}" data-tick="${id}" aria-label="${done.has(id) ? 'learned' : 'not yet learned'}"></span>` : '<span></span>'}</a>`;
  }
  function paintProgress() {
    const n = HB.topics.length, d = HB.topics.filter(t => done.has(t.id)).length;
    $('#railFoot').innerHTML = `<div>${d} of ${n} topics marked learned</div><div class="meter"><i style="width:${(d / n * 100).toFixed(1)}%"></i></div><div>HBCV end-term: 100 marks, answered as 2 cases or 4 cases. Prepared for PGP-33.</div>`;
    $$('[data-tick]').forEach(el => { const on = done.has(el.dataset.tick); el.classList.toggle('done', on); el.setAttribute('aria-label', on ? 'learned' : 'not yet learned'); });
  }
  function markCurrent() {
    const h = location.hash || '#/start';
    $$('.rail a.ri').forEach(a => { const href = a.dataset.href; const on = h === href || h.startsWith(href + '/'); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  }

  /* ---------- router ---------- */
  function route() {
    const h = (location.hash || '#/start').slice(2).split('/');
    const main = $('#main'); closePop();
    let crumb = '';
    if (h[0] === 't' && topicById(h[1])) { const t = topicById(h[1]); const sub = SUBS.find(s => s[0] === h[2]) ? h[2] : 'concept'; main.innerHTML = renderTopic(t, sub); crumb = `<b>${esc(t.title)}</b> · ${SUBS.find(s => s[0] === sub)[2]}`; document.title = `${t.title} · HBCV Value Desk`; }
    else if (h[0] === 'cases') { main.innerHTML = renderCases(); crumb = '<b>Case Lab</b>'; document.title = 'Case Lab · HBCV Value Desk'; }
    else if (h[0] === 'lab') { main.innerHTML = renderLab(); crumb = '<b>Formula Lab</b>'; document.title = 'Formula Lab · HBCV Value Desk'; }
    else if (h[0] === 'glossary') { main.innerHTML = renderGlossary(); crumb = '<b>Glossary A to Z</b>'; document.title = 'Glossary · HBCV Value Desk'; }
    else if (h[0] === 'cards') { main.innerHTML = renderCards(); crumb = '<b>Flashcards</b>'; document.title = 'Flashcards · HBCV Value Desk'; }
    else if (h[0] === 'quiz') { main.innerHTML = renderQuizPage(); crumb = '<b>Quiz</b>'; document.title = 'Quiz · HBCV Value Desk'; }
    else { main.innerHTML = renderStart(); crumb = '<b>Start here</b>'; document.title = 'HBCV Value Desk · How Businesses Create Value'; }
    $('#crumb').innerHTML = crumb;
    markCurrent(); hydrate(main); document.body.classList.remove('nav-open');
    const anchor = sessionStorage.getItem('hbcv-anchor'); sessionStorage.removeItem('hbcv-anchor');
    if (anchor && document.getElementById(anchor)) { const el = document.getElementById(anchor); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2300); }
    else window.scrollTo({ top: 0, behavior: 'auto' });
    main.focus({ preventScroll: true });
  }

  /* ---------- renderers ---------- */
  function side(t) {
    if (!t.side) return '';
    let h = '<aside class="margin" aria-label="Margin notes">';
    if (t.side.f) h += `<div class="note f key"><h5>Key formulas</h5>${t.side.f.map(x => `<code>${x}</code>`).join('')}</div>`;
    if (t.side.k) h += `<div class="note"><h5>Remember</h5><ul>${t.side.k.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    if (t.side.t) h += `<div class="note trap"><h5>Exam traps</h5><ul>${t.side.t.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
    return h + '</aside>';
  }
  function renderTopic(t, sub) {
    const isDone = done.has(t.id);
    let h = `<article class="page"><div class="phead"><div class="src">Topic ${t.n} · ${esc(t.src)}</div><h1>${t.title}</h1>
      <button class="markdone" data-done="${t.id}" aria-pressed="${isDone}"><svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>${isDone ? 'Learned' : 'Mark learned'}</button>
      <p class="lede">${t.lede}</p></div>`;
    h += `<div class="tabs" role="tablist" aria-label="Topic sections">${SUBS.map(s => `<button role="tab" aria-selected="${s[0] === sub}" data-sub="${s[0]}"><i>${s[1]}</i>${s[2]}</button>`).join('')}</div>`;
    h += `<div class="body"><div class="col" role="tabpanel" data-topic="${t.id}" data-sub="${sub}">${t.tabs[sub] || '<p>Coming soon.</p>'}${sub === 'practice' ? `<h2 id="${t.id}-quiz">Quick check</h2><div data-quiz="${t.id}"></div>` : ''}
      <div class="foot">Sources: ${esc(t.src)}. All figures recomputed in code from the class files; where the class material differs, see <a href="#/start" data-anchor="errata">Errors found in the class material</a>.</div></div>${side(t)}</div></article>`;
    return h;
  }
  function renderStart() { return `<article class="page start">${HB.start.html}</article>`; }
  function renderCases() {
    let h = `<article class="page"><div class="phead"><div class="src">All class and seminar cases</div><h1>Case Lab</h1><p class="lede">Every case from the sessions and seminars, solved the way the end-term marks it: verdict first, working with units, what it means, and what the examiner is looking for. Press <b>Play the case</b> to step through the working with the arrow keys.</p></div><div class="col">`;
    HB.caseOrder.forEach(group => {
      h += `<h2 id="cl-${slug(group.title)}">${esc(group.title)}</h2>`;
      group.ids.forEach(id => { h += `<div data-case="${id}"></div>`; });
    });
    return h + '</div></article>';
  }
  function renderLab() { return `<article class="page"><div class="phead"><div class="src">Every formula in the course, with live calculators</div><h1>Formula Lab</h1><p class="lede">Change any input and the working rewrites itself. Each calculator shows the formula, the substitution and the decision rule, in the order you should write them in the paper.</p></div><div class="body"><div class="col">${HB.lab}</div><aside class="margin"><div class="note key"><h5>The one test</h5><p style="margin:0">Value is created when the return on the capital used beats the cost of that capital: <b>ROIC &gt; WACC</b>, or <b>economic profit &gt; 0</b>.</p></div></aside></div></article>`; }
  function renderGlossary() {
    const g = HB.glossary.slice().sort((a, b) => a.k.localeCompare(b.k));
    let h = `<article class="page"><div class="phead"><div class="src">${g.length} terms</div><h1>Glossary A to Z</h1><p class="lede">Every term is linked wherever it appears in the guide. Select a dotted term anywhere to see this card in place.</p></div><div class="col"><div class="tw"><table><thead><tr><th>Term</th><th>Meaning</th><th>Formula</th></tr></thead><tbody>`;
    g.forEach(x => { h += `<tr id="g-${slug(x.k)}"><td><b>${esc(x.k)}</b>${x.full ? `<br><small>${esc(x.full)}</small>` : ''}</td><td>${x.d}${x.t ? ` <a href="#/t/${x.t}">Open topic</a>` : ''}</td><td>${x.f ? `<code>${x.f}</code>` : ''}</td></tr>`; });
    return h + '</tbody></table></div></div></article>';
  }
  function renderCards() {
    return `<article class="page"><div class="phead"><div class="src">${HB.cards().length} cards from the glossary and formula sheet</div><h1>Flashcards</h1><p class="lede">Say the answer out loud, then flip. Press <kbd>Space</kbd> to flip and <kbd>→</kbd> for the next card.</p></div><div class="col"><div class="fc-wrap" id="fcWrap"></div></div></article>`;
  }
  function renderQuizPage() {
    return `<article class="page"><div class="phead"><div class="src">${HB.quiz.length} questions across all topics</div><h1>Quiz</h1><p class="lede">Twelve questions drawn at random. Each answer explains itself. Your best score is saved on this device.</p></div><div class="col"><div data-quiz="all"></div></div></article>`;
  }

  /* ---------- case rendering ---------- */
  function exhibitTable(ex, ei) {
    let h = `<div class="exh"><b>${ex.t}</b><div class="tw"><table data-ex="${ei}"><thead><tr>${ex.head.map((c, i) => `<th class="${i ? 'n' : ''}">${c}</th>`).join('')}</tr></thead><tbody>`;
    ex.rows.forEach((r, ri) => { h += `<tr>${r.map((c, ci) => `<td class="${ci ? 'n' : ''}" data-rc="${ri}-${ci}">${c}</td>`).join('')}</tr>`; });
    return h + '</tbody></table></div></div>';
  }
  HB.exhibitTable = exhibitTable;
  function renderCase(c) {
    let h = `<section class="case" id="case-${c.id}"><div class="case-h"><div><h3>${c.title}</h3><div class="meta">${esc(c.src)}</div></div>${c.theatre ? `<button class="play" data-theatre="${c.id}" aria-label="Play the case ${esc(c.title.replace(/<[^>]+>/g, ''))} step by step"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>Play the case</button>` : ''}</div><div class="case-b">${c.brief || ''}`;
    (c.ex || []).forEach((ex, i) => { h += exhibitTable(ex, i); });
    (c.qs || []).forEach((q, i) => {
      const sid = `sol-${c.id}-${i}`;
      h += `<div class="q"><p class="qt">${q.q}${q.mk ? `<span class="mk">${q.mk}</span>` : ''}</p><button class="reveal" aria-expanded="false" aria-controls="${sid}">Show solution</button>
      <div class="sol" id="${sid}" hidden><div class="thesis${q.neg ? ' r' : ''}">${q.thesis}</div>${q.work ? `<h5>Working</h5><div class="work">${q.work}</div>` : ''}${q.interp ? `<h5>What it means</h5><div class="interp">${q.interp}</div>` : ''}
      ${q.full ? `<h5>Examiner's eye</h5><div class="rubric"><div><b>What earns full credit</b><ul>${q.full.map(x => `<li>${x}</li>`).join('')}</ul></div><div><b>Weak answer trap</b><ul>${q.trap.map(x => `<li>${x}</li>`).join('')}</ul></div></div>` : ''}</div></div>`;
    });
    return h + '</div></section>';
  }

  /* ---------- hydrate ---------- */
  function hydrate(root) {
    $$('[data-case]', root).forEach(el => { const c = HB.cases[el.dataset.case]; if (c) el.outerHTML = renderCase(c); else el.innerHTML = `<p class="callout trap">Case ${esc(el.dataset.case)} missing</p>`; });
    $$('.col h2, .col h3, .start h2, .start h3', root).forEach(hh => { if (!hh.id) hh.id = (root.querySelector('[data-topic]')?.dataset.topic || 'p') + '-' + slug(hh.textContent); });
    $$('[data-viz]', root).forEach(el => { const f = HB.viz[el.dataset.viz]; if (f) f(el); });
    $$('[data-calc]', root).forEach(el => { const f = HB.calc[el.dataset.calc]; if (f) f(el); });
    $$('[data-quiz]', root).forEach(el => mountQuiz(el, el.dataset.quiz));
    if ($('#fcWrap', root)) mountCards($('#fcWrap', root));
    if (HB.mountStart && root.querySelector('.start')) HB.mountStart(root);
    linkTerms(root);
  }

  /* ---------- term linking ---------- */
  let termRe = null; const termMap = {};
  function buildTermRe() {
    const keys = [];
    HB.glossary.forEach(g => { [g.k].concat(g.al || []).forEach(a => { termMap[a.toLowerCase()] = g; keys.push(a); }); });
    keys.sort((a, b) => b.length - a.length);
    termRe = new RegExp('(^|[^A-Za-z0-9])(' + keys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![A-Za-z0-9])', 'i');
  }
  function linkTerms(root) {
    $$('.col, .start', root).forEach(col => {
      let seen = new Set();
      const walker = document.createTreeWalker(col, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT, {
        acceptNode(n) {
          if (n.nodeType === 1) { if (/^(H1|H2|CODE|A|BUTTON|SCRIPT|STYLE|SVG|INPUT|LABEL|SELECT|TEXTAREA|KBD|MARK|TH)$/.test(n.tagName) || n.classList.contains('work') || n.classList.contains('eq') || n.classList.contains('viz') || n.classList.contains('calc') || n.classList.contains('engine') || n.classList.contains('thesis') || n.classList.contains('quiz-q') || n.classList.contains('exh')) return NodeFilter.FILTER_REJECT; if (n.tagName === 'H3' || n.tagName === 'H4') { return NodeFilter.FILTER_REJECT; } return NodeFilter.FILTER_SKIP; }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const texts = []; let n;
      while ((n = walker.nextNode())) texts.push(n);
      // reset "first occurrence" at each h2
      const h2s = $$('h2', col);
      texts.forEach(tn => {
        const sec = h2s.filter(h => h.compareDocumentPosition(tn) & Node.DOCUMENT_POSITION_FOLLOWING).length;
        if (sec !== tn.__sec) { }
        let text = tn.nodeValue; if (!text || text.trim().length < 3) return;
        const m = termRe.exec(text); if (!m) return;
        const g = termMap[m[2].toLowerCase()]; const key = sec + '|' + g.k;
        if (seen.has(key)) return; seen.add(key);
        const start = m.index + m[1].length, end = start + m[2].length;
        const btn = document.createElement('button'); btn.className = 'term'; btn.type = 'button'; btn.dataset.k = g.k; btn.textContent = text.slice(start, end);
        const after = tn.splitText(start); after.nodeValue = after.nodeValue.slice(end - start);
        tn.parentNode.insertBefore(btn, after);
      });
    });
  }
  /* popover */
  const pop = $('#pop'); let popFor = null;
  function openPop(btn) {
    const g = HB.glossary.find(x => x.k === btn.dataset.k); if (!g) return;
    const q = encodeURIComponent(g.k + ' ' + (g.full || '') + ' explained');
    pop.innerHTML = `<h5>${esc(g.k)}</h5>${g.full ? `<div class="full">${esc(g.full)}</div>` : '<div class="full"></div>'}<p>${g.d}</p>${g.f ? `<code>${g.f}</code>` : ''}<div class="acts">${g.t ? `<a href="#/t/${g.t}">Jump to the topic</a>` : ''}<a href="#/glossary" data-anchor="g-${slug(g.k)}">Glossary</a><a href="https://www.google.com/search?q=${q}" target="_blank" rel="noopener">Look up on the web ↗</a></div>`;
    pop.hidden = false; popFor = btn;
    const r = btn.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight;
    let x = Math.min(Math.max(12, r.left), innerWidth - pw - 12), y = r.bottom + 8;
    if (y + ph > innerHeight - 12) y = Math.max(12, r.top - ph - 8);
    pop.style.left = x + 'px'; pop.style.top = y + 'px';
  }
  function closePop() { if (!pop.hidden) { pop.hidden = true; if (popFor) popFor.focus({ preventScroll: true }); popFor = null; } }

  /* ---------- quiz ---------- */
  function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
  function mountQuiz(el, scope) {
    let qs = scope === 'all' ? shuffle(HB.quiz).slice(0, 12) : HB.quiz.filter(q => q.t === scope);
    if (!qs.length) { el.innerHTML = ''; return; }
    let score = 0, answered = 0; const best = store.get('best', 0);
    el.innerHTML = `<p class="score" aria-live="polite">Score <span>0</span> / ${qs.length}${scope === 'all' ? ` · best ${best}` : ''}</p>` + qs.map((q, i) => {
      const order = shuffle(q.o.map((o, k) => ({ o, k })));
      return `<div class="quiz-q" data-a="${q.a}"><b>${i + 1}. ${q.q}</b><div class="opts">${order.map(x => `<button data-k="${x.k}">${x.o}</button>`).join('')}</div><div class="exp" hidden>${q.e}</div></div>`;
    }).join('') + (scope === 'all' ? `<button class="btn" data-requiz>New set of questions</button>` : '');
    el.addEventListener('click', e => {
      const b = e.target.closest('.opts button'); if (b) {
        const box = b.closest('.quiz-q'); if (box.dataset.done) return; box.dataset.done = 1;
        const ok = b.dataset.k === box.dataset.a; b.classList.add(ok ? 'ok' : 'no');
        $$('button', box).forEach(x => { x.disabled = true; if (x.dataset.k === box.dataset.a) x.classList.add('ok'); });
        $('.exp', box).hidden = false; answered++; if (ok) score++;
        $('.score span', el).textContent = score;
        if (scope === 'all' && answered === qs.length && score > store.get('best', 0)) { store.set('best', score); HB.toast('New best score: ' + score); }
      }
      if (e.target.closest('[data-requiz]')) mountQuiz(el, 'all');
    }, { once: false });
  }
  /* ---------- flashcards ---------- */
  function mountCards(wrap) {
    let deck = shuffle(HB.cards()), i = 0;
    function draw() {
      const c = deck[i];
      wrap.innerHTML = `<div class="fc" tabindex="0" role="button" aria-label="Flip card"><div class="fc-in"><div class="fc-f"><small>${i + 1} / ${deck.length} · ${c.kind}</small><b>${c.f}</b></div><div class="fc-b"><small>Answer</small><div>${c.b}</div></div></div></div>
      <div class="fc-ctl"><button class="btn ghost" data-fc="prev">Previous</button><button class="btn" data-fc="flip">Flip</button><button class="btn ghost" data-fc="next">Next</button><button class="btn ghost" data-fc="shuffle">Shuffle</button></div>`;
    }
    draw();
    wrap.onclick = e => {
      const a = e.target.closest('[data-fc]')?.dataset.fc;
      if (e.target.closest('.fc') || a === 'flip') $('.fc', wrap).classList.toggle('flip');
      if (a === 'next') { i = (i + 1) % deck.length; draw(); }
      if (a === 'prev') { i = (i - 1 + deck.length) % deck.length; draw(); }
      if (a === 'shuffle') { deck = shuffle(deck); i = 0; draw(); }
    };
    wrap.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); $('.fc', wrap).classList.toggle('flip'); } if (e.key === 'ArrowRight') { i = (i + 1) % deck.length; draw(); $('.fc', wrap).focus(); } if (e.key === 'ArrowLeft') { i = (i - 1 + deck.length) % deck.length; draw(); $('.fc', wrap).focus(); } };
  }
  HB.cards = () => HB.glossary.map(g => ({ kind: 'Term', f: g.k, b: g.d + (g.f ? `<br><br><code>${g.f}</code>` : '') })).concat((HB.formulas || []).map(f => ({ kind: 'Formula', f: f[0], b: `<code>${f[1]}</code><br><br>${f[2]}` })));

  /* ---------- search ---------- */
  let IDX = [];
  function text(html) { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.replace(/\s+/g, ' ').trim(); }
  function buildIndex() {
    IDX = [];
    HB.topics.forEach(t => {
      IDX.push({ type: 'concept', title: t.title, path: `Topic ${t.n}`, text: text(t.lede), href: `#/t/${t.id}`, boost: 3 });
      SUBS.forEach(([sub, , label]) => {
        const html = t.tabs[sub] || ''; const parts = html.split(/(?=<h[23][\s>])/);
        parts.forEach(p => {
          const m = p.match(/<h([23])[^>]*>([\s\S]*?)<\/h\1>/); const title = m ? text(m[2]) : label; const body = text(p.replace(/<h[23][^>]*>[\s\S]*?<\/h[23]>/, ''));
          if (!body && !m) return;
          IDX.push({ type: 'concept', title, path: `${t.title} › ${label}`, text: body.slice(0, 1600), href: `#/t/${t.id}/${sub}`, anchor: m ? `${t.id}-${slug(title)}` : null });
        });
        const cases = (html.match(/data-case="([^"]+)"/g) || []).map(x => x.slice(11, -1));
        cases.forEach(id => { const c = HB.cases[id]; if (c) c._home = c._home || { href: `#/t/${t.id}/${sub}`, path: `${t.title} › ${label}` }; });
      });
    });
    Object.values(HB.cases).forEach(c => {
      const body = text((c.brief || '') + ' ' + (c.qs || []).map(q => q.q + ' ' + q.thesis + ' ' + (q.interp || '')).join(' '));
      IDX.push({ type: 'case', title: text(c.title), path: c._home ? c._home.path : 'Case Lab', text: body.slice(0, 2000), href: c._home ? c._home.href : '#/cases', anchor: `case-${c.id}`, boost: 2 });
    });
    (HB.formulas || []).forEach(f => IDX.push({ type: 'formula', title: f[0], path: 'Formula sheet', text: f[1] + ' — ' + text(f[2]), href: '#/start', anchor: 'fs-' + slug(f[0]), boost: 2 }));
    HB.glossary.forEach(g => IDX.push({ type: 'term', title: g.k, path: 'Glossary', text: (g.full ? g.full + '. ' : '') + text(g.d) + (g.f ? ' ' + g.f : ''), href: '#/glossary', anchor: 'g-' + slug(g.k), syn: (g.al || []).join(' '), boost: 3 }));
    const start = text(HB.start.html); IDX.push({ type: 'concept', title: 'Start here: paper pattern and answer layout', path: 'Start', text: start.slice(0, 3000), href: '#/start' });
  }
  const norm = s => s.toLowerCase();
  function search(q, filt) {
    const words = norm(q).split(/\s+/).filter(w => w.length > 1); if (!words.length) return [];
    return IDX.filter(r => filt === 'all' || r.type === filt).map(r => {
      const T = norm(r.title), B = norm(r.text + ' ' + (r.syn || '')); let s = 0;
      words.forEach(w => { if (T.includes(w)) s += 6; if (T.startsWith(w)) s += 3; const c = B.split(w).length - 1; s += Math.min(c, 5); });
      if (T === norm(q)) s += 12; if (words.every(w => T.includes(w) || B.includes(w))) s += 4; else s = s / 3;
      return { r, s: s * (1 + (r.boost || 0) * .15) };
    }).filter(x => x.s > 1.5).sort((a, b) => b.s - a.s).slice(0, 30).map(x => x.r);
  }
  function snippet(t, q) {
    const words = norm(q).split(/\s+/).filter(w => w.length > 1); const lt = norm(t); let i = -1;
    for (const w of words) { i = lt.indexOf(w); if (i >= 0) break; }
    let s = t.slice(Math.max(0, i - 60), Math.max(0, i - 60) + 180); if (i > 60) s = '…' + s; if (t.length > 180) s += '…';
    s = esc(s); words.forEach(w => { s = s.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>'); }); return s;
  }
  const pal = $('#palette'), palIn = $('#palInput'), palRes = $('#palResults'); let palF = 'all', palSel = 0, palList = [];
  const TYPE = { concept: ['Concept', ''], formula: ['Formula', 'b'], case: ['Case', 'g'], term: ['Glossary', ''] };
  function openPal() { pal.hidden = false; palIn.value = ''; drawPal(); palIn.focus(); }
  function closePal() { pal.hidden = true; }
  function drawPal() {
    const q = palIn.value.trim();
    const sci = window.StudySciCalc;
    const mathVal = sci ? sci.looksLikeMath(q) : null;
    const calcItem = (sci && sci.matchesSearch(q)) ? [{
      isCalc: true,
      expr: mathVal ? q : '',
      type: 'tool',
      title: mathVal ? `Evaluate "${q}" = ${mathVal} in Scientific Calculator` : 'Scientific Calculator (fx-991EX · SHIFT / ALPHA / S⇔D)',
      path: mathVal ? `Instant Eval · = ${mathVal}` : 'Global Tool · Available Anywhere (Alt+C)',
      text: 'Dual-layer SHIFT & ALPHA scientific keypad, fractions, logarithms, memory A–F/X/Y/M, SOLVE, and definite integration.'
    }] : [];
    const hits = q ? search(q, palF) : [];
    palList = q ? calcItem.concat(hits) : calcItem;
    palSel = 0;
    if (!q) {
      palRes.innerHTML = (calcItem.length ? `<li role="option" aria-selected="true" data-i="0"><div class="rt"><span class="tag g">Tool</span>${esc(calcItem[0].title)}</div><div class="rp">${esc(calcItem[0].path)}</div><div class="rs">${esc(calcItem[0].text)}</div></li>` : '')
        + `<li class="empty">Start typing. Examples: <b>economic profit</b>, <b>payback</b>, <b>synergy</b>, <b>calculator</b>, or any math expression.</li>`;
      return;
    }
    if (!palList.length) { palRes.innerHTML = `<li class="empty">Nothing matches “${esc(q)}”. Try a shorter word, or <a href="https://www.google.com/search?q=${encodeURIComponent(q + ' explained')}" target="_blank" rel="noopener">search the web ↗</a>.</li>`; return; }
    palRes.innerHTML = palList.map((r, i) => r.isCalc
      ? `<li role="option" aria-selected="${i === 0}" data-i="${i}"><div class="rt"><span class="tag g">Tool</span>${esc(r.title)}</div><div class="rp">${esc(r.path)}</div><div class="rs">${esc(r.text)}</div></li>`
      : `<li role="option" aria-selected="${i === 0}" data-i="${i}"><div class="rt"><span class="tag ${TYPE[r.type][1]}">${TYPE[r.type][0]}</span>${esc(r.title)}</div><div class="rp">${esc(r.path)}</div><div class="rs">${snippet(r.text, q)}</div></li>`).join('');
  }
  function openResult(r) {
    closePal();
    if (r.isCalc) { window.StudySciCalc?.open(r.expr || ''); return; }
    if (r.anchor) sessionStorage.setItem('hbcv-anchor', r.anchor);
    HB.go(r.href);
  }
  HB.search = search;

  /* ---------- ask the guide ---------- */
  const ask = $('#ask'), log = $('#askLog');
  function say(html, who) { const d = document.createElement('div'); d.className = who; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; }
  const pct = x => (x * 100).toFixed(2).replace(/\.00$/, '') + '%';
  const num = s => { s = String(s).replace(/,/g, ''); if (/%$/.test(s)) return parseFloat(s) / 100; return parseFloat(s); };
  const rate = v => v > 1 ? v / 100 : v;
  const f2 = x => (Math.round(x * 100) / 100).toLocaleString('en-IN');
  function calcAnswer(q) {
    const t = q.toLowerCase().trim(); const ns = (t.match(/-?[\d.,]+%?/g) || []).map(num);
    if (/^nopat\b/.test(t) && ns.length >= 2) { const [e, tx] = ns; const r = rate(tx); return `<b>NOPAT</b><pre>NOPAT = EBIT × (1 − tax)\n      = ${f2(e)} × (1 − ${pct(r)})\n      = ${f2(e * (1 - r))}</pre>`; }
    if (/^roic\b/.test(t) && ns.length >= 2) { const [n, ic] = ns; const extra = ns[2] != null ? rate(ns[2]) : null; return `<b>ROIC</b><pre>ROIC = NOPAT ÷ Invested capital\n     = ${f2(n)} ÷ ${f2(ic)}\n     = ${pct(n / ic)}${extra != null ? `\nvs WACC ${pct(extra)} → ${n / ic > extra ? 'value created' : n / ic < extra ? 'value destroyed' : 'value preserved'}` : ''}</pre>`; }
    if (/^(ep|economic profit)\b/.test(t) && ns.length >= 3) { const [n, ic, w] = ns; const r = rate(w); const e = n - ic * r; return `<b>Economic profit</b><pre>EP = NOPAT − (Invested capital × WACC)\n   = ${f2(n)} − (${f2(ic)} × ${pct(r)})\n   = ${f2(n)} − ${f2(ic * r)}\n   = ${f2(e)}  → ${e > 0 ? 'value created' : e < 0 ? 'value destroyed' : 'value preserved'}</pre>`; }
    if (/^ltv\b/.test(t) && ns.length >= 3) { const [c, life, cac] = ns; const l = c * life; return `<b>Unit economics</b><pre>LTV = contribution per month × lifetime\n    = ${f2(c)} × ${f2(life)} = ${f2(l)}\nLTV ÷ CAC = ${f2(l)} ÷ ${f2(cac)} = ${(l / cac).toFixed(2)}×\nPayback = CAC ÷ monthly contribution = ${(cac / c).toFixed(1)} months</pre>`; }
    if (/^payback\b/.test(t) && ns.length >= 2) { const [cac, c] = ns; return `<b>Payback</b><pre>Payback = ${f2(cac)} ÷ ${f2(c)} = ${(cac / c).toFixed(2)} periods</pre>`; }
    if (/^npv\b/.test(t) && ns.length >= 3) { const r = rate(ns[0]); const cf = ns.slice(1); let v = 0, lines = []; cf.forEach((c, i) => { const pv = c / Math.pow(1 + r, i); v += pv; lines.push(`Year ${i}: ${f2(c)} ÷ ${(1 + r).toFixed(2)}^${i} = ${f2(pv)}`); }); return `<b>NPV at ${pct(r)}</b><pre>${lines.join('\n')}\nNPV = ${f2(v)} → ${v > 0 ? 'accept (creates value)' : 'reject'}</pre>`; }
    if (/^irr\b/.test(t) && ns.length >= 2) { const cf = ns; const npv = r => cf.reduce((s, c, i) => s + c / Math.pow(1 + r, i), 0); let lo = -0.99, hi = 10; if (npv(lo) * npv(hi) > 0) return 'No IRR in range for those cash flows.'; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (npv(lo) * npv(m) <= 0) hi = m; else lo = m; } return `<b>IRR</b><pre>Cash flows: ${cf.map(f2).join(', ')}\nIRR = ${pct((lo + hi) / 2)} (the rate where NPV = 0)</pre>`; }
    if (/^(ev|expected)\b/.test(t) && ns.length >= 3) { const [p, win, lose] = ns; const pp = rate(p); const v = pp * win + (1 - pp) * lose; return `<b>Expected value</b><pre>EV = p × win + (1 − p) × lose\n   = ${pct(pp)} × ${f2(win)} + ${pct(1 - pp)} × ${f2(lose)}\n   = ${f2(v)}</pre>`; }
    if (/^moic\b/.test(t) && ns.length >= 2) { const [eq0, eq1] = ns; const yrs = ns[2] || 5; const m = eq1 / eq0; return `<b>Equity multiple and IRR</b><pre>MOIC = ${f2(eq1)} ÷ ${f2(eq0)} = ${m.toFixed(2)}×\nIRR ≈ MOIC^(1/${yrs}) − 1 = ${pct(Math.pow(m, 1 / yrs) - 1)}</pre>`; }
    if (/^tsr\b/.test(t) && ns.length >= 3) { const [p0, p1, d] = ns; const yrs = ns[3] || 5; const r = Math.pow((p1 + d) / p0, 1 / yrs) - 1; return `<b>Annualised TSR</b><pre>TSR = ((P_end + dividends) ÷ P_start)^(1/${yrs}) − 1\n    = ((${f2(p1)} + ${f2(d)}) ÷ ${f2(p0)})^(1/${yrs}) − 1\n    = ${pct(r)}</pre>`; }
    if (/^cagr\b/.test(t) && ns.length >= 3) { const [a, b, y] = ns; return `<b>CAGR</b><pre>(${f2(b)} ÷ ${f2(a)})^(1/${y}) − 1 = ${pct(Math.pow(b / a, 1 / y) - 1)}</pre>`; }
    return null;
  }
  function answer(q) {
    say(esc(q), 'u');
    const c = calcAnswer(q); if (c) { say(c, 'a'); return; }
    const res = search(q, 'all').slice(0, 4);
    const g = HB.glossary.find(x => norm(q).includes(norm(x.k)) || (x.al || []).some(a => norm(q).includes(norm(a))));
    let h = '';
    if (g) h += `<b>${esc(g.k)}</b>${g.full ? ` (${esc(g.full)})` : ''}: ${g.d}${g.f ? `<pre>${g.f}</pre>` : ''}`;
    if (res.length) h += `${g ? '<br>' : ''}Where the guide covers this:<br>` + res.map((r, i) => `<a class="go" href="#" data-res="${i}">${esc(r.title)}</a>`).join('');
    if (!h) h = `I couldn't find that in the guide. Try a key word (ROIC, payback, synergy) or a calculator such as <code>ep 40 400 10%</code>.`;
    h += `<br><a class="go" href="https://www.google.com/search?q=${encodeURIComponent(q)}" target="_blank" rel="noopener">Search the web for this question ↗</a>`;
    const d = say(h, 'a'); const last = log.lastElementChild; last._res = res;
  }

  /* ---------- Case Theatre ---------- */
  const th = $('#theatre'); let TH = null;
  function openTheatre(id) {
    const c = HB.cases[id]; if (!c || !c.theatre) return;
    TH = { c, i: -1, lamp: true };
    th.innerHTML = `<div class="th-top"><span class="rec"><i></i>CASE THEATRE</span><b>${c.title}</b><span class="sp"></span><button data-th="lamp" aria-pressed="true">Torch on (T)</button><button data-th="close">Close (Esc)</button></div>
      <div class="th-stage"><div class="th-panel th-ex"><h4>Exhibits</h4>${(c.ex || []).map(exhibitTable).join('')}</div><div class="th-panel th-work"><h4>Working, as you would write it</h4><div class="lines"></div></div><div class="torch"></div></div>
      <div class="th-cap"><p aria-live="polite">Press → or Space to start. Each step lights the numbers it uses.</p><div class="ctrls"><button data-th="prev" aria-label="Previous step"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button><button data-th="next" aria-label="Next step"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button><button data-th="restart" aria-label="Restart"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg></button></div><div class="th-prog"><i style="width:0"></i></div></div>`;
    th.hidden = false; th.classList.add('lamp'); document.body.style.overflow = 'hidden';
    $('[data-th="next"]', th).focus();
  }
  function closeTheatre() { th.hidden = true; th.innerHTML = ''; document.body.style.overflow = ''; TH = null; }
  function thStep(d) {
    if (!TH) return; const steps = TH.c.theatre; const ni = Math.max(-1, Math.min(steps.length - 1, TH.i + d)); if (ni === TH.i && d) return;
    TH.i = ni; const lines = $('.th-work .lines', th); lines.innerHTML = '';
    $$('.th-ex td, .th-ex th', th).forEach(x => x.classList.remove('lit'));
    $$('.th-ex .exh', th).forEach(x => x.classList.remove('dim'));
    steps.slice(0, TH.i + 1).forEach((s, k) => (s.l || []).forEach(L => { const p = document.createElement('div'); p.className = 'line ' + (L[1] || ''); p.innerHTML = L[0]; lines.appendChild(p); if (k < TH.i) p.classList.add('in'); else requestAnimationFrame(() => setTimeout(() => p.classList.add('in'), 120 * Array.prototype.indexOf.call(lines.children, p) % 900)); }));
    const s = steps[TH.i];
    $('.th-cap p', th).innerHTML = s ? s.cap : 'Press → or Space to start. Each step lights the numbers it uses.';
    $('.th-prog i', th).style.width = ((TH.i + 1) / steps.length * 100) + '%';
    const stage = $('.th-stage', th); let first = null;
    if (s && s.lit) {
      const exUsed = new Set(s.lit.map(x => x[0]));
      $$('.th-ex .exh', th).forEach((x, k) => { if (!exUsed.has(k)) x.classList.add('dim'); });
      s.lit.forEach(([e, r, cc]) => { const cell = $(`.th-ex table[data-ex="${e}"] td[data-rc="${r}-${cc}"]`, th); if (cell) { cell.classList.add('lit'); first = first || cell; } });
    }
    const target = first || lines.lastElementChild;
    if (target) {
      target.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      setTimeout(() => { const sr = stage.getBoundingClientRect(), r = target.getBoundingClientRect(); stage.style.setProperty('--tx', (r.left + r.width / 2 - sr.left) + 'px'); stage.style.setProperty('--ty', (r.top + r.height / 2 - sr.top) + 'px'); $('.torch', th).style.background = `radial-gradient(circle 210px at ${r.left + r.width / 2 - sr.left}px ${r.top + r.height / 2 - sr.top}px, transparent 0, transparent 50%, rgba(5,8,7,.62) 100%)`; }, 260);
    }
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-anchor]'); if (a) { e.preventDefault(); sessionStorage.setItem('hbcv-anchor', a.dataset.anchor); HB.go(a.getAttribute('href')); return; }
    const tab = e.target.closest('.tabs [data-sub]'); if (tab) { const t = $('[data-topic]').dataset.topic; HB.go(`#/t/${t}/${tab.dataset.sub}`); return; }
    const md = e.target.closest('[data-done]'); if (md) { const id = md.dataset.done; if (done.has(id)) done.delete(id); else { done.add(id); HB.toast('Marked learned'); } store.set('done', [...done]); md.setAttribute('aria-pressed', done.has(id)); md.lastChild.nodeValue = done.has(id) ? 'Learned' : 'Mark learned'; paintProgress(); return; }
    const rv = e.target.closest('.reveal'); if (rv) { const s = document.getElementById(rv.getAttribute('aria-controls')); const open = rv.getAttribute('aria-expanded') !== 'true'; rv.setAttribute('aria-expanded', open); rv.textContent = open ? 'Hide solution' : 'Show solution'; s.hidden = !open; if (open) linkTerms(s.parentNode); return; }
    const term = e.target.closest('.term'); if (term) { e.preventDefault(); if (popFor === term) closePop(); else openPop(term); return; }
    if (!e.target.closest('.pop')) closePop();
    const pl = e.target.closest('[data-theatre]'); if (pl) { openTheatre(pl.dataset.theatre); return; }
    const tb = e.target.closest('[data-th]'); if (tb) { const k = tb.dataset.th; if (k === 'close') closeTheatre(); if (k === 'next') thStep(1); if (k === 'prev') thStep(-1); if (k === 'restart') { TH.i = -1; thStep(0); } if (k === 'lamp') { th.classList.toggle('lamp'); tb.setAttribute('aria-pressed', th.classList.contains('lamp')); tb.textContent = th.classList.contains('lamp') ? 'Torch on (T)' : 'Torch off (T)'; } return; }
    const res = e.target.closest('.ask-log [data-res]'); if (res) { e.preventDefault(); const r = res.closest('.a')._res[+res.dataset.res]; if (r.anchor) sessionStorage.setItem('hbcv-anchor', r.anchor); HB.go(r.href); return; }
    const chip = e.target.closest('.ask-chips button'); if (chip) { answer(chip.dataset.q); return; }
    const li = e.target.closest('.pal-results li[data-i]'); if (li) { openResult(palList[+li.dataset.i]); return; }
    const pf = e.target.closest('.pal-filters button'); if (pf) { $$('.pal-filters button').forEach(b => b.classList.toggle('on', b === pf)); palF = pf.dataset.f; drawPal(); palIn.focus(); return; }
    if (e.target === pal) closePal();
  });
  document.addEventListener('keydown', e => {
    if (TH && !th.hidden) { if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') { e.preventDefault(); thStep(1); } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); thStep(-1); } else if (e.key === 'Escape') closeTheatre(); else if (e.key.toLowerCase() === 't') $('[data-th="lamp"]', th).click(); return; }
    const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) { e.preventDefault(); openPal(); return; }
    if (!pal.hidden) {
      if (e.key === 'Escape') closePal();
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const items = $$('li[data-i]', palRes); if (!items.length) return; palSel = (palSel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length; items.forEach((x, i) => x.setAttribute('aria-selected', i === palSel)); items[palSel].scrollIntoView({ block: 'nearest' }); }
      if (e.key === 'Enter' && palList[palSel]) openResult(palList[palSel]);
      return;
    }
    if (e.key === 'Escape') { closePop(); if (!ask.hidden) { ask.hidden = true; $('#askFab').hidden = false; } }
  });
  palIn.addEventListener('input', drawPal);
  $('#searchBtn').onclick = openPal;
  $('#themeBtn').onclick = () => { const d = document.documentElement; const nt = d.dataset.theme === 'dark' ? 'light' : 'dark'; d.dataset.theme = nt; store.set('theme', nt); try { localStorage.setItem('hbcv-theme', nt); } catch (e) { } window.dispatchEvent(new Event('hbcv-theme')); };
  $('#menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  $('#askFab').onclick = () => { ask.hidden = false; $('#askFab').hidden = true; if (!log.children.length) say(`Ask about any concept or case, or type numbers to run a calculator:<pre>roic 40 400 10%\nep 40 400 10%\nltv 1200 24 12000\nnpv 10% -100 30 40 50\nirr -100 30 40 50\nev 70% 10 -10\nmoic 60 240 5\ntsr 400 520 40</pre>`, 'a'); $('#askInput').focus(); };
  $('#askClose').onclick = () => { ask.hidden = true; $('#askFab').hidden = false; $('#askFab').focus(); };
  $('#askChips').innerHTML = ['Why can growth destroy value?', 'ep 40 400 10%', 'What is capital turns?', 'Build vs buy', 'marginal ROIC'].map(q => `<button data-q="${esc(q)}">${esc(q)}</button>`).join('');
  $('#askForm').onsubmit = e => { e.preventDefault(); const v = $('#askInput').value.trim(); if (v) { answer(v); $('#askInput').value = ''; } };
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => closePop());
  window.addEventListener('scroll', () => { if (!pop.hidden && popFor) { const r = popFor.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) closePop(); } }, { passive: true });

  /* subject switcher: reads the hub's course list so it stays in sync */
  (function subjects() {
    const fallback = [{ id: 'oscm', code: 'OSCM' }, { id: 'hbcv', code: 'HBCV', guideUrl: '/hbcv/' }, { id: 'semiotics', code: 'Semiotics' }, { id: 'cbmd', code: 'CBMD' }, { id: 'scsd', code: 'SCSD' }];
    const draw = list => {
      const html = list.map(c => { const here = c.id === 'hbcv'; const href = here ? '#/start' : (c.guideUrl ? '..' + c.guideUrl : '../#' + c.id); return `<a href="${href}"${here ? ' aria-current="page"' : ''}>${esc(c.shortTitle || c.code)}</a>`; }).join('');
      $('#subjPills').innerHTML = html; $('#subjMenu').innerHTML = `<a href="../#hub">All subjects (hub home)</a>` + html;
    };
    draw(fallback);
    fetch('../content/courses.json').then(r => r.ok ? r.json() : null).then(d => { if (d && d.courses) draw(d.courses); }).catch(() => { });
    document.addEventListener('click', e => { const m = $('.subj-menu'); if (m && m.open && !e.target.closest('.subj-menu')) m.open = false; });
  })();
  buildTermRe(); buildRail(); buildIndex(); route();
})();
