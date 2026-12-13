/* ==========================================================================
   MICA PGP33 Academic Study Hub — Core Application Runtime (Delta 3)
   ========================================================================== */

(function () {
  const BASE_PATH = (window.__BASE_PATH__ || '').replace(/\/$/, '');
  const ASSET_V = window.__ASSET_V__ || '';
  const withV = (url) => ASSET_V ? `${url}${url.includes('?') ? '&' : '?'}v=${encodeURIComponent(ASSET_V)}` : url;
  const BASE_URL = 'https://mica-pgp33-study-hub.pages.dev';

  const state = {
    coursesMeta: null,
    subjects: {},
    searchIndex: [],
    currentSubject: 'oscm',
    currentView: 'start-here', // 'hub' | 'start-here' | 'topic' | 'formula-lab' | 'glossary' | 'flashcards' | 'cases' | 'quiz'
    currentTopicId: null,
    currentSubtab: 'concept',  // 'concept' | 'method' | 'examples' | 'practice'
    doneTopics: new Set(),
    quizState: {},
    flashIdx: 0,
    flashFlipped: false,
    searchScope: 'current',
    searchCat: 'all',
    lastFocusEl: null
  };

  try {
    const savedDone = JSON.parse(localStorage.getItem('pgp33_done') || '[]');
    savedDone.forEach(x => state.doneTopics.add(x));
    state.quizState = JSON.parse(localStorage.getItem('pgp33_quiz') || '{}');
  } catch (_) {}

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function cleanSubSup(str) {
    return str
      .replace(/_\{([^}]+)\}/g, '<sub>$1</sub>')
      .replace(/([A-Za-zα-ωΑ-ΩΣ])_([A-Za-z0-9−-]+)/g, '$1<sub>$2</sub>')
      .replace(/\^\{([^}]+)\}/g, '<sup>$1</sup>')
      .replace(/\^(\*|[0-9a-zA-Z]+)/g, '<sup>$1</sup>');
  }

  function formatInlineMathHtml(rawExpr, alreadyEscaped = false) {
    let s = alreadyEscaped ? String(rawExpr || '') : esc(rawExpr || '');
    // Handle nested ((b - a)/(6))^2 cleanly BEFORE outer slashes
    s = s.replace(/\(\(([^()]+)\)\s*\/\s*\(([^()]+)\)\)\^([0-9a-zA-Z*]+)/g,
      '<span class="m-op">(</span><span class="m-frac"><span class="m-num">$1</span><span class="m-bar"></span><span class="m-den">$2</span></span><span class="m-op">)</span><sup>$3</sup>');
    s = s.replace(/\(([^()]+)\)\s*\/\s*\(([^()]+)\)/g,
      '<span class="m-frac"><span class="m-num">$1</span><span class="m-bar"></span><span class="m-den">$2</span></span>');
    s = s.replace(/\(([^()]+)\)\s*\/\s*([A-Za-z0-9_σμΣ²*]+)/g,
      '<span class="m-frac"><span class="m-num">$1</span><span class="m-bar"></span><span class="m-den">$2</span></span>');
    s = s.replace(/√\(([^)]+)\)/g,
      '<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand"><span>$1</span></span></span>');
    return cleanSubSup(s);
  }

  function matchFormulaIndex(rawExpr) {
    const low = String(rawExpr || '').toLowerCase();
    if (!low.includes('=') && !low.includes('√(') && !low.includes('/(')) return -1;
    if (low.includes('i_avg') || low.includes('i_max')) return 0;
    if (low.includes('hc =') || (low.includes('q/2') && low.includes('× i'))) return 1;
    if (low.includes('q*') || low.includes('2ds') || low.includes('2 × d') || low.includes('2 · d')) return 2;
    if (low.includes('oc =') || low.includes('(d/q)')) return 3;
    if (low.includes('ss =') || low.includes('σ_l') || low.includes('σ_d')) return 4;
    if (low.includes('rop =') || low.includes('μ_l')) return 5;
    if (low.includes('csl =') || low.includes('stockouts')) return 6;
    if (low.includes('ss_central') || low.includes('σ_central') || low.includes('√n')) return 7;
    if (low.includes('i_pipe') || low.includes('d_daily')) return 8;
    if (low.includes('tc =') && (low.includes('freight') || low.includes('pipe'))) return 9;
    if (low.includes('f_t =') || low.includes('α(') || low.includes('a_{t-1}')) return 10;
    if (low.includes('mse')) return 11;
    if (low.includes('mad') || low.includes('mape')) return 12;
    if (low.includes('inv_end') || low.includes('inv_begin')) return 13;
    if (low.includes('workers')) return 14;
    if (low.includes('ef =') || low.includes('ls =') || low.includes('lf =')) return 15;
    if (low.includes('t_e =') || low.includes('a + 4m + b')) return 16;
    if (low.includes('σ^2 =') || low.includes('σ² =') || low.includes('b - a') || low.includes('b − a')) return 17;
    if (low.includes('σ_cp') || low.includes('t_cp') || low.includes('t - t_cp')) return 18;
    if (low.includes('takt')) return 19;
    if (low.includes('cr =') || low.includes('slack =')) return 20;
    if (low.includes('nrv =')) return 21;
    if (low.includes('wape')) return 22;
    if (low.includes('oul') || low.includes('t + l')) return 23;
    return -1;
  }

  function formatProse(text) {
    let s = esc(text || '');
    s = s.replace(/\$\$([^$]+)\$\$/g, '<div class="popover-formula" style="margin:10px 0">$1</div>');
    s = s.replace(/(^|[\s(>])\$(?!\d)([^$\n]{1,70}?)\$/g, '$1`$2`');
    s = s.replace(/\\text\{([^}]+)\}/g, '$1')
         .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '($1)/($2)')
         .replace(/\\sqrt\{([^}]+)\}/g, '√($1)')
         .replace(/\\left|\\right/g, '')
         .replace(/\\max/g, 'max')
         .replace(/\\min/g, 'min')
         .replace(/\\sum/g, 'Σ')
         .replace(/\\alpha/g, 'α')
         .replace(/\\sigma/g, 'σ')
         .replace(/\\mu/g, 'μ')
         .replace(/\\le/g, '≤')
         .replace(/\\ge/g, '≥')
         .replace(/\\propto/g, '∝')
         .replace(/\\cdot/g, '·')
         .replace(/\\times/g, '×');

    // Tokenize backtick expressions so **bold** or underscores never collide inside them
    const codeTokens = [];
    s = s.replace(/`([^`]+)`/g, (_, inner) => {
      const idx = codeTokens.length;
      const mIdx = matchFormulaIndex(inner);
      const mathHtml = formatInlineMathHtml(inner, true);
      const rendered = mIdx >= 0
        ? `<button type="button" class="inline-formula-btn" data-open-formula-idx="${mIdx}" title="Open interactive glowing term breakdown"><span class="math-inline-body">${mathHtml}</span><span class="f-pill-dot" aria-hidden="true">✦</span></button>`
        : `<span class="inline-math">${mathHtml}</span>`;
      codeTokens.push(rendered);
      return `@@CODE${idx}@@`;
    });

    s = cleanSubSup(s);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    s = s.replace(/@@CODE(\d+)@@/g, (_, i) => codeTokens[Number(i)]);
    return s;
  }

  const TERM_COLORS = ['var(--term-c0)', 'var(--term-c1)', 'var(--term-c2)', 'var(--term-c3)', 'var(--term-c4)', 'var(--term-c5)'];

  function renderMathText(str) {
    return cleanSubSup(esc(str));
  }

  function renderMathAst(node, interactive = false) {
    if (node == null) return '';
    if (typeof node === 'string' || typeof node === 'number') return renderMathText(String(node));
    if (!Array.isArray(node)) return '';
    const [op, ...args] = node;
    if (op === 'row') return args.map(c => renderMathAst(c, interactive)).join('');
    if (op === 'sub') return `<span>${renderMathAst(args[0], interactive)}<sub>${renderMathAst(args[1], interactive)}</sub></span>`;
    if (op === 'sup') return `<span>${renderMathAst(args[0], interactive)}<sup>${renderMathAst(args[1], interactive)}</sup></span>`;
    if (op === 'paren') return `<span class="m-op">(</span>${renderMathAst(args[0], interactive)}<span class="m-op">)</span>`;
    if (op === 'ceil') return `<span class="m-ceil"><span class="m-br">⌈</span><span>${renderMathAst(args[0], interactive)}</span><span class="m-br">⌉</span></span>`;
    if (op === 'sqrt') return `<span class="m-sqrt"><span class="m-rad">√</span><span class="m-radicand">${renderMathAst(args[0], interactive)}</span></span>`;
    if (op === 'frac') {
      return `<span class="m-frac"><span class="m-num">${renderMathAst(args[0], interactive)}</span><span class="m-bar"></span><span class="m-den">${renderMathAst(args[1], interactive)}</span></span>`;
    }
    if (op === 't') {
      const idx = Number(args[0]) || 0;
      const col = TERM_COLORS[idx % TERM_COLORS.length];
      const inner = renderMathAst(args[1], interactive);
      if (interactive) {
        return `<button type="button" class="m-term" data-term-idx="${idx}" style="--tcol:${col}">${inner}</button>`;
      }
      return `<span class="m-var" style="color:${col};font-weight:700">${inner}</span>`;
    }
    return args.map(c => renderMathAst(c, interactive)).join('');
  }

  function renderFormulaHtml(f, interactive = false) {
    if (f?.mathAst) return `<span class="math-expr">${renderMathAst(f.mathAst, interactive)}</span>`;
    return `<span class="math-expr">${renderMathText(f?.formula || '')}</span>`;
  }

  function renderPicture(pngPath, alt, className = '', eager = false, w = '', h = '') {
    const clean = (pngPath.startsWith('/') ? pngPath : '/' + pngPath);
    const fullPng = BASE_PATH + clean;
    const webp = fullPng.replace(/\.png$/i, '.webp');
    const dims = (w && h) ? ` width="${w}" height="${h}"` : '';
    const fetchAttr = eager ? ' fetchpriority="high" loading="eager"' : ' loading="lazy"';
    return `<picture><source srcset="${esc(webp)}" type="image/webp"><img src="${esc(fullPng)}" alt="${esc(alt)}" class="${esc(className)}"${dims}${fetchAttr}></picture>`;
  }

  function saveProgress() {
    try {
      localStorage.setItem('pgp33_done', JSON.stringify(Array.from(state.doneTopics)));
      localStorage.setItem('pgp33_quiz', JSON.stringify(state.quizState));
    } catch (_) {}
  }

  // ---------------- Theme (4 Smooth Modes: light, dark, emerald, sage) ----------------
  function initTheme() {
    const btns = $$('[data-set-theme]');
    function sync() {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      btns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.setTheme === cur)));
    }
    btns.forEach(b => {
      b.addEventListener('click', () => {
        const next = b.dataset.setTheme;
        document.documentElement.setAttribute('data-theme', next);
        try { localStorage.setItem('pgp33_theme', next); } catch (_) {}
        sync();
      });
    });
    sync();
  }

  // ---------------- Data Loading (Cache-Busted) ----------------
  async function loadJson(path) {
    const res = await fetch(withV(path));
    if (!res.ok) throw new Error('Failed to load ' + path);
    return res.json();
  }

  async function ensureSubject(slug) {
    if (!state.subjects[slug]) {
      state.subjects[slug] = await loadJson(`${BASE_PATH}/content/${slug}.json`);
    }
    return state.subjects[slug];
  }

  async function loadAllSubjectsForSearch() {
    if (state.searchIndex.length > 0) return;
    try {
      const prebuilt = await loadJson(`${BASE_PATH}/search-index.json`);
      if (Array.isArray(prebuilt) && prebuilt.length > 0) {
        state.searchIndex = prebuilt;
        return;
      }
    } catch (_) {}
    // Fallback: build client-side index across all courses
    const list = [];
    for (const c of state.coursesMeta.courses) {
      const sub = await ensureSubject(c.id);
      buildSubjectIndexEntries(c, sub, list);
    }
    state.searchIndex = list;
  }

  function buildSubjectIndexEntries(course, sub, out) {
    (sub.topics || []).forEach(t => {
      out.push({
        id: `concept-${sub.id}-${t.id}`,
        subjectId: sub.id,
        subjectCode: course.code,
        category: 'concepts',
        view: 'topic',
        topicId: t.id,
        subtab: 'concept',
        title: `${t.code} ${t.title}`,
        breadcrumb: `${course.code} › ${t.title} › Concept`,
        text: `${t.subtitle} ${t.subtabs.concept.feynmanHook} ${(t.subtabs.concept.sections || []).map(s => s.heading + ' ' + (s.body || '')).join(' ')}`,
        targetSel: '#topic-stage'
      });
    });
    (sub.startHere?.masterFormulas || []).forEach((f, idx) => {
      out.push({
        id: `formula-${sub.id}-${idx}`,
        subjectId: sub.id,
        subjectCode: course.code,
        category: 'formulas',
        view: 'start-here',
        topicId: null,
        subtab: 'concept',
        title: f.name,
        breadcrumb: `${course.code} › Master Formula Sheet › ${f.group}`,
        text: `${f.formula} ${f.symbols} ${f.when}`,
        targetSel: `#formula-row-${idx}`
      });
    });
    (sub.practiceCases || []).forEach(pc => {
      out.push({
        id: `case-${sub.id}-${pc.id}`,
        subjectId: sub.id,
        subjectCode: course.code,
        category: 'cases',
        view: 'cases',
        topicId: pc.topicId,
        subtab: 'practice',
        title: pc.title,
        breadcrumb: `${course.code} › Practice Cases › ${pc.tag}`,
        text: `${pc.prompt} ${pc.thesis} ${(pc.working || []).join(' ')}`,
        targetSel: `#case-${pc.id}`
      });
    });
    (sub.glossary || []).forEach(g => {
      out.push({
        id: `glossary-${sub.id}-${g.term}`,
        subjectId: sub.id,
        subjectCode: course.code,
        category: 'glossary',
        view: 'glossary',
        topicId: g.topicId,
        subtab: 'concept',
        title: `${g.term} — ${g.fullForm}`,
        breadcrumb: `${course.code} › Glossary A–Z`,
        text: `${g.definition} ${g.formula || ''}`,
        targetSel: `#glossary-${slugify(g.term)}`
      });
    });
    (sub.supplements?.items || []).forEach(item => {
      out.push({
        id: `sup-${sub.id}-${item.id}`,
        subjectId: sub.id,
        subjectCode: course.code,
        category: 'supplements',
        view: 'supplements',
        topicId: null,
        subtab: 'concept',
        title: `[Web Supplement] ${item.title}`,
        breadcrumb: `${course.code} › Extended Web Supplements`,
        text: `${item.whyAbsent} ${item.summary} ${(item.formulas || []).join(' ')} ${item.workedExample}`,
        targetSel: `#${item.id}`
      });
    });
    (sub.sessionsOverview?.topics || []).forEach(ov => {
      out.push({
        id: `ov-${sub.id}-${ov.id}`,
        subjectId: sub.id,
        subjectCode: course.code,
        category: 'concepts',
        view: 'sessions-9-16',
        topicId: null,
        subtab: 'concept',
        title: `${ov.title} (${ov.priority})`,
        breadcrumb: `${course.code} › Concepts of Sessions 9–16`,
        text: `${ov.fullConcept} ${(ov.keyPoints || []).join(' ')} ${ov.examTrap}`,
        targetSel: `#${ov.id}`
      });
    });
  }

  function slugify(s) {
    return String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  // ---------------- Routing (Hash + Path) ----------------
  function parseRoute() {
    const hash = window.location.hash.replace(/^#\/?/, '');
    if (hash) {
      const parts = hash.split('/').filter(Boolean);
      if (parts[0] === 'hub') { state.currentView = 'hub'; return; }
      const validSub = state.coursesMeta.courses.find(c => c.id === parts[0]);
      if (validSub) {
        if (validSub.guideUrl) { window.location.assign(BASE_PATH + validSub.guideUrl); return; }
        state.currentSubject = validSub.id;
        const p1 = parts[1] || 'start-here';
        if (['start-here', 'sessions-9-16', 'formula-lab', 'glossary', 'flashcards', 'cases', 'quiz', 'mock-exam', 'supplements'].includes(p1)) {
          state.currentView = p1;
          state.currentTopicId = null;
        } else {
          state.currentView = 'topic';
          state.currentTopicId = p1;
          state.currentSubtab = ['concept', 'method', 'examples', 'practice'].includes(parts[2]) ? parts[2] : 'concept';
        }
        return;
      }
    }
    // Check pre-rendered path fallback (/oscm/strategy-fit/ or /oscm/supplements/)
    let pathname = window.location.pathname;
    if (BASE_PATH && pathname.startsWith(BASE_PATH)) pathname = pathname.slice(BASE_PATH.length) || '/';
    const segs = pathname.split('/').filter(Boolean);
    if (segs.length >= 1) {
      const match = state.coursesMeta.courses.find(c => c.id === segs[0]);
      if (match) {
        if (match.guideUrl) { window.location.assign(BASE_PATH + match.guideUrl); return; }
        state.currentSubject = match.id;
        if (segs[1] && ['sessions-9-16', 'supplements', 'mock-exam'].includes(segs[1])) {
          state.currentView = segs[1];
          state.currentTopicId = null;
        } else if (segs[1]) {
          state.currentView = 'topic';
          state.currentTopicId = segs[1];
        } else {
          state.currentView = 'start-here';
        }
        return;
      }
    }
    // Root '/' opens the fast multi-subject Hub landing view; '/<subject>/' opens that subject
    state.currentSubject = 'oscm';
    state.currentView = 'hub';
  }

  function updateHash() {
    let h = `#${state.currentSubject}`;
    if (state.currentView === 'hub') h = '#hub';
    else if (state.currentView === 'topic' && state.currentTopicId) h = `#${state.currentSubject}/${state.currentTopicId}/${state.currentSubtab}`;
    else h = `#${state.currentSubject}/${state.currentView}`;
    if (window.location.hash !== h) {
      history.replaceState(null, '', h);
    }
  }

  async function navigate(opts, scrollSel = null) {
    if (window.StudyDiagrams?.stopAll) window.StudyDiagrams.stopAll();
    const guideCourse = opts.subject && (state.coursesMeta?.courses || []).find(c => c.id === opts.subject && c.guideUrl);
    if (guideCourse) { window.location.assign(BASE_PATH + guideCourse.guideUrl); return; }
    if (opts.subject) state.currentSubject = opts.subject;
    if (opts.view) state.currentView = opts.view;
    if ('topicId' in opts) state.currentTopicId = opts.topicId;
    if (opts.subtab) state.currentSubtab = opts.subtab;
    closeMobileRail();
    closePopover();
    updateHash();
    await render();
    if (scrollSel) {
      requestAnimationFrame(() => {
        const el = $(scrollSel);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.classList.remove('flash-highlight');
          void el.offsetWidth;
          el.classList.add('flash-highlight');
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }

  // ---------------- Top Subject Switcher & Left Topic Rail ----------------
  function renderTopSwitcher() {
    const nav = $('#subject-switcher');
    const courses = state.coursesMeta.courses;
    nav.innerHTML = `
      <button type="button" class="subject-pill ${state.currentView === 'hub' ? 'active' : ''}" data-go-hub>All Subjects</button>
      ${courses.map(c => `
        <button type="button" class="subject-pill ${state.currentView !== 'hub' && state.currentSubject === c.id ? 'active' : ''}" data-go-subject="${c.id}">
          ${renderPicture(c.icon, `${c.code} icon`, '', true, 16, 16)}
          <span>${esc(c.shortTitle)}</span>
        </button>
      `).join('')}
    `;
    nav.querySelector('[data-go-hub]').onclick = () => navigate({ view: 'hub' });
    $$('[data-go-subject]', nav).forEach(b => {
      b.onclick = () => navigate({ subject: b.dataset.goSubject, view: 'start-here', topicId: null });
    });
  }

  function renderLeftRail(sub) {
    const rail = $('#topic-rail');
    const topics = sub.topics || [];
    const doneCount = topics.filter(t => state.doneTopics.has(`${sub.id}:${t.id}`)).length;
    const pct = topics.length ? Math.round((doneCount / topics.length) * 100) : 0;

    rail.innerHTML = `
      <div class="rail-progress-box">
        <div class="rail-progress-meta">
          <span>${esc(sub.code)} Mastery</span>
          <span class="mono">${doneCount}/${topics.length} (${pct}%)</span>
        </div>
        <div class="progress-track" role="progressbar" aria-label="${esc(sub.code)} course mastery progress" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100">
          <div class="progress-fill" style="width:${pct}%"></div>
        </div>
      </div>

      <button type="button" class="rail-item ${state.currentView === 'start-here' ? 'active' : ''}" data-rail-view="start-here">
        <span>★ Start Here · Sheet & Traps</span>
      </button>
      ${sub.sessionsOverview ? `
        <button type="button" class="rail-item rail-item-priority ${state.currentView === 'sessions-9-16' ? 'active' : ''}" data-rail-view="sessions-9-16">
          <span>📌 Concepts of Sessions 9–16</span>
        </button>` : ''}

      ${(sub.modules || []).map(mod => `
        <div class="rail-section-label">${esc(mod.title)}</div>
        ${mod.topicIds.map(tid => {
          const t = topics.find(x => x.id === tid);
          if (!t) return '';
          const isDone = state.doneTopics.has(`${sub.id}:${t.id}`);
          const active = state.currentView === 'topic' && state.currentTopicId === t.id;
          return `
            <button type="button" class="rail-item ${active ? 'active' : ''}" data-rail-topic="${t.id}">
              <span><span class="rail-code">${esc(t.code)}</span> ${esc(t.title)}</span>
              <span class="rail-check ${isDone ? 'done' : ''}" aria-label="${isDone ? 'Completed' : 'Not completed'}">${isDone ? '✓' : ''}</span>
            </button>`;
        }).join('')}
      `).join('')}

      <div class="rail-section-label">Practice & Reference</div>
      ${sub.calculators?.length ? `<button type="button" class="rail-item ${state.currentView === 'formula-lab' ? 'active' : ''}" data-rail-view="formula-lab"><span>🧮 Formula Lab (${sub.calculators.length})</span></button>` : ''}
      <button type="button" class="rail-item ${state.currentView === 'glossary' ? 'active' : ''}" data-rail-view="glossary"><span>📖 Glossary A–Z (${(sub.glossary || []).length})</span></button>
      <button type="button" class="rail-item ${state.currentView === 'flashcards' ? 'active' : ''}" data-rail-view="flashcards"><span>⚡ Flashcards (${(sub.flashcards || []).length})</span></button>
      <button type="button" class="rail-item ${state.currentView === 'cases' ? 'active' : ''}" data-rail-view="cases"><span>📝 Sample Q&amp;As &amp; Cases (${(sub.practiceCases || []).length})</span></button>
      <button type="button" class="rail-item ${state.currentView === 'quiz' ? 'active' : ''}" data-rail-view="quiz"><span>✅ Quiz Arena (${(sub.quizzes || []).length})</span></button>
      ${(sub.mockExam || sub.zTable) ? `<button type="button" class="rail-item ${state.currentView === 'mock-exam' ? 'active' : ''}" data-rail-view="mock-exam"><span>📝 Mock Paper & Z-Table</span></button>` : ''}
      ${sub.supplements?.items?.length ? `
        <div class="rail-section-label">Outside Slides (Separate)</div>
        <button type="button" class="rail-item ${state.currentView === 'supplements' ? 'active' : ''}" data-rail-view="supplements"><span>📚 Web Supplements (${sub.supplements.items.length})</span></button>
      ` : ''}
    `;

    $$('[data-rail-view]', rail).forEach(b => {
      b.onclick = () => navigate({ view: b.dataset.railView, topicId: null });
    });
    $$('[data-rail-topic]', rail).forEach(b => {
      b.onclick = () => navigate({ view: 'topic', topicId: b.dataset.railTopic, subtab: 'concept' });
    });
  }

  // ---------------- Main Renderers ----------------
  async function render() {
    renderTopSwitcher();
    const root = $('#app-root');
    if (state.currentView === 'hub') {
      if (root.dataset.prerender === 'hub') {
        root.removeAttribute('data-prerender');
        wireHubEvents(root);
      } else {
        renderHub(root);
      }
      // Warm OSCM rail/cache lazily after TTI window
      setTimeout(() => {
        ensureSubject(state.currentSubject).then(sub => {
          if (state.currentView === 'hub') renderLeftRail(sub);
          updateSeoMeta(sub);
        });
      }, 3200);
      return;
    }

    const sub = await ensureSubject(state.currentSubject);
    renderLeftRail(sub);

    if (state.currentView === 'start-here') {
      renderStartHere(root, sub);
    } else if (state.currentView === 'sessions-9-16') {
      renderSessionsOverview(root, sub);
    } else if (state.currentView === 'topic') {
      const topic = (sub.topics || []).find(t => t.id === state.currentTopicId) || sub.topics[0];
      state.currentTopicId = topic.id;
      renderTopic(root, sub, topic);
    } else if (state.currentView === 'formula-lab') {
      renderFormulaLab(root, sub);
    } else if (state.currentView === 'glossary') {
      renderGlossary(root, sub);
    } else if (state.currentView === 'flashcards') {
      renderFlashcards(root, sub);
    } else if (state.currentView === 'cases') {
      renderCasesPage(root, sub);
    } else if (state.currentView === 'quiz') {
      renderQuizPage(root, sub);
    } else if (state.currentView === 'mock-exam') {
      renderMockExam(root, sub);
    } else if (state.currentView === 'supplements') {
      renderSupplements(root, sub);
    }

    $$('[data-open-formula-idx]', root).forEach(b => {
      b.onclick = () => openFormulaModal(sub, Number(b.dataset.openFormulaIdx));
    });

    const scheduleLink = window.requestIdleCallback || (fn => setTimeout(fn, 0));
    scheduleLink(() => autoLinkFirstTerms(root, sub));
    updateSeoMeta(sub);
  }

  function updateSeoMeta(sub) {
    const title = state.currentView === 'hub'
      ? 'MICA PGP33 Study Hub — Term II End-Semester Field Guide'
      : `${sub.code}: ${sub.title} — MICA PGP33 Study Hub`;
    document.title = title;
  }

  function renderHub(root) {
    const meta = state.coursesMeta;
    root.innerHTML = `
      <div class="content-container">
        <section class="hub-hero">
          <div>
            <span class="hero-kicker">MICA PGP33 · Term II Phase 1</span>
            <h1>First-Principles Exam Field Guides</h1>
            <p>${esc(meta.tagline)}</p>
            <div style="display:flex;flex-wrap:wrap;gap:10px">
              <button type="button" class="pill-btn pill-btn-primary" id="hub-open-oscm">Open OSCM Guide →</button>
              <button type="button" class="pill-btn pill-btn-accent" id="hub-open-sessions">📌 Sessions 9–16 &amp; Top 10 Topics →</button>
              <button type="button" class="pill-btn pill-btn-secondary" id="hub-open-search">Search All Subjects (/)</button>
            </div>
          </div>
          <div class="hero-media">
            ${renderPicture('/assets/hero.png', 'Geometric knowledge graph and supply chain hub illustration', '', true, 600, 338)}
          </div>
        </section>

        <section aria-label="Courses">
          <div class="course-grid">
            ${meta.courses.map(c => `
              <article class="course-card">
                <div>
                  <div class="course-card-head">
                    ${renderPicture(c.icon, `${c.code} subject emblem`, 'course-card-icon', false, 52, 52)}
                    <div>
                      <span class="badge ${c.status === 'ready' ? 'badge-ready' : 'badge-preview'}">${esc(c.statusLabel)}</span>
                      <h2 style="margin:6px 0 0;font-size:1.1rem">${esc(c.code)} — ${esc(c.title)}</h2>
                    </div>
                  </div>
                  <p style="color:var(--ink-secondary);font-size:0.9rem">${esc(c.summary)}</p>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-top:12px;padding-top:12px;border-top:1px solid var(--border-subtle)">
                  <span class="mono" style="font-size:0.75rem;color:var(--ink-muted)">${c.stats.topics} Topics · ${c.stats.cases} Cases</span>
                  <button type="button" class="pill-btn pill-btn-primary" data-enter-course="${c.id}">Enter →</button>
                </div>
              </article>
            `).join('')}
          </div>
        </section>
      </div>`;

    wireHubEvents(root);
  }

  function wireHubEvents(root) {
    const btnOscm = $('#hub-open-oscm', root);
    if (btnOscm) btnOscm.onclick = () => navigate({ subject: 'oscm', view: 'start-here' });
    const btnSess = $('#hub-open-sessions', root);
    if (btnSess) btnSess.onclick = () => navigate({ subject: 'oscm', view: 'sessions-9-16' });
    const btnSearch = $('#hub-open-search', root);
    if (btnSearch) btnSearch.onclick = openSearchModal;
    $$('[data-enter-course]', root).forEach(b => {
      b.onclick = () => navigate({ subject: b.dataset.enterCourse, view: 'start-here' });
    });
  }

  function renderStartHere(root, sub) {
    const sh = sub.startHere;
    const topics = sub.topics || [];
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <div class="topic-meta-row">
            <span class="badge ${sub.status === 'ready' ? 'badge-ready' : 'badge-preview'}">${esc(sub.code)} · Start Here</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${sub.sessionsOverview ? `<button type="button" class="pill-btn pill-btn-accent" id="jump-sessions-9-16">📌 Concepts of Sessions 9–16 →</button>` : ''}
              <button type="button" class="pill-btn pill-btn-secondary" id="jump-first-topic">Begin Topic 1 →</button>
            </div>
          </div>
          <h1>${esc(sub.title)}</h1>
          <p class="topic-subtitle">${esc(sub.subtitle)}</p>
        </div>

        ${sub.previewNotice ? `<div class="feynman-callout"><span class="micro-label">Orientation Preview</span>${esc(sub.previewNotice)}</div>` : ''}

        ${topics.length ? `
          <div class="topic-progress-strip" aria-label="Course topic progress">
            ${topics.map(t => `<button type="button" class="strip-tile ${state.doneTopics.has(`${sub.id}:${t.id}`) ? 'done' : ''}" title="${esc(t.title)}" data-strip-topic="${t.id}"></button>`).join('')}
          </div>` : ''}

        <section class="section-card prose-section">
          <span class="micro-label">Curriculum Architect · Decision Tree</span>
          <h2>Which Method or Framework Fits This Exam Problem?</h2>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead><tr><th>Problem Signal</th><th>Method / Framework</th><th>Key Formula / Rule</th><th>Action</th></tr></thead>
              <tbody>
                ${(sh.decisionTree || []).map(row => `
                  <tr>
                    <td>${formatProse(row.signal)}</td>
                    <td><strong>${esc(row.method)}</strong></td>
                    <td style="font-size:0.86rem">${formatProse(row.keyFormula)}</td>
                    <td><button type="button" class="pill-btn pill-btn-ghost" data-dt-topic="${row.topicId}">Open →</button></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="section-card">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:12px;flex-wrap:wrap;margin-bottom:14px">
            <div>
              <span class="micro-label" style="margin-bottom:2px">Master Formula Sheet · Interactive Anatomy</span>
              <h2 style="margin:0">Course Formulas & Term Breakdown</h2>
            </div>
            <span style="font-size:0.84rem;color:var(--ink-muted)">Click any formula to inspect glowing term connections around it</span>
          </div>
          <div class="formula-card-grid">
            ${(sh.masterFormulas || []).map((f, idx) => {
              const termsList = (f.terms && f.terms.length)
                ? f.terms.map((t, ti) => `
                  <div class="formula-term-row">
                    <span class="term-sym-badge" style="--tcol:${TERM_COLORS[ti % TERM_COLORS.length]}">${t.symAst ? renderMathAst(t.symAst, false) : renderMathText(t.sym)}</span>
                    <span style="color:var(--ink-secondary)"><strong>${esc(t.role)}:</strong> ${esc(t.desc)}</span>
                  </div>
                `).join('')
                : `<div style="font-size:0.84rem;color:var(--ink-secondary)">${formatProse(f.symbols || f.when)}</div>`;
              return `
                <article class="formula-card" id="formula-row-${idx}">
                  <div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin-bottom:6px">
                      <span class="badge">${esc(f.group)}</span>
                      ${f.source ? `<span class="badge" style="opacity:0.85">${esc(f.source)}</span>` : ''}
                    </div>
                    <h3 style="margin:0;font-size:1.05rem">${esc(f.name)}</h3>
                    <button type="button" class="formula-box-trigger" data-open-formula="${idx}" aria-label="Open interactive anatomy for ${esc(f.name)}">
                      ${renderFormulaHtml(f, false)}
                      <span style="display:block;margin-top:8px;font-size:0.74rem;font-weight:600;color:var(--accent-primary)">Open Glowing Term Map ✦</span>
                    </button>
                    <p style="font-size:0.82rem;color:var(--ink-muted);margin:10px 0 0"><strong>When to use:</strong> ${esc(f.when)}</p>
                    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                      <button type="button" class="pill-btn pill-btn-accent" data-open-formula="${idx}">Inspect Formula ✦</button>
                      ${f.calcId ? `<button type="button" class="pill-btn pill-btn-ghost" data-open-calc="${f.calcId}">Try Calculator →</button>` : ''}
                    </div>
                  </div>
                  <div class="formula-terms-side" aria-label="Explanation of formula terms">
                    <span class="micro-label" style="margin-bottom:2px">Term Explanations</span>
                    ${termsList}
                  </div>
                </article>`;
            }).join('')}
          </div>
        </section>

        <div class="rubric-grid">
          <section class="section-card prose-section">
            <span class="micro-label">Last-Hour Sheet</span>
            <h2>Exam-Morning Rapid Checklist</h2>
            <ul style="padding-left:18px;margin:0">
              ${(sh.lastHourSheet || []).map(item => `<li style="margin-bottom:8px">${formatProse(item)}</li>`).join('')}
            </ul>
          </section>

          <section class="section-card prose-section">
            <span class="micro-label">Examiner Warnings & Slide Notes</span>
            <h2>Errata & Common Exam Traps</h2>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead><tr><th>Trap</th><th>Correct Rule</th></tr></thead>
                <tbody>
                  ${(sh.errataTraps || []).map(e => `
                    <tr>
                      <td><strong>${esc(e.trap)}</strong><br><span style="font-size:0.78rem;color:var(--ink-muted)">${esc(e.why)}</span></td>
                      <td>${formatProse(e.rule)}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        ${(sh.youtubeSessions && sh.youtubeSessions.length) ? `
          <section class="section-card prose-section">
            <span class="micro-label">Recorded Class Playlist Integration</span>
            <h2>YouTube Lecture Takeaways & Exam Guidance</h2>
            <div class="course-grid">
              ${sh.youtubeSessions.map(v => `
                <article class="calc-card">
                  <span class="badge">${esc(v.duration)}</span>
                  <h3 style="margin:8px 0">${esc(v.title)}</h3>
                  <ul style="padding-left:18px;font-size:0.86rem;color:var(--ink-secondary)">
                    ${v.takeaways.map(tk => `<li style="margin-bottom:6px">${formatProse(tk)}</li>`).join('')}
                  </ul>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:10px">
                    <a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-secondary">Watch on YouTube ↗</a>
                    <button type="button" class="pill-btn pill-btn-ghost" data-dt-topic="${v.topicId}">Related Topic →</button>
                  </div>
                </article>
              `).join('')}
            </div>
          </section>` : ''}
      </div>`;

    $('#jump-first-topic', root).onclick = () => {
      if (topics[0]) navigate({ view: 'topic', topicId: topics[0].id, subtab: 'concept' });
    };
    const jumpSessBtn = $('#jump-sessions-9-16', root);
    if (jumpSessBtn) jumpSessBtn.onclick = () => navigate({ view: 'sessions-9-16', topicId: null });
    $$('[data-strip-topic]', root).forEach(b => { b.onclick = () => navigate({ view: 'topic', topicId: b.dataset.stripTopic, subtab: 'concept' }); });
    $$('[data-dt-topic]', root).forEach(b => { b.onclick = () => navigate({ view: 'topic', topicId: b.dataset.dtTopic, subtab: 'concept' }); });
    $$('[data-open-calc]', root).forEach(b => { b.onclick = () => navigate({ view: 'formula-lab' }, `#${b.dataset.openCalc}`); });
    $$('[data-open-formula]', root).forEach(b => { b.onclick = () => openFormulaModal(sub, Number(b.dataset.openFormula)); });
  }

  function renderTopic(root, sub, topic) {
    const key = `${sub.id}:${topic.id}`;
    const isDone = state.doneTopics.has(key);
    const topics = sub.topics;
    const tIdx = topics.findIndex(t => t.id === topic.id);

    const subtabs = [
      { id: 'concept', label: '(a) Concept & Intuition' },
      { id: 'method', label: '(b) Method & Answer Layout' },
      { id: 'examples', label: '(c) Worked Examples & Visual' },
      { id: 'practice', label: '(d) Practice Cases & Quiz' }
    ];

    root.innerHTML = `
      <div class="content-container" id="topic-stage">
        <div class="topic-progress-strip" aria-label="Course progress">
          ${topics.map(t => `
            <button type="button" class="strip-tile ${t.id === topic.id ? 'current' : state.doneTopics.has(`${sub.id}:${t.id}`) ? 'done' : ''}"
              title="${esc(t.code + ' ' + t.title)}" data-strip-topic="${t.id}"></button>
          `).join('')}
        </div>

        <header class="topic-header">
          <div class="topic-meta-row">
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
              <span class="badge">${esc(sub.code)} · Topic ${esc(topic.code)} (${tIdx + 1}/${topics.length})</span>
              <span class="badge">${esc(topic.examWeight)}</span>
            </div>
            <button type="button" class="pill-btn ${isDone ? 'pill-btn-primary' : 'pill-btn-secondary'}" id="toggle-topic-done">
              ${isDone ? '✓ Mastered' : 'Mark Complete'}
            </button>
          </div>
          <h1>${esc(topic.title)}</h1>
          <p class="topic-subtitle">${esc(topic.subtitle)}</p>
        </header>

        <div class="subtab-bar" role="tablist" aria-label="Topic study views">
          ${subtabs.map(st => `
            <button type="button" class="subtab-btn" role="tab" id="tab-${st.id}"
              aria-selected="${state.currentSubtab === st.id}" aria-controls="panel-${st.id}"
              tabindex="${state.currentSubtab === st.id ? '0' : '-1'}" data-subtab="${st.id}">
              ${st.label}
            </button>
          `).join('')}
        </div>

        <div id="panel-${state.currentSubtab}" role="tabpanel" aria-labelledby="tab-${state.currentSubtab}">
          ${renderSubtabBody(sub, topic)}
        </div>
      </div>`;

    $('#toggle-topic-done', root).onclick = () => {
      if (state.doneTopics.has(key)) state.doneTopics.delete(key);
      else state.doneTopics.add(key);
      saveProgress();
      render();
    };
    $$('[data-strip-topic]', root).forEach(b => {
      b.onclick = () => navigate({ view: 'topic', topicId: b.dataset.stripTopic, subtab: 'concept' });
    });

    const tabBtns = $$('[role="tab"]', root);
    tabBtns.forEach((btn, idx) => {
      btn.onclick = () => navigate({ view: 'topic', topicId: topic.id, subtab: btn.dataset.subtab });
      btn.onkeydown = (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          const next = e.key === 'ArrowRight' ? (idx + 1) % tabBtns.length : (idx - 1 + tabBtns.length) % tabBtns.length;
          tabBtns[next].focus();
          navigate({ view: 'topic', topicId: topic.id, subtab: tabBtns[next].dataset.subtab });
        }
      };
    });

    // Mount animated diagram if on examples or concept tab
    const animMount = $('#anim-mount', root);
    if (animMount && window.StudyDiagrams) {
      window.StudyDiagrams.mount(animMount, topic.visualId, topic.videoSetup || topic.startFromZero?.videoIntro || '', formatProse);
    }

    $$('[data-open-sup]', root).forEach(b => {
      b.onclick = () => navigate({ view: 'supplements', topicId: null }, `#${b.dataset.openSup}`);
    });

    wireCasesAndQuizzes(root, sub);
  }

  function renderSubtabBody(sub, topic) {
    const st = topic.subtabs;
    if (state.currentSubtab === 'concept') {
      const c = st.concept;
      const z = topic.startFromZero;
      return `
        ${z ? `
          <div class="baseline-card prose-section">
            <span class="micro-label" style="color:var(--feedback-success-ink)">Step 0 · Start From Zero (Real-Life Story — No Prior Background Needed)</span>
            <p style="margin:0 0 8px"><strong>Everyday Setup:</strong> ${formatProse(z.analogy)}</p>
            <p style="margin:0;font-size:0.9rem;color:var(--ink-secondary)"><strong>Why this matters on the job &amp; exam:</strong> ${formatProse(z.whyCare)}</p>
          </div>` : ''}
        <div class="feynman-callout prose-section">
          <span class="micro-label">Role 1 · Core Rule Summary</span>
          <p style="margin:0">${formatProse(c.feynmanHook)}</p>
        </div>
        <div id="anim-mount"></div>
        ${(c.sections || []).map(sec => `
          <section class="section-card prose-section">
            <div class="prose-block">
              <h2>${esc(sec.heading)}</h2>
              ${sec.body ? `<p>${formatProse(sec.body)}</p>` : ''}
              ${sec.bullets ? `<ul>${sec.bullets.map(b => `<li style="margin-bottom:8px">${formatProse(b)}</li>`).join('')}</ul>` : ''}
            </div>
            ${sec.table ? `
              <div class="data-table-wrap">
                <table class="data-table">
                  <thead><tr>${sec.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>${sec.table.rows.map(r => `<tr>${r.map(cell => `<td>${formatProse(cell)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>` : ''}
          </section>
        `).join('')}
        ${(topic.supplementLinks && topic.supplementLinks.length) ? `
          <aside class="section-card" style="border-style:dashed">
            <span class="micro-label">Separate Self-Generated Reference Page</span>
            <h3 style="margin:4px 0 8px;font-size:1rem">Optional Quant Extensions (Not in Class Slides)</h3>
            <p style="font-size:0.86rem;color:var(--ink-secondary);margin-bottom:10px">Kept on the separate Supplements page so main notes stay strictly scoped to Term 2 slides &amp; lectures:</p>
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${topic.supplementLinks.map(l => `<button type="button" class="pill-btn pill-btn-secondary" data-open-sup="${esc(l.supId)}">${esc(l.label)}</button>`).join('')}
            </div>
          </aside>` : ''}
      `;
    }

    if (state.currentSubtab === 'method') {
      const m = st.method;
      return `
        <section class="section-card prose-section">
          <span class="micro-label">Role 2 · Step-by-Step Solving Protocol</span>
          <h2>Execution Sequence</h2>
          <ol style="padding-left:20px">
            ${(m.steps || []).map(step => `<li style="margin-bottom:12px">${formatProse(step)}</li>`).join('')}
          </ol>
        </section>
        <section class="section-card prose-section">
          <span class="micro-label">Examiner Answer Layout</span>
          <h2>How to Present This on Exam Paper for Full Credit</h2>
          <p>${formatProse(m.examLayout)}</p>
        </section>
        ${(topic.supplementLinks && topic.supplementLinks.length) ? `
          <aside class="section-card" style="border-style:dashed">
            <span class="micro-label">Separate Self-Generated Reference Page</span>
            <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between">
              <span style="font-size:0.88rem;color:var(--ink-secondary)">Additional non-slide quantitative formulas are hosted separately:</span>
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${topic.supplementLinks.map(l => `<button type="button" class="pill-btn pill-btn-secondary" data-open-sup="${esc(l.supId)}">${esc(l.label)}</button>`).join('')}
              </div>
            </div>
          </aside>` : ''}
      `;
    }

    if (state.currentSubtab === 'examples') {
      const exList = st.examples || [];
      return `
        <div id="anim-mount"></div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:18px 0 8px">
          <div>
            <span class="micro-label" style="margin:0">Role 3 · Active Learning Walkthroughs</span>
            <h2 style="margin:2px 0 0">Classroom Problems (Try Yourself First!)</h2>
          </div>
          ${exList.length ? `<button type="button" class="pill-btn pill-btn-secondary" id="toggle-all-examples">Reveal All Solutions</button>` : ''}
        </div>
        ${exList.map((ex, idx) => `
          <section class="section-card prose-section">
            <span class="micro-label">Worked Classroom Problem ${idx + 1}</span>
            <h2>${esc(ex.title)}</h2>
            <p style="white-space:pre-line"><strong>Problem:</strong> ${formatProse(ex.problem)}</p>
            ${ex.table ? `
              <div class="data-table-wrap" style="margin:10px 0 14px">
                <table class="data-table">
                  <thead><tr>${ex.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
                  <tbody>${ex.table.rows.map(r => `<tr>${r.map(c => `<td>${formatProse(c)}</td>`).join('')}</tr>`).join('')}</tbody>
                </table>
              </div>` : ''}
            <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
              ${ex.hint ? `<button type="button" class="pill-btn pill-btn-ghost" data-toggle-hint="ex-${idx}" aria-expanded="false" aria-controls="hint-ex-${idx}">Need a Hint?</button>` : ''}
              <button type="button" class="pill-btn pill-btn-primary" data-toggle-ex="${idx}" aria-expanded="false" aria-controls="ex-sol-${idx}">Try First · Show Step-by-Step Solution →</button>
            </div>
            ${ex.hint ? `<div id="hint-ex-${idx}" class="feynman-callout" style="margin-top:10px;margin-bottom:0" hidden><strong>Hint:</strong> ${formatProse(ex.hint)}</div>` : ''}
            <div id="ex-sol-${idx}" class="case-solution" hidden>
              <ol style="padding-left:20px;margin-top:10px">
                ${ex.steps.map(s => `<li style="margin-bottom:8px">${formatProse(s)}</li>`).join('')}
              </ol>
              <div class="thesis-banner" style="margin-top:14px;margin-bottom:0">Key Insight: ${formatProse(ex.insight)}</div>
            </div>
          </section>
        `).join('')}
      `;
    }

    // Practice & Quiz tab
    const cases = (st.practiceCaseIds || []).map(id => (sub.practiceCases || []).find(c => c.id === id)).filter(Boolean);
    const quizzes = (st.quizIds || []).map(id => (sub.quizzes || []).find(q => q.id === id)).filter(Boolean);
    return `
      <h2>Sample Questions & Model Exam Answers</h2>
      ${cases.length ? cases.map(pc => renderCaseCard(pc, false)).join('') : '<p style="color:var(--ink-muted)">Review all 16 solved sample questions in the Sample Q&amp;As &amp; Cases tab.</p>'}
      <h2 style="margin-top:28px">Quick Diagnostic Check</h2>
      ${quizzes.map(q => renderQuizCard(sub, q)).join('')}
    `;
  }

  function renderCaseCard(pc, defaultOpen = false) {
    return `
      <article class="case-card prose-section" id="case-${esc(pc.id)}">
        <span class="badge">${esc(pc.tag)}</span>
        <h3 style="margin:10px 0 8px">${esc(pc.title)}</h3>
        <p style="white-space:pre-line">${formatProse(pc.prompt)}</p>
        ${pc.table ? `
          <div class="data-table-wrap" style="margin:10px 0 14px">
            <table class="data-table">
              <thead><tr>${pc.table.headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
              <tbody>${pc.table.rows.map(r => `<tr>${r.map(c => `<td>${formatProse(c)}</td>`).join('')}</tr>`).join('')}</tbody>
            </table>
          </div>` : ''}
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          ${pc.hint ? `<button type="button" class="pill-btn pill-btn-ghost" data-toggle-hint="case-${esc(pc.id)}" aria-expanded="false" aria-controls="hint-case-${esc(pc.id)}">Need a Hint?</button>` : ''}
          <button type="button" class="pill-btn ${defaultOpen ? 'pill-btn-secondary' : 'pill-btn-primary'}" data-toggle-sol="${esc(pc.id)}" aria-expanded="${defaultOpen}" aria-controls="sol-${esc(pc.id)}">
            ${defaultOpen ? 'Hide Model Exam Answer' : 'Try First · View Model Exam Answer →'}
          </button>
        </div>
        ${pc.hint ? `<div id="hint-case-${esc(pc.id)}" class="feynman-callout" style="margin-top:10px;margin-bottom:0" hidden><strong>Hint:</strong> ${formatProse(pc.hint)}</div>` : ''}
        <div id="sol-${esc(pc.id)}" class="case-solution" ${defaultOpen ? '' : 'hidden'}>
          <div class="thesis-banner">Direct Answer: ${formatProse(pc.thesis)}</div>
          <h4>Full Written Solution</h4>
          <div style="display:grid;gap:10px;margin-bottom:12px">
            ${pc.working.map(w => `<p style="margin:0;color:var(--ink-secondary)">${formatProse(w)}</p>`).join('')}
          </div>
          <p><strong>Practical Takeaway:</strong> ${formatProse(pc.interpretation)}</p>
          <div class="rubric-grid">
            <div class="rubric-col rubric-good">
              <h4>✓ What Earns Full Marks</h4>
              <ul style="padding-left:18px;margin:0;font-size:0.86rem">${pc.rubric.fullCredit.map(x => `<li>${formatProse(x)}</li>`).join('')}</ul>
            </div>
            <div class="rubric-col rubric-trap">
              <h4>⚠ Common Mistake to Avoid</h4>
              <ul style="padding-left:18px;margin:0;font-size:0.86rem">${pc.rubric.trap.map(x => `<li>${formatProse(x)}</li>`).join('')}</ul>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function renderQuizCard(sub, q) {
    const qKey = `${sub.id}:${q.id}`;
    const saved = state.quizState[qKey] || { status: 'idle', retries: 0 };
    const drawerClass = saved.status === 'correct' ? 'state-correct' : saved.status === 'wrong' ? 'state-wrong' : '';
    return `
      <article class="quiz-card" id="quiz-${esc(q.id)}" data-quiz-id="${esc(q.id)}">
        <div class="quiz-body">
          <span class="micro-label">${q.type === 'numeric' ? 'Numeric Check' : 'Concept Check'}</span>
          <h3 style="margin:4px 0 12px">${formatProse(q.question)}</h3>
          ${q.type === 'mcq' ? `
            <div class="quiz-options" role="radiogroup" aria-label="Quiz options">
              ${q.options.map((opt, idx) => `
                <button type="button" class="quiz-opt" data-q-opt="${idx}">${String.fromCharCode(65 + idx)}. ${formatProse(opt)}</button>
              `).join('')}
            </div>
          ` : `
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
              <input type="number" step="any" class="field-input" style="max-width:200px" data-q-num placeholder="Enter number…" aria-label="Numeric answer">
              <span class="mono" style="color:var(--ink-muted)">${esc(q.unit || '')}</span>
              <button type="button" class="pill-btn pill-btn-primary" data-q-submit>Check Answer</button>
            </div>
          `}
        </div>
        <div class="quiz-drawer ${drawerClass}">
          <div>
            ${saved.status === 'correct'
              ? `<strong>✓ CORRECT${saved.retries ? ' (after retry)' : ''}:</strong> ${formatProse(q.explanation)}`
              : saved.status === 'wrong'
                ? `<strong>TRY ONCE MORE:</strong> ${formatProse(q.hint)}`
                : 'Select an answer above to test your understanding.'}
          </div>
        </div>
      </article>
    `;
  }

  function wireCasesAndQuizzes(root, sub) {
    $$('[data-toggle-hint]', root).forEach(btn => {
      btn.onclick = () => {
        const box = $(`#hint-${btn.dataset.toggleHint}`, root);
        if (!box) return;
        const open = box.hidden;
        box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Hide Hint' : 'Need a Hint?';
      };
    });

    $$('[data-toggle-ex]', root).forEach(btn => {
      btn.onclick = () => {
        const box = $(`#ex-sol-${btn.dataset.toggleEx}`, root);
        if (!box) return;
        const open = box.hidden;
        box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Hide Step-by-Step Solution' : 'Try First · Show Step-by-Step Solution →';
      };
    });

    let exAllOpen = false;
    const toggleAllEx = $('#toggle-all-examples', root);
    if (toggleAllEx) {
      toggleAllEx.onclick = () => {
        exAllOpen = !exAllOpen;
        toggleAllEx.textContent = exAllOpen ? 'Hide All Solutions' : 'Reveal All Solutions';
        $$('[data-toggle-ex]', root).forEach(b => {
          const box = $(`#ex-sol-${b.dataset.toggleEx}`, root);
          if (box) box.hidden = !exAllOpen;
          b.setAttribute('aria-expanded', String(exAllOpen));
          b.textContent = exAllOpen ? 'Hide Step-by-Step Solution' : 'Try First · Show Step-by-Step Solution →';
        });
      };
    }

    $$('[data-toggle-sol]', root).forEach(btn => {
      btn.onclick = () => {
        const box = $(`#sol-${btn.dataset.toggleSol}`, root);
        const open = box.hidden;
        box.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? 'Hide Model Exam Answer' : 'Try First · View Model Exam Answer →';
      };
    });

    $$('[data-quiz-id]', root).forEach(card => {
      const q = (sub.quizzes || []).find(x => x.id === card.dataset.quizId);
      if (!q) return;
      const qKey = `${sub.id}:${q.id}`;
      const cur = state.quizState[qKey] || { status: 'idle', retries: 0 };

      function grade(isRight) {
        if (isRight) {
          state.quizState[qKey] = { status: 'correct', retries: cur.retries };
        } else {
          state.quizState[qKey] = { status: 'wrong', retries: (cur.retries || 0) + 1 };
        }
        saveProgress();
        const tmp = document.createElement('div');
        tmp.innerHTML = renderQuizCard(sub, q);
        card.replaceWith(tmp.firstElementChild);
        wireCasesAndQuizzes(root, sub);
      }

      $$('[data-q-opt]', card).forEach(optBtn => {
        optBtn.onclick = () => grade(Number(optBtn.dataset.qOpt) === q.answer);
      });
      const subBtn = $('[data-q-submit]', card);
      if (subBtn) {
        subBtn.onclick = () => {
          const val = parseFloat($('[data-q-num]', card).value);
          if (Number.isNaN(val)) return;
          grade(Math.abs(val - q.answer) <= (q.tolerance || 0.5));
        };
      }
    });
  }

  function renderFormulaLab(root, sub) {
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <span class="badge">${esc(sub.code)} · Live Formula Lab</span>
          <h1>Interactive Numerical Calculators</h1>
          <p class="topic-subtitle">Change demand, holding rates, lead times, or Z-scores and verify step-by-step numbers in real time.</p>
        </div>
        <div id="calc-mount"></div>
      </div>`;
    if (window.StudyCalculators) window.StudyCalculators.renderAll($('#calc-mount', root));
  }

  function renderGlossary(root, sub) {
    const sorted = [...(sub.glossary || [])].sort((a, b) => a.term.localeCompare(b.term));
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <span class="badge">${esc(sub.code)} · Glossary A–Z</span>
          <h1>Key Terms, Acronyms & Frameworks</h1>
          <p class="topic-subtitle">Click any term across the guide for an instant Concept Card Popover with Web Lookup.</p>
        </div>
        <div class="course-grid">
          ${sorted.map(g => `
            <article class="course-card" id="glossary-${slugify(g.term)}">
              <div>
                <span class="micro-label">${esc(g.fullForm)}</span>
                <h2 style="margin:2px 0 8px;font-size:1.15rem">${esc(g.term)}</h2>
                <p style="font-size:0.9rem;color:var(--ink-secondary)">${esc(g.definition)}</p>
                ${g.formula ? `<div class="popover-formula">${formatInlineMathHtml(g.formula)}</div>` : ''}
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px">
                <button type="button" class="pill-btn pill-btn-ghost" data-jump-topic="${esc(g.topicId)}">Open Topic →</button>
                <a href="https://www.google.com/search?q=${encodeURIComponent(g.term + ' ' + sub.title + ' explained')}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-ghost">Web ↗</a>
              </div>
            </article>
          `).join('')}
        </div>
      </div>`;
    $$('[data-jump-topic]', root).forEach(b => {
      b.onclick = () => navigate({ view: 'topic', topicId: b.dataset.jumpTopic, subtab: 'concept' });
    });
  }

  function renderFlashcards(root, sub) {
    const cards = sub.flashcards || [];
    const idx = Math.min(state.flashIdx, Math.max(0, cards.length - 1));
    const fc = cards[idx];
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <span class="badge">${esc(sub.code)} · Active Recall</span>
          <h1>Exam Flashcards (${idx + 1} / ${cards.length})</h1>
          <p class="topic-subtitle">Click the card or press Space to flip between prompt and answer.</p>
        </div>
        ${fc ? `
          <div class="flashcard-wrap">
            <button type="button" class="flashcard" id="fc-card" aria-label="Flip flashcard">
              <span class="badge" style="margin-bottom:14px">${esc(fc.module)} · ${state.flashFlipped ? 'Answer' : 'Question'}</span>
              <div style="font-size:1.12rem;font-weight:600">${formatProse(state.flashFlipped ? fc.back : fc.front)}</div>
            </button>
            <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
              <button type="button" class="pill-btn" id="fc-prev">◀ Previous</button>
              <button type="button" class="pill-btn pill-btn-primary" id="fc-flip">Flip Card</button>
              <button type="button" class="pill-btn" id="fc-next">Next ▶</button>
            </div>
          </div>
        ` : '<p>No flashcards yet.</p>'}
      </div>`;
    if (fc) {
      const flip = () => { state.flashFlipped = !state.flashFlipped; renderFlashcards(root, sub); };
      $('#fc-card', root).onclick = flip;
      $('#fc-flip', root).onclick = flip;
      $('#fc-prev', root).onclick = () => { state.flashIdx = (idx - 1 + cards.length) % cards.length; state.flashFlipped = false; renderFlashcards(root, sub); };
      $('#fc-next', root).onclick = () => { state.flashIdx = (idx + 1) % cards.length; state.flashFlipped = false; renderFlashcards(root, sub); };
    }
  }

  function renderCasesPage(root, sub) {
    let allOpen = false;
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <div class="topic-meta-row">
            <span class="badge badge-ready">${esc(sub.code)} · End-Term Sample Paper</span>
            <button type="button" class="pill-btn pill-btn-secondary" id="toggle-all-answers">Reveal All Answers</button>
          </div>
          <h1>Sample Questions &amp; Self-Check Cases</h1>
          <p class="topic-subtitle">Attempt each Section A numerical &amp; Section B theory prompt using its table or hint first, then click to verify against humanised model solutions.</p>
        </div>
        ${(sub.practiceCases || []).map(pc => renderCaseCard(pc, false)).join('')}
      </div>`;
    wireCasesAndQuizzes(root, sub);
    const toggleBtn = $('#toggle-all-answers', root);
    if (toggleBtn) {
      toggleBtn.onclick = () => {
        allOpen = !allOpen;
        toggleBtn.textContent = allOpen ? 'Hide All Answers' : 'Reveal All Answers';
        $$('[data-toggle-sol]', root).forEach(b => {
          const box = $(`#sol-${b.dataset.toggleSol}`, root);
          if (box) box.hidden = !allOpen;
          b.setAttribute('aria-expanded', String(allOpen));
          b.textContent = allOpen ? 'Hide Model Exam Answer' : 'Try First · View Model Exam Answer →';
        });
      };
    }
  }

  function renderQuizPage(root, sub) {
    const qs = sub.quizzes || [];
    const correctCount = qs.filter(q => state.quizState[`${sub.id}:${q.id}`]?.status === 'correct').length;
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <div class="topic-meta-row">
            <span class="badge">${esc(sub.code)} · Quiz Arena</span>
            <span class="badge badge-ready">Score: ${correctCount} / ${qs.length}</span>
          </div>
          <h1>Self-Testing Quiz Bank</h1>
          <p class="topic-subtitle">Instant hints on retry and step-by-step explanations upon mastery.</p>
        </div>
        ${qs.map(q => renderQuizCard(sub, q)).join('')}
      </div>`;
    wireCasesAndQuizzes(root, sub);
  }

  let examTimerHandle = null;
  function renderMockExam(root, sub) {
    if (examTimerHandle) { clearInterval(examTimerHandle); examTimerHandle = null; }
    const me = sub.mockExam;
    const zRows = sub.zTable || [];
    const cases = sub.practiceCases || [];
    let secondsLeft = (me?.durationMinutes || 120) * 60;

    function fmtTime(sec) {
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <div class="topic-meta-row">
            <span class="badge badge-ready">${esc(sub.code)} · Official Exam Pattern</span>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <span class="mono badge" id="exam-clock" style="font-size:0.95rem">${fmtTime(secondsLeft)}</span>
              <button type="button" class="pill-btn pill-btn-primary" id="exam-timer-start">Start 2h Timer</button>
              <button type="button" class="pill-btn pill-btn-ghost" id="exam-timer-reset">Reset</button>
            </div>
          </div>
          <h1>${esc(me?.title || 'End-Term Mock Exam Paper')}</h1>
          <p class="topic-subtitle">${esc(me?.instructions || '')}</p>
        </div>

        ${(me?.questions || []).map(q => {
          const optCases = (q.caseIds || []).map(id => cases.find(c => c.id === id)).filter(Boolean);
          return `
            <section class="section-card">
              <span class="badge ${q.compulsory ? 'badge-ready' : ''}">${esc(q.label)}</span>
              <div style="margin-top:12px">
                ${optCases.map((pc, idx) => `
                  <div style="${idx > 0 ? 'margin-top:18px;padding-top:18px;border-top:1px dashed var(--border-subtle)' : ''}">
                    <span class="micro-label">${q.compulsory ? (idx === 0 ? 'Part A (Quant / Sequencing)' : 'Part B (Seminar Case)') : (idx === 0 ? 'Option A' : 'OR · Option B')}</span>
                    ${renderCaseCard(pc)}
                  </div>
                `).join('')}
              </div>
            </section>`;
        }).join('')}

        ${zRows.length ? `
          <section class="section-card" id="z-table-section">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:10px">
              <div>
                <span class="micro-label">Standard Normal Distribution Table (Exam Handout)</span>
                <h2 style="margin:4px 0 0">Area from 0 to z (Cumulative Prob = 0.5000 + Table Value)</h2>
              </div>
              <div style="display:flex;gap:8px;align-items:center">
                <label for="z-lookup-input" class="micro-label" style="margin:0">Highlight z:</label>
                <input id="z-lookup-input" type="text" class="field-input mono" style="width:96px" placeholder="e.g. 1.64" aria-label="Lookup z value">
              </div>
            </div>
            <div id="z-lookup-readout" class="mono" style="font-size:0.86rem;color:var(--accent-primary);margin-bottom:10px">Type z (0.00 to 3.09) — e.g. z=1.64 gives 0.4495 → CSL = 94.95%</div>
            <div class="data-table-wrap" style="max-height:380px;overflow:auto">
              <table class="data-table mono" style="font-size:0.78rem">
                <thead><tr><th>z</th>${[0,1,2,3,4,5,6,7,8,9].map(h => `<th>.0${h}</th>`).join('')}</tr></thead>
                <tbody>
                  ${zRows.map(r => `<tr><th>${esc(r.z)}</th>${r.cols.map((val, cIdx) => `<td data-zcell="${esc(r.z)}${cIdx}">${esc(val)}</td>`).join('')}</tr>`).join('')}
                </tbody>
              </table>
            </div>
          </section>` : ''}
      </div>`;

    wireCasesAndQuizzes(root, sub);
    const clock = $('#exam-clock', root);
    const startBtn = $('#exam-timer-start', root);
    if (startBtn) {
      startBtn.onclick = () => {
        if (examTimerHandle) {
          clearInterval(examTimerHandle);
          examTimerHandle = null;
          startBtn.textContent = 'Resume Timer';
        } else {
          startBtn.textContent = 'Pause Timer';
          examTimerHandle = setInterval(() => {
            if (secondsLeft > 0) secondsLeft -= 1;
            if (clock) clock.textContent = fmtTime(secondsLeft);
            if (secondsLeft === 0) { clearInterval(examTimerHandle); examTimerHandle = null; }
          }, 1000);
        }
      };
    }
    const resetBtn = $('#exam-timer-reset', root);
    if (resetBtn) {
      resetBtn.onclick = () => {
        if (examTimerHandle) { clearInterval(examTimerHandle); examTimerHandle = null; }
        secondsLeft = (me?.durationMinutes || 120) * 60;
        if (clock) clock.textContent = fmtTime(secondsLeft);
        if (startBtn) startBtn.textContent = 'Start 2h Timer';
      };
    }
    const zInp = $('#z-lookup-input', root);
    if (zInp) {
      zInp.oninput = () => {
        $$('[data-zcell]', root).forEach(td => { td.style.background = ''; td.style.fontWeight = ''; });
        const v = parseFloat(zInp.value);
        const readout = $('#z-lookup-readout', root);
        if (Number.isNaN(v) || v < 0 || v > 3.09) return;
        const key = v.toFixed(2);
        const cell = $(`[data-zcell="${key}"]`, root);
        if (cell) {
          cell.style.background = 'var(--accent-soft, rgba(59,130,246,0.22))';
          cell.style.fontWeight = '700';
          cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
          const area = parseFloat(cell.textContent);
          readout.textContent = `z = ${key} → Area(0 to z) = ${area.toFixed(4)} → Right-tail CSL = ${((0.5 + area) * 100).toFixed(2)}%`;
        }
      };
    }
  }

  function renderSessionsOverview(root, sub) {
    const ov = sub.sessionsOverview;
    if (!ov) {
      root.innerHTML = `<div class="content-container"><section class="section-card"><p>No Sessions 9–16 breakdown defined for ${esc(sub.code)}.</p></section></div>`;
      return;
    }
    let filterMode = 'all';

    function drawOverview() {
      const shown = filterMode === 'priority'
        ? (ov.topics || []).filter(t => String(t.priority).includes('Exam Priority'))
        : (ov.topics || []);

      root.innerHTML = `
        <div class="content-container">
          <div class="topic-header">
            <div class="topic-meta-row">
              <span class="badge badge-ready">${esc(sub.code)} · End-Term Priority Guide</span>
              <button type="button" class="pill-btn pill-btn-secondary" id="ov-go-mock">Open 50-Mark Mock Paper →</button>
            </div>
            <h1>${esc(ov.title)}</h1>
            <p class="topic-subtitle">${esc(ov.subtitle)}</p>
          </div>

          <section class="section-card">
            <span class="micro-label">Syllabus Roadmap · Sessions 9 through 16</span>
            <h2 style="margin-bottom:12px">Session-by-Session Source Map</h2>
            <div class="course-grid">
              ${(ov.sessionMap || []).map(sm => `
                <article class="calc-card" style="padding:14px 16px">
                  <span class="badge">${esc(sm.session)}</span>
                  <h3 style="margin:8px 0 4px;font-size:1rem">${esc(sm.title)}</h3>
                  <p style="font-size:0.8rem;color:var(--ink-muted);margin:0 0 10px">${esc(sm.sources)}</p>
                  <button type="button" class="pill-btn pill-btn-ghost" data-ov-map-view="${esc(sm.view)}" data-ov-map-topic="${esc(sm.topicId)}" data-ov-map-sub="${esc(sm.subtab)}">Open Module →</button>
                </article>
              `).join('')}
            </div>
          </section>

          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:20px 0 14px">
            <div class="segmented-control" role="group" aria-label="Filter Sessions 9 to 16 topics">
              <button type="button" class="seg-btn ${filterMode === 'all' ? 'active' : ''}" data-ov-filter="all">All 13 Modules (10 Core + Sessions 9–16)</button>
              <button type="button" class="seg-btn ${filterMode === 'priority' ? 'active' : ''}" data-ov-filter="priority">Top 10 Exam Priority List Only</button>
            </div>
            <span class="mono" style="font-size:0.78rem;color:var(--ink-muted)">Showing ${shown.length} detailed topic cards</span>
          </div>

          ${shown.map(item => `
            <article class="section-card prose-section" id="${esc(item.id)}">
              <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:8px">
                <span class="badge ${String(item.priority).includes('Exam Priority') ? 'badge-ready' : 'badge-preview'}">${esc(item.priority)}</span>
                <span class="badge">${esc(item.sessionTag)}</span>
              </div>
              <h2 style="margin-bottom:8px">${esc(item.title)}</h2>
              <p>${formatProse(item.fullConcept)}</p>
              <ul style="padding-left:20px;margin:10px 0">
                ${(item.keyPoints || []).map(kp => `<li style="margin-bottom:6px">${formatProse(kp)}</li>`).join('')}
              </ul>
              <div class="rubric-col rubric-trap" style="margin:12px 0">
                <strong style="font-size:0.84rem">⚠ Exam Trap:</strong> <span style="font-size:0.86rem">${formatProse(item.examTrap)}</span>
              </div>
              <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
                ${(item.links || []).map((lk, lIdx) => `
                  <button type="button" class="pill-btn ${lk.kind === 'sup' ? 'pill-btn-secondary' : lIdx === 0 ? 'pill-btn-primary' : 'pill-btn-accent'}"
                    data-ov-jump="${lIdx}" data-ov-card="${esc(item.id)}"
                    style="${lk.kind === 'sup' ? 'border-style:dashed' : ''}">
                    ${esc(lk.label)} →
                  </button>
                `).join('')}
              </div>
            </article>
          `).join('')}
        </div>`;

      const mockBtn = $('#ov-go-mock', root);
      if (mockBtn) mockBtn.onclick = () => navigate({ view: 'mock-exam', topicId: null });

      $$('[data-ov-filter]', root).forEach(b => {
        b.onclick = () => { filterMode = b.dataset.ovFilter; drawOverview(); autoLinkFirstTerms(root, sub); };
      });
      $$('[data-ov-map-view]', root).forEach(b => {
        b.onclick = () => navigate({ view: b.dataset.ovMapView, topicId: b.dataset.ovMapTopic || null, subtab: b.dataset.ovMapSub || 'concept' });
      });
      $$('[data-ov-jump]', root).forEach(b => {
        b.onclick = () => {
          const card = (ov.topics || []).find(x => x.id === b.dataset.ovCard);
          const lk = card?.links?.[Number(b.dataset.ovJump)];
          if (!lk) return;
          navigate({ view: lk.view, topicId: lk.topicId || null, subtab: lk.subtab || 'concept' }, lk.scrollSel || null);
        };
      });
    }

    drawOverview();
  }

  function renderSupplements(root, sub) {
    const sup = sub.supplements;
    if (!sup) {
      root.innerHTML = `<div class="content-container"><section class="section-card"><p>No separate web supplements defined for ${esc(sub.code)}.</p></section></div>`;
      return;
    }
    root.innerHTML = `
      <div class="content-container">
        <div class="topic-header">
          <div class="topic-meta-row">
            <span class="badge">${esc(sub.code)} · Separate Reference Page</span>
            <button type="button" class="pill-btn pill-btn-secondary" id="sup-back-main">← Back to Main ${esc(sub.code)} Guide</button>
          </div>
          <h1>${esc(sup.title)}</h1>
          <p class="topic-subtitle">${esc(sup.subtitle)}</p>
        </div>
        <div class="feynman-callout prose-section">
          <span class="micro-label">Strict Source Boundary</span>
          <p style="margin:0">${formatProse(sup.disclaimer)}</p>
        </div>
        ${(sup.items || []).map(item => `
          <article class="section-card prose-section" id="${esc(item.id)}">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px">
              <span class="badge">Linked Main Topic: ${esc(item.linkedTopicLabel)}</span>
              <button type="button" class="pill-btn pill-btn-ghost" data-jump-topic="${esc(item.linkedTopicId)}">Open ${esc(item.linkedTopicLabel)} →</button>
            </div>
            <h2>${esc(item.title)}</h2>
            <p style="font-size:0.86rem;color:var(--ink-muted)"><strong>Why separated:</strong> ${esc(item.whyAbsent)}</p>
            <p>${formatProse(item.summary)}</p>
            <div class="popover-formula mono" style="margin:12px 0;white-space:pre-line">${esc((item.formulas || []).join('\n'))}</div>
            <div class="thesis-banner" style="margin-bottom:0"><strong>Worked Check:</strong> ${formatProse(item.workedExample)}</div>
          </article>
        `).join('')}
      </div>`;
    const backBtn = $('#sup-back-main', root);
    if (backBtn) backBtn.onclick = () => navigate({ view: 'start-here', topicId: null });
    $$('[data-jump-topic]', root).forEach(b => {
      b.onclick = () => navigate({ view: 'topic', topicId: b.dataset.jumpTopic, subtab: 'concept' });
    });
  }

  // ---------------- Auto-Link Glossary (First Occurrence Per Section, With Aliases) ----------------
  function autoLinkFirstTerms(root, sub) {
    const glossary = (sub.glossary || []).filter(g => g.term && g.term.length >= 2);
    if (!glossary.length) return;
    const phraseMap = new Map();
    glossary.forEach(g => {
      [g.term, ...(g.aliases || [])].forEach(p => {
        if (p && p.length >= 2) phraseMap.set(p.toLowerCase(), g);
      });
    });
    const allPhrases = Array.from(phraseMap.keys()).sort((a, b) => b.length - a.length);
    if (!allPhrases.length) return;
    const escaped = allPhrases.map(p => p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const regex = new RegExp(`\\b(${escaped.join('|')})s?\\b`, 'gi');

    $$('.prose-section', root).forEach(section => {
      const seenInSection = new Set();
      const walker = document.createTreeWalker(section, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          if (p.closest('h1,h2,h3,h4,h5,h6,code,pre,a,button,.glossary-term,.micro-label,.inline-formula-btn,.inline-math,.math-expr')) return NodeFilter.FILTER_REJECT;
          return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      const textNodes = [];
      let cur;
      while ((cur = walker.nextNode())) textNodes.push(cur);

      textNodes.forEach(tn => {
        const val = tn.nodeValue;
        regex.lastIndex = 0;
        let m;
        let lastIdx = 0;
        const frag = document.createDocumentFragment();
        let changed = false;

        while ((m = regex.exec(val)) !== null) {
          const matched = m[0];
          const base = m[1].toLowerCase();
          const g = phraseMap.get(base) || phraseMap.get(matched.toLowerCase());
          if (!g || seenInSection.has(g.term.toLowerCase())) continue;
          seenInSection.add(g.term.toLowerCase());
          changed = true;
          if (m.index > lastIdx) frag.appendChild(document.createTextNode(val.slice(lastIdx, m.index)));
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'glossary-term';
          btn.textContent = matched;
          btn.dataset.termKey = g.term.toLowerCase();
          btn.setAttribute('aria-label', `Define ${g.fullForm || g.term}`);
          btn.onmouseenter = (e) => scheduleHoverPopover(e.currentTarget, g, sub);
          btn.onmouseleave = () => scheduleHidePopover();
          btn.onclick = (e) => {
            clearPopoverTimers();
            popoverPinned = true;
            openPopover(e.currentTarget, g, sub, true);
          };
          frag.appendChild(btn);
          lastIdx = m.index + matched.length;
        }
        if (changed) {
          if (lastIdx < val.length) frag.appendChild(document.createTextNode(val.slice(lastIdx)));
          tn.parentNode.replaceChild(frag, tn);
        }
      });
    });
  }

  // ---------------- Theme-Matched Floating Concept Cloud (Smooth Hover + Click Pin) ----------------
  let hoverShowTimer = null;
  let hoverHideTimer = null;
  let popHideDomTimer = null;
  let popoverPinned = false;

  function clearPopoverTimers() {
    if (hoverShowTimer) { clearTimeout(hoverShowTimer); hoverShowTimer = null; }
    if (hoverHideTimer) { clearTimeout(hoverHideTimer); hoverHideTimer = null; }
    if (popHideDomTimer) { clearTimeout(popHideDomTimer); popHideDomTimer = null; }
  }

  function scheduleHoverPopover(anchorEl, g, sub) {
    if (popoverPinned) return;
    clearPopoverTimers();
    hoverShowTimer = setTimeout(() => {
      openPopover(anchorEl, g, sub, false);
    }, 150);
  }

  function scheduleHidePopover() {
    if (popoverPinned) return;
    if (hoverShowTimer) { clearTimeout(hoverShowTimer); hoverShowTimer = null; }
    hoverHideTimer = setTimeout(() => {
      closePopover(false);
    }, 260);
  }

  function openPopover(anchorEl, g, sub, pin = true) {
    clearPopoverTimers();
    popoverPinned = pin;
    const pop = $('#term-popover');
    $('#popover-fullform').textContent = `FULL FORM · ${g.fullForm || sub.code}`;
    $('#popover-term-title').textContent = g.term;
    $('#popover-def').textContent = g.definition;
    const fWrap = $('#popover-formula-wrap');
    if (g.formula) {
      fWrap.hidden = false;
      const mIdx = matchFormulaIndex(g.formula);
      const pf = $('#popover-formula');
      pf.innerHTML = formatInlineMathHtml(g.formula) + (mIdx >= 0 ? ` <button type="button" class="pill-btn pill-btn-ghost" id="pop-open-anatomy" style="margin-top:6px">Glow Diagram ✦</button>` : '');
      const popBtn = $('#pop-open-anatomy', pf);
      if (popBtn) popBtn.onclick = () => { closePopover(true); openFormulaModal(sub, mIdx); };
    } else {
      fWrap.hidden = true;
    }
    $('#popover-jump').onclick = () => {
      closePopover(true);
      navigate({ subject: sub.id, view: 'topic', topicId: g.topicId, subtab: 'concept' });
    };
    $('#popover-web').href = `https://www.google.com/search?q=${encodeURIComponent(g.term + ' ' + (g.fullForm || '') + ' operations supply chain explained')}`;

    pop.onmouseenter = () => clearPopoverTimers();
    pop.onmouseleave = () => scheduleHidePopover();

    pop.hidden = false;
    const rect = anchorEl.getBoundingClientRect();
    const popW = Math.min(390, window.innerWidth - 24);
    const left = Math.min(window.innerWidth - popW - 12, Math.max(12, rect.left));
    const top = (rect.bottom + 250 < window.innerHeight) ? rect.bottom + 8 : Math.max(66, rect.top - 230);
    pop.style.left = `${left}px`;
    pop.style.top = `${top}px`;
    requestAnimationFrame(() => pop.classList.add('cloud-open'));

    if (pin) {
      state.lastFocusEl = anchorEl;
      $('#popover-close').focus();
    }
  }

  function closePopover(restoreFocus = true) {
    clearPopoverTimers();
    popoverPinned = false;
    const pop = $('#term-popover');
    if (!pop.hidden) {
      pop.classList.remove('cloud-open');
      popHideDomTimer = setTimeout(() => {
        popHideDomTimer = null;
        if (!pop.classList.contains('cloud-open')) pop.hidden = true;
      }, 240);
      if (restoreFocus && state.lastFocusEl && document.contains(state.lastFocusEl)) state.lastFocusEl.focus();
    }
  }

  // ---------------- Instant Search (Fuzzy + Scope + Category) ----------------
  function fuzzyScore(query, item) {
    const q = query.trim().toLowerCase();
    if (!q) return 0;
    const hayTitle = item.title.toLowerCase();
    const hayText = (item.title + ' ' + item.text).toLowerCase();
    if (hayTitle.includes(q)) return 100;
    if (hayText.includes(q)) return 65;
    const tokens = q.split(/\s+/).filter(Boolean);
    let score = 0;
    for (const tk of tokens) {
      if (hayTitle.includes(tk)) score += 30;
      else if (hayText.includes(tk)) score += 15;
      else {
        // Subsequence fuzzy tolerance
        let qi = 0;
        for (let i = 0; i < hayTitle.length && qi < tk.length; i++) {
          if (hayTitle[i] === tk[qi]) qi++;
        }
        if (qi === tk.length && tk.length >= 3) score += 10;
      }
    }
    return score;
  }

  function highlightSnippet(text, query) {
    const clean = esc(text.slice(0, 170));
    const tokens = query.trim().split(/\s+/).filter(t => t.length >= 2);
    if (!tokens.length) return clean;
    const re = new RegExp(`(${tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'gi');
    return clean.replace(re, '<mark>$1</mark>') + (text.length > 170 ? '…' : '');
  }

  async function runSearch() {
    await loadAllSubjectsForSearch();
    const q = $('#search-input').value;
    const box = $('#search-results');
    const items = state.searchIndex.filter(it => {
      if (state.searchScope === 'current' && it.subjectId !== state.currentSubject) return false;
      if (state.searchCat !== 'all' && it.category !== state.searchCat) return false;
      return true;
    });

    const ranked = q.trim()
      ? items.map(it => ({ it, sc: fuzzyScore(q, it) })).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 24)
      : items.slice(0, 14).map(it => ({ it, sc: 1 }));

    const sci = window.StudySciCalc;
    const mathVal = sci ? sci.looksLikeMath(q) : null;
    const showCalcHit = sci && sci.matchesSearch(q);
    const calcHitHtml = showCalcHit ? `
      <button type="button" class="search-hit" id="search-open-scicalc" data-scicalc-expr="${mathVal ? esc(q.trim()) : ''}">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px">
          <span class="badge badge-ready">ALL SUBJECTS · TOOL</span>
          <span class="micro-label" style="margin:0">${mathVal ? `Instant Result = ${esc(mathVal)}` : 'Casio fx-991EX ClassWiz'}</span>
        </div>
        <div style="font-weight:700">${mathVal ? `Evaluate "${esc(q.trim())}" = ${esc(mathVal)} in Scientific Calculator` : 'Scientific Calculator (SHIFT · ALPHA · S⇔D · SOLVE · ∫ · d/dx)'}</div>
        <div style="font-size:0.84rem;color:var(--ink-secondary)">Full dual-layer SHIFT (gold) &amp; ALPHA (red) scientific keypad, fractions, memory registers (A–F, X, Y, M), and normal distribution.</div>
      </button>` : '';

    if (!ranked.length && !showCalcHit) {
      box.innerHTML = `<div style="padding:20px;text-align:center;color:var(--ink-muted)">No matches found. Try switching to <strong>All Subjects</strong> or <a href="https://www.google.com/search?q=${encodeURIComponent(q)}" target="_blank" rel="noopener noreferrer">search the web ↗</a>.</div>`;
      return;
    }

    box.innerHTML = calcHitHtml + ranked.map(({ it }) => `
      <button type="button" class="search-hit" data-hit-id="${esc(it.id)}">
        <div style="display:flex;gap:8px;align-items:center;margin-bottom:4px">
          <span class="badge">${esc(it.subjectCode)}</span>
          <span class="micro-label" style="margin:0">${esc(it.breadcrumb)}</span>
        </div>
        <div style="font-weight:700">${highlightSnippet(it.title, q)}</div>
        <div style="font-size:0.84rem;color:var(--ink-secondary)">${highlightSnippet(it.text, q)}</div>
      </button>
    `).join('');

    const calcBtn = $('#search-open-scicalc', box);
    if (calcBtn) {
      calcBtn.onclick = () => {
        const expr = calcBtn.dataset.scicalcExpr || '';
        closeSearchModal();
        window.StudySciCalc?.open(expr);
      };
    }

    $$('[data-hit-id]', box).forEach(btn => {
      btn.onclick = () => {
        const hit = ranked.find(r => r.it.id === btn.dataset.hitId)?.it;
        if (!hit) return;
        closeSearchModal();
        navigate({ subject: hit.subjectId, view: hit.view, topicId: hit.topicId, subtab: hit.subtab }, hit.targetSel);
      };
    });
  }

  function openSearchModal() {
    state.lastFocusEl = document.activeElement;
    $('#search-modal').hidden = false;
    $('#search-input').focus();
    runSearch();
  }
  function closeSearchModal() {
    $('#search-modal').hidden = true;
    if (state.lastFocusEl && document.contains(state.lastFocusEl)) state.lastFocusEl.focus();
  }

  // ---------------- Offline Rule-Based "Ask the Guide" Drawer ----------------
  async function handleGuideQuery(raw) {
    const q = raw.trim();
    if (!q) return;
    const msgList = $('#guide-messages');
    msgList.insertAdjacentHTML('beforeend', `<div class="guide-msg guide-msg-user">${esc(q)}</div>`);

    await loadAllSubjectsForSearch();
    const low = q.toLowerCase();
    const nums = (q.match(/-?\d+(\.\d+)?/g) || []).map(Number);
    let replyHtml = '';

    if (low.includes('eoq') && nums.length >= 3) {
      const [D, S, Hraw, C] = nums;
      const H = C !== undefined ? (Hraw <= 1 ? Hraw * C : (Hraw / 100) * C) : Hraw;
      const qOpt = Math.sqrt((2 * D * S) / H);
      replyHtml = `<strong>EOQ Calculator:</strong> For D=${D}, S=${S}, H=${H.toFixed(2)}: <br><span class="mono">Q* = ${qOpt.toFixed(2)} units</span> · Orders = ${(D / qOpt).toFixed(2)}/yr.`;
    } else if (low.includes('cagr') && nums.length >= 3) {
      const [v0, v1, yrs] = nums;
      const cagr = (Math.pow(v1 / v0, 1 / yrs) - 1) * 100;
      replyHtml = `<strong>CAGR (${v0} → ${v1} in ${yrs} yrs):</strong> <span class="mono">${cagr.toFixed(2)}% per year</span>.`;
    } else if (low.includes('pert') && nums.length >= 3) {
      const [a, m, b] = nums;
      const te = (a + 4 * m + b) / 6;
      const sd = (b - a) / 6;
      replyHtml = `<strong>PERT Estimate (${a}, ${m}, ${b}):</strong> <span class="mono">T_E = ${te.toFixed(2)}</span>, σ = <span class="mono">${sd.toFixed(3)}</span>, σ² = <span class="mono">${(sd * sd).toFixed(3)}</span>.`;
    } else if ((low.includes('safety') || low.includes('ss')) && nums.length >= 3) {
      const [mu, sd, z, L] = nums;
      const lead = L || 1;
      const ss = z * sd * Math.sqrt(lead);
      replyHtml = `<strong>Safety Stock & ROP:</strong> <span class="mono">SS = ${ss.toFixed(1)}</span>, <span class="mono">ROP = ${(mu * lead + ss).toFixed(1)}</span>.`;
    } else if (low.includes('takt') && nums.length >= 2) {
      const [avail, dem] = nums;
      replyHtml = `<strong>Takt Time:</strong> ${avail} / ${dem} = <span class="mono">${(avail / dem).toFixed(2)} time units/unit</span>.`;
    } else {
      const hits = state.searchIndex.map(it => ({ it, sc: fuzzyScore(q, it) })).filter(x => x.sc > 0).sort((a, b) => b.sc - a.sc).slice(0, 3);
      if (hits.length) {
        replyHtml = `<strong>Top Guide Matches:</strong><ul style="padding-left:16px;margin:6px 0">` +
          hits.map(({ it }) => `<li><button type="button" class="glossary-term" data-guide-jump="${esc(it.id)}">${esc(it.title)}</button> (${esc(it.subjectCode)})</li>`).join('') +
          `</ul>`;
      } else {
        replyHtml = `No exact offline match found for "<em>${esc(q)}</em>".`;
      }
    }

    replyHtml += `<div style="margin-top:8px"><a href="https://www.google.com/search?q=${encodeURIComponent(q + ' operations supply chain management')}" target="_blank" rel="noopener noreferrer" class="pill-btn pill-btn-ghost">Search the web ↗</a></div>`;
    msgList.insertAdjacentHTML('beforeend', `<div class="guide-msg guide-msg-bot">${replyHtml}</div>`);
    msgList.scrollTop = msgList.scrollHeight;

    $$('[data-guide-jump]', msgList).forEach(b => {
      b.onclick = () => {
        const hit = state.searchIndex.find(x => x.id === b.dataset.guideJump);
        if (hit) navigate({ subject: hit.subjectId, view: hit.view, topicId: hit.topicId, subtab: hit.subtab }, hit.targetSel);
      };
    });
  }

  // ---------------- Formula Anatomy Modal (Centered Formula + Glowing SVG Connectors) ----------------
  let activeFormulaCtx = { sub: null, idx: 0 };
  let anatomyResizeObs = null;

  function drawAnatomyLines(litTermIdx = null) {
    const stage = $('#anatomy-stage');
    const svg = $('#anatomy-svg');
    if (!stage || !svg) return;
    const sr = stage.getBoundingClientRect();
    if (!sr.width || !sr.height) return;

    const defs = `<defs>
      <filter id="anatomy-glow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="4" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>`;
    const paths = [];
    const cards = $$('.anatomy-card', stage);

    cards.forEach(card => {
      const tIdx = Number(card.dataset.termIdx);
      const col = TERM_COLORS[tIdx % TERM_COLORS.length];
      const termBtn = $(`#anatomy-center .m-term[data-term-idx="${tIdx}"]`, stage);
      if (!termBtn) return;

      const cr = card.getBoundingClientRect();
      const tr = termBtn.getBoundingClientRect();
      const isTop = Boolean(card.closest('#anatomy-top'));

      const x1 = tr.left + tr.width / 2 - sr.left;
      const y1 = (isTop ? tr.top : tr.bottom) - sr.top;
      const x2 = cr.left + cr.width / 2 - sr.left;
      const y2 = (isTop ? cr.bottom : cr.top) - sr.top;
      const dy = Math.abs(y2 - y1) * 0.55;
      const c1y = isTop ? y1 - dy : y1 + dy;
      const c2y = isTop ? y2 + dy : y2 - dy;
      const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${c1y.toFixed(1)}, ${x2.toFixed(1)} ${c2y.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;

      const isActive = litTermIdx === null || litTermIdx === tIdx;
      const haloOp = litTermIdx === tIdx ? 0.65 : isActive ? 0.28 : 0.08;
      const coreOp = litTermIdx === tIdx ? 1.0 : isActive ? 0.82 : 0.18;
      const coreW = litTermIdx === tIdx ? 3 : 2;

      paths.push(`<path class="anatomy-glow-path" d="${d}" stroke="${col}" stroke-width="6" opacity="${haloOp}" filter="url(#anatomy-glow)"/>`);
      paths.push(`<path class="anatomy-glow-path" d="${d}" stroke="${col}" stroke-width="${coreW}" opacity="${coreOp}"/>`);
      paths.push(`<circle cx="${x1.toFixed(1)}" cy="${y1.toFixed(1)}" r="${litTermIdx === tIdx ? 5 : 3.5}" fill="${col}" opacity="${coreOp}" filter="url(#anatomy-glow)"/>`);
      paths.push(`<circle cx="${x2.toFixed(1)}" cy="${y2.toFixed(1)}" r="${litTermIdx === tIdx ? 4.5 : 3}" fill="${col}" opacity="${coreOp}"/>`);
    });

    svg.setAttribute('viewBox', `0 0 ${sr.width} ${sr.height}`);
    svg.innerHTML = defs + paths.join('');
  }

  function highlightAnatomyTerm(tIdx) {
    const stage = $('#anatomy-stage');
    if (!stage) return;
    $$('.m-term, .anatomy-card', stage).forEach(el => {
      el.classList.toggle('is-lit', tIdx !== null && Number(el.dataset.termIdx) === tIdx);
    });
    drawAnatomyLines(tIdx);
  }

  function openFormulaModal(sub, idx) {
    const list = sub?.startHere?.masterFormulas || [];
    if (!list.length) return;
    const safeIdx = ((idx % list.length) + list.length) % list.length;
    activeFormulaCtx = { sub, idx: safeIdx };
    const f = list[safeIdx];
    state.lastFocusEl = document.activeElement;

    $('#formula-modal-group').textContent = `${sub.code} · ${f.group}`;
    $('#formula-modal-title').textContent = f.name;
    $('#formula-modal-when').textContent = f.when || '';
    $('#formula-modal-source').textContent = f.source || 'Course Material Verified';

    const calcBtn = $('#formula-open-calc');
    if (f.calcId) {
      calcBtn.hidden = false;
      calcBtn.onclick = () => { closeFormulaModal(); navigate({ view: 'formula-lab' }, `#${f.calcId}`); };
    } else {
      calcBtn.hidden = true;
    }

    const centerEl = $('#anatomy-center');
    centerEl.innerHTML = renderFormulaHtml(f, true);

    const terms = (f.terms && f.terms.length) ? f.terms : [{ sym: f.name, role: 'Definition', desc: f.symbols || f.when }];
    // Sort terms left-to-right by their anchor X position in #anatomy-center so glow lines never cross
    const measured = terms.map((t, i) => {
      const btn = $(`.m-term[data-term-idx="${i}"]`, centerEl);
      const x = btn ? btn.getBoundingClientRect().left : i * 100;
      return { t, i, x };
    }).sort((a, b) => a.x - b.x);

    const topItems = [];
    const bottomItems = [];
    measured.forEach((item, orderIdx) => {
      if (orderIdx % 2 === 0) topItems.push(item);
      else bottomItems.push(item);
    });

    const renderCallout = ({ t, i }) => `
      <button type="button" class="anatomy-card" data-term-idx="${i}" style="--tcol:${TERM_COLORS[i % TERM_COLORS.length]}">
        <div class="anatomy-card-sym">
          <span>${t.symAst ? renderMathAst(t.symAst, false) : renderMathText(t.sym)}</span>
          <span class="anatomy-card-role">· ${esc(t.role)}</span>
        </div>
        <p class="anatomy-card-desc">${esc(t.desc)}</p>
      </button>`;

    $('#anatomy-top').innerHTML = topItems.map(renderCallout).join('');
    $('#anatomy-bottom').innerHTML = bottomItems.map(renderCallout).join('');

    const stage = $('#anatomy-stage');
    $$('.m-term, .anatomy-card', stage).forEach(el => {
      const tid = Number(el.dataset.termIdx);
      el.onmouseenter = () => highlightAnatomyTerm(tid);
      el.onmouseleave = () => highlightAnatomyTerm(null);
      el.onfocus = () => highlightAnatomyTerm(tid);
      el.onblur = () => highlightAnatomyTerm(null);
      el.onclick = () => highlightAnatomyTerm(tid);
    });

    $('#formula-modal').hidden = false;
    $('#formula-close').focus();

    if (anatomyResizeObs) anatomyResizeObs.disconnect();
    if (window.ResizeObserver) {
      anatomyResizeObs = new ResizeObserver(() => drawAnatomyLines(null));
      anatomyResizeObs.observe(stage);
    }
    requestAnimationFrame(() => requestAnimationFrame(() => drawAnatomyLines(null)));
  }

  function closeFormulaModal() {
    const m = $('#formula-modal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if (anatomyResizeObs) { anatomyResizeObs.disconnect(); anatomyResizeObs = null; }
    if (state.lastFocusEl && document.contains(state.lastFocusEl)) state.lastFocusEl.focus();
  }

  // ---------------- Mobile Rail Drawer ----------------
  function openMobileRail() {
    $('#topic-rail').classList.add('open');
    $('#rail-backdrop').hidden = false;
    $('#mobile-rail-toggle').setAttribute('aria-expanded', 'true');
  }
  function closeMobileRail() {
    $('#topic-rail').classList.remove('open');
    $('#rail-backdrop').hidden = true;
    $('#mobile-rail-toggle').setAttribute('aria-expanded', 'false');
  }

  // ---------------- Boot ----------------
  async function boot() {
    initTheme();
    const bootEl = $('#boot-courses');
    if (bootEl) {
      try { state.coursesMeta = JSON.parse(bootEl.textContent); } catch (_) {}
    }
    if (!state.coursesMeta) {
      state.coursesMeta = await loadJson(`${BASE_PATH}/content/courses.json`);
    }
    parseRoute();
    await render();

    $('[data-nav-hub]').onclick = (e) => { e.preventDefault(); navigate({ view: 'hub' }); };
    $('#mobile-rail-toggle').onclick = () => ($('#topic-rail').classList.contains('open') ? closeMobileRail() : openMobileRail());
    $('#rail-backdrop').onclick = closeMobileRail;
    $('#popover-close').onclick = closePopover;

    $('#search-trigger').onclick = openSearchModal;
    $('#search-close').onclick = closeSearchModal;
    $('#search-modal').onclick = (e) => { if (e.target.id === 'search-modal') closeSearchModal(); };
    $('#formula-close').onclick = closeFormulaModal;
    $('#formula-modal').onclick = (e) => { if (e.target.id === 'formula-modal') closeFormulaModal(); };
    $('#formula-prev').onclick = () => openFormulaModal(activeFormulaCtx.sub, activeFormulaCtx.idx - 1);
    $('#formula-next').onclick = () => openFormulaModal(activeFormulaCtx.sub, activeFormulaCtx.idx + 1);
    $('#search-input').addEventListener('input', runSearch);
    $$('[data-search-scope]').forEach(b => {
      b.onclick = () => {
        state.searchScope = b.dataset.searchScope;
        $$('[data-search-scope]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        runSearch();
      };
    });
    $$('[data-search-cat]').forEach(b => {
      b.onclick = () => {
        state.searchCat = b.dataset.searchCat;
        $$('[data-search-cat]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-pressed', String(x === b)); });
        runSearch();
      };
    });

    $('#guide-trigger').onclick = () => {
      const dr = $('#guide-drawer');
      const open = dr.hidden;
      dr.hidden = !open;
      $('#guide-trigger').setAttribute('aria-expanded', String(open));
      if (open) $('#guide-input').focus();
    };
    $('#guide-close').onclick = () => {
      $('#guide-drawer').hidden = true;
      $('#guide-trigger').setAttribute('aria-expanded', 'false');
    };
    $('#guide-form').onsubmit = (e) => {
      e.preventDefault();
      const inp = $('#guide-input');
      handleGuideQuery(inp.value);
      inp.value = '';
    };
    $$('[data-guide-query]').forEach(b => {
      b.onclick = () => handleGuideQuery(b.dataset.guideQuery);
    });

    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        openSearchModal();
      } else if (e.key === 'Escape') {
        closeFormulaModal();
        closeSearchModal();
        closePopover();
        closeMobileRail();
        $('#guide-drawer').hidden = true;
      }
    });

    window.addEventListener('hashchange', async () => {
      parseRoute();
      await render();
    });
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
