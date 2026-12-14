/* OSCM: Factory blueprint theme. Plant-drawing landing hero, Blueprint/Print mode, and the
   "Route the shipment" subject switcher (signs only, no subject names). */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const BASE = (window.__BASE_PATH__ || '').replace(/\/$/, '');
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* stations on the plant drawing: [topicId, short label, x, y, w] */
  const ST = [
    ['strategy-fit', 'Strategy fit', 150, 120, 120], ['coordination-bullwhip', 'Coordination', 300, 120, 120],
    ['forecasting', 'Forecast', 450, 120, 110], ['sop-aggregate', 'S&OP plan', 590, 120, 110],
    ['eoq-carrying', 'Store · EOQ', 730, 120, 120], ['safety-stock-pooling', 'Safety stock', 880, 120, 120],
    ['transport-network', 'Dispatch', 1030, 120, 110],
    ['project-cpm-pert', 'Project bay', 300, 290, 130], ['toc-sequencing', 'Bottleneck', 470, 290, 130], ['services-reverse-esg', 'Returns · ESG', 640, 290, 140]
  ];
  function hero(sub) {
    const T = id => (sub.topics || []).find(t => t.id === id) || { code: '', title: id };
    const box = ([id, lab, x, y, w]) => { const t = T(id), bn = id === 'toc-sequencing';
      return `<g class="bp-st${bn ? ' bn' : ''}" data-topic="${id}" tabindex="0" role="link" aria-label="${esc(t.code)} ${esc(t.title)}">
        <rect x="${x}" y="${y}" width="${w}" height="64" rx="3"/><text class="c" x="${x + 10}" y="${y + 20}">${esc(t.code)}</text><text class="l" x="${x + 10}" y="${y + 44}">${esc(lab)}</text>${bn ? `<text class="w" x="${x + w - 16}" y="${y + 20}">⚠</text>` : ''}</g>`; };
    const flow = 'M95 152 H1170';
    return `<section class="bp-hero" aria-label="The plant drawing">
      <div class="bp-head"><div><p class="bp-k">Drawing OSCM-T2 · the plant</p><h1>Every topic is a station on the line</h1>
      <p class="bp-in">Material comes in on the left and leaves as a delivered order on the right. Click any station to open its topic. The amber one is the bottleneck: the topic most people lose marks on.</p></div></div>
      <div class="bp-sheet"><svg viewBox="0 0 1220 430" role="img" aria-label="Plant drawing with ten topic stations">
        <defs><marker id="bpa" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" class="ah"/></marker></defs>
        <g class="bp-dim"><path d="M40 24 H1180 M40 18 v12 M1180 18 v12"/><text x="610" y="16" text-anchor="middle">LEAD TIME: SUPPLIER TO CUSTOMER</text></g>
        <g class="bp-ln"><path d="${flow}" marker-end="url(#bpa)"/><path d="M365 184 V290" class="dsh"/><path d="M95 322 H300 M430 322 H470 M600 322 H640" marker-end="url(#bpa)"/>
        <path d="M780 322 H1110 V200" class="ret" marker-end="url(#bpa)"/><path d="M1110 200 V184" class="ret"/></g>
        <g class="bp-tx"><text x="40" y="146">SUPPLIER</text><text x="40" y="162" class="s">raw material</text><text x="1148" y="104" text-anchor="end">CUSTOMER</text><text x="40" y="316">PLANNING</text><text x="40" y="332" class="s">projects, flow</text><text x="960" y="314" class="s">returns flow back</text></g>
        ${ST.map(box).join('')}
        <circle r="5" class="dot"><animateMotion dur="7s" repeatCount="indefinite" path="${flow}"/></circle>
        <circle r="5" class="dot"><animateMotion dur="7s" begin="-3.5s" repeatCount="indefinite" path="${flow}"/></circle>
        <g class="bp-tb"><rect x="860" y="352" width="320" height="64"/><path d="M860 374 H1180 M1020 352 V416"/><text x="870" y="368">PGP33 · TERM II</text><text x="1030" y="368">SCALE: NTS</text><text x="870" y="398" class="b">OSCM · SHEET 1/10</text><text x="1030" y="398">DRAWN FOR THE EXAM</text></g>
      </svg></div></section>`;
  }
  function wireHero(root, go) {
    root.querySelectorAll('.bp-st').forEach(g => { const f = () => go(g.dataset.topic); g.addEventListener('click', f); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); f(); } }); });
  }

  /* ---------- mode + topbar ---------- */
  function mode(set) {
    let m = ''; try { m = localStorage.getItem('oscm-mode') || ''; } catch (_) { }
    if (set !== undefined) { m = set; try { localStorage.setItem('oscm-mode', m); } catch (_) { } }
    document.body.classList.toggle('bp-print', m === 'print');
    document.querySelectorAll('#bp-mode button').forEach(x => x.setAttribute('aria-pressed', String((x.dataset.m === 'print') === (m === 'print'))));
  }
  function apply(on) {
    document.body.classList.toggle('subj-oscm', !!on);
    if (on && !$('#bp-tools')) {
      const acts = $('.topbar-actions'); if (!acts) return;
      const d = document.createElement('div'); d.id = 'bp-tools'; d.className = 'bp-tools';
      d.innerHTML = `<button type="button" class="bp-btn" id="bp-route"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 17h11V7H3z M14 11h4l3 3v3h-7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7" cy="18" r="2" fill="currentColor"/><circle cx="17" cy="18" r="2" fill="currentColor"/></svg><span>Switch subject</span></button><div class="bp-seg" id="bp-mode" role="group" aria-label="Theme"><span class="bp-seg-l">Theme</span><button type="button" data-m="" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3z M3 9h18 M9 3v18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Blueprint</button><button type="button" data-m="print" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Print</button></div><a class="bp-all" href="#hub">All subjects</a>`;
      acts.appendChild(d);
      $('#bp-route').onclick = route; document.querySelectorAll('#bp-mode button').forEach(x => x.onclick = () => mode(x.dataset.m));
    }
    if (on) mode();
  }

  /* ---------- Route the shipment ---------- */
  const SIGN = {
    oscm: '<path d="M30 16 A13 13 0 1 0 30 30"/><path d="M24 11 l7 5 l-4 7"/>',
    hbcv: '<text x="4" y="36" font-size="32" font-weight="700" fill="currentColor" stroke="none" font-family="IBM Plex Sans,sans-serif">₹</text><path d="M26 32 L40 17 M33 17 h7 v7"/>',
    semiotics: '<text x="23" y="56" text-anchor="middle" font-size="66" fill="currentColor" stroke="none" font-family="Georgia,serif">“”</text>',
    cbmd: '<path d="M12 18 h22 l-3 19 h-16z"/><path d="M18 18 q0 -9 5 -9 q5 0 5 9"/>',
    scsd: '<path d="M10 36 h26"/><path d="M15 36 v-9 M23 36 v-18 M31 36 v-13"/>'
  };
  const DEP = [
    { id: 'oscm', x: 150, y: 250, here: true },
    { id: 'hbcv', x: 470, y: 90, go: '/hbcv/', path: 'M150 250 C 260 250, 300 90, 470 90' },
    { id: 'semiotics', x: 690, y: 230, go: '/semiotics/', path: 'M150 250 C 330 330, 520 230, 690 230' },
    { id: 'cbmd', x: 520, y: 370, go: '/cbmd/', path: 'M150 250 C 260 380, 380 370, 520 370' },
    { id: 'scsd', x: 760, y: 70, go: '#scsd', path: 'M150 250 C 400 180, 560 70, 760 70' }
  ];
  function route() {
    if ($('.rt-wrap')) return;
    const w = document.createElement('div'); w.className = 'rt-wrap';
    w.innerHTML = `<div class="rt-card" role="dialog" aria-modal="true" aria-label="Switch subject: route the shipment"><button class="rt-x" type="button" aria-label="Close">×</button>
      <h2>Route the shipment</h2><p>Your truck is loaded at this depot. Pick where it should deliver next.</p>
      <svg class="rt-map" viewBox="0 0 860 440"><defs><pattern id="rtg" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" class="gl"/></pattern></defs><rect width="860" height="440" fill="url(#rtg)"/>
        ${DEP.filter(d => d.path).map(d => `<path class="rd" data-rd="${d.id}" d="${d.path}"/>`).join('')}
        ${DEP.map(d => `<g class="dp${d.here ? ' here' : ''}" data-dp="${d.id}" ${d.here ? '' : 'tabindex="0" role="button"'} aria-label="${d.here ? 'You are here' : 'Deliver to this depot'}" transform="translate(${d.x - 30},${d.y - 30})"><rect width="60" height="60" rx="8"/><g class="sg" transform="translate(7,7)">${SIGN[d.id]}</g>${d.here ? '<text x="30" y="80" text-anchor="middle">you are here</text>' : ''}</g>`).join('')}
        <g class="truck" transform="translate(150,300)"><g transform="translate(-16,-10)"><rect width="22" height="16" rx="2"/><path d="M22 5h7l4 5v6h-11z"/><circle cx="7" cy="18" r="3"/><circle cx="26" cy="18" r="3"/></g></g></svg>
      <small>Signs only. Hover a depot to see the road; click to dispatch.</small></div>`;
    document.body.appendChild(w);
    const close = () => { w.remove(); document.removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); $('.rt-x', w).onclick = close; w.onclick = e => { if (e.target === w) close(); };
    const truck = $('.truck', w); let busy = false;
    DEP.filter(d => !d.here).forEach(d => {
      const g = w.querySelector(`[data-dp="${d.id}"]`), rd = w.querySelector(`[data-rd="${d.id}"]`);
      const hi = on => rd.classList.toggle('on', on);
      g.addEventListener('mouseenter', () => hi(true)); g.addEventListener('mouseleave', () => hi(false)); g.addEventListener('focus', () => { if (g.matches(':focus-visible')) hi(true); }); g.addEventListener('blur', () => hi(false));
      const dispatch = () => {
        if (busy) return; busy = true; hi(true);
        const dest = d.go.startsWith('#') ? () => { close(); location.hash = d.go; } : () => { location.href = BASE + d.go; };
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return dest();
        const L = rd.getTotalLength(), t0 = performance.now(), D = 1100;
        const step = now => { const p = Math.min(1, (now - t0) / D), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; const a = rd.getPointAtLength(e * L), b = rd.getPointAtLength(Math.min(L, e * L + 1)); const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI; truck.setAttribute('transform', `translate(${a.x},${a.y}) rotate(${ang})`); if (p < 1) requestAnimationFrame(step); else setTimeout(dest, 150); };
        requestAnimationFrame(step);
      };
      g.addEventListener('click', dispatch); g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dispatch(); } });
    });
    $('.rt-card', w).setAttribute('tabindex', '-1'); $('.rt-card', w).focus({ preventScroll: true });
  }
  window.OSCMBlueprint = { hero, wireHero, apply, route };
})();
