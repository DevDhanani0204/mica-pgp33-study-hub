/* HBCV · Banknote theme: the landing hero becomes a banknote whose denomination is the economic
   profit set on the Value Engine, and the subject switcher becomes "Allocate the capital". */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rosette = (cx, cy, r, n, col, op) => { let s = ''; for (let i = 0; i < n; i++) s += `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * .36}" transform="rotate(${i * 180 / n} ${cx} ${cy})"/>`; return `<g fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width=".7">${s}</g>`; };
  const waves = (y0, n, col) => { let s = ''; for (let k = 0; k < n; k++) { let d = `M0 ${y0 + k * 5}`; for (let x = 0; x <= 600; x += 10) d += ` L${x} ${(y0 + k * 5 + Math.sin(x / 18 + k * .7) * 3).toFixed(1)}`; s += `<path d="${d}"/>`; } return `<g fill="none" stroke="${col}" stroke-opacity=".28" stroke-width=".6">${s}</g>`; };
  const NOTE = `<div class="note" id="note" aria-live="polite">
    <svg class="note-bg" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">${waves(20, 6, 'var(--nt-line)')}${waves(250, 6, 'var(--nt-line)')}${rosette(96, 150, 70, 24, 'var(--nt-line)', .5)}${rosette(96, 150, 46, 18, 'var(--nt-acc)', .45)}${rosette(510, 150, 58, 22, 'var(--nt-acc)', .35)}</svg>
    <div class="nt-top"><span>The Value Desk · PGP33 Term II</span><span class="nt-serial">VD 2026 ★ 000016</span></div>
    <div class="nt-mid"><div class="nt-seal" aria-hidden="true"><svg viewBox="0 0 64 64"><text x="12" y="44" font-size="34" font-weight="700" fill="currentColor">₹</text><path d="M36 40 L50 24 M42 24 h8 v8" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg></div>
      <h1><span class="strike">Profit</span> is not value.</h1>
      <div class="nt-den"><small>Economic profit</small><b id="noteEP">0</b><span id="noteVerdict">value preserved</span></div></div>
    <div class="nt-foot"><span>I promise to pay the bearer only what ROIC earns above WACC</span><span class="nt-sig">spread <b id="noteSpread">+0.0</b> pts</span></div>
    <div class="nt-micro" aria-hidden="true">${'ECONOMIC PROFIT = (ROIC − WACC) × INVESTED CAPITAL · '.repeat(6)}</div></div>`;
  if (window.HB && HB.start && HB.start.html) {
    HB.start.html = HB.start.html.replace(/<section class="hero">\s*<div>\s*<h1>[\s\S]*?<\/h1>/, `<section class="hero bn-hero">\n  <div>\n    ${NOTE}`);
  }
  const fmt = (x, d) => (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
  const mount0 = HB.mountStart;
  HB.mountStart = root => {
    mount0 && mount0(root);
    const el = root.querySelector('#engine'), note = root.querySelector('#note'); if (!el || !note) return;
    const v = k => parseFloat((el.querySelector(`[data-e="${k}"]`) || {}).value);
    let last = null;
    const upd = () => {
      const m = v('m') / 100, t = v('t'), w = v('w') / 100, r = v('r'); const roic = m * t, ic = r / t, ep = (roic - w) * ic, sp = (roic - w) * 100;
      const b = note.querySelector('#noteEP'), state = ep > 0.05 ? 'up' : ep < -0.05 ? 'down' : 'flat';
      b.textContent = (ep < 0 ? '−' : '') + fmt(Math.abs(ep), 1);
      note.querySelector('#noteVerdict').textContent = state === 'up' ? 'value created' : state === 'down' ? 'value destroyed' : 'value preserved';
      note.querySelector('#noteSpread').textContent = (sp >= 0 ? '+' : '−') + fmt(Math.abs(sp), 1);
      note.dataset.state = state;
      if (last !== null && last !== state && !matchMedia('(prefers-reduced-motion: reduce)').matches) { note.classList.remove('flip'); void note.offsetWidth; note.classList.add('flip'); }
      last = state;
    };
    el.addEventListener('input', upd); el.addEventListener('click', () => setTimeout(upd, 0)); upd();
  };

  /* ---------- Allocate the capital: subject switcher ---------- */
  const SIGN = {
    oscm: '<path d="M38 22 A16 16 0 1 0 38 40"/><path d="M30 16 l9 6 l-5 9"/>',
    semiotics: '<text x="32" y="52" text-anchor="middle" font-size="58" fill="currentColor" stroke="none" font-family="Georgia,serif">“”</text>',
    cbmd: '<path d="M18 26 h28 l-3 24 h-22z"/><path d="M25 26 q0 -12 7 -12 q7 0 7 12"/>',
    scsd: '<path d="M14 48 h36"/><path d="M20 48 v-12 M32 48 v-24 M44 48 v-17"/>',
    hbcv: '<text x="14" y="44" font-size="34" font-weight="700" fill="currentColor" stroke="none">₹</text><path d="M36 40 L50 24 M42 24 h8 v8"/>'
  };
  const PROPS = [
    { id: 'oscm', go: '../#oscm', t: 'Fund a plant that moves goods from supplier to shelf without waste', r: 'Leaner stock, a shorter cash cycle, fewer stock-outs' },
    { id: 'semiotics', go: '../semiotics/', t: 'Back a lab that decodes the hidden meanings in ads, labels and billboards', r: 'Briefs that land the way they were meant to' },
    { id: 'cbmd', go: '../cbmd/', t: 'Finance a study of why shoppers really choose what they choose', r: 'Higher conversion and loyalty you can explain' },
    { id: 'scsd', go: '../#scsd', t: 'Seed a desk that turns findings into stories executives act on', r: 'Decisions made on the first read of the deck' }
  ];
  function allocate() {
    if (document.querySelector('.al-wrap')) return;
    const w = document.createElement('div'); w.className = 'al-wrap';
    w.innerHTML = `<div class="al-card" role="dialog" aria-modal="true" aria-label="Switch subject: allocate the capital" tabindex="-1"><button class="al-x" type="button" aria-label="Close">×</button>
      <h2>Allocate the capital</h2><p>You have ₹100 to invest. Four proposals are on the table. Back one and you move to it, or keep the money where it is.</p>
      <div class="al-coin" aria-hidden="true">₹100</div>
      <div class="al-grid">${PROPS.map((p, i) => `<article class="al-p" data-i="${i}"><svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">${SIGN[p.id]}</g></svg><small>Proposal ${String.fromCharCode(65 + i)}</small><h3>${esc(p.t)}</h3><p><b>Expected return:</b> ${esc(p.r)}</p><button type="button" class="al-go">Invest ₹100</button><span class="al-stamp" aria-hidden="true">Funded</span></article>`).join('')}</div>
      <button type="button" class="al-stay">Keep my capital here</button></div>`;
    document.body.appendChild(w);
    const close = () => { w.remove(); document.removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); w.querySelector('.al-x').onclick = close; w.querySelector('.al-stay').onclick = close; w.onclick = e => { if (e.target === w) close(); };
    const coin = w.querySelector('.al-coin'); let busy = false;
    w.querySelectorAll('.al-p').forEach(card => card.querySelector('.al-go').onclick = () => {
      if (busy) return; busy = true; const p = PROPS[+card.dataset.i];
      const go = () => { location.href = p.go; };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return go();
      const a = coin.getBoundingClientRect(), b = card.getBoundingClientRect();
      coin.style.transform = `translate(${b.left + b.width / 2 - a.left - a.width / 2}px, ${b.top + 40 - a.top - a.height / 2}px) scale(.6)`; coin.classList.add('fly');
      setTimeout(() => card.classList.add('funded'), 520); setTimeout(go, 1100);
    });
    w.querySelector('.al-card').focus();
  }
  document.addEventListener('DOMContentLoaded', () => {
    const nav = document.querySelector('.topbar .subjects'); if (!nav || document.getElementById('alBtn')) return;
    const b = document.createElement('button'); b.type = 'button'; b.id = 'alBtn'; b.className = 'al-btn';
    b.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9 9h6M9 12h6M12 12c2 0 3-1 3-3M10 12l4 5"/></svg><span>Switch subject</span>';
    b.onclick = allocate; nav.appendChild(b);
  });
  HB.allocate = allocate;
})();
