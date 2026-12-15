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
      d.innerHTML = `<button type="button" class="bp-btn" id="bp-route"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h10M3 12h16M3 18h7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Switch subject</span></button><div class="bp-seg" id="bp-mode" role="group" aria-label="Theme"><span class="bp-seg-l">Theme</span><button type="button" data-m="" aria-pressed="true"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h18v18H3z M3 9h18 M9 3v18" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Blueprint</button><button type="button" data-m="print" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z M14 3v5h5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>Print</button></div><a class="bp-all" href="#hub">All subjects</a>`;
      acts.appendChild(d);
      $('#bp-route').onclick = route; document.querySelectorAll('#bp-mode button').forEach(x => x.onclick = () => mode(x.dataset.m));
    }
    if (on) mode();
  }

  /* ---------- Schedule the next job: subject switcher (no signs, no names) ---------- */
  const JOBS = [
    { id: 'J1', go: '/cbmd/', t: 'Audit why shoppers picked one brand over another', h: 3 },
    { id: 'J2', go: '/semiotics/', t: 'Decode the meanings on a billboard and a label', h: 2 },
    { id: 'J3', go: '/hbcv/', t: 'Value a business: do its returns beat the cost of capital?', h: 4 },
    { id: 'J4', go: '#scsd', t: 'Turn a findings deck into a story the board acts on', h: 1.5 },
    { id: 'J5', go: '/sps/', t: 'Find why a launch really failed, then pitch the fix answer-first', h: 2.5 }
  ];
  function route() {
    if ($('.rt-wrap')) return;
    const w = document.createElement('div'); w.className = 'rt-wrap';
    const max = Math.max(...JOBS.map(j => j.h));
    w.innerHTML = `<div class="rt-card jb" role="dialog" aria-modal="true" aria-label="Switch subject: schedule the next job" tabindex="-1"><button class="rt-x" type="button" aria-label="Close">×</button>
      <h2>Schedule the next job</h2><p>The line is idle. Five jobs are waiting in the queue. Drag one into the machine, or press Run, and the plant switches to it.</p>
      <div class="jb-now" aria-live="polite"><span class="jb-l">Machine M1</span><div class="jb-slot">Idle · drop a job here</div></div>
      <ol class="jb-q">${JOBS.map((j, i) => `<li class="jb-row" draggable="true" data-i="${i}"><span class="jb-id">${j.id}</span><span class="jb-t">${esc(j.t)}</span><span class="jb-bar"><i style="width:${j.h / max * 100}%"></i></span><span class="jb-h">${j.h} h</span><button type="button" class="jb-run">Run</button></li>`).join('')}</ol>
      <small>Hint from topic 4.2: shortest processing time first keeps the queue moving. Here, any order is fine.</small></div>`;
    document.body.appendChild(w);
    const close = () => { w.remove(); document.removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); $('.rt-x', w).onclick = close; w.onclick = e => { if (e.target === w) close(); };
    const slot = $('.jb-slot', w); let busy = false;
    const run = i => {
      if (busy) return; busy = true; const j = JOBS[i], row = w.querySelector(`.jb-row[data-i="${i}"]`);
      const dest = j.go.startsWith('#') ? () => { close(); location.hash = j.go; } : () => { location.href = BASE + j.go; };
      row.classList.add('gone');
      slot.innerHTML = `<b>${j.id}</b> <span>${esc(j.t)}</span><span class="jb-prog"><i></i></span><em>Running</em>`; slot.classList.add('on');
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return dest();
      requestAnimationFrame(() => requestAnimationFrame(() => $('.jb-prog i', slot).style.width = '100%'));
      setTimeout(() => { $('em', slot).textContent = 'Done'; }, 1150); setTimeout(dest, 1400);
    };
    w.querySelectorAll('.jb-row').forEach(r => {
      r.querySelector('.jb-run').onclick = () => run(+r.dataset.i);
      r.addEventListener('dragstart', e => { e.dataTransfer.setData('text/plain', r.dataset.i); r.classList.add('drag'); });
      r.addEventListener('dragend', () => r.classList.remove('drag'));
    });
    slot.addEventListener('dragover', e => { e.preventDefault(); slot.classList.add('over'); });
    slot.addEventListener('dragleave', () => slot.classList.remove('over'));
    slot.addEventListener('drop', e => { e.preventDefault(); slot.classList.remove('over'); const i = e.dataTransfer.getData('text/plain'); if (i !== '') run(+i); });
    $('.rt-card', w).focus({ preventScroll: true });
  }
  window.OSCMBlueprint = { hero, wireHero, apply, route };
})();
