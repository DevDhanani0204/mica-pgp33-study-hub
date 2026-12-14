/* CBMD guide: lessons with read-along audio, glow mind maps and figures; source PDFs with clickable concepts. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const slug = s => s.toLowerCase().replace(/<[^>]+>|\*\*/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const COL = ['#5ce1e6', '#b794f6', '#9ae66e', '#ffc857', '#ff7ab6', '#ff9f5a', '#7aa2ff'];
  const CH = window.CBMD_CHAPTERS || [];
  const cache = {};
  const store = { get(k, d) { try { const v = localStorage.getItem('cbmd-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('cbmd-' + k, JSON.stringify(v)); } catch (e) { } } };

  /* ---------- rail ---------- */
  function rail(cur) {
    $('#railNav').innerHTML = `<h4>Lessons</h4>` + CH.map(c => `<a href="#/c/${c.id}" style="--c:${c.color}" class="${c.id === cur ? 'on' : ''}"><b>${c.n}</b><span>${esc(c.title)}</span>${c.audio ? '<span class="aud" title="Narrated">♪</span>' : ''}</a>`).join('')
      + `<h4>Source documents</h4><a href="#/sheet" class="${cur === 'sheet' ? 'on' : ''}"><b>◧</b><span>Your 8-page reference sheet</span></a><a href="#/pointers" class="${cur === 'pointers' ? 'on' : ''}"><b>◧</b><span>Prof. Dugar's class pointers</span></a>`;
  }

  /* ---------- figures ---------- */
  function fig(f) {
    const t = f.title ? `<div class="ft">${esc(f.title)}</div>` : '';
    const c = i => `--c:${(f.colors || COL)[i % COL.length]}`;
    if (f.type === 'flow') return `<div class="fig">${t}<div class="flow">${f.steps.map((s, i) => `${i ? '<span class="ar">→</span>' : ''}<div class="st" style="${c(i)}">${md(s[0] || s)}${s[1] ? `<small>${md(s[1])}</small>` : ''}</div>`).join('')}</div></div>`;
    if (f.type === 'pyramid') { const n = f.levels.length; return `<div class="fig">${t}<div class="pyr">${f.levels.map((l, i) => `<div style="${c(i)};width:${30 + 70 * (i + 1) / n}%">${md(l[0])}${l[1] ? `<small>${md(l[1])}</small>` : ''}</div>`).join('')}</div></div>`; }
    if (f.type === 'matrix') return `<div class="fig">${t}<div class="mx"><div></div>${f.cols.map(x => `<div class="hd">${md(x)}</div>`).join('')}${f.rows.map((r, ri) => `<div class="rh">${md(r)}</div>${f.cells[ri].map((cl, ci) => `<div class="cell" style="${c(ri * 2 + ci)}"><b>${md(cl[0])}</b>${md(cl[1] || '')}</div>`).join('')}`).join('')}</div></div>`;
    if (f.type === 'eqn') return `<div class="fig">${t}<div class="eqn">${esc(f.eq)}</div><div class="legend">${(f.legend || []).map(l => `<div><b>${esc(l[0])}</b> ${md(l[1])}</div>`).join('')}</div></div>`;
    if (f.type === 'bars') { const mx = f.max || 100; return `<div class="fig">${t}<div class="bars">${f.items.map((b, i) => `<div class="br" style="${c(i)}"><span>${md(b[0])}</span><span class="bt2"><i style="width:${b[1] / mx * 100}%"></i></span><span>${b[1]}${f.unit || ''}</span></div>`).join('')}</div>${f.note ? `<div class="ft" style="margin:12px 0 0;font-weight:500">${md(f.note)}</div>` : ''}</div>`; }
    if (f.type === 'cols') return `<div class="fig">${t}<div class="cols">${f.items.map((x, i) => `<div class="cl" style="${c(i)}"><b>${md(x[0])}</b>${md(x[1])}</div>`).join('')}</div></div>`;
    if (f.type === 'wheel') {
      const n = f.items.length, R = 190, r0 = 52, cx = 230, cy = 230;
      let g = '';
      f.items.forEach((it, i) => {
        const a0 = (i / n) * 2 * Math.PI - Math.PI / 2 - Math.PI / n, a1 = a0 + 2 * Math.PI / n, am = (a0 + a1) / 2, col = (f.colors || COL)[i % 7];
        const p = (a, r) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
        g += `<path d="M${p(a0, r0)} L${p(a0, R)} A${R},${R} 0 0 1 ${p(a1, R)} L${p(a1, r0)} A${r0},${r0} 0 0 0 ${p(a0, r0)}Z" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="1.6" filter="url(#gl)"/>`;
        const [x, y] = p(am, (R + r0) / 2 + 14).split(',');
        g += `<text x="${x}" y="${y}" text-anchor="middle">${esc(it[0])}</text><text x="${x}" y="${+y + 14}" text-anchor="middle" style="font-size:10px;fill:#b8c1dc">${esc(it[1] || '')}</text>`;
      });
      return `<div class="fig">${t}<svg class="wheel" viewBox="0 0 460 460" width="100%" style="max-width:520px;display:block;margin:auto"><defs><filter id="gl"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${g}<circle cx="${cx}" cy="${cy}" r="44" fill="#0b1430" stroke="#5ce1e6" stroke-width="1.5"/><text x="${cx}" y="${cy + 4}" text-anchor="middle">${esc(f.center || '')}</text></svg>${f.note ? `<div class="ft" style="margin:10px 0 0;font-weight:500">${md(f.note)}</div>` : ''}</div>`;
    }
    return '';
  }
  function table(tb) { return `<div class="tbl"><table><thead><tr>${tb.head.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map(r => `<tr>${r.map(x => `<td>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }

  /* ---------- mind map ---------- */
  function mindmap(m) {
    const br = m.c || []; const half = Math.ceil(br.length / 2);
    const L = br.slice(0, half), R = br.slice(half); const rows = Math.max(L.length, R.length);
    let h = `<div class="mm"><div class="mt">Mind map · tap a branch to jump to it</div><div class="mmg" style="grid-template-rows:repeat(${rows},auto)"><svg aria-hidden="true"></svg><div class="mm-root" style="grid-row:1 / span ${rows}">${md(m.t)}</div>`;
    const side = (arr, left, off) => arr.forEach((b, i) => {
      const col = COL[(i + off) % COL.length]; const row = i + 1 + Math.floor((rows - arr.length) / 2);
      h += `<div class="mm-b" data-go="${b.go || ''}" data-side="${left ? 'L' : 'R'}" style="--c:${col};grid-row:${row};grid-column:${left ? 2 : 4}">${md(b.t)}</div>`;
      h += `<div class="mm-l ${left ? 'L' : ''}" data-side="${left ? 'L' : 'R'}" style="--c:${col};grid-row:${row};grid-column:${left ? 1 : 5}">${(b.c || []).map(x => `<span>${md(x)}</span>`).join('')}</div>`;
    });
    side(L, true, 0); side(R, false, L.length);
    return h + '</div></div>';
  }
  function wire(mm) {
    const g = $('.mmg', mm), svg = $('svg', g); if (!g || !svg) return;
    const gr = g.getBoundingClientRect(), root = $('.mm-root', g).getBoundingClientRect();
    let d = '';
    $$('.mm-b', g).forEach((b, i) => {
      const r = b.getBoundingClientRect(), left = b.dataset.side === 'L', col = getComputedStyle(b).getPropertyValue('--c');
      const x1 = (left ? root.left : root.right) - gr.left, y1 = root.top + root.height / 2 - gr.top;
      const x2 = (left ? r.right : r.left) - gr.left, y2 = r.top + r.height / 2 - gr.top, mx = (x1 + x2) / 2;
      d += `<path d="M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}" stroke="${col}" />`;
      const lv = b.nextElementSibling; if (lv) $$('span', lv).forEach(s => {
        const q = s.getBoundingClientRect(); const a = (left ? r.left : r.right) - gr.left, ay = r.top + r.height / 2 - gr.top;
        const bx = (left ? q.right : q.left) - gr.left, by = q.top + q.height / 2 - gr.top, m2 = (a + bx) / 2;
        d += `<path d="M${a},${ay} C${m2},${ay} ${m2},${by} ${bx},${by}" stroke="${col}" stroke-opacity=".55" stroke-width="1.2"/>`;
      });
    });
    svg.innerHTML = `<defs><filter id="mmg" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><g fill="none" stroke-width="2" filter="url(#mmg)">${d}</g>`;
  }

  /* ---------- chapter ---------- */
  async function getJSON(u) { if (cache[u] !== undefined) return cache[u]; try { const r = await fetch(u, { cache: 'no-cache' }); cache[u] = r.ok ? await r.json() : null; } catch (e) { cache[u] = null; } return cache[u]; }
  function sentHTML(sents, bi, li) {
    return sents.map((s, si) => `<span class="s" data-a="${s.a}" data-b="${s.b}">${s.w.map((w, wi) => `<span class="w" data-t="${w[2]}">${w[1] ? `<b>${esc(w[0])}</b>` : esc(w[0])}</span>`).join(' ')}</span>`).join(' ');
  }
  async function chapter(id) {
    const meta = CH.find(c => c.id === id); if (!meta) return home();
    document.body.classList.add('lesson'); document.body.style.setProperty('--acc', meta.color); document.body.style.setProperty('--acc-ink', meta.ink || '#0f2e33');
    rail(id);
    const ch = await getJSON(`content/${id}.json`); if (!ch) { $('#main').innerHTML = '<p>Could not load this chapter.</p>'; return; }
    const rd = meta.audio ? await getJSON(`content/${id}.read.json`) : null;
    const blocks = [{ h: ch.title }].concat(ch.lede ? [{ p: ch.lede }] : []).concat(ch.blocks);
    const R = {}; if (rd) rd.blocks.forEach(x => { R[x.i + ':' + (x.li == null ? '' : x.li)] = x.s; });
    const txt = (i, li, raw) => { const s = R[i + ':' + (li == null ? '' : li)]; return s ? sentHTML(s) : md(raw); };
    const idx = CH.indexOf(meta);
    const dd = (window.CBMD_DOODLES || []).find(d => d.ch === id);
    let h = `<header class="cover"><div class="cv-in"><div class="bn" aria-hidden="true">${meta.n}</div>${dd ? `<svg class="cv-dd" viewBox="0 0 64 64" aria-hidden="true">${dd.svg}</svg>` : ''}<div class="k">Lesson ${meta.n} of ${CH.length - 1}</div><h1>${txt(0, null, ch.title)}</h1>${ch.lede ? `<p class="lede">${txt(1, null, ch.lede)}</p>` : ''}`;
    h += rd ? `<button class="playbig" type="button">▶ Listen and read along <small style="font-weight:500">· ${Math.round(rd.dur / 60)} min</small></button>` : `<p class="audnote">The narration for this lesson is being recorded and will appear here shortly. You can read it now.</p>`;
    h += `</div></header><article class="chap">`;
    if (ch.map) h += mindmap(ch.map);
    blocks.forEach((b, i) => {
      if (i < (ch.lede ? 2 : 1)) return;
      if (b.h) h += `<h2 id="${b.id || slug(b.h)}">${txt(i, null, b.h)}</h2>`;
      else if (b.p) h += `<p>${txt(i, null, b.p)}</p>`;
      else if (b.ul) h += `<ul>${b.ul.map((x, j) => `<li>${txt(i, j, x)}</li>`).join('')}</ul>`;
      else if (b.ol) h += `<ol>${b.ol.map((x, j) => `<li>${txt(i, j, x)}</li>`).join('')}</ol>`;
      else if (b.eg) h += `<div class="box eg"><span class="bt">${esc(b.label || 'Example')}</span><p>${txt(i, null, b.eg)}</p></div>`;
      else if (b.exam) h += `<div class="box exam"><span class="bt">${esc(b.label || 'How to use it in the exam')}</span><p>${txt(i, null, b.exam)}</p></div>`;
      else if (b.note) h += `<div class="box note"><span class="bt">${esc(b.label || 'Remember')}</span><p>${txt(i, null, b.note)}</p></div>`;
      else if (b.fig) h += fig(b.fig);
      else if (b.table) h += table(b.table);
    });
    const prev = CH[idx - 1], next = CH[idx + 1];
    h += `<nav style="display:flex;justify-content:space-between;margin-top:50px;gap:12px">${prev ? `<a class="card" style="--c:#b794f6" href="#/c/${prev.id}"><b>Previous</b><span>${esc(prev.title)}</span></a>` : '<span></span>'}${next ? `<a class="card" style="--c:#5ce1e6" href="#/c/${next.id}"><b>Next</b><span>${esc(next.title)}</span></a>` : ''}</nav></article>`;
    $('#main').innerHTML = h;
    $$('.mm').forEach(m => { requestAnimationFrame(() => wire(m)); });
    $$('.mm-b').forEach(b => b.onclick = () => { const t = b.dataset.go && document.getElementById(b.dataset.go); if (t) t.scrollIntoView({ behavior: 'smooth' }); });
    setupPlayer(rd ? `audio/${id}.mp3` : null, rd);
    const pb = $('.playbig'); if (pb) pb.onclick = () => P.toggle();
    if (location.hash.includes('@')) { const a = document.getElementById(location.hash.split('@')[1]); if (a) setTimeout(() => a.scrollIntoView(), 50); } else window.scrollTo(0, 0);
  }

  /* ---------- read-along player ---------- */
  const P = { audio: null, raf: 0, sents: [], cs: null, cw: null, toggle() { } };
  function fmt(s) { s = Math.max(0, s | 0); return `${(s / 60) | 0}:${String(s % 60).padStart(2, '0')}`; }
  function setupPlayer(src, rd) {
    const bar = $('#player');
    if (P.audio) { P.audio.pause(); cancelAnimationFrame(P.raf); }
    if (!src) { bar.hidden = true; P.audio = null; return; }
    bar.hidden = false;
    const a = new Audio(src); a.preload = 'auto'; a.preservesPitch = true; P.audio = a;
    const sp = $('select', bar); a.playbackRate = +store.get('speed', 1); sp.value = String(a.playbackRate);
    sp.onchange = () => { a.playbackRate = +sp.value; store.set('speed', +sp.value); };
    const fol = $('.fol input', bar); fol.checked = store.get('follow', true); fol.onchange = () => store.set('follow', fol.checked);
    P.sents = $$('.chap .s').map(el => ({ el, a: +el.dataset.a, b: +el.dataset.b, w: $$('.w', el).map(w => ({ el: w, t: +w.dataset.t })) }));
    const pp = $('.pp', bar), rng = $('input[type=range]', bar), tm = $('.time', bar);
    const ui = () => { const p = !a.paused; pp.textContent = p ? '❚❚' : '▶'; pp.setAttribute('aria-label', p ? 'Pause' : 'Play'); const big = $('.playbig'); if (big) big.firstChild.nodeValue = p ? '❚❚ Pause reading ' : '▶ Listen and read along '; };
    P.toggle = () => { if (a.paused) a.play(); else a.pause(); };
    pp.onclick = P.toggle; a.onplay = a.onpause = ui; ui();
    $('.back', bar).onclick = () => { a.currentTime = Math.max(0, a.currentTime - 10); };
    $('.fwd', bar).onclick = () => { a.currentTime = Math.min(a.duration || 1e9, a.currentTime + 10); };
    rng.oninput = () => { if (a.duration) a.currentTime = rng.value / 1000 * a.duration; };
    P.sents.forEach(s => s.el.onclick = () => { a.currentTime = s.a + 0.01; a.play(); });
    const tick = () => {
      const t = a.currentTime;
      let lo = 0, hi = P.sents.length - 1, k = -1;
      while (lo <= hi) { const m = (lo + hi) >> 1; if (P.sents[m].a <= t) { k = m; lo = m + 1; } else hi = m - 1; }
      const s = k >= 0 && t <= P.sents[k].b + 0.25 && (!a.paused || t > 0.05) ? P.sents[k] : null;
      if (s !== P.cs) { if (P.cs) P.cs.el.classList.remove('cur'); P.cs = s; if (s) { s.el.classList.add('cur'); if (fol.checked && !a.paused) { const r = s.el.getBoundingClientRect(); if (r.top < 70 || r.bottom > innerHeight - 110) s.el.scrollIntoView({ behavior: 'smooth', block: 'center' }); } } }
      let w = null; if (s) { for (const x of s.w) { if (x.t <= t) w = x; else break; } }
      if (w !== P.cw) { if (P.cw) P.cw.el.classList.remove('cur'); P.cw = w; if (w) w.el.classList.add('cur'); }
      if (a.duration && document.activeElement !== rng) rng.value = (t / a.duration * 1000) | 0;
      tm.textContent = `${fmt(t)} / ${fmt(a.duration || rd.dur)}`;
      P.raf = requestAnimationFrame(tick);
    };
    P.raf = requestAnimationFrame(tick);
  }
  document.addEventListener('keydown', e => { if (e.target.matches('input,select,textarea')) return; if (e.code === 'Space' && P.audio) { e.preventDefault(); P.toggle(); } });

  /* ---------- source documents with clickable concepts ---------- */
  async function doc(which) {
    document.body.classList.remove('lesson'); document.body.style.removeProperty('--acc');
    rail(which); setupPlayer(null);
    const D = which === 'sheet' ? { t: 'Your 8-page reference sheet', f: 'docs/sheet', pdf: 'docs/CBMD-reference-sheet.pdf', n: 8, sub: 'Exactly as you printed it. Every highlighted concept is clickable: you get a short explanation, a quick example and a link to its full lesson.' }
      : { t: "Prof. Anurag Dugar: pointers to class discussions", f: 'docs/pointers', pdf: 'docs/CBMD-class-pointers.pdf', n: 22, sub: 'The original Section A document, page by page. Every highlighted concept is clickable and opens its lesson.' };
    const links = await getJSON(`${D.f}/links.json`) || {};
    const z = store.get('zoom', 100);
    let h = `<div class="docs"><h1>${esc(D.t)}</h1><p class="sub">${esc(D.sub)} <a href="${D.pdf}" target="_blank" rel="noopener">Open the original PDF</a></p><div class="zoom">Zoom <button data-z="-10">−</button><span>${z}%</span><button data-z="10">+</button></div><div class="pages" style="width:${z}%;max-width:${z > 100 ? 'none' : '100%'}">`;
    for (let p = 1; p <= D.n; p++) {
      const L = links[p] || { w: 1, h: 1, a: [] };
      h += `<div class="pg"><img src="${D.f}/p${p}.jpg" alt="Page ${p}" loading="${p > 2 ? 'lazy' : 'eager'}">${L.a.map(x => `<button class="lk" data-term="${esc(x[4])}" aria-label="${esc(x[4])}" style="left:${(x[0] / L.w * 100).toFixed(3)}%;top:${(x[1] / L.h * 100).toFixed(3)}%;width:${(x[2] / L.w * 100).toFixed(3)}%;height:${(x[3] / L.h * 100).toFixed(3)}%"></button>`).join('')}</div>`;
    }
    $('#main').innerHTML = h + '</div></div>';
    $$('.zoom button').forEach(b => b.onclick = () => { store.set('zoom', Math.min(250, Math.max(60, z + +b.dataset.z))); doc(which); });
    $$('.lk').forEach(b => b.onclick = e => { e.stopPropagation(); showTerm(b.dataset.term, b); });
    window.scrollTo(0, 0);
  }
  function showTerm(key, anchor) {
    const T = (window.CBMD_TERMS || {})[key]; const pop = $('#pop'); if (!T) return;
    const ch = CH.find(c => c.id === T.ch);
    pop.innerHTML = `<button class="x" aria-label="Close">×</button><h5>${esc(T.name || key)}</h5><div>${md(T.def)}</div>${T.eg ? `<div class="eg"><b>Example</b>${md(T.eg)}</div>` : ''}${ch ? `<a class="go" href="#/c/${ch.id}${T.at ? '@' + T.at : ''}">Open in lesson ${ch.n}: ${esc(ch.title)}</a>` : ''}`;
    pop.hidden = false;
    const r = anchor.getBoundingClientRect(); const pw = Math.min(380, innerWidth - 20);
    pop.style.left = Math.max(10, Math.min(innerWidth - pw - 10, r.left)) + 'px';
    const below = r.bottom + 10; pop.style.top = (below + 260 < innerHeight ? below : Math.max(70, r.top - 10 - pop.offsetHeight)) + 'px';
    $('.x', pop).onclick = () => pop.hidden = true;
  }
  document.addEventListener('click', e => { const pop = $('#pop'); if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.lk')) pop.hidden = true; });

  /* ---------- home: doodle field ---------- */
  let typer = 0;
  function home() {
    document.body.classList.remove('lesson'); document.body.style.removeProperty('--acc');
    rail(''); setupPlayer(null);
    const D = window.CBMD_DOODLES || [];
    $('#main').innerHTML = `<div class="home"><section class="hero"><h1>Why people buy what they buy</h1><p class="in">Consumer Behaviour &amp; Marketing Decisions, explained from zero. Hover over a doodle to peek inside an idea, or start with Lesson 0 to learn how to use your reference sheet in the exam.</p>
      <div class="field" aria-label="Ideas in this course">${D.map((d, i) => `<button class="dd" data-i="${i}" style="--c:${(CH.find(c => c.id === d.ch) || {}).color || d.c};left:${d.x}%;top:${d.y}%;--r:${d.r}deg;animation-delay:${-i * 1.3}s" aria-label="${esc(d.t)}"><svg viewBox="0 0 64 64" aria-hidden="true">${d.svg}</svg><span>${esc(d.t)}</span></button>`).join('')}<div class="peek" hidden></div></div></section>
      <h2 class="lh">All lessons</h2><div class="grid">${CH.map(c => `<a class="card tile" style="--c:${c.color};--ci:${c.ink}" href="#/c/${c.id}"><b>Lesson ${c.n}${c.audio ? ' · narrated' : ''}</b><span>${esc(c.title)}</span><small>${esc(c.blurb || '')}</small></a>`).join('')}
      <a class="card" style="--c:#9b2c4a" href="#/sheet"><b>Source</b><span>Your reference sheet, clickable</span><small>All 8 pages as printed, every concept linked to its lesson.</small></a>
      <a class="card" style="--c:#9b2c4a" href="#/pointers"><b>Source</b><span>Prof. Dugar's class pointers</span><small>All 22 pages, every concept linked to its lesson.</small></a></div></div>`;
    const field = $('.field'), peek = $('.peek', field); let open = -1, hideT = 0;
    const show = i => {
      clearTimeout(hideT); if (open === i) return; open = i; const d = D[i]; const ch = CH.find(c => c.id === d.ch);
      const btn = $(`.dd[data-i="${i}"]`, field);
      peek.style.setProperty('--c', (ch && ch.color) || d.c);
      peek.innerHTML = `<div class="pt">${esc(d.t)}</div><p class="ty" aria-live="polite"></p><div class="chips"></div>${ch ? `<a class="go" href="#/c/${ch.id}">Open lesson ${ch.n} →</a>` : ''}`;
      peek.hidden = false;
      const fr = field.getBoundingClientRect(), br = btn.getBoundingClientRect(), pw = Math.min(330, fr.width - 20);
      let x = br.left - fr.left + br.width / 2 - pw / 2; x = Math.max(10, Math.min(fr.width - pw - 10, x));
      const below = br.bottom - fr.top + 8; const y = below + 230 > fr.height ? br.top - fr.top - 8 - 230 : below;
      peek.style.left = x + 'px'; peek.style.top = Math.max(0, y) + 'px'; peek.style.width = pw + 'px';
      const ty = $('.ty', peek), chips = $('.chips', peek), full = d.line; cancelAnimationFrame(typer);
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; let t0 = 0;
      const done = () => d.chips.forEach((c, k) => setTimeout(() => { if (open !== i) return; const s = document.createElement('span'); s.textContent = c; chips.appendChild(s); }, reduce ? 0 : 140 * k));
      if (reduce) { ty.textContent = full; done(); return; }
      const step = ts => { if (open !== i) return; if (!t0) t0 = ts; const n = Math.min(full.length, Math.floor((ts - t0) / 26)); ty.innerHTML = esc(full.slice(0, n)) + (n < full.length ? '<i class="caret"></i>' : ''); if (n < full.length) typer = requestAnimationFrame(step); else done(); };
      typer = requestAnimationFrame(step);
    };
    const hide = () => { hideT = setTimeout(() => { open = -1; peek.hidden = true; }, 260); };
    $$('.dd', field).forEach(b => { const i = +b.dataset.i; b.onmouseenter = () => show(i); b.onfocus = () => show(i); b.onclick = () => show(i); b.onmouseleave = hide; b.onblur = hide; });
    peek.onmouseenter = () => clearTimeout(hideT); peek.onmouseleave = hide;
    window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  function route() {
    document.body.classList.remove('nav');
    const hs = location.hash.replace(/^#\/?/, '');
    $$('.tabs a').forEach(a => a.classList.toggle('on', (a.dataset.tab === 'sheet' && hs.startsWith('sheet')) || (a.dataset.tab === 'pointers' && hs.startsWith('pointers')) || (a.dataset.tab === 'learn' && !hs.startsWith('sheet') && !hs.startsWith('pointers'))));
    $('#pop').hidden = true;
    if (hs.startsWith('c/')) return chapter(hs.slice(2).split('@')[0]);
    if (hs.startsWith('sheet')) return doc('sheet');
    if (hs.startsWith('pointers')) return doc('pointers');
    home();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => $$('.mm').forEach(wire));
  const thm = $('.thm'); const setT = l => { document.documentElement.dataset.theme = l ? 'light' : ''; thm.textContent = l ? '☾' : '☀'; thm.setAttribute('aria-label', l ? 'Switch to dark mode' : 'Switch to light mode'); };
  setT(store.get('mode', '') === 'light'); thm.onclick = () => { const l = document.documentElement.dataset.theme !== 'light'; store.set('mode', l ? 'light' : ''); setT(l); };
  $('.menu').onclick = () => { const o = document.body.classList.toggle('nav'); $('.menu').setAttribute('aria-expanded', o); };
  route();
})();
