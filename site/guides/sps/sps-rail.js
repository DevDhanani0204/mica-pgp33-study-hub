/* SPS & HDT: left navigation rail, like the other subjects. Lists the exam pages, the narrated
   Top 10, every framework file and every case, and highlights where you are. On small screens it
   slides in from a Menu button. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const D = window.SPS || {}, FW = D.frameworks || [], TP = window.SPS_TOPICS || [], CS = window.SPS_CASES || [], AU = window.SPS_AUDIO || {};

  const link = (href, num, label, extra = '') => `<a href="${href}"><b>${num}</b><span>${esc(label)}</span>${extra}</a>`;
  const group = (title, body, open = true) => `<details class="rg"${open ? ' open' : ''}><summary>${esc(title)}</summary>${body}</details>`;

  const nav = document.createElement('nav');
  nav.className = 'srail'; nav.id = 'srail'; nav.setAttribute('aria-label', 'All pages');
  nav.innerHTML =
    group('Exam day',
      link('#/sheet', '◧', 'Cheat sheet · print with your name') +
      link('#/howto', '▶', 'How to use the cheat sheet', '<i class="aud" title="Narrated film">♪ film</i>') +
      link('#/method', '✎', 'Exam method') +
      link('#/', '◎', 'The wall (overview)')) +
    group('Top 10 · narrated', link('#/topics', '★', 'All ten topics') +
      TP.map((t, i) => link('#/t/' + t.id, i + 1, t.title, AU[t.id] ? `<i class="aud" title="Narrated">♪ ${Math.round(AU[t.id].dur / 60)} min</i>` : '')).join('')) +
    group('Frameworks', link('#/files', '▤', 'The cabinet (all files)') +
      FW.map(f => link('#/f/' + f.id, 'S' + f.s, f.n)).join(''), false) +
    group('Cases', link('#/cases', '▦', 'All cases') +
      CS.map(c => link('#/c/' + c.id, 'S' + c.s, c.title)).join(''), false);
  document.body.appendChild(nav);
  document.body.classList.add('has-rail');

  const btn = document.createElement('button');
  btn.className = 'srail-btn'; btn.type = 'button'; btn.setAttribute('aria-controls', 'srail'); btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = '☰ <span>Menu</span>';
  const top = $('.top'); if (top) top.insertBefore(btn, top.firstChild);
  const scrim = document.createElement('div'); scrim.className = 'srail-scrim'; document.body.appendChild(scrim);
  const setOpen = o => { document.body.classList.toggle('rail-open', o); btn.setAttribute('aria-expanded', o); };
  btn.onclick = () => setOpen(!document.body.classList.contains('rail-open'));
  scrim.onclick = () => setOpen(false);
  nav.addEventListener('click', e => { if (e.target.closest('a')) setOpen(false); });

  function mark() {
    const h = '#/' + location.hash.replace(/^#\/?/, '');
    let best = null;
    $$('a', nav).forEach(a => {
      const href = a.getAttribute('href');
      const on = href === h || (href === '#/' && (h === '#/' || h === '#/wall'));
      a.classList.toggle('on', on); if (on) best = a;
    });
    if (best) {
      const d = best.closest('details'); if (d && !d.open) d.open = true;
      const r = best.getBoundingClientRect(), nr = nav.getBoundingClientRect();
      if (r.top < nr.top || r.bottom > nr.bottom) best.scrollIntoView({ block: 'center' });
    }
  }
  addEventListener('hashchange', mark); mark();
})();
