/* SPS & HDT: smooth navigation inside the Case Room.
   - Animated page changes (View Transitions): a wall card grows into its case file, next/prev slides
     along the string, tabs slide in their own order. Falls back to a short fade where unsupported.
   - Scroll memory: coming back to the wall, the cabinet or any list puts you where you left it.
   - Arrow keys and swipe follow the string (uses the .f-nav links on any detail page).
   - A pin strip of every framework at the top of each case file.
   - Quick-find: press / (or Ctrl/Cmd+K) to jump to any framework, tab, or anything registered later. */
(function () {
  const D = window.SPS || {}, FW = D.frameworks || [];
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement, main = $('#main');
  const keyOf = url => (String(url).split('#')[1] || '/').replace(/^\/?/, '/');
  const parts = k => k.replace(/^\//, '').split('/');
  const isDetail = k => { const p = parts(k); return p.length > 1 && p[1] !== ''; };

  /* ---------- where a route sits, for slide direction ---------- */
  function tabIndex(k) {
    const tabs = $$('.tabs a').map(a => keyOf(a.getAttribute('href')));
    const first = '/' + parts(k)[0];
    let i = tabs.indexOf(k);
    if (i < 0) i = tabs.findIndex(t => t === first || t.startsWith(first + '/'));
    if (i < 0 && parts(k)[0] === 'f') i = tabs.findIndex(t => t === '/files');
    return i < 0 ? tabs.length : i;
  }
  function direction(from, to, viaCard) {
    if (viaCard) return 'zoom';
    if (isDetail(from) && !isDetail(to)) return backCard(from) ? 'unzoom' : 'back';
    const pf = parts(from), pt = parts(to);
    if (isDetail(from) && isDetail(to) && pf[0] === pt[0]) {
      // same kind of detail page: compare the order of the next/prev links already on screen
      const nx = $('.f-nav a.nx'), pv = $('.f-nav a:not(.nx)');
      if (nx && keyOf(nx.getAttribute('href')) === to) return 'fwd';
      if (pv && keyOf(pv.getAttribute('href')) === to) return 'back';
      const ids = FW.map(f => f.id);
      if (pf[0] === 'f') return ids.indexOf(pt[1]) > ids.indexOf(pf[1]) ? 'fwd' : 'back';
      return 'fwd';
    }
    const a = tabIndex(from), b = tabIndex(to);
    if (a === b) return isDetail(to) ? 'fwd' : 'fade';
    return b > a ? 'fwd' : 'back';
  }
  // the wall card a case file came from, if we are returning to the wall
  const backCard = from => parts(from)[0] === 'f' && FW.some(f => f.id === parts(from)[1]);

  /* ---------- scroll memory ---------- */
  const scrolls = new Map();
  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';

  /* ---------- the clicked element, for the shared "grow into the file" morph ---------- */
  let clicked = null, clickedAt = 0;
  document.addEventListener('click', e => {
    const a = e.target.closest && e.target.closest('a[href^="#/"]');
    if (a) { clicked = a; clickedAt = Date.now(); }
  }, true);

  /* ---------- the navigation itself ---------- */
  let last = keyOf(location.href), busy = null;
  function go(route, e) {
    const from = e && e.oldURL ? keyOf(e.oldURL) : last, to = keyOf(location.href);
    last = to;
    scrolls.set(from, scrollY);
    const card = clicked && Date.now() - clickedAt < 1500 && clicked.classList.contains('ic') ? clicked : null;
    clicked = null;
    const dir = direction(from, to, !!card);
    const update = () => {
      route();
      decorate(to);
      const y = isDetail(to) ? 0 : scrolls.get(to);
      if (y) scrollTo(0, y);
      if (dir === 'unzoom') {
        const back = $(`.ic[data-id="${parts(from)[1]}"]`);
        if (back) {
          const r = back.getBoundingClientRect();
          if (r.top < 70 || r.bottom > innerHeight) scrollTo(0, scrollY + r.top - innerHeight / 2 + r.height / 2);
          back.style.viewTransitionName = 'sps-hero';
        }
      } else if (dir === 'zoom') {
        const head = $('.f-head'); if (head) head.style.viewTransitionName = 'sps-hero';
      }
    };
    if (!document.startViewTransition || RM()) {
      update();
      if (!RM()) { main.classList.remove('nav-in'); void main.offsetWidth; main.classList.add('nav-in'); }
      return;
    }
    if (busy) busy.skipTransition();
    root.dataset.navDir = dir;
    if (dir === 'zoom') card.style.viewTransitionName = 'sps-hero';
    if (dir === 'unzoom') { const head = $('.f-head'); if (head) head.style.viewTransitionName = 'sps-hero'; }
    const vt = document.startViewTransition(update);
    busy = vt;
    vt.ready.catch(() => { });
    vt.finished.finally(() => {
      if (busy === vt) busy = null;
      delete root.dataset.navDir;
      $$('[style*="view-transition-name"]', main).forEach(el => el.style.viewTransitionName = '');
    });
  }

  /* ---------- pin strip on every case file ---------- */
  function strip(id) {
    const mods = D.modules || [];
    const groups = mods.map(m => ({ m, fs: FW.filter(f => f.m === m.id) })).filter(g => g.fs.length);
    const pin = f => `<a href="#/f/${f.id}" class="ps-p${f.id === id ? ' on' : ''}" aria-label="Session ${f.s}: ${esc(f.n)}"${f.id === id ? ' aria-current="page"' : ''}><i aria-hidden="true"></i><span class="ps-tip">S${f.s} · ${esc(f.short || f.n)}</span></a>`;
    const i = FW.findIndex(f => f.id === id);
    return `<nav class="ps" aria-label="All frameworks, in session order">
      <a class="ps-arr" href="${i > 0 ? '#/f/' + FW[i - 1].id : '#/'}" aria-label="Previous framework">←</a>
      <div class="ps-run">${groups.map(g => `<div class="ps-g" title="${esc(g.m.n)}: ${esc(g.m.t)}">${g.fs.map(pin).join('')}</div>`).join('<span class="ps-gap" aria-hidden="true"></span>')}</div>
      <a class="ps-arr" href="${i < FW.length - 1 ? '#/f/' + FW[i + 1].id : '#/method'}" aria-label="Next framework">→</a>
      <span class="ps-hint" aria-hidden="true"><kbd>←</kbd><kbd>→</kbd> to follow the string · <kbd>/</kbd> to find</span>
    </nav>`;
  }
  function decorate(k) {
    const p = parts(k);
    if (p[0] === 'f' && FW.some(f => f.id === p[1]) && !$('.ps', main)) main.insertAdjacentHTML('afterbegin', strip(p[1]));
    const on = $('.ps-p.on', main); if (on) on.scrollIntoView({ block: 'nearest', inline: 'center' });
  }

  /* ---------- arrow keys and swipe follow the string ---------- */
  const typing = t => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  const modalOpen = () => $('.rk-wrap') || $('.qf-wrap');
  function step(next) {
    // case files: work from the URL, so fast repeated presses never repeat a step mid-animation
    const p = parts(keyOf(location.href)), i = p[0] === 'f' ? FW.findIndex(f => f.id === p[1]) : -1;
    if (i >= 0) { location.hash = next ? (FW[i + 1] ? '#/f/' + FW[i + 1].id : '#/method') : (FW[i - 1] ? '#/f/' + FW[i - 1].id : '#/'); return true; }
    const nav = $('.f-nav', main); if (!nav) return false;
    const a = next ? $('a.nx', nav) : $('a:not(.nx)', nav);
    if (!a) return false;
    location.hash = a.getAttribute('href'); return true;
  }
  document.addEventListener('keydown', e => {
    if (e.defaultPrevented || typing(e.target) || modalOpen()) return;
    if ((e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.ctrlKey || e.metaKey))) { e.preventDefault(); find(); return; }
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === 'ArrowRight' && step(true)) e.preventDefault();
    else if (e.key === 'ArrowLeft' && step(false)) e.preventDefault();
  });
  let sx = 0, sy = 0, st = 0;
  main.addEventListener('touchstart', e => { if (e.touches.length !== 1) return; sx = e.touches[0].clientX; sy = e.touches[0].clientY; st = Date.now(); }, { passive: true });
  main.addEventListener('touchend', e => {
    if (!st || e.target.closest('.ps-run, .rk-wrap, .qf-wrap')) return;
    const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy, dt = Date.now() - st; st = 0;
    if (dt < 700 && Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * 0.5) step(dx < 0);
  }, { passive: true });

  /* ---------- quick-find ---------- */
  const extra = [];
  function items() {
    const tabs = $$('.tabs a').map(a => ({ href: a.getAttribute('href'), title: a.textContent.trim(), sub: 'Tab', tag: 'Go to' }));
    const fws = FW.map(f => ({ href: '#/f/' + f.id, title: f.n, sub: f.q, tag: 'S' + f.s, keys: [f.short, ALIAS[f.id], 'session ' + f.s, f.one].join(' ') }));
    const seen = new Set(); return [...tabs, ...fws, ...extra].filter(x => x && x.href && !seen.has(x.href) && seen.add(x.href));
  }
  // the names people actually use for each framework, so "rca" or "root cause" finds 5 Whys
  const ALIAS = {
    abduction: 'abductive inference best explanation', hyptree: 'hypothesis driven governing hypothesis',
    biases: 'assumptions and biases confirmation anchoring', assumptions: 'assumptions and biases critical uncertain',
    decision: 'issue and decision tree ev expected value', canvas: 'problem statement psc', pareto: '80 20 eighty twenty',
    mece: 'mutually exclusive collectively exhaustive', issuetree: 'issue and decision tree logic tree',
    whys: 'root cause analysis rca why why', toc: 'theory of change toc logic model', premortem: 'pre mortem premortem failure risk',
    ooda: 'observe orient decide act', scqa: 'situation complication question answer', pyramid: 'answer first minto', aipitch: 'ai red team'
  };
  const norm = s => String(s ?? '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  function score(it, q) {
    if (!q) return 1;
    const t = norm(it.title), all = norm([it.title, it.sub, it.tag, it.keys].join(' ')), tight = all.replace(/ /g, '');
    const words = norm(q).split(' ').filter(Boolean);
    if (!words.length) return 1;
    if (!words.every(w => all.includes(w) || tight.includes(w))) {
      // initials and loose order, e.g. "rca" for root cause analysis, "pm" for pre-mortem
      const ini = t.split(/[^a-z0-9]+/).filter(Boolean).map(w => w[0]).join('');
      return ini.startsWith(q.toLowerCase().replace(/\s+/g, '')) ? 2 : 0;
    }
    return (t.startsWith(words[0]) ? 6 : 0) + (t.includes(words[0]) ? 3 : 0) + 1;
  }
  function find() {
    if ($('.qf-wrap')) return;
    const back = document.activeElement;
    const w = document.createElement('div'); w.className = 'qf-wrap';
    w.innerHTML = `<div class="qf" role="dialog" aria-modal="true" aria-label="Find a framework or page">
      <label class="qf-in"><span aria-hidden="true">⌕</span><input type="text" placeholder="Find a framework, topic, case or tab…" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="qf-list"><kbd>Esc</kbd></label>
      <ul class="qf-list" id="qf-list" role="listbox"></ul></div>`;
    document.body.appendChild(w);
    const input = $('input', w), list = $('ul', w);
    let hits = [], sel = 0;
    const draw = () => {
      const q = input.value.trim();
      hits = items().map(it => [it, score(it, q)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 40).map(x => x[0]);
      sel = Math.min(sel, Math.max(0, hits.length - 1));
      list.innerHTML = hits.length ? hits.map((it, i) => `<li role="option" id="qf-${i}" aria-selected="${i === sel}" data-i="${i}"><span class="qf-t">${esc(it.tag)}</span><b>${esc(it.title)}</b><small>${esc(it.sub)}</small></li>`).join('')
        : '<li class="qf-none">Nothing on the wall matches that yet.</li>';
      input.setAttribute('aria-activedescendant', hits.length ? 'qf-' + sel : '');
      const s = $('[aria-selected="true"]', list); if (s) s.scrollIntoView({ block: 'nearest' });
    };
    const close = () => { w.remove(); if (back && back.focus) back.focus({ preventScroll: true }); };
    const pick = i => { const it = hits[i]; if (!it) return; close(); if (location.hash === it.href) scrollTo({ top: 0, behavior: RM() ? 'auto' : 'smooth' }); else location.hash = it.href; };
    input.oninput = () => { sel = 0; draw(); };
    input.onkeydown = e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = (sel + 1) % Math.max(1, hits.length); draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = (sel - 1 + hits.length) % Math.max(1, hits.length); draw(); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(sel); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
    };
    list.onclick = e => { const li = e.target.closest('li[data-i]'); if (li) pick(+li.dataset.i); };
    list.onmousemove = e => { const li = e.target.closest('li[data-i]'); if (li && +li.dataset.i !== sel) { sel = +li.dataset.i; draw(); } };
    w.onclick = e => { if (e.target === w) close(); };
    draw(); input.focus();
  }

  /* find button in the top bar */
  const fb = document.createElement('button');
  fb.type = 'button'; fb.className = 'fnd'; fb.setAttribute('aria-label', 'Find a framework (press /)');
  fb.innerHTML = '<span aria-hidden="true">⌕</span><span class="fnd-l">Find</span><kbd aria-hidden="true">/</kbd>';
  fb.onclick = find;
  const swb = $('.top .swb'); if (swb) swb.before(fb); else $('.top')?.append(fb);

  window.SPSNav = {
    go, find,
    register(list) { (Array.isArray(list) ? list : [list]).forEach(x => { if (x && x.href && x.title) { const i = extra.findIndex(y => y.href === x.href); if (i >= 0) extra[i] = x; else extra.push(x); } }); }
  };
  decorate(last);
})();
