/* Study Hub landing: six rooms, one per subject, each painted in its own subject's world,
   plus a concept finder: type any concept and land on it in the right subject. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const BASE = (window.__BASE_PATH__ || (location.pathname.match(/^\/mica-pgp33-study-hub/) ? '/mica-pgp33-study-hub' : '')).replace(/\/$/, '');

  /* a small element from each room's own scene (signs belong to Semiotics only) */
  const MARK = {
    oscm: '<rect x="8" y="18" width="48" height="28" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="14" y="37" font-size="13" font-family="IBM Plex Mono,monospace" fill="currentColor">4.2 ⚠</text>',
    hbcv: '<rect x="14" y="8" width="36" height="48" fill="none" stroke="currentColor" stroke-width="2.5"/><path d="M20 18h24M20 24h16" stroke="currentColor" stroke-width="2"/><text x="32" y="48" text-anchor="middle" font-size="11" font-family="Georgia,serif" fill="currentColor">2026</text>',
    semiotics: '<circle cx="28" cy="28" r="16" fill="none" stroke="currentColor" stroke-width="3.5"/><path d="M40 40 l12 12" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',
    cbmd: '<rect x="6" y="16" width="52" height="30" rx="8" fill="none" stroke="currentColor" stroke-width="2.5"/><text x="13" y="36" font-size="13" font-family="Inter,sans-serif" fill="currentColor">why?▍</text>',
    sps: '<path d="M14 16 Q32 40 50 20 M14 16 Q24 44 30 50" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="14" cy="16" r="5" fill="currentColor"/><circle cx="50" cy="20" r="5" fill="currentColor"/><circle cx="30" cy="50" r="5" fill="currentColor"/>',
    scsd: '<path d="M8 52h48" stroke="currentColor" stroke-width="2.5"/><rect x="14" y="34" width="8" height="18" fill="currentColor" opacity=".5"/><rect x="28" y="22" width="8" height="30" fill="currentColor" opacity=".5"/><rect x="42" y="28" width="8" height="24" fill="currentColor" opacity=".5"/>'
  };
  const ROOM = {
    oscm: { bg: '#12355B', ink: '#EAF2FF', acc: '#FFD23F', world: 'Factory blueprint', line: 'Follow the flow from supplier to shelf. Find the bottleneck, size the lot, cut the bullwhip.' },
    hbcv: { bg: '#0F3D2E', ink: '#EEE8D6', acc: '#C9A227', world: 'Annual report', line: 'Profit is not value. A business is worth more only when returns beat the cost of capital.' },
    semiotics: { bg: '#140E0D', ink: '#EDE6DF', acc: '#C8322A', world: 'Darkroom', line: 'Nothing means only what it shows. Decode signs, codes and the myths they make feel natural.' },
    cbmd: { bg: '#0f2e33', ink: '#eaf2ef', acc: '#f2a541', world: 'Deep teal studio', line: 'Why people buy what they buy, from first impressions to the decision journey.' },
    sps: { bg: '#2A1D14', ink: '#F1E7D3', acc: '#E0563F', world: 'The Case Room', line: 'Every problem is a case. Find the best explanation, frame the real problem, then sell the answer first.' },
    scsd: { bg: '#2B2B2E', ink: '#E7E5E1', acc: '#9AA0A6', world: 'Being set up', line: 'This room is still being furnished. The syllabus shell is ready to look around.' }
  };
  const ORDER = ['oscm', 'hbcv', 'semiotics', 'cbmd', 'sps', 'scsd'];

  function motif(id) {
    if (id === 'oscm') return `<svg class="mo" viewBox="0 0 320 200" aria-hidden="true"><defs><pattern id="bpg" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M16 0H0V16" fill="none" stroke="#EAF2FF" stroke-opacity=".12"/></pattern></defs><rect width="320" height="200" fill="url(#bpg)"/>
      <g fill="none" stroke="#EAF2FF" stroke-width="1.6"><rect x="14" y="80" width="54" height="40"/><rect x="96" y="80" width="54" height="40"/><rect x="178" y="80" width="54" height="40" stroke="#FFD23F" class="bn"/><rect x="260" y="80" width="46" height="40"/>
      <path d="M68 100h28M150 100h28M232 100h28" marker-end="url(#ar)"/><path d="M14 140h292" stroke-dasharray="3 4" stroke-opacity=".6"/><path d="M14 136v8M306 136v8" stroke-opacity=".6"/></g>
      <g font-family="ui-monospace,monospace" font-size="9" fill="#EAF2FF"><text x="22" y="104">RAW</text><text x="104" y="104">CUT</text><text x="186" y="104" fill="#FFD23F">ASSY ⚠</text><text x="266" y="104">SHIP</text><text x="120" y="152" fill-opacity=".7">LEAD TIME 14 D</text></g>
      <circle r="4" fill="#FFD23F" class="dot"><animateMotion dur="5s" repeatCount="indefinite" path="M40 100 H285"/></circle></svg>`;
    if (id === 'hbcv') return `<svg class="mo" viewBox="0 0 320 200" aria-hidden="true"><rect x="70" y="14" width="130" height="172" fill="#0B3124" stroke="#C9A227"/><path d="M82 30h106" stroke="#C9A227"/><text x="135" y="60" text-anchor="middle" font-family="Georgia,serif" font-size="11" fill="#C9A227" letter-spacing="2">ANNUAL REPORT</text><text x="135" y="98" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#E8CF7A">Profit is</text><text x="135" y="120" text-anchor="middle" font-family="Georgia,serif" font-size="20" fill="#E8CF7A">not value.</text><text x="135" y="170" text-anchor="middle" font-family="Georgia,serif" font-size="12" fill="#C9A227">2026</text><g transform="translate(196 40) rotate(4)"><rect width="104" height="120" fill="#F4F0E6"/><path d="M10 100 L30 80 L50 86 L70 60 L94 40" fill="none" stroke="#1E6B4A" stroke-width="3"/><path d="M10 104h84" stroke="#1C211E"/><text x="10" y="20" font-family="ui-monospace,monospace" font-size="8" fill="#8C6B12">EXHIBIT 1 · EP +22.3</text></g></svg>`;
    if (id === 'semiotics') return `<svg class="mo" viewBox="0 0 320 200" aria-hidden="true"><g fill="#3a2b2b"><rect x="20" y="70" width="70" height="130"/><rect x="110" y="100" width="90" height="100"/><rect x="220" y="60" width="80" height="140"/></g><rect x="236" y="78" width="48" height="30" fill="#EDE6DF" opacity=".3"/><circle cx="58" cy="44" r="8" fill="#ff3b30" opacity=".5"/><circle cx="150" cy="96" r="56" fill="#C8322A" fill-opacity=".14" stroke="#C8322A" stroke-width="3"/><path d="M190 136 l26 26" stroke="#C8322A" stroke-width="8" stroke-linecap="round"/><text x="150" y="92" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="22" fill="#F2C46B">Love</text><text x="150" y="110" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="11" fill="#EDE6DF">a red flower</text></svg>`;
    if (id === 'cbmd') return `<svg class="mo" viewBox="0 0 320 200" aria-hidden="true"><g fill="none" stroke-width="2.4" stroke-linecap="round"><path d="M50 120 h40 l-4 34 h-32z M60 120 q0 -16 10 -16 q10 0 10 16" stroke="#f2a541"/><circle cx="160" cy="80" r="26" stroke="#7fd1c7"/><path d="M148 76 q12 -10 24 0 M150 90 q10 8 20 0" stroke="#7fd1c7"/><path d="M230 60 l14 30 l-30 0z M244 110 a16 16 0 1 0 1 0" stroke="#c9a7ff"/><path d="M90 60 q30 -30 60 0" stroke="#e76f51" stroke-dasharray="4 5"/></g><rect x="110" y="140" width="150" height="34" rx="8" fill="#143a40" stroke="#24525a"/><text x="122" y="162" font-family="ui-sans-serif,sans-serif" font-size="11" fill="#eaf2ef">Why did I buy that? ▍</text></svg>`;
    if (id === 'sps') return `<svg class="mo" viewBox="0 0 320 200" aria-hidden="true"><rect x="6" y="8" width="308" height="184" rx="4" fill="#4A3322" stroke="#5B3E26" stroke-width="6"/><g font-family="Special Elite,Courier New,monospace" font-size="9" fill="#2A211B"><g transform="rotate(-3 60 60)"><rect x="24" y="34" width="78" height="50" fill="#F3EAD6"/><text x="30" y="54">NOTICE</text><text x="30" y="70" font-size="8" fill="#6E5F4E">sales −20%</text></g><g transform="rotate(2 160 120)"><rect x="120" y="96" width="82" height="52" fill="#F3EAD6"/><text x="126" y="116">3 RIVALS</text><text x="126" y="132" font-size="8" fill="#6E5F4E">A · B · C</text></g><g transform="rotate(-2 260 60)"><rect x="220" y="30" width="80" height="54" fill="#F7E3A8"/><text x="226" y="50">BEST</text><text x="226" y="64">AVAILABLE</text></g></g><path class="rs" d="M63 38 Q110 120 161 100 Q210 90 260 34" fill="none" stroke="#E0563F" stroke-width="2.4"/><g fill="#E0563F"><circle cx="63" cy="38" r="4"/><circle cx="161" cy="100" r="4"/><circle cx="260" cy="34" r="4"/></g><path d="M130 172 l22 -6 M150 172 l-14 -10" stroke="#F1E7D3" stroke-opacity=".5" stroke-width="2"/></svg>`;
    return `<svg class="mo" viewBox="0 0 320 200" aria-hidden="true"><defs><pattern id="sch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0v10" stroke="#9AA0A6" stroke-opacity=".25"/></pattern></defs><rect x="20" y="30" width="280" height="140" fill="url(#sch)" stroke="#9AA0A6" stroke-opacity=".5" stroke-dasharray="5 5"/><g fill="#9AA0A6" fill-opacity=".55"><rect x="80" y="110" width="30" height="40"/><rect x="130" y="80" width="30" height="70"/><rect x="180" y="96" width="30" height="54"/></g></svg>`;
  }

  /* ---------- concept finder ---------- */
  let CONCEPTS = null;
  async function concepts() {
    if (CONCEPTS) return CONCEPTS;
    try { const r = await fetch(`${BASE}/content/concepts.json`); CONCEPTS = await r.json(); } catch (e) { CONCEPTS = []; }
    return CONCEPTS;
  }
  const norm = s => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  function score(q, item) {
    const n = item._n || (item._n = norm(item.n)); if (!q) return 0;
    if (n === q) return 100; if (n.startsWith(q)) return 80 - n.length * 0.05;
    const i = n.indexOf(q); if (i >= 0) return 60 - i * 0.3;
    const qw = q.split(' '); let hit = 0; for (const w of qw) if (w.length > 1 && n.includes(w)) hit++;
    if (hit) return 30 * hit / qw.length;
    let j = 0; for (const ch of n) if (ch === q[j]) j++; return j === q.length ? 12 - n.length * 0.05 : 0;
  }
  function go(item) {
    if (item.u.startsWith('#')) { location.hash = item.u; if (window.__hubNavigate) window.__hubNavigate(item.u); }
    else location.href = `${BASE}/${item.u}`;
  }
  function finderHTML(id) {
    return `<div class="cf" id="${id}"><label class="cf-l" for="${id}-in">Name a concept and I’ll take you to it</label><div class="cf-box"><input id="${id}-in" type="text" autocomplete="off" spellcheck="false" placeholder="bullwhip, punctum, ROIC, MECE…" role="combobox" aria-expanded="false" aria-controls="${id}-res" aria-autocomplete="list"><span class="cf-k" aria-hidden="true">↵</span></div><ul class="cf-res" id="${id}-res" role="listbox" hidden></ul><p class="cf-msg" aria-live="polite"></p></div>`;
  }
  function wireFinder(box, meta) {
    const inp = $('input', box), res = $('.cf-res', box), msg = $('.cf-msg', box); let list = [], sel = 0;
    const name = id => (meta.courses.find(c => c.id === id) || {}).shortTitle || id.toUpperCase();
    const draw = () => {
      res.hidden = !list.length; inp.setAttribute('aria-expanded', String(!!list.length));
      res.innerHTML = list.map((x, i) => { const R = ROOM[x.s] || ROOM.scsd; return `<li role="option" id="${box.id}-o${i}" aria-selected="${i === sel}" data-i="${i}" style="--rb:${R.bg};--ri:${R.ink};--ra:${R.acc}"><i class="cf-bar" aria-hidden="true"></i><span><b>${esc(x.n)}</b><small>${esc(x.h)}</small></span><em>${esc(name(x.s))}</em></li>`; }).join('');
      if (list.length) inp.setAttribute('aria-activedescendant', `${box.id}-o${sel}`);
      $$('li', res).forEach(li => { li.onmousedown = e => { e.preventDefault(); go(list[+li.dataset.i]); }; });
    };
    inp.addEventListener('input', async () => {
      const C = await concepts(), q = norm(inp.value);
      let sc = q.length < 2 ? [] : C.map(x => [score(q, x), x]).filter(a => a[0] > 0).sort((a, b) => b[0] - a[0]);
      if (sc.length && sc[0][0] >= 30) sc = sc.filter(a => a[0] >= 30);
      list = sc.slice(0, 7).map(a => a[1]);
      sel = 0; draw(); msg.textContent = q.length >= 2 && !list.length ? 'No concept by that name yet. Try a shorter word, or a related idea.' : '';
    });
    inp.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown' && list.length) { e.preventDefault(); sel = (sel + 1) % list.length; draw(); }
      else if (e.key === 'ArrowUp' && list.length) { e.preventDefault(); sel = (sel - 1 + list.length) % list.length; draw(); }
      else if (e.key === 'Enter' && list[sel]) { e.preventDefault(); go(list[sel]); }
      else if (e.key === 'Escape') { list = []; draw(); }
    });
    inp.addEventListener('blur', () => setTimeout(() => { res.hidden = true; }, 120));
    inp.addEventListener('focus', () => { if (list.length) res.hidden = false; });
    concepts();
  }
  function openFinder(meta) {
    if ($('.cf-modal')) return;
    const m = document.createElement('div'); m.className = 'cf-modal';
    m.innerHTML = `<div class="cf-card" role="dialog" aria-modal="true" aria-label="Switch subject by concept"><button class="cf-x" type="button" aria-label="Close">×</button><h2>Where to?</h2><p>Type any concept from any subject. You’ll land right on it.</p>${finderHTML('cfm')}</div>`;
    document.body.appendChild(m);
    const close = () => { m.remove(); document.removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); $('.cf-x', m).onclick = close; m.onclick = e => { if (e.target === m) close(); };
    wireFinder($('#cfm', m), meta); $('#cfm-in', m).focus();
  }

  /* ---------- the rooms ---------- */
  function render(root, meta, api) {
    const C = id => meta.courses.find(c => c.id === id) || { id, code: id.toUpperCase(), title: id, stats: {} };
    const ids = ORDER.filter(id => meta.courses.some(c => c.id === id));
    let light = false; try { light = localStorage.getItem('hub-mode') === 'light'; } catch (_) { }
    document.body.classList.toggle('hub-light', light);
    root.innerHTML = `<div class="hr${light ? ' light' : ''}">
      <header class="hr-top"><a class="hr-brand" href="#hub"><span></span>PGP33 Study Hub</a><span class="hr-sp"></span>
        <button type="button" class="hr-btn hr-sw" data-hr-switch><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 16l5 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Switch subject</button>
        <button type="button" class="hr-btn" data-hr-search>Search everything <kbd>/</kbd></button>
        <button type="button" class="hr-btn hr-mode" data-hr-mode aria-label="Switch between light and dark"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg></button></header>
      <section class="hr-intro"><h1>Six subjects. Six rooms.</h1><p>MICA PGP33, Term II. Every subject has its own room, built around how that subject thinks. Each door opens with a small task from that subject. Or skip the doors and name the concept you’re stuck on.</p>${finderHTML('cfh')}</section>
      <section class="rooms" aria-label="Subjects">${ids.map((id, i) => { const c = C(id), R = ROOM[id]; const ready = c.status === 'ready';
        return `<a class="room${id === 'semiotics' ? ' open' : ''}" href="${c.guideUrl ? BASE + c.guideUrl : '#' + id}" data-room="${id}" style="--rb:${R.bg};--ri:${R.ink};--ra:${R.acc}" aria-label="${esc(c.code)}: ${esc(c.title)}">
          <span class="rm-sign"><svg viewBox="0 0 64 64" aria-hidden="true">${MARK[id]}</svg></span>
          <span class="rm-code">${esc(c.shortTitle || c.code)}</span>
          <span class="rm-body"><small>${esc(R.world)}${ready ? '' : ' · preview'}</small><b>${esc(c.title.split(':').pop().trim())}</b><span class="rm-line">${esc(R.line)}</span>${motif(id)}<span class="rm-go">Open the door</span></span></a>`; }).join('')}</section>
      <footer class="hr-foot">Built for the PGP33 Term II end-semester exams. Each room has its own light and dark mode.</footer></div>`;
    const rooms = $$('.room', root);
    rooms.forEach(r => {
      const open = () => rooms.forEach(x => x.classList.toggle('open', x === r));
      r.addEventListener('mouseenter', open); r.addEventListener('focus', open);
      r.addEventListener('click', e => {
        e.preventDefault();
        if (matchMedia('(max-width: 760px)').matches && !r.classList.contains('open')) { open(); return; }
        const id = r.dataset.room, href = r.getAttribute('href');
        if (window.HubDoors) window.HubDoors.open(id, href, () => api.enter(id)); else if (href.startsWith('#')) api.enter(id); else location.href = href;
      });
    });
    wireFinder($('#cfh', root), meta);
    $('[data-hr-switch]', root).onclick = () => openFinder(meta);
    $('[data-hr-search]', root).onclick = api.search;
    $('[data-hr-mode]', root).onclick = () => { const hr = $('.hr', root), l = !hr.classList.contains('light'); hr.classList.toggle('light', l); document.body.classList.toggle('hub-light', l); try { localStorage.setItem('hub-mode', l ? 'light' : 'dark'); } catch (_) { } };
  }
  window.HubRooms = { render, openFinder, wireFinder, finderHTML };
})();
