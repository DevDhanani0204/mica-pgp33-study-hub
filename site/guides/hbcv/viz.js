/* HBCV Value Desk: animated diagrams, calculators, Value Engine */
(function () {
  'use strict';
  const HB = window.HB; HB.viz = {}; HB.calc = {};
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const L = (a, b, t) => a + (b - a) * t;
  const C = { ink: 'var(--ink)', ink2: 'var(--ink2)', ink3: 'var(--ink3)', g: 'var(--green)', gs: 'var(--green-soft)', r: 'var(--red)', rs: 'var(--red-soft)', b: 'var(--brass)', bs: 'var(--brass-soft)', bl: 'var(--blue)', rule: 'var(--rule)', sheet: 'var(--sheet)', paper: 'var(--paper)' };
  const fmt = (x, d = 1) => (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toLocaleString('en-IN', { maximumFractionDigits: d });
  const pc = (x, d = 1) => fmt(x * 100, d) + '%';
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" style="font:${o.w || 500} ${o.s || 13}px var(--f-ui);fill:${o.c || C.ink}" text-anchor="${o.a || 'start'}"${o.op != null ? ` opacity="${o.op}"` : ''}>${s}</text>`;
  const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.rx ?? 4}" style="fill:${o.f || C.gs};stroke:${o.s || 'none'};stroke-width:${o.sw || 1}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const Ln = (x1, y1, x2, y2, o = {}) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" style="stroke:${o.c || C.rule};stroke-width:${o.w || 1.5}${o.d ? ';stroke-dasharray:' + o.d : ''}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const P = (d, o = {}) => `<path d="${d}" style="fill:${o.f || 'none'};stroke:${o.c || C.ink};stroke-width:${o.w || 2}${o.d ? ';stroke-dasharray:' + o.d : ''}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const Ci = (x, y, r, o = {}) => `<circle cx="${x}" cy="${y}" r="${Math.max(0, r)}" style="fill:${o.f || C.g};stroke:${o.s || 'none'};stroke-width:${o.sw || 1.5}"${o.op != null ? ` opacity="${o.op}"` : ''}/>`;
  const ICON = { play: '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" style="fill:currentColor;stroke:none"/></svg>', pause: '<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" style="stroke-width:3"/></svg>', prev: '<svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg>', next: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>', reset: '<svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4"/></svg>' };

  /* ---------- step player ---------- */
  /* "Before we solve" intro scenes and chapter labels for each diagram */
  const INTRO = {
    roicTree: { p: 'Apex Capital must choose between two retailers.', g: ['RetailCo: revenue £500m, EBIT £50m, invested capital £400m', 'QuickShop: revenue £250m, EBIT £30m, invested capital £120m', 'Tax 20%; WACC 10% for both'], q: 'Which company creates more value for shareholders?', labels: ['Revenue', 'NOPAT', 'Capital', 'ROIC', 'vs WACC', 'Economic profit'] },
    createCapture: { p: 'A customer would pay up to £100 for a product that costs £40 to make.', g: ['Willingness to pay (WTP): £100', 'Cost to produce: £40', 'Scenario A price £50; Scenario B price £90'], q: 'How much value is created, and who captures it at each price?', labels: ['WTP and cost', 'Value created', 'Price £50', 'Price £90', 'Above WTP'] },
    profitPool: { p: 'The airline value chain has four stages with very different margins.', g: ['Aircraft makers £15bn at 12%', 'Airlines £100bn at 5%', 'Airports £20bn at 25%', 'Loyalty programmes £5bn at 40%'], q: 'Where in the chain is the profit made?', labels: ['Revenue', 'Margins', 'Profit', 'Profit shares', 'Where to play'] },
    growthEP: { p: 'Three companies each add £50m of revenue next year.', g: ['StoreCo 10% EBIT margin, needs £40m more capital', 'StreamCo 20% margin, needs £5m', 'LicenseCo 30% margin, needs £2m', 'Tax 20%; WACC 10%'], q: 'How much value does the same £50m of growth add in each?', labels: ['New capital', 'New NOPAT', 'Incremental ROIC', 'Incremental EP'] },
    payback: { p: 'LearnFast pays to win each subscriber, then earns a monthly contribution.', g: ['Fee ₹1,500 a month; variable cost ₹300', 'Marketing ₹60 Cr wins 50,000 customers', 'Average lifetime 24 months'], q: 'When does a customer pay back, and what is each one worth?', labels: ['CAC', 'Monthly contribution', 'Payback', 'LTV', 'Growth plan', 'Retention'] },
    priceVolume: { p: 'BrewLeaf must choose a price for Vietnam, where buyers are price sensitive.', g: ['Volume index 126 at USD 0.45 falling to 68 at USD 0.75', 'Index 100 at USD 0.60; elasticity about −1.6', 'Assumed unit cost USD 0.36 (not given in the case)'], q: 'Which price maximises revenue, and which maximises profit?', labels: ['Volume', 'Revenue', 'Profit', 'Profit peak', 'Decision'] },
    evBridge: { p: 'A fund buys a company with debt and sells it five years later.', g: ['Entry: EV £160m (8× £20m EBITDA), debt £100m, equity £60m', 'Exit: EBITDA £30m at 10×, debt £60m'], q: 'Where did the gain in equity value come from?', labels: ['Entry equity', 'EBITDA growth', 'Multiple', 'Deleveraging', 'Exit equity'] },
    evTree: { p: 'Vayu can launch SwapGrid in full or run a pilot first.', g: ['Full: ₹60 Cr, 25% chance of ₹200 Cr NOPAT', 'Pilot: ₹15 Cr, 30% chance of meeting milestones', 'After a good pilot: ₹45 Cr more, 70% chance of ₹200 Cr'], q: 'Which route has the higher expected value?', labels: ['Full bet', 'EV of full bet', 'Pilot', 'Stage 2', 'Staged EV'] },
    automation: { p: 'ServeQuick handles 180,000 support contacts a year at £8 each.', g: ['Chatbot: 65% automated at £1.50, licence £180,000, capital £1.2m', 'AI layer: +17% automated, licence +£120,000, capital £0.8m', 'Tax 25%; WACC 12%'], q: 'Does each phase earn more than its cost of capital?', labels: ['Human cost', 'Automated cost', 'Phase 1', 'Phase 2 alone', 'Combined'] },
    capitalMap: { p: 'NexaGroup has four businesses and one cost of capital.', g: ['Capital: Consumer ₹9,000 Cr, B2B ₹6,000 Cr, Digital ₹4,000 Cr, Infrastructure ₹16,000 Cr', 'After-tax ROIC: 24%, 21%, 30%, 1.7%', 'WACC 10%'], q: 'Where is value created, and where is capital trapped?', labels: ['Divisions', 'WACC line', 'Value creators', 'Infrastructure', 'Implication'] },
    ansoff: { p: 'FreshBite can back only one of four growth options.', g: ['A protein bars, B schools and universities', 'C direct-to-consumer, D accelerate the core', 'Economic profit: A £0.2m, B £10.5m, C £8.8m, D £7.5m'], q: 'How risky is each option, and which creates the most value?', labels: ['The grid', 'D and B', 'A and C', 'Size by EP', 'Decision'] },
    occupancy: { p: 'A UK nursery has mostly fixed staff costs.', g: ['Capacity 90 children; target occupancy 85%', 'Revenue £14,000 per child; labour 62% of revenue', 'EBITDA margin 2% at 70% occupancy up to 15% at 95%'], q: 'How sensitive is profit to occupancy?', labels: ['The curve', 'Target', 'Downside', 'Plan check'] },
    epSpread: { p: 'Four companies with different sizes and costs of capital.', g: ['InfraCore ₹8,000 Cr at 8% (WACC 10%)', 'SwiftRetail ₹1,500 Cr at 12% (WACC 12%)', 'PharmaNova ₹3,000 Cr at 24% (WACC 11%)', 'DataFlow ₹750 Cr at 40% (WACC 13%)'], q: 'Which creates the most economic profit?', labels: ['Capital', 'Spread', 'EP as area', 'Zero and negative'] }
  };
  const plainT = h => String(h).replace(/<[^>]+>/g, '');
  const wrapT = (str, n) => { const w = plainT(str).split(' '); const out = []; let line = ''; w.forEach(x => { if ((line + ' ' + x).trim().length > n) { out.push(line.trim()); line = x; } else line += ' ' + x; }); if (line.trim()) out.push(line.trim()); return out; };
  const fmtClock = x => Math.floor(x / 60) + ':' + String(Math.floor(x % 60)).padStart(2, '0');
  const spoken = s => plainT(s).replace(/₹/g, 'rupees ').replace(/£/g, 'pounds ').replace(/ Cr\b/g, ' crore').replace(/×/g, ' times ').replace(/÷/g, ' divided by ').replace(/−/g, ' minus ');
  function drawIntro(cfg, I, a) {
    const W = cfg.w, H = cfg.h; let s = '', y = 34;
    s += R(18, 12, W - 36, H - 24, { f: C.sheet, s: C.rule, rx: 14, op: Math.min(1, a * 1.6) });
    s += T(40, y + 6, 'Before we solve', { w: 800, s: 13, c: 'var(--green-ink)', op: a }); y += 30;
    wrapT(I.p || cfg.title, 78).forEach(l => { s += T(40, y, l, { w: 800, s: 17, op: a }); y += 24; }); y += 6;
    (I.g || []).forEach((g, i) => { const op = Math.max(0, Math.min(1, a * 3 - .4 - i * .35)); wrapT(g, 86).forEach((l, j) => { if (j === 0) s += Ci(48, y - 5, 3.5, { f: C.g, op }); s += T(60, y, l, { s: 14, c: C.ink2, op }); y += 20; }); y += 3; });
    const qop = Math.max(0, Math.min(1, a * 3 - 1.6)); const ql = wrapT('Question: ' + plainT(I.q || ''), 80); const qh = 22 + ql.length * 20; const qy = Math.min(H - qh - 18, y + 8);
    s += R(36, qy, W - 72, qh, { f: C.gs, s: C.g, rx: 10, op: qop }); ql.forEach((l, i) => { s += T(52, qy + 27 + i * 20, l, { w: 700, s: 15, op: qop, c: 'var(--green-ink)' }); });
    return s;
  }
  /* ---------- video player for diagrams ---------- */
  function Viz(el, cfg) {
    const I = INTRO[el.dataset.viz] || {};
    const scenes = [{ intro: true, cap: `<b>Before we solve.</b> ${I.p || ''} The question: ${I.q || cfg.title}`, label: 'Setup' }].concat(cfg.caps.map((c, i) => ({ k: i, cap: c, label: (I.labels || [])[i] || 'Step ' + (i + 1) })));
    const durs = scenes.map(sc => Math.max(4.2, plainT(sc.cap).split(/\s+/).length * 0.42 + 1.2) + (sc.intro ? 2 : 0));
    const starts = durs.map((d, i) => durs.slice(0, i).reduce((a, b) => a + b, 0)); const total = durs.reduce((a, b) => a + b, 0);
    el.className = 'viz'; el.setAttribute('role', 'figure'); el.setAttribute('aria-label', cfg.title);
    el.innerHTML = `<div class="viz-h"><b>${cfg.title}</b><span>narrated video · ${fmtClock(total)}</span></div>
      <div class="viz-scroll"><svg class="stage" viewBox="0 0 ${cfg.w} ${cfg.h}" role="img" aria-label="${cfg.title}"></svg><button class="viz-big" aria-label="Play the video">${ICON.play}</button></div>
      <p class="sv-cap viz-cap" aria-live="polite"></p>
      <div class="sv-bar"><button class="sv-pp" aria-label="Play">${ICON.play}</button>
      <div class="sv-track"><input type="range" min="0" max="1000" value="0" aria-label="Video timeline"><div class="sv-ticks">${starts.slice(1).map(x => `<i style="left:${x / total * 100}%"></i>`).join('')}</div></div>
      <span class="sv-time">0:00 / ${fmtClock(total)}</span>
      <button class="sv-snd" aria-pressed="true" aria-label="Narration on"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path class="w" d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg></button>
      <select class="sv-speed" aria-label="Speed"><option value=".75">0.75×</option><option value="1" selected>1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option></select>
      <button class="sv-fs" aria-label="Full screen"><svg viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button></div>
      <div class="sv-chaps">${scenes.map((sc, i) => `<button data-i="${i}">${sc.label}</button>`).join('')}</div>`;
    const q = x => el.querySelector(x); const svg = q('svg.stage'), cap = q('.viz-cap'), pp = q('.sv-pp'), snd = q('.sv-snd'), range = q('input[type=range]');
    const st = { t: 0, i: -1, playing: false, speed: 1, raf: 0, last: 0, speaking: false, started: false };
    const voiceOn = () => { try { return JSON.parse(localStorage.getItem('hbcv-voice') ?? 'true'); } catch (e) { return true; } };
    snd.setAttribute('aria-pressed', voiceOn());
    const sceneAt = t => { let i = 0; starts.forEach((x, j) => { if (t >= x) i = j; }); return i; };
    function paint() {
      const i = sceneAt(st.t), sc = scenes[i], local = RM ? 1 : Math.min(1, (st.t - starts[i]) / (sc.intro ? 2.2 : .9));
      svg.innerHTML = sc.intro ? drawIntro(cfg, I, local) : cfg.draw(sc.k, ease(local));
      range.value = Math.round(st.t / total * 1000); q('.sv-time').textContent = fmtClock(st.t) + ' / ' + fmtClock(total);
      if (i !== st.i) { st.i = i; cap.innerHTML = sc.intro ? sc.cap : `<b>${sc.label}.</b> ${sc.cap}`; el.querySelectorAll('.sv-chaps button').forEach((b, j) => b.classList.toggle('on', j === i)); if (st.playing) speak(sc); }
    }
    function speak(sc) {
      try { speechSynthesis.cancel(); } catch (e) { }
      if (!voiceOn() || !window.speechSynthesis || !st.started) { st.speaking = false; return; }
      const u = new SpeechSynthesisUtterance(spoken(sc.intro ? `Before we solve. ${I.p || ''} ${(I.g || []).join('. ')}. The question is: ${I.q || ''}` : sc.cap)); const vs = speechSynthesis.getVoices(); const v = vs.find(x => /en-IN/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)); if (v) u.voice = v; u.rate = Math.min(1.6, .98 * st.speed);
      st.speaking = true; const done = () => { st.speaking = false; }; u.onend = done; u.onerror = done; setTimeout(done, 30000); speechSynthesis.speak(u);
    }
    function frame(now) {
      if (!st.playing) return; const dt = (now - st.last) / 1000 * st.speed; st.last = now;
      const i = sceneAt(st.t), end = starts[i] + durs[i];
      let nt = st.t + dt; if (st.speaking && nt >= end - .02) nt = end - .02; // wait for the narrator
      st.t = Math.min(total, nt); paint();
      if (st.t >= total - .001) { pause(); el.classList.add('ended'); return; }
      st.raf = requestAnimationFrame(frame);
    }
    function play() { st.started = true; el.classList.add('started'); el.classList.remove('ended'); if (st.t >= total - .05) st.t = 0; st.playing = true; st.last = performance.now(); pp.innerHTML = ICON.pause; pp.setAttribute('aria-label', 'Pause'); st.i = -1; paint(); st.raf = requestAnimationFrame(frame); }
    function pause() { st.playing = false; cancelAnimationFrame(st.raf); try { if (st.started) speechSynthesis.cancel(); } catch (e) { } st.speaking = false; pp.innerHTML = ICON.play; pp.setAttribute('aria-label', 'Play'); }
    function seek(t) { st.t = Math.max(0, Math.min(total - .01, t)); st.i = -1; paint(); st.last = performance.now(); }
    pp.onclick = () => st.playing ? pause() : play();
    q('.viz-big').onclick = () => play();
    range.oninput = e => seek(e.target.value / 1000 * total);
    q('.sv-speed').onchange = e => { st.speed = +e.target.value; };
    snd.onclick = () => { const v = !voiceOn(); try { localStorage.setItem('hbcv-voice', JSON.stringify(v)); } catch (e) { } snd.setAttribute('aria-pressed', v); if (!v) { try { speechSynthesis.cancel(); } catch (e) { } st.speaking = false; } };
    q('.sv-fs').onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); };
    el.querySelectorAll('.sv-chaps button').forEach(b => b.onclick = () => { seek(starts[+b.dataset.i] + .01); if (!st.playing) play(); });
    el.tabIndex = -1; el.onkeydown = e => { if (e.target.matches('input,select')) return; if (e.key === ' ' || e.key === 'k') { e.preventDefault(); st.playing ? pause() : play(); } if (e.key === 'ArrowRight') seek(st.t + 5); if (e.key === 'ArrowLeft') seek(st.t - 5); };
    st.t = 0; paint(); if (!RM) { /* show the intro card fully drawn while waiting */ svg.innerHTML = drawIntro(cfg, I, 1); }
    window.addEventListener('hbcv-theme', () => { if (!st.playing) { const i = sceneAt(st.t); svg.innerHTML = scenes[i].intro ? drawIntro(cfg, I, 1) : cfg.draw(scenes[i].k, 1); } });
    window.addEventListener('hashchange', () => { if (st.playing) pause(); });
  }
  HB.Viz = Viz;

  /* ---------- 1. ROIC tree: RetailCo vs QuickShop ---------- */
  HB.viz.roicTree = el => Viz(el, {
    title: 'Where ROIC comes from: RetailCo vs QuickShop', w: 760, h: 330,
    caps: ['Start with what the board saw: RetailCo has twice the revenue (£500m vs £250m) and more EBIT (£50m vs £30m).',
      'Tax the operating profit to get NOPAT (EBIT × (1 − 20%)): £40m vs £24m. RetailCo still looks bigger.',
      'Now bring in the capital each one ties up: £400m vs £120m. QuickShop needs far less to run.',
      'ROIC = NOPAT ÷ invested capital. RetailCo earns 10%, QuickShop 20%. The ranking flips.',
      'Compare with WACC (10%, the brass line). RetailCo just covers it; QuickShop beats it by 10 points.',
      'Economic profit = NOPAT − capital × WACC: RetailCo £0m (value preserved), QuickShop £12m (value created).'],
    draw(k, t) {
      const co = [{ n: 'RetailCo', rev: 500, ebit: 50, nop: 40, ic: 400, roic: .10, ep: 0 }, { n: 'QuickShop', rev: 250, ebit: 30, nop: 24, ic: 120, roic: .20, ep: 12 }];
      let s = '';
      const cols = [40, 175, 310, 445, 600]; const heads = ['Revenue', 'NOPAT', 'Invested capital', 'ROIC vs WACC', 'Economic profit'];
      heads.forEach((h, i) => { const on = i <= Math.max(0, k - (i === 0 ? 0 : i === 1 ? 1 : i === 2 ? 2 : i === 3 ? 3 : 5) + 0) || (i === 0) || (i === 1 && k >= 1) || (i === 2 && k >= 2) || (i === 3 && k >= 3) || (i === 4 && k >= 5); s += T(cols[i], 30, h, { w: 700, s: 13.5, c: on ? C.ink : C.ink3, op: on ? 1 : .45 }); });
      co.forEach((c, j) => {
        const y = 70 + j * 130; s += T(10, y - 14, c.n, { w: 800, s: 15 });
        // revenue
        s += R(cols[0], y, 110 * c.rev / 500, 26, { f: C.bs }); s += T(cols[0] + 4, y + 18, '£' + c.rev + 'm', { w: 700, s: 12.5 });
        s += T(cols[0], y + 46, 'EBIT £' + c.ebit + 'm', { s: 12, c: C.ink3 });
        if (k >= 1) { const a = k === 1 ? t : 1; s += R(cols[1], y, 110 * c.nop / 50 * a, 26, { f: C.gs, s: C.g }); s += T(cols[1] + 4, y + 18, '£' + c.nop + 'm', { w: 700, s: 12.5, op: a }); s += T(cols[1], y + 46, '× (1 − 20%)', { s: 12, c: C.ink3, op: a }); }
        if (k >= 2) { const a = k === 2 ? t : 1; s += R(cols[2], y, 110 * c.ic / 400 * a, 26, { f: 'var(--blue-soft)', s: C.bl }); s += T(cols[2] + 4, y + 18, '£' + c.ic + 'm', { w: 700, s: 12.5, op: a }); s += T(cols[2], y + 46, 'turns ' + fmt(c.rev / c.ic, 2) + '×', { s: 12, c: C.ink3, op: a }); }
        if (k >= 3) {
          const a = k === 3 ? t : 1; const sc = 500; const wx = cols[3] + .10 * sc;
          s += R(cols[3], y, sc * c.roic * a, 26, { f: c.roic > .1 ? C.gs : C.bs, s: c.roic > .1 ? C.g : C.b }); s += T(cols[3] + sc * c.roic * a + 6, y + 18, pc(c.roic, 0), { w: 800, s: 14, op: a });
          if (k >= 4) { const b = k === 4 ? t : 1; s += Ln(wx, y - 8, wx, y + 34, { c: C.b, w: 3, op: b }); if (j === 0) s += T(wx - 4, y - 12, 'WACC 10%', { s: 11.5, c: 'var(--brass-ink)', a: 'end', w: 700, op: b }); }
        }
        if (k >= 5) { const a = t; const w = 9 * c.ep; s += R(cols[4], y, Math.max(4, w * a), 26, { f: c.ep > 0 ? C.g : C.b }); s += T(cols[4] + Math.max(4, w * a) + 6, y + 18, '£' + c.ep + 'm', { w: 800, s: 15, op: a, c: c.ep > 0 ? 'var(--green-ink)' : 'var(--brass-ink)' }); s += T(cols[4], y + 46, c.ep > 0 ? 'value created' : 'value preserved', { s: 12, c: C.ink3, op: a }); }
      });
      s += Ln(20, 312, 740, 312, { c: C.rule }); s += T(20, 326, 'ROIC = NOPAT margin × capital turns   ·   EP = (ROIC − WACC) × invested capital', { s: 12, c: C.ink3 });
      return s;
    }
  });

  /* ---------- 2. Create vs capture ---------- */
  HB.viz.createCapture = el => Viz(el, {
    title: 'Creating value vs capturing it (Session 1, slide 9)', w: 760, h: 300,
    caps: ['Willingness to pay (WTP) is £100: the most this customer would pay. Cost to produce is £40.',
      'Value created = WTP − cost = £60. This is fixed by the product and the process, not by the price.',
      'Scenario A, price £50: the company captures £10 (price − cost) and the customer keeps £50 (WTP − price).',
      'Scenario B, price £90: the company captures £50 and the customer keeps only £10. Same £60 created; price only moves the split.',
      'Push price above £100 and the customer walks: nothing is captured. Long-term winners create a big gap first, then capture a fair share.'],
    draw(k, t) {
      const x0 = 90, sc = 5.6, y = 80, h = 46; let s = '';
      const X = v => x0 + v * sc;
      s += Ln(X(0), y + h + 20, X(110), y + h + 20, { c: C.ink3 });
      [0, 20, 40, 60, 80, 100].forEach(v => { s += Ln(X(v), y + h + 16, X(v), y + h + 24, { c: C.ink3 }); s += T(X(v), y + h + 40, '£' + v, { s: 12, c: C.ink3, a: 'middle' }); });
      s += R(X(0), y, 40 * sc, h, { f: 'var(--sheet2)', s: C.rule }); s += T(X(20), y + 29, 'Cost £40', { a: 'middle', w: 700 });
      const wtpA = k === 0 ? t : 1; s += Ln(X(100), y - 20, X(100), y + h + 10, { c: C.ink, w: 2.5, op: wtpA }); s += T(X(100), y - 26, 'WTP £100', { a: 'middle', w: 700, op: wtpA });
      if (k >= 1) { const a = k === 1 ? t : 1; s += R(X(40), y, 60 * sc * a, h, { f: C.gs, s: C.g }); s += T(X(70), y + 29, 'Value created £60', { a: 'middle', w: 800, op: a, c: 'var(--green-ink)' }); }
      if (k >= 2 && k <= 4) {
        const price = k === 2 ? 50 : k === 3 ? L(50, 90, t) : 90; const yy = y + 110;
        s += R(X(40), yy, (price - 40) * sc, 40, { f: C.g }); s += R(X(price), yy, (100 - price) * sc, 40, { f: C.bs, s: C.b });
        s += T(X((40 + price) / 2), yy + 25, 'Company £' + Math.round(price - 40), { a: 'middle', w: 800, c: '#fff' }); s += T(X((price + 100) / 2), yy + 25, 'Customer £' + Math.round(100 - price), { a: 'middle', w: 700 });
        s += Ln(X(price), yy - 10, X(price), yy + 50, { c: C.ink, w: 2 }); s += T(X(price), yy + 66, 'Price £' + Math.round(price), { a: 'middle', w: 700 });
        s += T(10, yy + 25, k === 2 ? 'Scenario A' : 'Scenario B', { w: 700, s: 13 });
      }
      if (k === 4) { s += T(380, 270, 'Price > WTP → no sale → nothing captured', { a: 'middle', w: 700, c: 'var(--red-ink)', op: t }); }
      return s;
    }
  });

  /* ---------- 3. Profit pools ---------- */
  HB.viz.profitPool = el => Viz(el, {
    title: 'Revenue pool vs profit pool: the airline value chain (Session 3)', w: 760, h: 340,
    caps: ['Each bar is one stage of the value chain, width = revenue. Airlines dominate: £100bn of £140bn (71%).',
      'Now let the height show margin. Airlines earn 5%; airports 25%; loyalty programmes 40%.',
      'Area = revenue × margin = profit. Airlines and airports each make £5bn; loyalty makes £2bn on just £5bn of sales.',
      'Share of the £13.8bn profit pool: airlines 36%, airports 36%, manufacturers 13%, loyalty 14.5%. Revenue and profit are not in the same places.',
      'The question every strategist asks: where in the chain would you rather play? Deep pools sit where the forces are weak.'],
    draw(k, t) {
      const segs = [['Manufacturers', 15, .12], ['Airlines', 100, .05], ['Airports', 20, .25], ['Loyalty', 5, .40]];
      const x0 = 40, W = 680, base = 280, hs = 520; let x = x0, s = '';
      s += Ln(x0, base, x0 + W, base, { c: C.ink3 });
      segs.forEach(([n, r, m], i) => {
        const w = W * r / 140; const hh = k === 0 ? 26 : k === 1 ? L(26, m * hs, t) : m * hs;
        const prof = r * m; const col = m >= .2 ? C.g : m >= .1 ? C.b : C.r;
        s += R(x + 1, base - hh, w - 2, hh, { f: k >= 2 ? col : 'var(--sheet2)', s: k >= 2 ? 'none' : C.rule, op: k >= 2 ? .85 : 1, rx: 2 });
        s += T(x + w / 2, base + 18, n, { a: 'middle', w: 700, s: 12.5 }); s += T(x + w / 2, base + 34, '£' + r + 'bn', { a: 'middle', s: 12, c: C.ink3 });
        if (k >= 1) s += T(x + w / 2, base - hh - 8, pc(m, 0), { a: 'middle', w: 700, s: 12.5, op: k === 1 ? t : 1 });
        if (k >= 2) s += T(x + w / 2, base - hh - 24, '£' + fmt(prof) + 'bn profit', { a: 'middle', w: 800, s: 12.5, op: k === 2 ? t : 1, c: C.ink });
        if (k >= 3) s += T(x + w / 2, 30, pc(prof / 13.8, 0) + ' of profit', { a: 'middle', w: 800, s: 13, op: k === 3 ? t : 1, c: 'var(--green-ink)' });
        x += w;
      });
      if (k >= 3) s += T(x0, 52, 'Revenue share → profit share', { s: 12, c: C.ink3 });
      if (k === 4) s += R(x0 + W * 115 / 140, 40, W * 25 / 140, 250, { f: 'none', s: C.g, sw: 2.5, rx: 8, op: t });
      return s;
    }
  });

  /* ---------- 4. Growth EP by business model ---------- */
  HB.viz.growthEP = el => Viz(el, {
    title: 'Same £50m of growth, very different value (Session 2)', w: 760, h: 320,
    caps: ['Each company adds £50m of revenue. What differs is how much capital the growth needs: £40m, £5m, £2m.',
      'Incremental NOPAT = £50m × EBIT margin × (1 − 20%): £4m, £8m, £12m.',
      'Incremental ROIC = new NOPAT ÷ new capital: StoreCo 10%, StreamCo 160%, LicenseCo 600%.',
      'Incremental EP = new NOPAT − new capital × 10%: StoreCo £0m, StreamCo £7.5m, LicenseCo £11.8m. Capital-light growth keeps adding value; capital-heavy growth at ROIC = WACC adds none.'],
    draw(k, t) {
      const d = [['StoreCo', 40, 4, .10, 0], ['StreamCo', 5, 8, 1.6, 7.5], ['LicenseCo', 2, 12, 6, 11.8]]; let s = '';
      d.forEach(([n, cap, nop, roic, ep], i) => {
        const y = 50 + i * 88; s += T(20, y + 22, n, { w: 800, s: 15 });
        s += T(150, y - 6, 'new capital', { s: 11.5, c: C.ink3 }); s += R(150, y, cap * 4.5 * (k === 0 ? t : 1), 30, { f: 'var(--blue-soft)', s: C.bl }); s += T(156 + cap * 4.5, y + 20, '£' + cap + 'm', { w: 700, s: 12.5 });
        if (k >= 1) { const a = k === 1 ? t : 1; s += T(380, y - 6, 'new NOPAT', { s: 11.5, c: C.ink3, op: a }); s += R(380, y, nop * 9 * a, 30, { f: C.gs, s: C.g }); s += T(386 + nop * 9, y + 20, '£' + nop + 'm', { w: 700, s: 12.5, op: a }); }
        if (k >= 2) { const a = k === 2 ? t : 1; s += T(520, y + 20, 'ROIC ' + pc(roic, 0), { w: 800, s: 14, op: a, c: roic > .1 ? 'var(--green-ink)' : 'var(--brass-ink)' }); }
        if (k >= 3) { const a = t; s += R(640, y, Math.max(3, ep * 8 * a), 30, { f: ep > 0 ? C.g : C.b }); s += T(640, y + 48, 'EP +£' + ep + 'm', { w: 800, s: 13, op: a }); }
      });
      return s;
    }
  });

  /* ---------- 5. Payback curve ---------- */
  HB.viz.payback = el => Viz(el, {
    title: 'When does a customer pay back? LearnFast (Session 5)', w: 760, h: 330,
    caps: ['Winning a customer costs CAC up front: ₹12,000 (₹60 Cr ÷ 50,000). The line starts below zero.',
      'Each month the customer adds ₹1,200 of contribution (₹1,500 fee − ₹300 variable cost). The line climbs.',
      'It crosses zero at month 10: that is the payback period (CAC ÷ monthly contribution).',
      'By month 24 (average lifetime) it reaches LTV − CAC = ₹28,800 − ₹12,000 = ₹16,800. LTV/CAC = 2.4×.',
      'Doubling marketing raises average CAC to ₹15,000 (and marginal CAC to ₹20,000): the dashed line starts deeper and pays back at month 12.5.',
      'Retention (lifetime 24 → 36 months) does not change payback but stretches the line: LTV ₹43,200, LTV/CAC 3.6×.'],
    draw(k, t) {
      const x0 = 70, y0 = 170, sx = 17, sy = 0.0042; let s = '';
      const X = m => x0 + m * sx, Y = v => y0 - v * sy;
      s += Ln(x0, Y(0), X(38), Y(0), { c: C.ink3 }); s += Ln(x0, 20, x0, 300, { c: C.rule });
      [0, 6, 12, 18, 24, 30, 36].forEach(m => { s += T(X(m), 318, m + 'm', { a: 'middle', s: 11.5, c: C.ink3 }); });
      [-20000, -10000, 0, 10000, 20000, 30000].forEach(v => { s += T(x0 - 8, Y(v) + 4, (v / 1000) + 'k', { a: 'end', s: 11, c: C.ink3 }); s += Ln(x0, Y(v), X(38), Y(v), { c: C.rule, w: .6, op: .6 }); });
      const line = (cac, c, life, prog) => { const end = Math.min(life, life * prog); return `M${X(0)},${Y(-cac)} L${X(end)},${Y(-cac + c * end)}`; };
      s += Ci(X(0), Y(-12000), 5, { f: C.r }); s += T(X(0) + 10, Y(-12000) + 18, 'CAC ₹12,000', { w: 700, s: 12.5, c: 'var(--red-ink)' });
      if (k >= 1) s += P(line(12000, 1200, 24, k === 1 ? t * .42 : k === 2 ? L(.42, .42, 1) : 1), { c: C.g, w: 3 });
      if (k >= 2) { const a = k === 2 ? t : 1; s += Ci(X(10), Y(0), 6, { f: C.b, op: a }); s += T(X(10), Y(0) - 14, 'payback month 10', { a: 'middle', w: 800, s: 12.5, op: a, c: 'var(--brass-ink)' }); }
      if (k >= 3) { const a = k === 3 ? t : 1; s += Ci(X(24), Y(16800), 5, { f: C.g, op: a }); s += T(X(24) + 8, Y(16800) - 8, 'LTV − CAC = ₹16,800', { w: 700, s: 12.5, op: a }); }
      if (k >= 4) { s += P(line(15000, 1200, 24, k === 4 ? t : 1), { c: C.r, w: 2.5, d: '6 5' }); s += T(X(13), Y(0) + 22, 'CAC ₹15,000 → 12.5m', { w: 700, s: 12, c: 'var(--red-ink)', op: k === 4 ? t : 1 }); }
      if (k >= 5) { s += P(line(12000, 1200, 36, t), { c: C.g, w: 2.5, d: '2 4' }); s += T(X(36) - 4, Y(31200) - 10, '36 months → ₹31,200', { a: 'end', w: 700, s: 12, op: t, c: 'var(--green-ink)' }); }
      return s;
    }
  });

  /* ---------- 6. Price-volume ---------- */
  HB.viz.priceVolume = el => Viz(el, {
    title: 'Revenue peaks at one price, profit at another (BrewLeaf, Session 6)', w: 760, h: 330,
    caps: ['The study gives volume at each price (index 100 at USD 0.60). Higher price, fewer bottles: elasticity about −1.6.',
      'Revenue index = price × volume. It peaks at USD 0.60 (60.0) and falls either side.',
      'Profit needs a unit cost. Assume USD 0.36 (a 40% gross margin at USD 0.60; illustrative, not in the case). Gross profit = (price − cost) × volume.',
      'Profit peaks near USD 0.70 (27.2), well above the revenue-maximising price, because each lost bottle carried only a thin margin.',
      'The case pulls the other way: 3% value share by Year 3 and a market that punishes prices above USD 0.60. The answer is a trade-off you must state, not a single number.'],
    draw(k, t) {
      const pv = [[.45, 126], [.5, 118], [.55, 108], [.6, 100], [.65, 90], [.7, 80], [.75, 68]]; const c = .36;
      const x0 = 70, X = p => x0 + (p - .43) * 2050, Yv = v => 290 - v * 1.7, Yr = v => 290 - (v - 40) * 11, Yp = v => 290 - v * 8.5; let s = '';
      s += Ln(x0, 290, 720, 290, { c: C.ink3 }); pv.forEach(([p]) => s += T(X(p), 310, '$' + p.toFixed(2), { a: 'middle', s: 11.5, c: C.ink3 }));
      const path = (f, prog) => pv.slice(0, Math.max(1, Math.ceil(pv.length * prog))).map((d, i) => (i ? 'L' : 'M') + X(d[0]) + ',' + f(d)).join(' ');
      s += P(path(d => Yv(d[1]), k === 0 ? t : 1), { c: C.ink3, w: 2, d: '4 4' }); s += T(X(.45) + 4, Yv(126) - 8, 'volume index', { s: 11.5, c: C.ink3 });
      if (k >= 1) { s += P(path(d => Yr(d[0] * d[1]), k === 1 ? t : 1), { c: C.bl, w: 3 }); if (k >= 1) { const a = k === 1 ? t : 1; s += Ci(X(.6), Yr(60), 6, { f: C.bl, op: a }); s += T(X(.6), Yr(60) - 12, 'revenue max 60.0', { a: 'middle', w: 700, s: 12, op: a, c: C.bl }); } }
      if (k >= 2) { s += P(path(d => Yp((d[0] - c) * d[1]), k === 2 ? t : 1), { c: C.g, w: 3 }); }
      if (k >= 3) { const a = k === 3 ? t : 1; s += Ci(X(.7), Yp(27.2), 6, { f: C.g, op: a }); s += T(X(.7), Yp(27.2) - 12, 'profit max 27.2', { a: 'middle', w: 800, s: 12.5, op: a, c: 'var(--green-ink)' }); }
      if (k >= 4) { s += R(X(.6) - 6, 30, X(.7) - X(.6) + 12, 250, { f: C.bs, op: .45 * t, rx: 8 }); s += T((X(.6) + X(.7)) / 2, 46, 'decision zone', { a: 'middle', w: 700, s: 12, op: t, c: 'var(--brass-ink)' }); }
      return s;
    }
  });

  /* ---------- 7. PE value bridge ---------- */
  HB.viz.evBridge = el => Viz(el, {
    title: 'Where the PE equity gain came from (Session 9 worksheet)', w: 760, h: 330,
    caps: ['Entry: buy at £160m EV (8× £20m EBITDA), funded £100m debt + £60m equity.',
      'EBITDA grows £20m → £30m. At the entry multiple that adds (30 − 20) × 8 = £80m of value: the operating gain.',
      'Exit multiple rises 8× → 10×. On £30m EBITDA that adds (10 − 8) × 30 = £60m: re-rating, which management only partly controls.',
      'Debt falls £100m → £60m, so £40m more of the EV belongs to equity: deleveraging.',
      'Equity at exit £240m = 60 + 80 + 60 + 40. MOIC 4.0×, IRR ≈ 32% over 5 years. Only the £80m is a better business; the rest is price and financing.'],
    draw(k, t) {
      const bars = [['Equity in', 60, C.ink3], ['EBITDA growth', 80, C.g], ['Multiple', 60, C.b], ['Deleveraging', 40, C.bl], ['Equity out', 240, C.ink]];
      const x0 = 70, bw = 104, gap = 34, base = 290, sc = .95; let s = '', cum = 0;
      s += Ln(40, base, 730, base, { c: C.ink3 });
      bars.forEach(([n, v, col], i) => {
        if (i > k) return; const a = i === k ? t : 1; const x = x0 + i * (bw + gap);
        let y, h; if (i === 0) { y = base - v * sc; h = v * sc; cum = v; } else if (i === 4) { y = base - v * sc * a; h = v * sc * a; } else { h = v * sc * a; y = base - (cum + v * a) * sc; cum += v; }
        s += R(x, y, bw, h, { f: col, op: i === 4 ? .9 : .85 });
        s += T(x + bw / 2, y - 8, (i && i < 4 ? '+' : '') + '£' + v + 'm', { a: 'middle', w: 800, s: 13.5, op: a });
        s += T(x + bw / 2, base + 18, n, { a: 'middle', w: 700, s: 12.5 });
        if (i > 0 && i < 4) s += Ln(x - gap, y + h, x, y + h, { c: C.ink3, d: '3 3' });
      });
      if (k === 4) s += T(730, 34, 'MOIC 4.0× · IRR ≈ 32%', { a: 'end', w: 800, s: 15, op: t });
      return s;
    }
  });

  /* ---------- 8. Expected value & staging ---------- */
  HB.viz.evTree = el => Viz(el, {
    title: 'Full bet vs staged pilot: SwapGrid (Vayu Motors seminar)', w: 760, h: 340,
    caps: ['Full roll-out: invest ₹60 Cr now. 25% chance of ₹200 Cr NOPAT, 75% chance of a write-off.',
      'EV = 25% × (200 − 60) + 75% × (−60) = 35 − 45 = −₹10 Cr. As a single bet it destroys value.',
      'Staged: spend ₹15 Cr on a pilot. 30% chance it hits the milestones (20,000 swaps a week, 60% utilisation).',
      'Only then commit ₹45 Cr more, with success now 70% likely: Stage-2 EV = 70% × (200 − 45) + 30% × (−45) = ₹95 Cr.',
      'Staged EV = −15 + 30% × 95 = +₹13.5 Cr. The option to stop is worth 13.5 − (−10) = ₹23.5 Cr.'],
    draw(k, t) {
      let s = ''; const node = (x, y, lab, col) => Ci(x, y, 8, { f: col || C.ink }) + T(x, y - 14, lab, { a: 'middle', w: 700, s: 12.5 });
      const edge = (x1, y1, x2, y2, lab, a) => Ln(x1, y1, x1 + (x2 - x1) * a, y1 + (y2 - y1) * a, { c: C.ink3, w: 2 }) + (a > .6 ? T((x1 + x2) / 2, (y1 + y2) / 2 - 6, lab, { a: 'middle', s: 12, c: C.ink2 }) : '');
      s += T(20, 30, 'Full commitment', { w: 800, s: 14 }); s += node(60, 90, '−₹60 Cr', C.r);
      const a0 = k === 0 ? t : 1; s += edge(60, 90, 300, 55, '25%', a0) + edge(60, 90, 300, 125, '75%', a0);
      if (a0 > .9) { s += T(310, 60, 'success: +₹140 Cr net', { s: 12.5, w: 700, c: 'var(--green-ink)' }); s += T(310, 130, 'write-off: −₹60 Cr', { s: 12.5, w: 700, c: 'var(--red-ink)' }); }
      if (k >= 1) { const a = k === 1 ? t : 1; s += T(560, 96, 'EV = −₹10 Cr', { w: 800, s: 17, op: a, c: 'var(--red-ink)' }); }
      if (k >= 2) {
        const a = k === 2 ? t : 1; s += T(20, 190, 'Staged pilot', { w: 800, s: 14, op: a }); s += node(60, 250, '−₹15 pilot', C.b);
        s += edge(60, 250, 240, 215, 'meets 30%', a) + edge(60, 250, 240, 300, 'misses 70%', a);
        if (a > .9) s += T(250, 305, 'stop: lose ₹15 Cr only', { s: 12.5, w: 700, c: 'var(--red-ink)' });
      }
      if (k >= 3) { const a = k === 3 ? t : 1; s += node(250, 215, '−₹45 more', C.ink); s += edge(250, 215, 430, 190, '70%', a) + edge(250, 215, 430, 245, '30%', a); if (a > .9) { s += T(440, 194, '+₹155 Cr', { s: 12.5, w: 700, c: 'var(--green-ink)' }); s += T(440, 250, '−₹45 Cr', { s: 12.5, w: 700, c: 'var(--red-ink)' }); s += T(250, 192, 'Stage-2 EV ₹95 Cr', { a: 'middle', s: 12, w: 700, c: C.ink3 }); } }
      if (k >= 4) { s += T(560, 236, 'EV = +₹13.5 Cr', { w: 800, s: 17, op: t, c: 'var(--green-ink)' }); s += T(560, 260, 'option value ₹23.5 Cr', { w: 700, s: 13, op: t, c: 'var(--brass-ink)' }); }
      return s;
    }
  });

  /* ---------- 9. Automation ---------- */
  HB.viz.automation = el => Viz(el, {
    title: 'Why automation changes the economics: ServeQuick (Session 12)', w: 760, h: 330,
    caps: ['A human team costs £8 a contact, so cost rises in a straight line with volume.',
      'Automation has a fixed licence (£180,000 a year) and a low cost per contact (£1.50). The line starts higher but rises gently.',
      'At 180,000 contacts with 65% automated, the blended cost is £4.78 a contact: net saving £580,500 a year on £1.2m invested. ROIC 36.3%, above the 12% WACC.',
      'Phase 2 adds 17 points of automation for £800,000 more: extra net saving only £78,900, so its own ROIC is 7.4%, below WACC.',
      'Combined ROIC (24.7%) hides the weak Phase 2 because Phase 1 carries it. Always judge the increment on its own.'],
    draw(k, t) {
      const x0 = 70, X = v => x0 + v / 1000 * 3, Y = c => 290 - c / 1e6 * 160; let s = '';
      s += Ln(x0, 290, X(210000), 290, { c: C.ink3 }); [0, 60000, 120000, 180000].forEach(v => s += T(X(v), 308, (v / 1000) + 'k', { a: 'middle', s: 11.5, c: C.ink3 })); s += T(X(210000), 322, 'contacts a year', { a: 'end', s: 11.5, c: C.ink3 });
      [0, .5, 1, 1.5].forEach(c => s += T(x0 - 8, Y(c * 1e6) + 4, '£' + c + 'm', { a: 'end', s: 11, c: C.ink3 }));
      const a0 = k === 0 ? t : 1; s += P(`M${X(0)},${Y(0)} L${X(200000 * a0)},${Y(8 * 200000 * a0)}`, { c: C.r, w: 3 }); s += T(X(150000), Y(8 * 150000) - 10, 'human: £8 each', { w: 700, s: 12.5, c: 'var(--red-ink)' });
      if (k >= 1) { const a = k === 1 ? t : 1; const cost = v => 180000 + v * .65 * 1.5 + v * .35 * 8; s += P(`M${X(0)},${Y(cost(0))} L${X(200000 * a)},${Y(cost(200000 * a))}`, { c: C.g, w: 3 }); s += T(X(30000), Y(cost(30000)) - 10, 'Phase 1: licence + £1.50 / £8 mix', { w: 700, s: 12.5, c: 'var(--green-ink)', op: a }); }
      if (k >= 2) { const a = k === 2 ? t : 1; s += Ln(X(180000), Y(1440000), X(180000), Y(859500), { c: C.g, w: 5, op: a }); s += T(X(180000) + 10, Y(1150000), 'saving £580,500', { w: 800, s: 13, op: a }); s += T(X(180000) + 10, Y(1150000) + 18, 'ROIC 36.3%', { w: 800, s: 13, op: a, c: 'var(--green-ink)' }); }
      if (k >= 3) { const a = k === 3 ? t : 1; s += R(480, 40, 250, 70, { f: C.rs, s: C.r, rx: 10, op: a }); s += T(495, 66, 'Phase 2 alone', { w: 700, s: 13, op: a }); s += T(495, 92, 'ROIC 7.4% < WACC 12%', { w: 800, s: 15, op: a, c: 'var(--red-ink)' }); }
      if (k >= 4) { s += R(480, 120, 250, 56, { f: C.gs, s: C.g, rx: 10, op: t }); s += T(495, 154, 'Phase 1 + 2: 24.7%', { w: 800, s: 15, op: t, c: 'var(--green-ink)' }); }
      return s;
    }
  });

  /* ---------- 10. Capital map ---------- */
  HB.viz.capitalMap = el => Viz(el, {
    title: 'Where NexaGroup\'s capital sits vs what it earns (Session 15)', w: 760, h: 340,
    caps: ['Each bubble is a division. Across: share of group invested capital. Up: after-tax ROIC. Bubble size: revenue.',
      'The brass line is WACC (10%). Above it a division creates value; below it destroys value.',
      'Consumer, B2B and Digital earn 21–30% on 54% of the capital.',
      'Infrastructure holds 46% of the capital (₹16,000 Cr) and earns 1.7%: economic profit −₹1,330 Cr, wiping out most of what the rest create.',
      'So the group EP fell to ₹1,000 Cr even as revenue grew. The plan follows from this: release or fix the capital tied up in Infrastructure and invest in Digital.'],
    draw(k, t) {
      const d = [['Consumer', 9000, .24, 18000], ['B2B', 6000, .21, 12000], ['Digital', 4000, .30, 8000], ['Infrastructure', 16000, .0169, 12000]];
      const x0 = 80, X = c => x0 + c / 35000 * 1300, Y = r => 290 - r * 780; let s = '';
      s += Ln(x0, 290, 730, 290, { c: C.ink3 }); s += Ln(x0, 20, x0, 290, { c: C.ink3 });
      [0, .1, .2, .3, .4, .5].forEach(v => s += T(X(v * 35000), 308, pc(v, 0), { a: 'middle', s: 11.5, c: C.ink3 })); s += T(730, 326, 'share of invested capital', { a: 'end', s: 11.5, c: C.ink3 });
      [0, .1, .2, .3].forEach(v => s += T(x0 - 8, Y(v) + 4, pc(v, 0), { a: 'end', s: 11, c: C.ink3 }));
      if (k >= 1) { const a = k === 1 ? t : 1; s += Ln(x0, Y(.1), x0 + 650 * a, Y(.1), { c: C.b, w: 2.5, d: '7 5' }); s += T(x0 + 6, Y(.1) - 8, 'WACC 10%', { w: 700, s: 12, c: 'var(--brass-ink)', op: a }); }
      d.forEach(([n, ic, r, rev], i) => {
        const grow = k === 0 ? t : 1; const hi = (k === 2 && i < 3) || (k === 3 && i === 3) || k === 4; const col = r > .1 ? C.g : C.r;
        s += Ci(X(ic), Y(r), Math.sqrt(rev) * .26 * grow, { f: col, op: hi || k < 2 ? .75 : .25 });
        s += T(X(ic), Y(r) - Math.sqrt(rev) * .26 - 6, n + ' ' + pc(r, 1), { a: 'middle', w: 800, s: 12.5, op: hi || k < 2 ? 1 : .4 });
      });
      if (k >= 3) { const a = k === 3 ? t : 1; s += T(X(16000), Y(.0169) + 52, 'EP −₹1,330 Cr', { a: 'middle', w: 800, s: 14, c: 'var(--red-ink)', op: a }); }
      return s;
    }
  });

  /* ---------- 11. Ansoff with FreshBite ---------- */
  HB.viz.ansoff = el => Viz(el, {
    title: 'FreshBite\'s four options on the Ansoff grid (Session 7)', w: 760, h: 340,
    caps: ['Ansoff asks two questions: existing or new product? existing or new customers? Risk rises away from the top-left.',
      'D, accelerate the core, is market penetration. B, schools and universities, is market development.',
      'A, protein bars, is product development. C, direct-to-consumer, is a channel shift for the same products and customers: closest to penetration with a margin play.',
      'Size each bubble by economic profit (NOPAT − 10% × capital): B £10.5m, C £8.8m, D £7.5m, A £0.2m in year 1.',
      'The highest ROIC (D, 160%) is not the most value: B creates more absolute EP, and A barely covers its cost of capital once cannibalisation is counted.'],
    draw(k, t) {
      const x0 = 120, y0 = 40, W = 560, H = 250; let s = '';
      const cells = [['Market penetration', 0, 0], ['Product development', 1, 0], ['Market development', 0, 1], ['Diversification', 1, 1]];
      cells.forEach(([n, cx, cy]) => { const risk = cx + cy; s += R(x0 + cx * W / 2 + 2, y0 + cy * H / 2 + 2, W / 2 - 4, H / 2 - 4, { f: risk === 0 ? C.gs : risk === 1 ? 'var(--sheet2)' : C.rs, rx: 10, op: k === 0 ? t : 1 }); s += T(x0 + cx * W / 2 + 14, y0 + cy * H / 2 + 24, n, { w: 700, s: 13, c: C.ink2 }); });
      s += T(x0 + W / 4, y0 - 10, 'Existing products', { a: 'middle', s: 12, c: C.ink3 }); s += T(x0 + 3 * W / 4, y0 - 10, 'New products', { a: 'middle', s: 12, c: C.ink3 });
      s += T(x0 - 10, y0 + H / 4, 'Existing', { a: 'end', s: 12, c: C.ink3 }); s += T(x0 - 10, y0 + H / 4 + 15, 'markets', { a: 'end', s: 12, c: C.ink3 }); s += T(x0 - 10, y0 + 3 * H / 4, 'New', { a: 'end', s: 12, c: C.ink3 }); s += T(x0 - 10, y0 + 3 * H / 4 + 15, 'markets', { a: 'end', s: 12, c: C.ink3 });
      const opts = [['D', 'Core', .25, .3, 7.5, 1], ['B', 'Schools', .25, .78, 10.5, 1], ['A', 'Protein bars', .75, .3, .2, 2], ['C', 'DTC', .42, .62 - .3, 8.8, 2]];
      opts.forEach(([l, n, px, py, ep, st]) => { if (k < st) return; const a = k === st ? t : 1; const r = k >= 3 ? 10 + ep * 3.3 * (k === 3 ? t : 1) : 16; const x = x0 + px * W, y = y0 + py * H; s += Ci(x, y, r, { f: C.g, op: .25 + .5 * a }); s += T(x, y + 5, l, { a: 'middle', w: 900, s: 15, op: a }); s += T(x, y + r + 16, n + (k >= 3 ? ' · EP £' + ep + 'm' : ''), { a: 'middle', w: 700, s: 12, op: a }); });
      return s;
    }
  });

  /* ---------- 12. Occupancy ---------- */
  HB.viz.occupancy = el => Viz(el, {
    title: 'A nursery lives or dies on occupancy: AlphaCare (Session 10)', w: 760, h: 320,
    caps: ['The case gives EBITDA margin at each occupancy. Labour is 62% of revenue and mostly fixed by ratios, so margin swings hard.',
      'At the 85% target the nursery earns 9%: about £0.10m on £1.08m revenue.',
      'Fall to 75% and margin halves to 5%; at 70% it is 2%. Ten points of occupancy move margin by 4 to 7 points.',
      'The Year-5 plans assume more than the target: Build at 12.5% margin implies about 89% occupancy; Acquire at 14% implies about 92%. Question those assumptions in the exam.'],
    draw(k, t) {
      const pts = [[70, 2], [75, 5], [80, 7], [85, 9], [90, 12], [95, 15]]; const x0 = 70, X = o => x0 + (o - 68) * 23, Y = m => 280 - m * 15; let s = '';
      s += Ln(x0, 280, 720, 280, { c: C.ink3 }); pts.forEach(([o]) => s += T(X(o), 298, o + '%', { a: 'middle', s: 11.5, c: C.ink3 })); s += T(720, 314, 'occupancy', { a: 'end', s: 11.5, c: C.ink3 });
      [0, 5, 10, 15].forEach(m => s += T(x0 - 8, Y(m) + 4, m + '%', { a: 'end', s: 11, c: C.ink3 }));
      const n = k === 0 ? Math.max(1, Math.ceil(pts.length * t)) : pts.length;
      s += P(pts.slice(0, n).map((p, i) => (i ? 'L' : 'M') + X(p[0]) + ',' + Y(p[1])).join(' '), { c: C.g, w: 3 }); pts.slice(0, n).forEach(p => s += Ci(X(p[0]), Y(p[1]), 4.5, { f: C.g }));
      if (k >= 1) { const a = k === 1 ? t : 1; s += Ln(X(85), Y(9), X(85), 280, { c: C.ink3, d: '4 4', op: a }); s += T(X(85), Y(9) - 14, 'target 85% → 9%', { a: 'middle', w: 800, s: 12.5, op: a }); }
      if (k >= 2) { const a = k === 2 ? t : 1; s += R(X(70) - 10, Y(5) - 10, X(75) - X(70) + 20, Y(2) - Y(5) + 20, { f: C.rs, op: .7 * a, rx: 8 }); s += T(X(72.5), Y(2) + 30, 'margin collapses', { a: 'middle', w: 700, s: 12, c: 'var(--red-ink)', op: a }); }
      if (k >= 3) { [[12.5, 'Build Y5'], [14, 'Acquire Y5']].forEach(([m, l], i) => { const o = m < 12 ? 0 : m <= 15 ? 90 + (m - 12) / 3 * 5 : 95; s += Ci(X(o), Y(m), 6, { f: C.b, op: t }); s += T(X(o) - 8, Y(m) - 10 - i * 2, l + ' ' + m + '% ≈ ' + Math.round(o) + '%', { a: 'end', w: 700, s: 12, op: t, c: 'var(--brass-ink)' }); }); }
      return s;
    }
  });

  /* ---------- 13. EP spread rectangles ---------- */
  HB.viz.epSpread = el => Viz(el, {
    title: 'Economic profit is an area: spread × capital (Session 14)', w: 760, h: 340,
    caps: ['Width of each block = invested capital. InfraCore ₹8,000 Cr is widest; DataFlow ₹750 Cr narrowest.',
      'Height = spread (ROIC − WACC). DataFlow +27 points, PharmaNova +13, SwiftRetail 0, InfraCore −2.',
      'Area = EP. PharmaNova ₹390 Cr beats DataFlow ₹202.5 Cr: a lower spread on four times the capital is more value.',
      'SwiftRetail has no height (EP 0, value preserved). InfraCore hangs below the line: −₹160 Cr, value destroyed on the biggest revenue.'],
    draw(k, t) {
      const d = [['InfraCore', 8000, -.02, -160], ['SwiftRetail', 1500, 0, 0], ['PharmaNova', 3000, .13, 390], ['DataFlow', 750, .27, 202.5]];
      const x0 = 40, base = 200, sx = .045, sy = 520; let x = x0, s = '';
      s += Ln(30, base, 740, base, { c: C.b, w: 2.5 }); s += T(40, 40, 'Brass line: spread = 0 (ROIC = WACC)', { s: 12, w: 700, c: 'var(--brass-ink)' });
      d.forEach(([n, ic, sp, ep], i) => {
        const w = ic * sx * (k === 0 ? t : 1); const h = k === 0 ? 8 : k === 1 ? sp * sy * t : sp * sy;
        const y = h >= 0 ? base - h : base; s += R(x, y, w - 6, Math.max(Math.abs(h), k === 0 ? 8 : 3), { f: ep > 0 ? C.g : ep < 0 ? C.r : C.b, op: k >= 2 ? .85 : .55, rx: 3 });
        s += T(x + (w - 6) / 2, base + (h < 0 ? Math.abs(h) + 36 : 22), n, { a: 'middle', w: 800, s: 12.5 }); s += T(x + (w - 6) / 2, base + (h < 0 ? Math.abs(h) + 52 : 38), '₹' + ic.toLocaleString('en-IN') + ' Cr', { a: 'middle', s: 11.5, c: C.ink3 });
        if (k >= 1) s += T(x + (w - 6) / 2, h >= 0 ? base - h - 8 : base + Math.abs(h) + 16, (sp > 0 ? '+' : '') + fmt(sp * 100, 0) + ' pts', { a: 'middle', w: 700, s: 12, op: k === 1 ? t : 1 });
        if (k >= 2) s += T(x + (w - 6) / 2, h >= 0 ? base - h - 24 : base + Math.abs(h) + 70, 'EP ₹' + ep + ' Cr', { a: 'middle', w: 800, s: 13, op: k === 2 ? t : 1, c: ep > 0 ? 'var(--green-ink)' : ep < 0 ? 'var(--red-ink)' : 'var(--brass-ink)' });
        x += w;
      });
      return s;
    }
  });

  /* =================== calculators =================== */
  const inp = (id, label, v, o = {}) => `<label>${o.range ? `<span>${label}<output data-o="${id}"></output></span><input type="range" data-i="${id}" min="${o.min}" max="${o.max}" step="${o.step || 1}" value="${v}">` : `${label}<input type="number" data-i="${id}" value="${v}" step="${o.step || 'any'}">`}</label>`;
  function mountCalc(el, title, desc, inputs, compute) {
    el.className = 'calc'; el.innerHTML = `<h3>${title}</h3><p>${desc}</p><div class="calc-in">${inputs}</div><div class="calc-out"></div>`;
    const out = el.querySelector('.calc-out');
    const run = () => { const v = {}; el.querySelectorAll('[data-i]').forEach(i => { v[i.dataset.i] = parseFloat(i.value) || 0; const o = el.querySelector(`[data-o="${i.dataset.i}"]`); if (o) o.textContent = i.value; }); out.innerHTML = compute(v); };
    el.addEventListener('input', run); run();
  }
  const kpi = (l, v, c) => `<div class="kpi ${c || ''}"><small>${l}</small><b>${v}</b></div>`;
  const work = s => `<div class="work">${s}</div>`;
  const verdict = (ok, s) => `<div class="verdict ${ok ? 'g' : 'r'}">${s}</div>`;

  HB.calc.ep = el => mountCalc(el, 'ROIC and economic profit', 'Start from EBIT or from NOPAT. The calculator also splits ROIC into margin × capital turns.',
    inp('rev', 'Revenue', 500) + inp('ebit', 'EBIT', 50) + inp('tax', 'Tax rate %', 20) + inp('ic', 'Invested capital', 400) + inp('w', 'WACC %', 10),
    v => { const n = v.ebit * (1 - v.tax / 100), r = n / v.ic, e = n - v.ic * v.w / 100; return `<div class="kpis">${kpi('NOPAT', fmt(n, 2))}${kpi('ROIC', pc(r, 2), r > v.w / 100 ? 'g' : 'r')}${kpi('Spread', fmt((r - v.w / 100) * 100, 2) + ' pts')}${kpi('Economic profit', fmt(e, 2), e > 0 ? 'g' : e < 0 ? 'r' : '')}</div>` + work(`NOPAT = EBIT × (1 − t) = ${v.ebit} × (1 − ${v.tax}%) = <b>${fmt(n, 2)}</b>\nROIC = NOPAT ÷ IC = ${fmt(n, 2)} ÷ ${v.ic} = <b>${pc(r, 2)}</b>\n     = NOPAT margin ${pc(n / v.rev, 2)} × capital turns ${fmt(v.rev / v.ic, 2)}×\nEP = NOPAT − IC × WACC = ${fmt(n, 2)} − ${v.ic} × ${v.w}% = <b>${fmt(e, 2)}</b>`) + verdict(e > 0, e > 0 ? 'ROIC beats WACC: value created.' : e < 0 ? 'ROIC below WACC: value destroyed, however large the profit.' : 'ROIC equals WACC: value preserved, none created.'); });

  HB.calc.inc = el => mountCalc(el, 'Is this growth worth it? Incremental ROIC', 'Judge new money on its own returns, not on the company average.',
    inp('rev', 'Added revenue', 300) + inp('m', 'EBIT margin on new revenue %', 12) + inp('tax', 'Tax rate %', 20) + inp('cap', 'Added capital', 500) + inp('w', 'WACC %', 10),
    v => { const e = v.rev * v.m / 100, n = e * (1 - v.tax / 100), r = n / v.cap, ep = n - v.cap * v.w / 100; const beM = v.w / 100 * v.cap / (1 - v.tax / 100) / v.rev; return `<div class="kpis">${kpi('Incremental NOPAT', fmt(n, 2))}${kpi('Incremental ROIC', pc(r, 2), r > v.w / 100 ? 'g' : 'r')}${kpi('Incremental EP', fmt(ep, 2), ep > 0 ? 'g' : 'r')}${kpi('Break-even margin', pc(beM, 2))}</div>` + work(`Incremental EBIT  = ${v.rev} × ${v.m}% = ${fmt(e, 2)}\nIncremental NOPAT = ${fmt(e, 2)} × (1 − ${v.tax}%) = <b>${fmt(n, 2)}</b>\nIncremental ROIC  = ${fmt(n, 2)} ÷ ${v.cap} = <b>${pc(r, 2)}</b>\nIncremental EP    = ${fmt(n, 2)} − ${v.cap} × ${v.w}% = <b>${fmt(ep, 2)}</b>\nMargin needed for ROIC = WACC: ${pc(beM, 2)}`) + verdict(ep > 0, ep > 0 ? 'Growth creates value.' : 'Revenue and profit rise, but this growth destroys value.'); });

  HB.calc.unit = el => mountCalc(el, 'Unit economics: contribution, LTV, CAC, payback', 'Monthly subscription view. LTV here is undiscounted contribution, as in class.',
    inp('fee', 'Price per month', 1500) + inp('vc', 'Variable cost per month', 300) + inp('life', 'Lifetime (months)', 24) + inp('spend', 'Sales & marketing spend', 600000000) + inp('new', 'New customers', 50000),
    v => { const c = v.fee - v.vc, cac = v.spend / v.new, ltv = c * v.life, ratio = ltv / cac, pb = cac / c; return `<div class="kpis">${kpi('Contribution / month', fmt(c, 0))}${kpi('CAC', fmt(cac, 0))}${kpi('LTV', fmt(ltv, 0))}${kpi('LTV ÷ CAC', fmt(ratio, 2) + '×', ratio >= 3 ? 'g' : ratio < 1 ? 'r' : '')}${kpi('Payback', fmt(pb, 1) + ' months')}</div>` + work(`Contribution = ${v.fee} − ${v.vc} = <b>${c}</b> a month (${pc(c / v.fee, 1)} margin)\nCAC = ${fmt(v.spend, 0)} ÷ ${fmt(v.new, 0)} = <b>${fmt(cac, 0)}</b>\nLTV = ${c} × ${v.life} = <b>${fmt(ltv, 0)}</b>\nLTV ÷ CAC = <b>${fmt(ratio, 2)}×</b>   Payback = ${fmt(cac, 0)} ÷ ${c} = <b>${fmt(pb, 1)} months</b>`) + verdict(ratio > 1 && pb < v.life, ratio < 1 ? 'Each customer loses money: growth destroys value.' : pb >= v.life ? 'Customers leave before paying back their CAC.' : ratio < 3 ? 'Customers pay back, but below the 3× rule of thumb that covers overheads and the time value of money.' : 'Healthy: each customer returns well over their acquisition cost.'); });

  HB.calc.price = el => mountCalc(el, 'Price change: how much volume can you lose?', 'Break-even volume change for a price move, holding unit variable cost constant.',
    inp('p', 'Current price', 100) + inp('vc', 'Variable cost per unit', 60) + inp('dp', 'Price change %', 10) + inp('q', 'Current volume', 1000) + inp('el', 'Elasticity (e.g. −1.6)', -1.6),
    v => { const cm = (v.p - v.vc) / v.p, d = v.dp / 100, be = -d / (cm + d), predicted = v.el * d; const np = v.p * (1 + d), nq = v.q * (1 + predicted); const g0 = (v.p - v.vc) * v.q, g1 = (np - v.vc) * nq; return `<div class="kpis">${kpi('Contribution margin', pc(cm, 1))}${kpi('Break-even volume change', pc(be, 1))}${kpi('Volume change at elasticity', pc(predicted, 1))}${kpi('Contribution change', fmt(g1 - g0, 0), g1 > g0 ? 'g' : 'r')}</div>` + work(`Break-even Δvolume = −Δp ÷ (CM% + Δp) = −${pc(d, 1)} ÷ (${pc(cm, 1)} + ${pc(d, 1)}) = <b>${pc(be, 1)}</b>\nExpected Δvolume = elasticity × Δp = ${v.el} × ${pc(d, 1)} = ${pc(predicted, 1)}\nContribution: ${fmt(g0, 0)} → (${fmt(np, 2)} − ${v.vc}) × ${fmt(nq, 0)} = <b>${fmt(g1, 0)}</b>`) + verdict(g1 > g0, g1 > g0 ? 'The price move adds contribution: volume falls by less than the break-even.' : 'Volume falls by more than the break-even: the price move loses money.'); });

  HB.calc.npv = el => mountCalc(el, 'NPV, IRR and payback', 'Year 0 is today (enter the investment as a negative). Separate cash flows with commas.',
    `<label style="grid-column:1/-1">Cash flows, Year 0 onwards<input type="text" data-cf value="-15, 1, 2, 3.5, 4.5, 4.5" style="font:500 15px/1 var(--f-mono);border:1px solid var(--rule);border-radius:8px;padding:9px 10px;background:var(--paper);color:var(--ink)"></label>` + inp('r', 'Discount rate (WACC) %', 8),
    v => { const raw = el.querySelector('[data-cf]').value; const cf = raw.split(/[,\s]+/).map(Number).filter(x => !isNaN(x)); const npv = r => cf.reduce((s, c, i) => s + c / Math.pow(1 + r, i), 0); const N = npv(v.r / 100); let irr = null, lo = -.99, hi = 5; if (npv(lo) * npv(hi) < 0) { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (npv(lo) * npv(m) <= 0) hi = m; else lo = m; } irr = (lo + hi) / 2; } let cum = 0, pb = null; cf.forEach((c, i) => { const prev = cum; cum += c; if (pb == null && i > 0 && cum >= 0 && prev < 0) pb = i - 1 + (-prev / c); }); const lines = cf.map((c, i) => `Year ${i}: ${c} ÷ ${(1 + v.r / 100).toFixed(2)}^${i} = ${fmt(c / Math.pow(1 + v.r / 100, i), 3)}`).join('\n'); return `<div class="kpis">${kpi('NPV', fmt(N, 2), N > 0 ? 'g' : 'r')}${kpi('IRR', irr == null ? 'n/a' : pc(irr, 1), irr != null && irr > v.r / 100 ? 'g' : 'r')}${kpi('Payback', pb == null ? 'not reached' : fmt(pb, 1) + ' yrs')}</div>` + work(lines + `\nNPV = <b>${fmt(N, 3)}</b>`) + verdict(N > 0, N > 0 ? 'NPV positive at WACC: accept. IRR beats the hurdle.' : 'NPV negative at WACC: the project returns less than investors require.'); });
  setTimeout(() => document.addEventListener('input', e => { if (e.target.matches('[data-cf]')) e.target.closest('.calc').dispatchEvent(new Event('input')); }), 0);

  HB.calc.ev = el => mountCalc(el, 'Expected value and the value of staging', 'Undiscounted, as in class: net value = total NOPAT − investment.',
    inp('inv', 'Full investment', 60) + inp('p', 'P(success) if full bet %', 25) + inp('nopat', 'Total NOPAT if success', 200) + inp('pilot', 'Pilot cost', 15) + inp('pm', 'P(pilot meets milestones) %', 30) + inp('p2', 'P(success) after a good pilot %', 70) + inp('inv2', 'Stage-2 investment', 45),
    v => { const p = v.p / 100, full = p * (v.nopat - v.inv) + (1 - p) * -v.inv, be = v.inv / v.nopat, s2 = v.p2 / 100 * (v.nopat - v.inv2) + (1 - v.p2 / 100) * -v.inv2, st = -v.pilot + v.pm / 100 * Math.max(0, s2); return `<div class="kpis">${kpi('EV, full bet', fmt(full, 2), full > 0 ? 'g' : 'r')}${kpi('Break-even probability', pc(be, 1))}${kpi('Stage-2 EV', fmt(s2, 2))}${kpi('EV, staged', fmt(st, 2), st > 0 ? 'g' : 'r')}${kpi('Option value', fmt(st - full, 2), st > full ? 'g' : '')}</div>` + work(`Full: ${v.p}% × (${v.nopat} − ${v.inv}) + ${100 - v.p}% × (−${v.inv}) = <b>${fmt(full, 2)}</b>\nBreak-even p = investment ÷ NOPAT = ${v.inv} ÷ ${v.nopat} = ${pc(be, 1)}\nStage 2: ${v.p2}% × (${v.nopat} − ${v.inv2}) + ${100 - v.p2}% × (−${v.inv2}) = ${fmt(s2, 2)}\nStaged: −${v.pilot} + ${v.pm}% × ${fmt(Math.max(0, s2), 2)} = <b>${fmt(st, 2)}</b>\nOption value of staging = ${fmt(st, 2)} − (${fmt(full, 2)}) = <b>${fmt(st - full, 2)}</b>`) + verdict(st > 0 || full > 0, st > full ? 'Stage it: the pilot buys information that is worth more than it costs.' : 'Commit in full: staging adds cost without enough learning.'); });

  HB.calc.lbo = el => mountCalc(el, 'PE deal: equity multiple, IRR and the value bridge', 'Enterprise value = EBITDA × multiple. Equity = EV − debt.',
    inp('e0', 'EBITDA at entry', 20) + inp('m0', 'Entry multiple ×', 8) + inp('d0', 'Debt at entry', 100) + inp('e1', 'EBITDA at exit', 30) + inp('m1', 'Exit multiple ×', 10) + inp('d1', 'Debt at exit', 60) + inp('y', 'Years held', 5),
    v => { const ev0 = v.e0 * v.m0, eq0 = ev0 - v.d0, ev1 = v.e1 * v.m1, eq1 = ev1 - v.d1, moic = eq1 / eq0, irr = Math.pow(moic, 1 / v.y) - 1; const g = (v.e1 - v.e0) * v.m0, mu = (v.m1 - v.m0) * v.e1, dl = v.d0 - v.d1; return `<div class="kpis">${kpi('Equity in', fmt(eq0, 1))}${kpi('Equity out', fmt(eq1, 1))}${kpi('MOIC', fmt(moic, 2) + '×', moic > 1 ? 'g' : 'r')}${kpi('IRR', pc(irr, 1), irr > .2 ? 'g' : '')}</div>` + work(`Entry EV = ${v.e0} × ${v.m0} = ${fmt(ev0, 1)};  equity = ${fmt(ev0, 1)} − ${v.d0} = <b>${fmt(eq0, 1)}</b>\nExit EV  = ${v.e1} × ${v.m1} = ${fmt(ev1, 1)};  equity = ${fmt(ev1, 1)} − ${v.d1} = <b>${fmt(eq1, 1)}</b>\nMOIC = ${fmt(eq1, 1)} ÷ ${fmt(eq0, 1)} = <b>${fmt(moic, 2)}×</b>;  IRR = ${fmt(moic, 2)}^(1/${v.y}) − 1 = <b>${pc(irr, 1)}</b>\nBridge: EBITDA growth (${v.e1} − ${v.e0}) × ${v.m0} = ${fmt(g, 1)}\n        Multiple (${v.m1} − ${v.m0}) × ${v.e1} = ${fmt(mu, 1)}\n        Deleveraging ${v.d0} − ${v.d1} = ${fmt(dl, 1)}\n        Check: ${fmt(eq0, 1)} + ${fmt(g, 1)} + ${fmt(mu, 1)} + ${fmt(dl, 1)} = ${fmt(eq0 + g + mu + dl, 1)}`); });

  HB.calc.evsplit = el => mountCalc(el, 'Value of a plan: better business vs re-rating', 'Splits an enterprise-value gain into what management controls and what investors decide.',
    inp('e0', 'EBIT today', 800) + inp('e1', 'EBIT at end of plan', 940) + inp('m0', 'EV/EBIT today ×', 10) + inp('m1', 'EV/EBIT at end ×', 10),
    v => { const ev0 = v.e0 * v.m0, ev1 = v.e1 * v.m1, b = (v.e1 - v.e0) * v.m0, rr = v.e1 * (v.m1 - v.m0); return `<div class="kpis">${kpi('EV today', fmt(ev0, 0))}${kpi('EV at end', fmt(ev1, 0))}${kpi('Better business', fmt(b, 0), b > 0 ? 'g' : 'r')}${kpi('Re-rating', fmt(rr, 0), rr >= 0 ? 'g' : 'r')}</div>` + work(`EV today = ${v.e0} × ${v.m0} = ${fmt(ev0, 0)}\nEV end   = ${v.e1} × ${v.m1} = ${fmt(ev1, 0)}  → increase <b>${fmt(ev1 - ev0, 0)}</b>\nBetter business = (${v.e1} − ${v.e0}) × ${v.m0} = <b>${fmt(b, 0)}</b>\nRe-rating       = ${v.e1} × (${v.m1} − ${v.m0}) = <b>${fmt(rr, 0)}</b>`); });

  HB.calc.tsr = el => mountCalc(el, 'TSR, P/E and EV multiples', 'Benchmark a listed company the way the Vayu seminar does.',
    inp('p0', 'Share price 5 years ago', 400) + inp('p1', 'Share price today', 520) + inp('d', 'Dividends per share over the period', 40) + inp('y', 'Years', 5) + inp('mc', 'Market cap', 6300) + inp('np', 'Net profit', 450) + inp('nd', 'Net debt (negative = net cash)', 700) + inp('eb', 'EBITDA', 875),
    v => { const tsr = Math.pow((v.p1 + v.d) / v.p0, 1 / v.y) - 1, ev = v.mc + v.nd; return `<div class="kpis">${kpi('Annualised TSR', pc(tsr, 2))}${kpi('P/E', v.np > 0 ? fmt(v.mc / v.np, 1) + '×' : 'n/m')}${kpi('Enterprise value', fmt(ev, 0))}${kpi('EV/EBITDA', v.eb > 0 ? fmt(ev / v.eb, 2) + '×' : 'n/m')}</div>` + work(`TSR = ((${v.p1} + ${v.d}) ÷ ${v.p0})^(1/${v.y}) − 1 = <b>${pc(tsr, 2)}</b>\nP/E = ${v.mc} ÷ ${v.np} = ${v.np > 0 ? fmt(v.mc / v.np, 2) : 'n/m (loss)'}\nEV = market cap + net debt = ${v.mc} + ${v.nd} = ${fmt(ev, 0)}\nEV/EBITDA = ${fmt(ev, 0)} ÷ ${v.eb} = ${v.eb > 0 ? fmt(ev / v.eb, 2) : 'n/m'}`); });

  HB.calc.auto = el => mountCalc(el, 'Automation business case', 'ServeQuick method: licence is an operating cost; implementation is the capital.',
    inp('n', 'Contacts a year', 180000) + inp('rate', 'Share automated %', 65, { range: 1, min: 0, max: 100 }) + inp('cm', 'Cost per manual contact', 8) + inp('ca', 'Cost per automated contact', 1.5) + inp('lic', 'Annual licence', 180000) + inp('cap', 'Implementation capital', 1200000) + inp('tax', 'Tax %', 25) + inp('w', 'WACC %', 12),
    v => { const a = v.n * v.rate / 100, g = a * (v.cm - v.ca), net = g - v.lic, n = net * (1 - v.tax / 100), r = n / v.cap, pb = v.cap / net, cpc = (a * v.ca + (v.n - a) * v.cm + v.lic) / v.n; const beRate = ((v.w / 100 * v.cap) / (1 - v.tax / 100) + v.lic) / (v.cm - v.ca) / v.n; return `<div class="kpis">${kpi('Net annual saving', fmt(net, 0), net > 0 ? 'g' : 'r')}${kpi('ROIC', pc(r, 1), r > v.w / 100 ? 'g' : 'r')}${kpi('Payback', net > 0 ? fmt(pb, 2) + ' yrs' : 'never')}${kpi('Cost per contact', '£' + fmt(cpc, 2))}${kpi('Break-even automation', pc(beRate, 1))}</div>` + work(`Automated = ${fmt(v.n, 0)} × ${v.rate}% = ${fmt(a, 0)}\nGross saving = ${fmt(a, 0)} × (${v.cm} − ${v.ca}) = ${fmt(g, 0)}\nNet saving = ${fmt(g, 0)} − ${fmt(v.lic, 0)} = <b>${fmt(net, 0)}</b>\nNOPAT = ${fmt(net, 0)} × (1 − ${v.tax}%) = ${fmt(n, 0)}\nROIC = ${fmt(n, 0)} ÷ ${fmt(v.cap, 0)} = <b>${pc(r, 2)}</b>\nAutomation rate needed for ROIC = WACC: ${pc(beRate, 1)}`) + verdict(r > v.w / 100, r > v.w / 100 ? 'Automation beats the cost of capital.' : 'Automation does not earn its cost of capital at this adoption rate.'); });

  /* =================== Value Engine (start hero) =================== */
  HB.mountStart = root => {
    const el = root.querySelector('#engine'); if (!el) return;
    const presets = { RetailCo: [500, 8, 1.25, 10], QuickShop: [250, 9.6, 2.08, 10], Airlines: [100, 4, .83, 10], LicenseCo: [100, 24, 10, 10], InfraCore: [8000, 8, 1, 10] };
    el.innerHTML = `<div class="engine-h"><b>The Value Engine</b><span>drag any lever</span></div><svg viewBox="0 0 520 250" role="img" aria-label="Value driver tree"></svg>
      <div class="sl"><label><span>NOPAT margin<output data-o="m"></output></span><input type="range" data-e="m" min="0" max="30" step=".1" value="8"></label><label><span>Capital turns<output data-o="t"></output></span><input type="range" data-e="t" min=".3" max="6" step=".01" value="1.25"></label><label><span>WACC<output data-o="w"></output></span><input type="range" data-e="w" min="4" max="16" step=".5" value="10"></label><label><span>Revenue (₹/£ m)<output data-o="r"></output></span><input type="range" data-e="r" min="50" max="1000" step="10" value="500"></label></div>
      <div class="presets">${Object.keys(presets).map(k => `<button data-p="${k}">${k}</button>`).join('')}</div>`;
    const svg = el.querySelector('svg');
    const val = k => parseFloat(el.querySelector(`[data-e="${k}"]`).value);
    function draw() {
      const m = val('m') / 100, tt = val('t'), w = val('w') / 100, rev = val('r'); const roic = m * tt, ic = rev / tt, nop = rev * m, ep = (roic - w) * ic;
      el.querySelector('[data-o=m]').textContent = pc(m, 1); el.querySelector('[data-o=t]').textContent = fmt(tt, 2) + '×'; el.querySelector('[data-o=w]').textContent = pc(w, 1); el.querySelector('[data-o=r]').textContent = fmt(rev, 0);
      const box = (x, y, w_, lab, v, col) => R(x, y, w_, 44, { f: 'var(--paper)', s: col || C.rule, sw: 1.5, rx: 10 }) + T(x + 10, y + 17, lab, { s: 11.5, c: C.ink3, w: 600 }) + T(x + 10, y + 36, v, { s: 15, w: 800 });
      let s = '';
      s += box(10, 20, 120, 'NOPAT margin', pc(m, 1)); s += box(10, 110, 120, 'Capital turns', fmt(tt, 2) + '×');
      s += P('M130,42 C160,42 160,88 190,88 M130,132 C160,132 160,88 190,88', { c: C.ink3, w: 1.5 });
      s += box(190, 66, 110, 'ROIC', pc(roic, 1), roic > w ? C.g : C.r);
      s += box(190, 176, 110, 'WACC', pc(w, 1), C.b);
      s += P('M300,88 C330,88 330,130 360,130 M300,198 C330,198 330,130 360,130', { c: C.ink3, w: 1.5 });
      const col = ep > 0 ? C.g : ep < 0 ? C.r : C.b;
      s += R(360, 96, 150, 70, { f: ep > 0 ? C.gs : ep < 0 ? C.rs : C.bs, s: col, sw: 2, rx: 12 });
      s += T(372, 116, 'Economic profit', { s: 12, w: 700, c: C.ink2 }); s += T(372, 146, fmt(ep, 1), { s: 24, w: 900, c: ep > 0 ? 'var(--green-ink)' : ep < 0 ? 'var(--red-ink)' : 'var(--brass-ink)' });
      s += T(360, 190, ep > 0 ? 'value created' : ep < 0 ? 'value destroyed' : 'value preserved', { s: 13, w: 800, c: col });
      s += T(360, 210, `NOPAT ${fmt(nop, 1)} on capital ${fmt(ic, 0)}`, { s: 11.5, c: C.ink3 });
      // spread bar
      const sp = roic - w; s += Ln(20, 236, 500, 236, { c: C.rule }); s += Ln(260, 228, 260, 244, { c: C.b, w: 2.5 }); s += R(sp >= 0 ? 260 : 260 + sp * 900, 230, Math.min(240, Math.abs(sp) * 900), 12, { f: col, rx: 3 }); s += T(20, 228, 'spread ' + (sp >= 0 ? '+' : '') + fmt(sp * 100, 1) + ' pts', { s: 11.5, w: 700, c: C.ink2 });
      svg.innerHTML = s;
    }
    el.addEventListener('input', draw);
    el.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b) return; const [r, m, t, w] = presets[b.dataset.p]; el.querySelector('[data-e=r]').value = r; el.querySelector('[data-e=m]').value = m; el.querySelector('[data-e=t]').value = t; el.querySelector('[data-e=w]').value = w; draw(); });
    window.addEventListener('hbcv-theme', draw); draw();
  };
})();
