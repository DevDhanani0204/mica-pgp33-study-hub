/* Semiotics guide: exhibits with read-along support, a decoding-lens landing, the exam room with scene films, and clickable source documents. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const slug = s => s.toLowerCase().replace(/<[^>]+>|\*\*/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
  const COL = ['#C8322A', '#D9A441', '#7FA7A0', '#E07A3F', '#A99BD6', '#5E8FB8', '#C9B458'];
  const CH = window.SEM_CHAPTERS || [];
  const cache = {};
  const store = { get(k, d) { try { const v = localStorage.getItem('sem-' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('sem-' + k, JSON.stringify(v)); } catch (e) { } } };

  /* ---------- rail ---------- */
  function rail(cur) {
    $('#railNav').innerHTML = `<h4>Exhibits</h4>` + CH.map(c => `<a href="#/c/${c.id}" style="--c:${c.color}" class="${c.id === cur ? 'on' : ''}"><b>${c.n}</b><span>${esc(c.title)}</span>${c.audio ? '<span class="aud">Narrated</span>' : ''}</a>`).join('')
      + `<h4>Exam room</h4>` + (window.SEM_EXAM || []).map(q => `<a href="#/exam/${q.id}" style="--c:var(--red)" class="${cur === 'exam-' + q.id ? 'on' : ''}"><b>Q${q.n}</b><span>${esc(q.title)}</span></a>`).join('')
      + `<a href="#/exam/mcq" style="--c:var(--gold)" class="${cur === 'exam-mcq' ? 'on' : ''}"><b>§1</b><span>Theory MCQs for practice</span></a>`
      + `<h4>Extra practice</h4><a href="#/practice/guide" style="--c:var(--gold)" class="${cur === 'practice-guide' ? 'on' : ''}"><b>★</b><span>How to score 20</span></a>`
      + (window.SEM_PRACTICE ? SEM_PRACTICE.images.map(x => `<a href="#/practice/img/${x.id}" style="--c:var(--gold)" class="${cur === 'practice-img-' + x.id ? 'on' : ''}"><b>Q1</b><span>${esc(x.title)}</span></a>`).join('') + `<a href="#/practice/trends" style="--c:var(--gold)" class="${cur === 'practice-trends' ? 'on' : ''}"><b>Q2</b><span>Lawes’ five macrotrends, 20 brands</span></a>` + SEM_PRACTICE.ads.map(x => `<a href="#/practice/ad/${x.id}" style="--c:var(--gold)" class="${cur === 'practice-ad-' + x.id ? 'on' : ''}"><b>Q3</b><span>${esc(x.title)}</span></a>`).join('') : '')
      + `<h4>Source documents</h4><a href="#/guide" class="${cur === 'guide' ? 'on' : ''}"><b>◧</b><span>The study guide, all 18 pages</span></a><a href="#/paper" class="${cur === 'paper' ? 'on' : ''}"><b>◧</b><span>The sample paper</span></a>`;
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
      return `<div class="fig">${t}<svg class="wheel" viewBox="0 0 460 460" width="100%" style="max-width:520px;display:block;margin:auto"><defs><filter id="gl"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>${g}<circle cx="${cx}" cy="${cy}" r="44" fill="var(--panel)" stroke="var(--red)" stroke-width="1.5"/><text x="${cx}" y="${cy + 4}" text-anchor="middle">${esc(f.center || '')}</text></svg>${f.note ? `<div class="ft" style="margin:10px 0 0;font-weight:500">${md(f.note)}</div>` : ''}</div>`;
    }
    return '';
  }
  function table(tb) { return `<div class="tbl"><table><thead><tr>${tb.head.map(h => `<th>${md(h)}</th>`).join('')}</tr></thead><tbody>${tb.rows.map(r => `<tr>${r.map(x => `<td>${md(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`; }

  /* ---------- mind map ---------- */
  function mindmap(m) {
    const br = m.c || []; const half = Math.ceil(br.length / 2);
    const L = br.slice(0, half), R = br.slice(half); const rows = Math.max(L.length, R.length);
    let h = `<div class="mm"><div class="mt">Contact sheet of this exhibit. Tap a branch to jump to it.</div><div class="mmg" style="grid-template-rows:repeat(${rows},auto)"><svg aria-hidden="true"></svg><div class="mm-root" style="grid-row:1 / span ${rows}">${md(m.t)}</div>`;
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
    document.body.classList.add('lesson'); document.body.dataset.ch = id; document.body.style.setProperty('--acc', meta.color); document.body.style.setProperty('--acc-ink', meta.ink || '#140E0D');
    rail(id);
    const ch = await getJSON(`content/${id}.json`); if (!ch) { $('#main').innerHTML = '<p>Could not load this chapter.</p>'; return; }
    const rd = meta.audio ? await getJSON(`content/${id}.read.json`) : null;
    const blocks = [{ h: ch.title }].concat(ch.lede ? [{ p: ch.lede }] : []).concat(ch.blocks);
    const R = {}; if (rd) rd.blocks.forEach(x => { R[x.i + ':' + (x.li == null ? '' : x.li)] = x.s; });
    const txt = (i, li, raw) => { const s = R[i + ':' + (li == null ? '' : li)]; return s ? sentHTML(s) : md(raw); };
    const idx = CH.indexOf(meta);
    let h = `<header class="cover"><div class="cv-in"><div class="bn" aria-hidden="true">${meta.n}</div><div class="k">Exhibit ${meta.n} of ${CH.length - 1}</div><h1>${txt(0, null, ch.title)}</h1>${ch.lede ? `<p class="lede">${txt(1, null, ch.lede)}</p>` : ''}`;
    h += rd ? `<button class="playbig" type="button">▶ Listen and read along <small style="font-weight:500">· ${Math.round(rd.dur / 60)} min</small></button>` : `<p class="audnote">Read-along narration has not been recorded for this exhibit yet.</p>`;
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
    h += `<nav class="nav2">${prev ? `<a style="--c:${prev.color}" href="#/c/${prev.id}"><small>Previous exhibit</small><span>${esc(prev.title)}</span></a>` : ''}${next ? `<a class="nx" style="--c:${next.color}" href="#/c/${next.id}"><small>Next exhibit</small><span>${esc(next.title)}</span></a>` : `<a class="nx" style="--c:var(--red)" href="#/exam/q1"><small>Now practise</small><span>The exam room</span></a>`}</nav></article>`;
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
    const D = which === 'guide' ? { t: 'The study guide', f: 'docs/guide', pdf: 'docs/semiotics-study-guide.pdf', n: 18, sub: 'All 18 pages exactly as they are. Every highlighted concept is clickable: you get a short definition, an example and a link to the exhibit that explains it.' }
      : { t: 'The sample paper', f: 'docs/paper', pdf: 'docs/semiotics-sample-paper.pdf', n: 2, sub: 'The paper as it was shared. Highlighted concepts open their exhibits, and every question is solved in the Exam room.' };
    const links = await getJSON(`${D.f}/links.json`) || {};
    const z = store.get('zoom', 100);
    let h = `<div class="docs"><h1>${esc(D.t)}</h1><p class="sub">${esc(D.sub)} <a href="${D.pdf}" target="_blank" rel="noopener">Open the original PDF</a>${which === 'paper' ? ' · <a href="#/exam/q1">Go to the solutions</a>' : ''}</p><div class="zoom">Zoom <button data-z="-10" aria-label="Zoom out">−</button><span>${z}%</span><button data-z="10" aria-label="Zoom in">+</button></div><div class="pages" style="width:${z}%;max-width:${z > 100 ? 'none' : '100%'}">`;
    for (let p = 1; p <= D.n; p++) {
      const L = links[p] || { w: 1, h: 1, a: [] };
      h += `<div class="pg"><img src="${D.f}/p${p}.jpg" alt="Page ${p}" loading="${p > 2 ? 'lazy' : 'eager'}">${L.a.map(x => `<button class="lk" data-term="${esc(x[4])}" aria-label="${esc(((window.SEM_TERMS || {})[x[4]] || {}).name || x[4])}" style="left:${(x[0] / L.w * 100).toFixed(3)}%;top:${(x[1] / L.h * 100).toFixed(3)}%;width:${(x[2] / L.w * 100).toFixed(3)}%;height:${(x[3] / L.h * 100).toFixed(3)}%"></button>`).join('')}</div>`;
    }
    $('#main').innerHTML = h + '</div></div>';
    $$('.zoom button').forEach(b => b.onclick = () => { store.set('zoom', Math.min(250, Math.max(60, z + +b.dataset.z))); doc(which); });
    $$('.lk').forEach(b => b.onclick = e => { e.stopPropagation(); showTerm(b.dataset.term, b); });
    window.scrollTo(0, 0);
  }
  function showTerm(key, anchor) {
    const T = (window.SEM_TERMS || {})[key]; const pop = $('#pop'); if (!T) return;
    const ch = CH.find(c => c.id === T.ch);
    pop.innerHTML = `<button class="x" aria-label="Close">×</button><h5>${esc(T.name || key)}</h5><div>${md(T.def)}</div>${T.eg ? `<div class="eg"><b>Example</b>${md(T.eg)}</div>` : ''}${ch ? `<a class="go" href="#/c/${ch.id}${T.at ? '@' + T.at : ''}">Open exhibit ${ch.n}: ${esc(ch.title)}</a>` : ''}`;
    pop.hidden = false;
    const r = anchor.getBoundingClientRect(); const pw = Math.min(380, innerWidth - 20);
    pop.style.left = Math.max(10, Math.min(innerWidth - pw - 10, r.left)) + 'px';
    const below = r.bottom + 10; pop.style.top = (below + 280 < innerHeight ? below : Math.max(70, r.top - 10 - pop.offsetHeight)) + 'px';
    $('.x', pop).onclick = () => pop.hidden = true;
    $('.go', pop) && ($('.go', pop).onclick = () => pop.hidden = true);
  }
  document.addEventListener('click', e => { const pop = $('#pop'); if (!pop.hidden && !pop.contains(e.target) && !e.target.closest('.lk,.tl')) pop.hidden = true; });
  const mdT = s => md(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (m, k, t) => `<button type="button" class="tl" data-term="${k}">${t}</button>`);
  const plain = s => s.replace(/\[\[[^|\]]+\|([^\]]+)\]\]/g, '$1').replace(/\*\*/g, '');

  /* ---------- home: the decoding lens ---------- */
  let lensStop = null;
  function home() {
    document.body.classList.remove('lesson'); document.body.style.removeProperty('--acc');
    rail(''); setupPlayer(null);
    const S = window.SEM_SIGNS || [];
    $('#main').innerHTML = `<div class="home"><section class="hero"><h1>Nothing here means only what it shows</h1>
      <p class="in">Move the lens over the street. Outside it you see what things literally are. Inside it you see what they mean, and the ideas they quietly make feel natural. That shift is the whole of semiotics.</p>
      <div class="lens-scroll"><div class="lens" id="lens"><div class="base">${window.SEM_SCENE('base')}</div><div class="reveal">${window.SEM_SCENE('reveal')}</div><div class="ring" aria-hidden="true"></div>
      <div class="hit">${S.map((s, i) => `<a href="#/c/${s.go.replace('@', '@')}" data-i="${i}" style="left:${(s.x - s.r) / 12}%;top:${(s.y - s.r) / 6.4}%;width:${s.r / 6}%;height:${s.r * 2 / 6.4}%" aria-label="${esc(s.d)}: ${esc(s.c)}. ${esc(s.m)}"></a>`).join('')}</div></div></div>
      <div class="lens-key" aria-live="polite"><span><i style="background:#8A817A"></i>Outside the lens: denotation</span><span><i style="background:#D9A441"></i>Inside: connotation</span><span><i style="background:#EDE6DF"></i>In italics: the code or myth</span><span id="lensNow"></span></div></section>
      <section class="sect"><h2>The exhibits</h2><p>Ten rooms, in the order your study guide teaches them. Start with exhibit 0 if the exam is close: it gives you the routine for every analysis question.</p>
      <div class="prints">${CH.map(c => `<a class="print" style="--c:${c.color};--ci:${c.ink}" href="#/c/${c.id}"><div class="im"><b>${c.n}</b></div><span>${esc(c.title)}</span><small>${esc(c.blurb || '')}</small></a>`).join('')}</div>
      <h2>The exam room</h2><p>All three analysis questions from the sample paper, solved in plain language, with every concept linked back to its exhibit and a short film on why each answer is written the way it is.</p>
      <div class="prints">${(window.SEM_EXAM || []).map(q => `<a class="print exam-p" href="#/exam/${q.id}"><div class="im"><b>Q${q.n}</b></div><span>${esc(q.title)}</span><small>Model answer and the reasoning behind it.</small></a>`).join('')}
      <a class="print exam-p" href="#/exam/mcq"><div class="im"><b>§1</b></div><span>Theory MCQs</span><small>Sixteen practice questions for the ten-mark section.</small></a></div>
      <h2>Where it all comes from</h2><p>The original documents, page by page, with every concept clickable.</p>
      <div class="prints"><a class="print doc-p" href="#/guide"><div class="im"><b>18</b></div><span>The study guide</span><small>Every page as it is, concepts linked to exhibits.</small></a><a class="print doc-p" href="#/paper"><div class="im"><b>2</b></div><span>The sample paper</span><small>The questions as set, linked to their solutions.</small></a></div></section></div>`;
    setupLens();
    window.scrollTo(0, 0);
  }
  function setupLens() {
    if (lensStop) lensStop();
    const L = $('#lens'); if (!L) return; const S = window.SEM_SIGNS, now = $('#lensNow');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0, idle = true, k = 0, idleT = 0, last = -1;
    const R = () => Math.max(70, L.clientWidth * 0.11);
    const toPx = s => [s.x / 1200 * L.clientWidth, s.y / 640 * L.clientHeight];
    const near = () => { let b = -1, bd = 1e9; S.forEach((s, i) => { const [sx, sy] = toPx(s); const d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; b = i; } }); return bd < R() * 1.05 ? b : -1; };
    const paint = () => { L.style.setProperty('--x', x + 'px'); L.style.setProperty('--y', y + 'px'); L.style.setProperty('--r', R() + 'px'); const n = near(); if (n !== last) { last = n; const s = S[n]; now.innerHTML = s ? `Under the lens: <b style="color:var(--ink)">${esc(s.d)}</b> reads as <b style="color:var(--gold)">${esc(s.c)}</b>.` : ''; } };
    const loop = () => { x += (tx - x) * 0.16; y += (ty - y) * 0.16; paint(); raf = requestAnimationFrame(loop); };
    const hop = () => { const [sx, sy] = toPx(S[k % S.length]); tx = sx; ty = sy; k++; };
    [x, y] = toPx(S[3]); tx = x; ty = y; paint();
    if (!reduce) raf = requestAnimationFrame(loop);
    const wander = setInterval(() => { if (idle) { hop(); if (reduce) { x = tx; y = ty; paint(); } } }, 2600);
    const move = e => { const r = L.getBoundingClientRect(); const p = e.touches ? e.touches[0] : e; tx = p.clientX - r.left; ty = p.clientY - r.top; if (reduce) { x = tx; y = ty; paint(); } idle = false; clearTimeout(idleT); idleT = setTimeout(() => idle = true, 6000); };
    L.addEventListener('pointermove', move); L.addEventListener('pointerdown', move); L.addEventListener('touchmove', move, { passive: true });
    $$('.hit a', L).forEach(a => a.addEventListener('focus', () => { const [sx, sy] = toPx(S[+a.dataset.i]); tx = sx; ty = sy; idle = false; if (reduce) { x = tx; y = ty; paint(); } }));
    lensStop = () => { cancelAnimationFrame(raf); clearInterval(wander); clearTimeout(idleT); lensStop = null; };
  }

  /* ---------- the sign dial (subject switcher) ---------- */
  const DIAL = [
    { go: '../hbcv/', lab: 'A rupee that rises', ic: '<text x="-14" y="12" font-size="40" font-family="Instrument Sans,sans-serif" font-weight="600" fill="currentColor" stroke="none">₹</text><path d="M8 10 L24 -8 M14 -8 h10 v10"/>' },
    { go: '../#oscm', lab: 'An arrow that loops back to its start', ic: '<path d="M18 -6 A18 18 0 1 0 18 8"/><path d="M10 -10 l9 4 l-3 9"/>' },
    { go: null, lab: 'Quotation marks: you are here', ic: '<text x="0" y="26" text-anchor="middle" font-size="64" font-family="Instrument Serif,serif" fill="currentColor" stroke="none">“”</text>' },
    { go: '../#scsd', lab: 'Bars of different heights', ic: '<path d="M-20 20 h40"/><path d="M-13 20 v-14 M0 20 v-28 M13 20 v-20"/>' },
    { go: '../sps/', lab: 'Pins joined by a red thread', ic: '<circle cx="-16" cy="-12" r="4" fill="currentColor"/><circle cx="16" cy="-6" r="4" fill="currentColor"/><circle cx="-2" cy="16" r="4" fill="currentColor"/><path d="M-16 -12 Q0 4 16 -6 Q8 14 -2 16"/>' },
    { go: '../cbmd/', lab: 'A bag with a curved handle', ic: '<path d="M-17 -6 h34 l-4 28 h-26z"/><path d="M-8 -6 q0 -16 8 -16 q8 0 8 16"/>' }
  ];
  window.SEM_SWITCH = function () {
    if ($('.dial-wrap')) return;
    const cx = 210, R = 196, r0 = 72, n = DIAL.length, P = (a, r) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cx + r * Math.sin(a)).toFixed(1)}`;
    let secs = '';
    DIAL.forEach((d, i) => {
      const a0 = -Math.PI / 2 - Math.PI / n + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n, am = (a0 + a1) / 2;
      const [ix, iy] = P(am, (R + r0) / 2).split(',');
      secs += `<g class="sec${d.go ? '' : ' here'}" tabindex="0" role="button" data-i="${i}" aria-label="${esc(d.lab)}"><path class="bg" d="M${P(a0, r0)} L${P(a0, R)} A${R},${R} 0 0 1 ${P(a1, R)} L${P(a1, r0)} A${r0},${r0} 0 0 0 ${P(a0, r0)}Z"/><g transform="translate(${ix},${iy})"><g class="ic" color="#EDE6DF">${d.ic}</g></g></g>`;
    });
    const w = document.createElement('div'); w.className = 'dial-wrap';
    w.innerHTML = `<div class="dial-box" role="dialog" aria-modal="true" aria-label="Switch subject"><button class="dial-x" aria-label="Close">×</button><p>Every subject is a sign. Pick one.</p>
      <svg class="dial" viewBox="0 0 420 420"><g class="spin">${secs}</g><circle class="hub-c" cx="210" cy="210" r="64"/><g class="needle"><path d="M210 146 l-7 14 h14z"/></g><text class="hub-t" x="210" y="218" text-anchor="middle">which sign?</text></svg>
      <small>The dial turns until you reach for it. Click a sign to open that subject.</small></div>`;
    document.body.appendChild(w);
    const svg = $('.dial', w), needle = $('.needle', w);
    const close = () => { w.remove(); document.removeEventListener('keydown', esck); };
    const go = i => { const d = DIAL[i]; if (!d.go) return close(); location.href = d.go; };
    const esck = e => { if (e.key === 'Escape') close(); };
    const point = deg => needle.style.transform = `rotate(${deg}deg)`;
    document.addEventListener('keydown', esck);
    svg.addEventListener('pointermove', e => { const r = svg.getBoundingClientRect(); const a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI + 90; point(a); });
    $$('.sec', w).forEach(s => { const i = +s.dataset.i; s.onclick = () => go(i); s.onfocus = () => { const r = s.getBoundingClientRect(), b = svg.getBoundingClientRect(); point(Math.atan2(r.top + r.height / 2 - b.top - b.height / 2, r.left + r.width / 2 - b.left - b.width / 2) * 180 / Math.PI + 90); }; s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(i); } }; });
    $('.dial-x', w).onclick = close; w.onclick = e => { if (e.target === w) close(); };
    $('.sec', w).focus({ preventScroll: true });
  };

  /* ---------- exam room ---------- */
  let VP = null;
  function exam(which) {
    document.body.classList.remove('lesson'); document.body.style.removeProperty('--acc');
    rail('exam-' + which); setupPlayer(null); if (VP) VP.stop();
    const E = window.SEM_EXAM || [];
    const tabs = `<nav class="qtabs" aria-label="Questions">${E.map(q => `<a href="#/exam/${q.id}" class="${q.id === which ? 'on' : ''}">Question ${q.n}</a>`).join('')}<a href="#/exam/mcq" class="${which === 'mcq' ? 'on' : ''}">Section 1 MCQs</a></nav>`;
    const head = `<h1>The exam room</h1><p class="sub">The sample paper, solved. Sections 2 to 4 carry sixty of the seventy marks, so each answer below shows the full method, written the way you would write it in the hall.</p>`;
    if (which === 'mcq') return mcq(head + tabs);
    const q = E.find(x => x.id === which) || E[0];
    let h = `<div class="exam">${head}${tabs}<div class="qcard"><div class="qn">Question ${q.n} · from the sample paper</div><p>${esc(q.q)}</p></div>`;
    if (q.imgs.length) h += `<div class="qimgs${q.imgs.length === 1 ? ' one' : ''}">${q.imgs.map(([src, cap]) => `<figure><img src="${src}" alt="${esc(cap)}" loading="lazy"><figcaption>${esc(cap)}</figcaption></figure>`).join('')}</div>`;
    h += `<h2 class="exh2">Why we wrote it this way</h2><p class="hint">A short narrated film that walks through every move in the answer, and the reason for it. Captions are on; turn them off with CC.</p><div class="vp" id="vp"></div>`;
    h += `<h2 class="exh2">The model answer</h2><p class="hint">Underlined words are concepts: tap one for a quick definition and a link to its exhibit. Use the outline to jump around.</p>`;
    h += `<div class="plan">${q.answer.map((a, i) => `<button type="button" data-p="${i}">${esc(a.k)}</button>`).join('')}</div><div class="ans">`;
    q.answer.forEach((a, i) => { const sc = q.video.findIndex(v => v.para === i); h += `<div class="ap" id="ap${i}"><div class="ak">${esc(a.k)}${sc >= 0 ? `<button type="button" data-sc="${sc}">Why this paragraph?</button>` : ''}</div><p>${mdT(a.p)}</p></div>`; });
    const i = E.indexOf(q), nx = E[i + 1];
    h += `</div><nav class="nav2">${nx ? `<a class="nx" style="--c:var(--red)" href="#/exam/${nx.id}"><small>Next question</small><span>${esc(nx.title)}</span></a>` : `<a class="nx" style="--c:var(--gold)" href="#/exam/mcq"><small>Next</small><span>Section 1 practice MCQs</span></a>`}</nav></div>`;
    $('#main').innerHTML = h;
    $$('.tl').forEach(b => b.onclick = e => { e.stopPropagation(); showTerm(b.dataset.term, b); });
    $$('.qimgs img').forEach(im => im.onclick = () => { const lb = document.createElement('div'); lb.className = 'lb'; lb.innerHTML = `<img src="${im.src}" alt="${esc(im.alt)}">`; lb.onclick = () => lb.remove(); document.body.appendChild(lb); });
    $$('.plan button').forEach(b => b.onclick = () => $('#ap' + b.dataset.p).scrollIntoView({ behavior: 'smooth', block: 'start' }));
    VP = scenePlayer($('#vp'), q);
    $$('.ak button').forEach(b => b.onclick = () => { VP.seek(+b.dataset.sc, true); $('#vp').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
    window.scrollTo(0, 0);
  }
  function scenePlayer(el, q) {
    const V = q.video, AU = (window.SEM_EXAM_AUDIO || {})[q.id];
    const words = s => s.split(/\s+/).length;
    const adur = i => AU && AU[i] ? AU[i] : 0;
    const dur = i => AU && AU[i] ? AU[i] + 0.9 : Math.max(6, words(V[i].why) * 0.36) + 1.4;
    el.innerHTML = `<div class="stage"><div class="lft"><div class="mvn"></div><h3 class="mv"></h3></div><div class="rgt"><div class="sheet">${q.answer.map((a, i) => `<div class="ln" data-i="${i}"><i></i>${esc(a.k)}</div>`).join('')}</div><div class="quote"></div></div><div class="cap" aria-live="polite"></div><button class="big" type="button" aria-label="Play the film"><span>▶</span></button></div>
      <div class="bar"><button class="vpp" type="button" aria-label="Play">▶</button><button class="vb" type="button" aria-label="Previous move">◀◀</button><button class="vf" type="button" aria-label="Next move">▶▶</button><div class="segs" role="group" aria-label="Moves">${V.map((v, i) => `<i data-i="${i}" title="Move ${i + 1}"><b></b></i>`).join('')}</div><span class="tm"></span>
      <select aria-label="Speed">${[0.75, 1, 1.25, 1.5, 2, 2.5, 3].map(s => `<option value="${s}"${s === +store.get('vspeed', 1) ? ' selected' : ''}>${s}×</option>`).join('')}</select><button class="cc on" type="button" aria-pressed="true" aria-label="Captions">CC</button><button class="fs" type="button" aria-label="Full screen">⛶</button></div>`;
    const st = { i: 0, t: 0, play: false, raf: 0, last: 0, sp: +store.get('vspeed', 1), au: null };
    const mv = $('.mv', el), mvn = $('.mvn', el), cap = $('.cap', el), quote = $('.quote', el), segs = $$('.segs i', el), pp = $('.vpp', el), big = $('.big', el), tm = $('.tm', el);
    const total = V.reduce((a, v, i) => a + dur(i), 0);
    const fmtT = s => `${(s / 60) | 0}:${String((s | 0) % 60).padStart(2, '0')}`;
    const loadAudio = i => {
      if (st.au) { st.au.pause(); st.au = null; }
      if (!AU) return;
      const a = new Audio(`audio/exam/${q.id}-${String(i).padStart(2, '0')}.mp3`); a.preload = 'auto'; a.preservesPitch = true; a.playbackRate = st.sp; st.au = a;
      const nx = V[i + 1] ? new Audio(`audio/exam/${q.id}-${String(i + 1).padStart(2, '0')}.mp3`) : null; if (nx) nx.preload = 'auto';
    };
    const show = i => {
      const v = V[i], a = q.answer[v.para];
      mv.classList.remove('in'); quote.classList.remove('in');
      setTimeout(() => { mv.textContent = v.move; mvn.textContent = `Move ${i + 1} of ${V.length} · ${a.k}`; const w = plain(a.p).split(/\s+/); quote.textContent = '“' + w.slice(0, 24).join(' ') + (w.length > 24 ? '…' : '') + '”'; mv.classList.add('in'); quote.classList.add('in'); }, 160);
      $$('.ln', el).forEach(l => { const k = +l.dataset.i; l.classList.toggle('on', k === v.para); l.classList.toggle('done', k < v.para); });
      segs.forEach((s, k) => { s.classList.toggle('done', k < i); $('b', s).style.width = k < i ? '100%' : '0'; });
      $$('.ap').forEach(p => p.classList.toggle('lit', p.id === 'ap' + v.para));
      loadAudio(i);
    };
    const render = () => {
      const v = V[st.i], d = dur(st.i);
      let f;
      if (AU) { const ad = adur(st.i), lead = v.move.length / (v.move.length + v.why.length + 2); f = (st.t / ad - lead) / (1 - lead); }
      else f = st.t / (d * 0.72);
      const n = Math.max(0, Math.min(v.why.length, Math.floor(f * v.why.length)));
      cap.textContent = (st.play || st.t > 0) ? v.why.slice(0, n) : v.why;
      $('b', segs[st.i]).style.width = Math.min(100, st.t / d * 100) + '%';
      const el2 = V.slice(0, st.i).reduce((a, x, k) => a + dur(k), 0) + st.t; tm.textContent = `${fmtT(el2)} / ${fmtT(total)}`;
    };
    const ui = () => { pp.textContent = st.play ? '❚❚' : '▶'; pp.setAttribute('aria-label', st.play ? 'Pause' : 'Play'); big.hidden = st.play || st.t > 0 || st.i > 0; };
    const tick = ts => {
      if (!st.play) return; const dt = st.last ? (ts - st.last) / 1000 : 0; st.last = ts;
      if (st.au && !st.au.ended && st.t < adur(st.i)) st.t = Math.max(st.t, st.au.currentTime); else st.t += dt * st.sp;
      if (st.t >= dur(st.i)) { if (st.i < V.length - 1) { st.i++; st.t = 0; show(st.i); startAudio(); } else { st.t = dur(st.i); st.play = false; render(); ui(); return; } }
      render(); st.raf = requestAnimationFrame(tick);
    };
    const startAudio = () => { if (st.au) { st.au.playbackRate = st.sp; if (st.t < adur(st.i)) { try { st.au.currentTime = st.t; } catch (e) { } st.au.play().catch(() => { }); } } };
    const play = () => { if (st.i === V.length - 1 && st.t >= dur(st.i)) { st.i = 0; st.t = 0; show(0); } st.play = true; st.last = 0; ui(); startAudio(); st.raf = requestAnimationFrame(tick); };
    const pause = () => { st.play = false; cancelAnimationFrame(st.raf); if (st.au) st.au.pause(); ui(); };
    const seek = (i, p) => { st.i = Math.max(0, Math.min(V.length - 1, i)); st.t = 0; show(st.i); render(); if (p) play(); else ui(); };
    pp.onclick = () => st.play ? pause() : play(); big.onclick = play;
    $('.vb', el).onclick = () => seek(st.t > 1.5 ? st.i : st.i - 1, st.play); $('.vf', el).onclick = () => seek(st.i + 1, st.play);
    segs.forEach(s => s.onclick = () => seek(+s.dataset.i, st.play));
    $('select', el).onchange = e => { st.sp = +e.target.value; store.set('vspeed', st.sp); if (st.au) st.au.playbackRate = st.sp; };
    const cc = $('.cc', el); cc.onclick = () => { const on = !cc.classList.contains('on'); cc.classList.toggle('on', on); cc.setAttribute('aria-pressed', on); cap.hidden = !on; };
    $('.fs', el).onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); };
    el.tabIndex = 0; el.onkeydown = e => { if (e.code === 'Space') { e.preventDefault(); st.play ? pause() : play(); } if (e.key === 'ArrowRight') seek(st.i + 1, st.play); if (e.key === 'ArrowLeft') seek(st.i - 1, st.play); };
    show(0); mv.textContent = V[0].move; mv.classList.add('in'); render(); cap.textContent = AU ? 'Press play to hear the reasoning, one move at a time.' : 'Press play to watch the reasoning, one move at a time.'; ui();
    return { stop: () => { pause(); $$('.ap').forEach(p => p.classList.remove('lit')); }, seek };
  }
  function mcq(top) {
    const M = window.SEM_MCQ || []; const ans = {};
    $('#main').innerHTML = `<div class="exam">${top}<h2 class="exh2">Section 1: basic theory</h2><p class="hint">Ten marks in the real paper. Pick an answer to see why it is right, with a link to the exhibit that teaches it.</p><p class="score" id="score">0 of ${M.length} answered</p><div class="mcq">${M.map((m, i) => `<div class="mq" data-i="${i}"><h4><small>Question ${i + 1}</small>${esc(m.q)}</h4>${m.o.map((o, j) => `<button type="button" class="op" data-j="${j}">${esc(o)}</button>`).join('')}<div class="why" hidden></div></div>`).join('')}</div></div>`;
    $$('.mq').forEach(box => { const i = +box.dataset.i, m = M[i]; $$('.op', box).forEach(b => b.onclick = () => {
      if (ans[i] != null) return; const j = +b.dataset.j; ans[i] = j;
      $$('.op', box).forEach((x, k) => { if (k === m.a) x.classList.add('ok'); else if (k === j) x.classList.add('no'); x.disabled = true; });
      const [cid, at] = m.go.split('@'); const ch = CH.find(c => c.id === cid);
      const w = $('.why', box); w.hidden = false; w.innerHTML = `<b>${j === m.a ? 'Right.' : 'Not quite.'}</b> ${esc(m.why)} ${ch ? `<a href="#/c/${cid}@${at}">Read it in exhibit ${ch.n}</a>` : ''}`;
      const done = Object.keys(ans).length, right = Object.entries(ans).filter(([k, v]) => M[k].a === v).length;
      $('#score').textContent = `${done} of ${M.length} answered · ${right} right`;
    }); });
    window.scrollTo(0, 0);
  }


  /* ---------- extra practice ---------- */
  function pBlocks(blocks) {
    let n = 0, h = '';
    blocks.forEach(b => {
      if (b.h) h += `<h2 class="pr-h">${esc(b.h)}</h2>`;
      else if (b.p) h += `<p>${mdT(b.p)}</p>`;
      else if (b.pts) h += `<ol class="pr-pts" start="${n + 1}">${b.pts.map(x => { n++; return `<li>${mdT(x)}</li>`; }).join('')}</ol>`;
      else if (b.ol) h += `<ol class="pr-ol">${b.ol.map(x => `<li>${mdT(x)}</li>`).join('')}</ol>`;
      else if (b.box) h += `<div class="box ${b.box}"><span class="bt">${esc(b.t || ({ exam: 'In the exam', eg: 'Example', note: 'Note' })[b.box])}</span><p>${mdT(b.p)}</p></div>`;
      else if (b.table) h += `<div class="tbl"><table>${b.table.head.some(x => x) ? `<thead><tr>${b.table.head.map(x => `<th>${esc(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.table.rows.map(r => `<tr>${r.map(c => `<td>${mdT(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    });
    return { h, n };
  }
  function practice(parts) {
    document.body.classList.remove('lesson'); document.body.style.removeProperty('--acc');
    const P = window.SEM_PRACTICE; setupPlayer(null); if (!P) return home();
    const [kind, id] = parts; let cur = 'practice-guide', body = '';
    const tabs = `<nav class="qtabs" aria-label="Practice sections"><a href="#/practice/guide" class="${kind === 'guide' || !kind ? 'on' : ''}">How to score 20</a><a href="#/practice/img/${P.images[0].id}" class="${kind === 'img' ? 'on' : ''}">Q1 · Decode an image</a><a href="#/practice/trends" class="${kind === 'trends' ? 'on' : ''}">Q2 · Macrotrends and brands</a><a href="#/practice/ad/${P.ads[0].id}" class="${kind === 'ad' ? 'on' : ''}">Q3 · Analyse an ad</a></nav>`;
    const sub = (list, k, sel) => `<nav class="pr-sub">${list.map(x => `<a href="#/practice/${k}/${x.id}" class="${x.id === sel ? 'on' : ''}">${esc(x.title)}</a>`).join('')}</nav>`;
    if (kind === 'img') {
      const x = P.images.find(i => i.id === id) || P.images[0]; cur = 'practice-img-' + x.id; const r = pBlocks(x.blocks);
      body = sub(P.images, 'img', x.id) + `<div class="qcard"><div class="qn">Practice question · 20 marks</div><p>${esc(x.q)}</p></div>
        <figure class="pr-fig"><a href="${x.img}" target="_blank" rel="noopener"><img src="${x.img}" alt="${esc(x.title)}" loading="lazy" onerror="this.closest('figure').classList.add('noimg')"></a><figcaption>${esc(x.credit)} <a href="${x.link}" target="_blank" rel="noopener">See the original</a></figcaption><p class="pr-noimg">The image could not load here. Open it with the link above.</p></figure>
        <p class="pr-count">${r.n} numbered pointers across the three messages, then the myths.</p><div class="ans pr-ans">${r.h}</div>`;
    } else if (kind === 'trends') {
      cur = 'practice-trends';
      body = `<div class="qcard"><div class="qn">Practice question · 20 marks</div><p>Identify two brands that are leveraging one of Rachel Lawes’ macrotrends in their products, marketing or communication. Identify other twigs or signs on this branch, decode them, and explain what the future shape of the branch could be.</p></div>
        <p class="pr-lede">Your class notes list five macrotrends. For each, here is what it means, what to look for, and four brands decoded the way you would write them. Pick any two for the exam, ideally from different categories.</p>
        <nav class="pr-sub">${P.trends.map(t => `<a href="#/practice/trends@tr-${t.id}">${esc(t.name)}</a>`).join('')}</nav>
        ${P.trends.map((t, i) => `<section class="pr-trend" id="tr-${t.id}"><h2 class="pr-h"><span>${i + 1}</span> <button type="button" class="tl" data-term="${t.key}">${esc(t.name)}</button></h2><p>${mdT(t.what)}</p><p class="pr-spot"><b>Signs to spot:</b> ${t.spot.map(esc).join(' · ')}</p>
          <div class="pr-brands">${t.brands.map(b => `<article><h3>${esc(b.name)}</h3><p>${mdT(b.decode)}</p></article>`).join('')}</div></section>`).join('')}
        <section class="pr-trend">${pBlocks(P.trendTemplate).h}</section>
        <p class="pr-lede">For a complete written answer on Death of the Author with LEGO Ideas and Spotify Wrapped, see <a href="#/exam/q2">Exam room, Question 2</a>.</p>`;
    } else if (kind === 'ad') {
      const x = P.ads.find(i => i.id === id) || P.ads[0]; cur = 'practice-ad-' + x.id; const r = pBlocks(x.blocks);
      body = sub(P.ads, 'ad', x.id) + `<div class="qcard"><div class="qn">Practice question · 20 marks</div><p>Use the semiotics checklist (visual signs, linguistic signs, aural signs, implied communication situation, textual structure, information structure, visual emphasis, genre, binary oppositions and contrast pairs, communication codes) to analyse ${esc(x.title)}.</p></div>
        <div class="box note"><span class="bt">What the ad is</span><p>${esc(x.facts)}</p></div><p class="pr-watch">${esc(x.watch)}</p><div class="ans pr-ans">${r.h}</div>`;
    } else {
      body = `<div class="ans pr-ans">${pBlocks(P.guide.blocks).h}</div>`;
    }
    rail(cur);
    $('#main').innerHTML = `<div class="exam practice"><h1>Extra practice</h1><p class="sub">The three question types from the sample paper, each worth 20 marks, with worked answers you can adapt in the hall. Underlined words open their concept.</p>${tabs}${body}</div>`;
    $$('.tl').forEach(b => b.onclick = e => { e.stopPropagation(); showTerm(b.dataset.term, b); });
    const at = location.hash.split('@')[1]; if (at && document.getElementById(at)) document.getElementById(at).scrollIntoView(); else window.scrollTo(0, 0);
  }

  /* ---------- router ---------- */
  function route() {
    document.body.classList.remove('nav'); delete document.body.dataset.ch; if (lensStop) lensStop(); if (VP) { VP.stop(); VP = null; }
    const hs = location.hash.replace(/^#\/?/, '');
    const tab = hs.startsWith('exam') ? 'exam' : hs.startsWith('practice') ? 'practice' : hs.startsWith('guide') ? 'guide' : hs.startsWith('paper') ? 'paper' : 'learn';
    $$('.tabs a').forEach(a => a.classList.toggle('on', a.dataset.tab === tab));
    $('#pop').hidden = true;
    if (hs.startsWith('c/')) return chapter(hs.slice(2).split('@')[0]);
    if (hs.startsWith('exam')) return exam(hs.split('/')[1] || 'q1');
    if (hs.startsWith('practice')) return practice(hs.split('@')[0].split('/').slice(1));
    if (hs.startsWith('guide')) return doc('guide');
    if (hs.startsWith('paper')) return doc('paper');
    home();
  }
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', () => $$('.mm').forEach(wire));
  const thm = $('.thm'); const setT = l => { document.documentElement.dataset.theme = l ? 'light' : ''; thm.textContent = l ? '☾' : '☀'; thm.setAttribute('aria-label', l ? 'Switch to darkroom mode' : 'Switch to print mode'); };
  setT(store.get('mode', '') === 'light'); thm.onclick = () => { const l = document.documentElement.dataset.theme !== 'light'; store.set('mode', l ? 'light' : ''); setT(l); };
  $('.menu').onclick = () => { const o = document.body.classList.toggle('nav'); $('.menu').setAttribute('aria-expanded', o); };
  route();
})();
