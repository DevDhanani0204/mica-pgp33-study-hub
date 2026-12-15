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
    h += ri('cheatsheet.html', '≡', 'Formula sheet: one printable page');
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
    if (t.side.t) h += `<div class="note trap"><h5>Common mistakes</h5><ul>${t.side.t.map(x => `<li>${x}</li>`).join('')}</ul></div>`;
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
    let h = `<article class="page"><div class="phead"><div class="src">All class and seminar cases</div><h1>Case Lab</h1><p class="lede">Every case from the sessions and seminars, solved the way the end-term marks it: verdict first, working with units, what it means, and what the examiner is looking for. Press <b>Watch the solution</b> on any case: it plays by itself with narration, highlights the exhibit numbers in use and writes out the working.</p></div><div class="col">`;
    HB.caseOrder.forEach(group => {
      h += `<h2 id="cl-${slug(group.title)}">${esc(group.title)}</h2>`;
      group.ids.forEach(id => { h += `<div data-case="${id}"></div>`; });
    });
    return h + '</div></article>';
  }
  function renderLab() { return `<article class="page"><div class="phead"><div class="src">Every formula in the course, with live calculators</div><h1>Formula Lab</h1><p class="lede">Change any input and the working updates. Each calculator shows the formula, the substitution and the decision rule, in the order you should write them in the paper.</p></div><div class="body"><div class="col">${HB.lab}</div><aside class="margin"><div class="note key"><h5>The test for value creation</h5><p style="margin:0">Value is created when the return on the capital used beats the cost of that capital: <b>ROIC &gt; WACC</b>, or <b>economic profit &gt; 0</b>.</p></div></aside></div></article>`; }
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
    let h = `<div class="exh"><b>${ex.t}</b>${ex.note ? `<div class="exn">${ex.note}</div>` : ''}<div class="tw"><table data-ex="${ei}"><thead><tr>${ex.head.map((c, i) => `<th class="${i ? 'n' : ''}">${c}</th>`).join('')}</tr></thead><tbody>`;
    ex.rows.forEach((r, ri) => { h += `<tr>${r.map((c, ci) => `<td class="${ci ? 'n' : ''}" data-rc="${ri}-${ci}">${c}</td>`).join('')}</tr>`; });
    return h + '</tbody></table></div></div>';
  }
  HB.exhibitTable = exhibitTable;
  // Paragraphs in a brief that introduce "Exhibit N" are moved next to that exhibit's first table
  function placeExhibitNotes(c) {
    if (c._placed || !c.brief || !c.ex) return; c._placed = true;
    const d = document.createElement('div'); d.innerHTML = c.brief;
    [...d.children].forEach(el => {
      const m = el.textContent.trim().match(/^Exhibit\s+([0-9]+[A-Z]?)\b/i); if (!m) return;
      const ex = c.ex.find(x => new RegExp('^Exhibit\\s+' + m[1] + '\\b', 'i').test(x.t.replace(/<[^>]+>/g, '')));
      if (!ex) return; ex.note = (ex.note || '') + el.outerHTML; el.remove();
    });
    c.brief = d.innerHTML;
  }
  function renderCase(c) {
    placeExhibitNotes(c);
    let h = `<section class="case" id="case-${c.id}"><div class="case-h"><div><h3>${c.title}</h3><div class="meta">${esc(c.src)}</div></div><div class="plays">${vidBtn(c.id + ':read', 'How to read this case')}${vidBtn(c.id + ':proj', (HB.vids && HB.vids[c.id] && HB.vids[c.id].projLabel) || 'How the projection works')}${vidBtn(c.id, HB.wb && HB.wb[c.id] ? 'Watch the whole case' : 'Watch the solution')}</div></div>${['read', 'proj'].map(k => HB.vids && HB.vids[c.id] && HB.vids[c.id][k] ? `<div class="sv" id="sv-${c.id}-${k}" hidden></div>` : '').join('')}<div class="sv" id="sv-${c.id}" hidden></div><div class="case-b">${c.brief || ''}`;
    (c.ex || []).forEach((ex, i) => { h += exhibitTable(ex, i); });
    (c.qs || []).forEach((q, i) => {
      const sid = `sol-${c.id}-${i}`;
      h += `<div class="q"><p class="qt">${q.q}${q.mk ? `<span class="mk">${q.mk}</span>` : ''}</p><div class="q-acts"><button class="reveal" aria-expanded="false" aria-controls="${sid}">Show solution</button>${HB.wb && HB.wb[c.id] && HB.wb[c.id][i] ? vidBtn(c.id + ':' + i, 'Watch this question', 'sm') : ''}</div>${HB.wb && HB.wb[c.id] && HB.wb[c.id][i] ? `<div class="sv" id="sv-${c.id}-${i}" hidden></div>` : ''}
      <div class="sol" id="${sid}" hidden>${(HB.wb && HB.wb[c.id] && HB.wb[c.id][i] && window.Workbook) ? `<h5>Step-by-step solution</h5>${window.Workbook.solution(HB.wb[c.id][i], { withFind: true, withGiven: true })}` : `<h5>Short answer</h5><div class="thesis${q.neg ? ' r' : ''}">${q.thesis}</div>` + (q.work ? `<h5>Working</h5><div class="work">${q.work}</div>` : '')}${q.interp ? `<h5>What it means</h5><div class="interp">${q.interp}</div>` : ''}
      ${q.full ? `<h5>Marking guide</h5><div class="rubric"><div><b>What earns full marks</b><ul>${q.full.map(x => `<li>${x}</li>`).join('')}</ul></div><div><b>Common mistakes</b><ul>${q.trap.map(x => `<li>${x}</li>`).join('')}</ul></div></div>` : ''}</div></div>`;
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

  /* ---------- Solution video: plays the whole case by itself ---------- */
  const plain = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
  function videoSteps(c) {
    if (c.theatre) return c.theatre.map((s, i) => ({ ...s, ch: s.l && s.l[0] && s.l[0][1] === 'h' ? plain(s.l[0][0]) : null }));
    // build from the written solution: question → working (in chunks) → verdict
    const steps = [];
    (c.qs || []).forEach((q, qi) => {
      steps.push({ ch: 'Q' + (qi + 1), cap: plain(q.q), l: [['Question ' + (qi + 1), 'h']] });
      const lines = (q.work || '').split('\n').map(x => x.replace(/\s+$/, '')).filter(Boolean);
      for (let i = 0; i < lines.length; i += 3) steps.push({ cap: i === 0 ? 'Here is the working, line by line.' : 'Continuing the working.', l: lines.slice(i, i + 3).map(x => [x]) });
      steps.push({ cap: plain(q.thesis), l: [[plain(q.thesis), q.neg ? 'x' : 'v']] });
    });
    return steps;
  }
  const secsFor = s => { const w = plain(s.say != null ? s.say : (HB.lighten ? HB.lighten(s.cap || '') : s.cap || '')).split(' ').length; return Math.max(3.6, w * 0.4 + (s.l ? s.l.length * 0.9 : 0)); };
  const fmtT = t => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
  HB.videoLength = c => videoSteps(c).reduce((a, s) => a + secsFor(s), 0);
  let liveVideo = null;
  /* Video keys: "s15" whole case, "s15:3" one question, "s15:read" reading the case, "s15:proj" projection */
  function stepsFor(key) {
    const [id, part] = key.split(':'); const c = HB.cases[id]; const V = (HB.vids && HB.vids[id]) || {};
    if (part === 'read' || part === 'proj') return V[part] ? V[part]() : null;
    if (part !== undefined) return qSteps(c, +part);
    if (!(HB.wb && HB.wb[id])) return videoSteps(c);
    let all = V.read ? V.read() : [];
    c.qs.forEach((q, i) => { if (HB.wb[id][i]) all = all.concat(qSteps(c, i)); });
    return all.map(x => x.ch && !/^(Q\d|Reading)/.test(x.ch) ? { ...x, ch: null } : x);
  }
  function vidBtn(key, label, cls) {
    const st = stepsFor(key); if (!st || !st.length) return '';
    const t = st.reduce((a, s) => a + secsFor(s), 0);
    return `<button class="play${cls ? ' ' + cls : ''}" data-video="${key}" aria-label="${esc(label)} (narrated video)"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>${label} <small>${fmtT(t)}</small></button>`;
  }
  HB.vidBtn = vidBtn;
  HB.stepsFor = stepsFor;
  // find exhibit cells whose value matches numbers used in a line of working
  const normN = x => String(x).replace(/<[^>]+>/g, '').replace(/[₹£$,%×x\s]|Cr|months?|\+/gi, '').replace(/^−/, '-');
  function autoLit(c, text) {
    const nums = (plain(text).match(/[−-]?\d[\d,]*(?:\.\d+)?/g) || []).map(normN).filter(n => n.replace('-', '').length >= 2);
    if (!nums.length) return null; const out = [];
    (c.ex || []).forEach((ex, e) => ex.rows.forEach((r, ri) => r.forEach((cell, ci) => { if (ci && nums.includes(normN(cell)) && out.length < 8) out.push([e, ri, ci]); })));
    return out.length ? out : null;
  }
  function qSteps(c, i) {
    const wb = HB.wb[c.id][i]; const q = c.qs[i]; const n = i + 1; const S = [];
    S.push({ ch: 'Q' + n, clear: true, cap: 'Question ' + n + '. ' + plain(q.q), say: 'Question ' + n + '. ' + (lighten(q.q) || 'Read the question on the board.'), l: [['Question ' + n, 'h'], [q.q, 'p']] });
    ((HB.vidIdea && HB.vidIdea[c.id] && HB.vidIdea[c.id][i]) || []).forEach((x, xi) => S.push({ ch: xi ? null : 'The idea', ...x }));
    if (wb.find) S.push({ ch: 'Find', cap: wb.find, l: [['What we need to find', 'h'], [wb.find, 'p']] });
    const G = wb.given || [];
    if (G.length) {
      const names = G.map(g => plain(g[0]).replace(/;/g, ' and'));
      const lit = [].concat(...G.map(g => autoLit(c, g[1]) || [])).slice(0, 10);
      S.push({ ch: 'What we know', cap: G.map(g => `${g[0]}: ${g[1]}. ${g[2] || ''}`).join(' '), say: `First, let us collect what we know from the case. We need ${names.length > 1 ? names.slice(0, -1).join(', ') + ' and ' + names[names.length - 1] : names[0]}. You can see each value, and the exhibit it comes from, on the board.`, lit: lit.length ? lit : null, l: [['What we know', 'h']].concat(G.map(g => [`${g[0]} = ${g[1]}`])) });
    }
    (wb.steps || []).forEach((st, k) => {
      S.push({ ch: 'Step ' + (k + 1), cap: `Step ${k + 1}. ${st.t}. ` + (st.s || []).join(' '), say: `Step ${k + 1}. ${st.t}. ` + lighten((st.s || []).join(' '), st.calc ? 3 : 4), lit: st.calc ? autoLit(c, st.calc) : null, l: [[`Step ${k + 1}: ${st.t}`, 'h']].concat((st.s || []).map(x => [x, 'p'])) });
      if (st.calc) { const L = st.calc.split('\n'); const fr = (st.from || []).map(f => `${f[0]} ${f[1]}`).join('. '); S.push({ cap: L.join('  ·  ') + (fr ? '  ·  Where the numbers come from: ' + fr + '.' : ''), say: ['Now follow the working on the board, one line at a time.', 'Here is how the numbers work out. Take a moment to read each line.', 'Watch the working build up on the board.'][k % 3] + (fr ? ' Every number comes from the case or from an earlier step, as the note below shows.' : ''), lit: autoLit(c, st.calc), l: L.map(x => [x]) }); }
      if (st.so) S.push({ cap: st.so, l: [[st.so, 'v p']] });
    });
    S.push({ ch: 'Answer', cap: 'So the answer is: ' + plain(wb.answer), say: (() => { const full = splitS(plain(wb.answer)), lt = lighten(wb.answer, 4); return 'So, here is the answer. ' + (splitS(lt).length < full.length ? 'The complete answer, with every figure, is on the board. ' : '') + lt; })(), l: [['Answer', 'h'], [wb.answer, 'v p']] });
    if (wb.check) S.push({ cap: wb.check, say: 'Finally, a quick check, shown on the board, tells us the answer adds up.', l: [[wb.check, 'p']] });
    return S;
  }
  // words the speech engine reads badly
  const SAY = [[/₹\s?/g, 'rupees '], [/£\s?/g, 'pounds '], [/\bCr\b/g, 'crore'], [/(\d)×/g, '$1 times'], [/×/g, ' times '], [/÷/g, ' divided by '], [/−/g, ' minus '], [/=/g, ' equals '], [/→/g, ' to '], [/(\d)%/g, '$1 percent'], [/\bFY(\d\d)/g, 'F Y $1'], [/\bEP\b/g, 'E P'], [/\bEV\b/g, 'E V'], [/\bIC\b/g, 'I C'], [/\bNOPAT\b/g, 'no pat'], [/\bWACC\b/g, 'wack'], [/\bEBITDA\b/g, 'ee-bit-dah'], [/\bEBIT\b/g, 'ee-bit'], [/\bCAC\b/g, 'C A C'], [/\bLTV\b/g, 'L T V'], [/\bROIC\b/g, 'R O I C'], [/\bB2B\b/g, 'B to B'], [/(\d),(?=\d)/g, '$1'], [/\s\/\s/g, ', '], [/\s+/g, ' ']];
  const sayText = t => SAY.reduce((a, [r, b]) => a.replace(r, b), plain(t));
  // Keep speech light: drop bracketed figures and sentences that are mostly a list of numbers
  const splitS = t => t.split(/(?<=[.?])\s+(?=[A-Z₹("'0-9])/).map(x => x.trim()).filter(Boolean);
  const nNums = x => (x.match(/\d[\d,]*(?:\.\d+)?/g) || []).length;
  function lighten(t, max) {
    const sents = splitS(plain(t).replace(/\s*\([^)]*\d[^)]*\)/g, '').replace(/\s+([.,;:])/g, '$1'));
    const keep = sents.filter(x => nNums(x) <= (max || 4));
    return keep.join(' ');
  }
  HB.lighten = lighten;
  function chunks(t) { // whole sentences, joined up to ~220 characters, so the voice flows
    const sents = splitS(t); const out = []; let cur = '';
    sents.forEach(x => { x = x.trim(); if (!x) return; if (cur && (cur + ' ' + x).length > 220) { out.push(cur); cur = x; } else cur = cur ? cur + ' ' + x : x; });
    if (cur) out.push(cur); return out;
  }
  HB.sayChunks = t => chunks(t);
  function speak(text, rate, onSay) {
    try { speechSynthesis.cancel(); } catch (e) { return; }
    const parts = chunks(sayText(text));
    const v = pickVoice();
    parts.map(x => x.trim()).filter(Boolean).forEach((x, i) => { const u = new SpeechSynthesisUtterance(x); if (onSay) u.onstart = () => onSay(i); if (v) u.voice = v; u.lang = v ? v.lang : 'en-IN'; u.rate = rate; u.pitch = 1; u.volume = 1; speechSynthesis.speak(u); });
  }
  if (window.speechSynthesis) { speechSynthesis.getVoices(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', () => { HB._voice = null; }); }
  function pickVoice() { if (HB._voice) return HB._voice; const pv = pickVoice0(); if (pv) HB._voice = pv; return pv; }
  function pickVoice0() {
    const v = ((window.speechSynthesis && speechSynthesis.getVoices()) || []).filter(x => /^en/i.test(x.lang));
    const score = x => (/natural|neural/i.test(x.name) ? 100 : 0) + (/online/i.test(x.name) ? 30 : 0) + (/^Google/.test(x.name) ? 45 : 0) + (/Samantha|Daniel|Karen|Moira|Serena/.test(x.name) ? 35 : 0) + (/en-IN/i.test(x.lang) ? 20 : /en-GB/i.test(x.lang) ? 12 : 8) + (/female|neerja|aria|jenny|sonia|libby/i.test(x.name) ? 5 : 0) - (/espeak|compact|eloquence|zira|david|mark|heera|ravi/i.test(x.name) ? 40 : 0);
    return v.sort((a, b) => score(b) - score(a))[0] || null;
  }
  function mountVideo(host, c, steps) {
    if (liveVideo && liveVideo.host !== host) liveVideo.stop();
    steps = steps || videoSteps(c); const durs = steps.map(secsFor); const total = durs.reduce((a, b) => a + b, 0);
    const starts = durs.map((d, i) => durs.slice(0, i).reduce((a, b) => a + b, 0));
    const chapters = steps.map((s, i) => s.ch ? { i, label: s.ch } : null).filter(Boolean);
    host.hidden = false;
    host.innerHTML = `<div class="sv-stage"><div class="sv-sub" aria-hidden="true" hidden></div><div class="sv-ex"><div class="sv-label">Exhibit in use</div><div class="sv-exbody"></div></div><div class="sv-work"><div class="sv-label">Working, as you would write it</div><div class="sv-lines"></div></div></div>
      <p class="sv-cap" aria-live="polite"></p>
      <div class="sv-bar"><button class="sv-pp" aria-label="Pause"><svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" style="stroke-width:3"/></svg></button>
      <div class="sv-track"><input type="range" min="0" max="1000" value="0" aria-label="Video timeline"><div class="sv-ticks">${chapters.map(ch => `<i style="left:${starts[ch.i] / total * 100}%"></i>`).join('')}</div></div>
      <span class="sv-time">0:00 / ${fmtT(total)}</span>
      <button class="sv-snd" aria-pressed="true" aria-label="Narration on"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg></button>
      <select class="sv-speed" aria-label="Speed"><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="2">2×</option><option value="2.5">2.5×</option><option value="3">3×</option></select>
      <button class="sv-cc" aria-pressed="false" aria-label="Subtitles off" title="Subtitles (C)">CC</button>
      <button class="sv-fs" aria-label="Full screen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
      ${chapters.length > 1 ? `<div class="sv-chaps">${chapters.map(ch => `<button data-i="${ch.i}">${esc(ch.label)}</button>`).join('')}</div>` : ''}`;
    const $h = s => host.querySelector(s);
    const st = { t: 0, k: -1, playing: false, speed: 1, voice: store.get('voice', true), subs: store.get('subs', false), raf: 0, last: 0, sent: [], si: -1, spoke: false };
    const sentencesOf = cap => (plain(cap).match(/[^.;:?]+[.;:?]*/g) || []).map(x => x.trim()).filter(Boolean);
    function setSub(i) { st.si = i; const el = $h('.sv-sub'); el.hidden = !st.subs || !st.sent[i]; el.textContent = st.sent[i] || ''; }
    $h('.sv-snd').setAttribute('aria-pressed', st.voice); host.classList.toggle('mute', !st.voice);
    const exTables = (c.ex || []).map((ex, i) => exhibitTable(ex, i));
    function showStep(k, fromSeek) {
      st.k = k; st.hold = 0; const s = steps[k];
      const lines = $h('.sv-lines'); lines.innerHTML = '';
      let from = 0; for (let j = k; j >= 0; j--) if (steps[j].clear || steps[j].board) { from = j; break; }
      if (s.board) { lines.innerHTML = `<div class="sv-board">${s.board}</div>`; }
      else steps.slice(from, k + 1).forEach((ss, j) => (ss.l || []).forEach(L => { const d = document.createElement('div'); d.className = 'sv-line ' + (L[1] || ''); d.innerHTML = L[0]; if (from + j < k || fromSeek) d.classList.add('in'); lines.appendChild(d); }));
      const fresh = $$('.sv-line:not(.in)', lines); fresh.forEach((d, i) => setTimeout(() => d.classList.add('in'), 180 + i * 420 / st.speed));
      const work = $h('.sv-work'); const first = fresh[0];
      requestAnimationFrame(() => { const top = first ? first.offsetTop - 10 : work.scrollHeight; work.scrollTo({ top: Math.max(0, top), behavior: fromSeek ? 'auto' : 'smooth' }); });
      // exhibit: show only the tables this step uses (or the first one)
      const used = s.lit ? [...new Set(s.lit.map(x => x[0]))] : null;
      const body = $h('.sv-exbody'); const want = (used || (exTables.length ? [Math.min(exTables.length - 1, used ? used[0] : 0)] : [])).join(',');
      if (!exTables.length) { body.innerHTML = `<div class="sv-q">${esc(plain(c.title))}</div>`; }
      else if (used ? body.dataset.show !== want : !body.dataset.show) { body.dataset.show = want; body.innerHTML = want.split(',').filter(Boolean).map(i => exTables[+i]).join(''); }
      $$('td.lit', body).forEach(x => x.classList.remove('lit')); const litCells = [];
      (s.lit || []).forEach(([e, r, cc]) => { const cell = body.querySelector(`table[data-ex="${e}"] td[data-rc="${r}-${cc}"]`); if (cell) { cell.classList.add('lit'); litCells.push(cell); } });
      if (litCells.length) requestAnimationFrame(() => { const box = $h('.sv-ex'); const cr = litCells[0].getBoundingClientRect(), br = box.getBoundingClientRect(); box.scrollTo({ top: box.scrollTop + cr.top - br.top - box.clientHeight / 3, behavior: 'smooth' }); const tw = litCells[0].closest('.tw'); if (tw) { const tr = tw.getBoundingClientRect(); tw.scrollLeft += cr.left - tr.left - tw.clientWidth / 2; } });
      $h('.sv-cap').innerHTML = s.cap;
      $$('.sv-chaps button', host).forEach(b => b.classList.toggle('on', +b.dataset.i <= k && !chapters.some(ch => ch.i > +b.dataset.i && ch.i <= k)));
      const spoken = s.say != null ? s.say : (lighten(s.cap) || 'Take a moment to read the board.');
      st.sent = chunks(plain(spoken)); st.spoke = false; setSub(0);
      if (st.voice && st.playing && window.speechSynthesis) { st.spoke = true; speak(spoken, Math.min(3.1, st.speed), i => setSub(i)); }
    }
    function stepAt(t) { let k = 0; for (let i = 0; i < starts.length; i++) if (t >= starts[i]) k = i; return k; }
    function ui() { $h('input[type=range]').value = Math.round(st.t / total * 1000); $h('.sv-time').textContent = fmtT(st.t) + ' / ' + fmtT(total); host.style.setProperty('--p', (st.t / total * 100) + '%'); }
    function tick(now) { if (!st.playing) return; const dt = (now - st.last) / 1000 * st.speed; st.last = now; st.t = Math.min(total, st.t + dt); if (st.voice && window.speechSynthesis && (speechSynthesis.speaking || speechSynthesis.pending) && st.k + 1 < starts.length && st.t >= starts[st.k + 1] && (st.hold = (st.hold || 0) + dt) < 25) st.t = starts[st.k + 1] - .02; const k = stepAt(st.t); if (k !== st.k) showStep(k); else if (!st.spoke && st.sent.length > 1) { const d = durs[k], f = Math.min(.999, (st.t - starts[k]) / d); const L = st.sent.map(x => x.length), T = L.reduce((a, b) => a + b, 0); let acc = 0, idx = 0; for (let j = 0; j < L.length; j++) { acc += L[j]; if (f * T < acc) { idx = j; break; } } if (idx !== st.si) setSub(idx); } ui(); if (st.t >= total) { pause(); host.classList.add('ended'); return; } st.raf = requestAnimationFrame(tick); }
    function play() { if (st.t >= total) { st.t = 0; st.k = -1; } host.classList.remove('ended'); st.playing = true; st.last = performance.now(); $h('.sv-pp').innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" style="stroke-width:3"/></svg>'; $h('.sv-pp').setAttribute('aria-label', 'Pause'); const k = stepAt(st.t); if (k !== st.k) showStep(k); else if (st.voice) showStep(k, true); st.raf = requestAnimationFrame(tick); }
    function pause() { st.playing = false; cancelAnimationFrame(st.raf); try { speechSynthesis.cancel(); } catch (e) { } $h('.sv-pp').innerHTML = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" style="fill:currentColor;stroke:none"/></svg>'; $h('.sv-pp').setAttribute('aria-label', 'Play'); }
    function seek(t) { st.t = Math.max(0, Math.min(total - .01, t)); const k = stepAt(st.t); showStep(k, true); ui(); if (st.playing) { st.last = performance.now(); } }
    $h('.sv-pp').onclick = () => st.playing ? pause() : play();
    $h('input[type=range]').oninput = e => { seek(e.target.value / 1000 * total); };
    $h('.sv-speed').onchange = e => { st.speed = +e.target.value; };
    $h('.sv-snd').onclick = () => { st.voice = !st.voice; store.set('voice', st.voice); $h('.sv-snd').setAttribute('aria-pressed', st.voice); $h('.sv-snd').setAttribute('aria-label', st.voice ? 'Narration on' : 'Narration off'); host.classList.toggle('mute', !st.voice); if (!st.voice) try { speechSynthesis.cancel(); } catch (e) { } };
    const ccUi = () => { $h('.sv-cc').setAttribute('aria-pressed', st.subs); $h('.sv-cc').setAttribute('aria-label', st.subs ? 'Subtitles on' : 'Subtitles off'); setSub(Math.max(0, st.si)); };
    $h('.sv-cc').onclick = () => { st.subs = !st.subs; store.set('subs', st.subs); ccUi(); }; ccUi();
    $h('.sv-fs').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else host.requestFullscreen && host.requestFullscreen(); };
    host.querySelectorAll('.sv-chaps button').forEach(b => b.onclick = () => { seek(starts[+b.dataset.i]); if (!st.playing) play(); });
    host.onkeydown = e => { if (e.target.matches('input,select')) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); st.playing ? pause() : play(); } if (e.key === 'c' || e.key === 'C') $h('.sv-cc').click(); if (e.key === 'ArrowRight') seek(st.t + 5); if (e.key === 'ArrowLeft') seek(st.t - 5); };
    host.tabIndex = -1;
    liveVideo = { host, stop() { st.playing = false; cancelAnimationFrame(st.raf); try { speechSynthesis.cancel(); } catch (e) { } if ($h('.sv-pp')) pause(); } };
    showStep(0, true); ui(); play(); host.focus({ preventScroll: true });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) pause();
  }

  /* ---------- events ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-anchor]'); if (a) { e.preventDefault(); sessionStorage.setItem('hbcv-anchor', a.dataset.anchor); HB.go(a.getAttribute('href')); return; }
    const tab = e.target.closest('.tabs [data-sub]'); if (tab) { const t = $('[data-topic]').dataset.topic; HB.go(`#/t/${t}/${tab.dataset.sub}`); return; }
    const md = e.target.closest('[data-done]'); if (md) { const id = md.dataset.done; if (done.has(id)) done.delete(id); else { done.add(id); HB.toast('Marked learned'); } store.set('done', [...done]); md.setAttribute('aria-pressed', done.has(id)); md.lastChild.nodeValue = done.has(id) ? 'Learned' : 'Mark learned'; paintProgress(); return; }
    const rv = e.target.closest('.reveal'); if (rv) { const s = document.getElementById(rv.getAttribute('aria-controls')); const open = rv.getAttribute('aria-expanded') !== 'true'; rv.setAttribute('aria-expanded', open); rv.textContent = open ? 'Hide solution' : 'Show solution'; s.hidden = !open; if (open) linkTerms(s.parentNode); return; }
    const term = e.target.closest('.term'); if (term) { e.preventDefault(); if (popFor === term) closePop(); else openPop(term); return; }
    if (!e.target.closest('.pop')) closePop();
    const pl = e.target.closest('[data-video]'); if (pl) { const key = pl.dataset.video; const host = document.getElementById('sv-' + key.replace(':', '-')); if (!host) return; const lbl = pl.firstChild.nextSibling; if (!pl.dataset.lbl) pl.dataset.lbl = lbl.nodeValue; if (!host.hidden && liveVideo && liveVideo.host === host) { liveVideo.stop(); host.hidden = true; host.innerHTML = ''; lbl.nodeValue = pl.dataset.lbl; return; } $$('[data-video]').forEach(b => { if (b !== pl && b.dataset.lbl) { b.firstChild.nextSibling.nodeValue = b.dataset.lbl; const h2 = document.getElementById('sv-' + b.dataset.video.replace(':', '-')); if (h2) { h2.hidden = true; h2.innerHTML = ''; } } }); mountVideo(host, HB.cases[key.split(':')[0]], stepsFor(key)); lbl.nodeValue = 'Close the video '; host.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const res = e.target.closest('.ask-log [data-res]'); if (res) { e.preventDefault(); const r = res.closest('.a')._res[+res.dataset.res]; if (r.anchor) sessionStorage.setItem('hbcv-anchor', r.anchor); HB.go(r.href); return; }
    const chip = e.target.closest('.ask-chips button'); if (chip) { answer(chip.dataset.q); return; }
    const li = e.target.closest('.pal-results li[data-i]'); if (li) { openResult(palList[+li.dataset.i]); return; }
    const pf = e.target.closest('.pal-filters button'); if (pf) { $$('.pal-filters button').forEach(b => b.classList.toggle('on', b === pf)); palF = pf.dataset.f; drawPal(); palIn.focus(); return; }
    if (e.target === pal) closePal();
  });
  document.addEventListener('keydown', e => {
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
  const THEMES = { light: 'Annual report', dark: 'Boardroom', slate: 'Annual report' };
  const labelTheme = () => { const t = document.documentElement.dataset.theme || 'light'; $('#themeBtn').setAttribute('aria-label', `Theme: ${THEMES[t]}. Switch theme`); $('#themeBtn').title = `Theme: ${THEMES[t]} (click for ${THEMES[{ light: 'dark', dark: 'light', slate: 'dark' }[t]]})`; };
  $('#themeBtn').onclick = () => { const d = document.documentElement; const nt = { light: 'dark', dark: 'light', slate: 'dark' }[d.dataset.theme || 'light']; d.dataset.theme = nt; try { localStorage.setItem('hbcv-theme', nt); } catch (e) { } labelTheme(); HB.toast('Theme: ' + THEMES[nt]); window.dispatchEvent(new Event('hbcv-theme')); };
  labelTheme();
  $('#menuBtn').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  $('#askFab').onclick = () => { ask.hidden = false; $('#askFab').hidden = true; if (!log.children.length) say(`Ask about any concept or case, or type numbers to run a calculator:<pre>roic 40 400 10%\nep 40 400 10%\nltv 1200 24 12000\nnpv 10% -100 30 40 50\nirr -100 30 40 50\nev 70% 10 -10\nmoic 60 240 5\ntsr 400 520 40</pre>`, 'a'); $('#askInput').focus(); };
  $('#askClose').onclick = () => { ask.hidden = true; $('#askFab').hidden = false; $('#askFab').focus(); };
  $('#askChips').innerHTML = ['Why can growth destroy value?', 'ep 40 400 10%', 'What is capital turns?', 'Build vs buy', 'marginal ROIC'].map(q => `<button data-q="${esc(q)}">${esc(q)}</button>`).join('');
  $('#askForm').onsubmit = e => { e.preventDefault(); const v = $('#askInput').value.trim(); if (v) { answer(v); $('#askInput').value = ''; } };
  window.addEventListener('hashchange', () => { if (liveVideo) liveVideo.stop(); route(); });
  window.addEventListener('pagehide', () => { try { speechSynthesis.cancel(); } catch (e) { } });
  document.addEventListener('visibilitychange', () => { if (document.hidden && liveVideo) liveVideo.stop(); });
  window.addEventListener('resize', () => closePop());
  window.addEventListener('scroll', () => { if (!pop.hidden && popFor) { const r = popFor.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) closePop(); } }, { passive: true });

  /* subject switcher: reads the hub's course list so it stays in sync */
  (function subjects() {
    const fallback = [{ id: 'oscm', code: 'OSCM' }, { id: 'hbcv', code: 'HBCV', guideUrl: '/hbcv/' }, { id: 'semiotics', code: 'Semiotics' }, { id: 'cbmd', code: 'CBMD' }, { id: 'sps', code: 'SPS & HDT', guideUrl: '/sps/' }, { id: 'scsd', code: 'SCSD' }];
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
