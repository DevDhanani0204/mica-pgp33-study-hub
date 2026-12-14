/* HBCV · Annual report theme: a full-screen report cover with the Value Engine as a fold-out exhibit,
   and the "Allocate the capital" subject switcher. */
(function () {
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  /* Annual report cover: full first screen. Foil title and contents on the left; the Value Engine as a fold-out spread on the right. */
  const T = (HB.topics || []).slice().sort((x, y) => x.n - y.n);
  const COVER = `<section class="ar-cover" aria-label="Annual report cover">
    <div class="ar-band"><span>PGP33 · Term II · How Businesses Create Value</span><span>Annual Report 2026</span></div>
    <div class="ar-grid">
      <div class="ar-left">
        <p class="ar-k">Letter to the shareholders</p>
        <h1 class="ar-foil"><span class="strike">Profit</span> is not value.</h1>
        <p class="ar-sub">A business creates value only when it earns more on its capital than that capital costs. Every HBCV session applies this test to a different decision, and the end-term cases do the same.</p>
        <div class="cta"><a class="btn" href="#/t/value">Read chapter 1</a><a class="btn ghost" href="#/cases">Open the Case Lab</a></div>
        <nav class="ar-toc" aria-label="Contents"><h2>Contents</h2><ol>${T.map(t => `<li><a href="#/t/${t.id}"><span class="n">${String(t.n).padStart(2, '0')}</span><span class="t">${esc(t.title)}</span><span class="d" aria-hidden="true"></span></a></li>`).join('')}</ol></nav>
      </div>
      <div class="ar-right"><div class="ar-fold"><div class="ar-fold-h"><span>Exhibit 1</span><b>Where the value comes from</b><span class="ar-ep">EP <b id="arEP">0.0</b></span></div><div class="engine" id="engine"></div></div></div>
    </div>
  </section>`;
  if (window.HB && HB.start && HB.start.html) HB.start.html = HB.start.html.replace(/<section class="hero">[\s\S]*?<\/section>/, COVER);
  const fmt = (x, d) => (Math.round(x * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
  const mount0 = HB.mountStart;
  HB.mountStart = root => {
    mount0 && mount0(root);
    const el = root.querySelector('#engine'), ep = root.querySelector('#arEP'); if (!el || !ep) return;
    const v = k => parseFloat((el.querySelector(`[data-e="${k}"]`) || {}).value);
    const upd = () => { const m = v('m') / 100, t = v('t'), w = v('w') / 100, r = v('r'); const e = (m * t - w) * r / t; ep.textContent = (e < 0 ? '−' : '+') + fmt(Math.abs(e), 1); ep.parentNode.dataset.state = e > .05 ? 'up' : e < -.05 ? 'down' : 'flat'; };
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
    const th = document.getElementById('themeBtn');
    if (th && !th.classList.contains('labelled')) {
      th.classList.add('labelled'); const sp = document.createElement('span'); sp.className = 'tl'; th.appendChild(sp);
      const lab = () => { sp.textContent = document.documentElement.dataset.theme === 'dark' ? 'Theme: Boardroom' : 'Theme: Annual report'; };
      lab(); th.addEventListener('click', () => setTimeout(lab, 0));
    }
  });
  HB.allocate = allocate;
})();
