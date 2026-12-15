/* SPS & HDT: "How to use the cheat sheet" tab. A narrated film that pans and zooms across the
   printed sheet, highlighting each part as the voice explains it, plus a read-along of the same steps.
   Scenes come from howto-data.js (window.SPS_HOWTO); clip lengths from audio/howto/index.js. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const store = { get: (k, d) => { try { const v = localStorage.getItem('sps-' + k); return v == null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { localStorage.setItem('sps-' + k, v); } catch (e) { } } };
  let VP = null;

  function view() {
    const SC = window.SPS_HOWTO || [];
    const main = $('#main');
    main.innerHTML = `<section class="page howto"><p class="kick">Before the exam · 4 minutes</p><h1>How to use the cheat sheet.</h1>
      <p class="lede">Watch how one exam question travels through the sheet: from the cue words on page 1, to the numbered tool, to its notes page, to the answer you write. The voice explains each part as it lights up. Captions are on; turn them off with CC.</p>
      <div class="hv" id="hv"></div>
      <p class="noprint hv-links"><a class="pbtn" href="#/sheet">Open the cheat sheet</a></p>
      <h2 class="hv-h">The routine, step by step</h2>
      <p class="hv-hint">Tap any step to jump the film there.</p>
      <ol class="hv-steps">${SC.map((s, i) => `<li><button type="button" data-i="${i}"><b>${esc(s.move)}</b><span>${esc(s.say)}</span><small>Page ${s.p}</small></button></li>`).join('')}</ol></section>`;
    VP = film($('#hv'), SC);
    const q = +new URLSearchParams(location.search).get('step'); if (q > 0) VP.seek(q - 1, false);
    $$('.hv-steps button').forEach(b => b.onclick = () => { VP.seek(+b.dataset.i, true); $('#hv').scrollIntoView({ behavior: 'smooth', block: 'center' }); });
  }

  function film(el, SC) {
    const AU = window.SPS_HOWTO_AUDIO || null;
    const words = s => s.split(/\s+/).length;
    const adur = i => AU && AU[i] ? AU[i] : 0;
    const dur = i => AU && AU[i] ? AU[i] + 0.8 : Math.max(5, words(SC[i].say) * 0.36) + 1.2;
    const pages = [...new Set(SC.map(s => s.p))];
    el.innerHTML = `<div class="hv-stage"><div class="hv-cam">${pages.map(p => `<img class="hv-pg" data-p="${p}" src="howto/p${p}.webp" alt="Cheat sheet page ${p}" draggable="false">`).join('')}<div class="hv-hl"></div></div>
      <div class="hv-chip"><small></small><b></b></div><div class="hv-cap" aria-live="polite"></div><button class="hv-big" type="button" aria-label="Play the film"><span>▶</span></button></div>
      <div class="hv-bar"><button class="vpp" type="button" aria-label="Play">▶</button><button class="vb" type="button" aria-label="Previous step">◀◀</button><button class="vf" type="button" aria-label="Next step">▶▶</button>
      <div class="hv-segs" role="group" aria-label="Steps">${SC.map((s, i) => `<i data-i="${i}" title="Step ${i + 1}: ${esc(s.move)}"><b></b></i>`).join('')}</div><span class="tm"></span>
      <select aria-label="Speed">${[0.75, 1, 1.25, 1.5, 2].map(s => `<option value="${s}"${s === +store.get('hvspeed', 1) ? ' selected' : ''}>${s}×</option>`).join('')}</select>
      <button class="cc on" type="button" aria-pressed="true" aria-label="Captions">CC</button><button class="fs" type="button" aria-label="Full screen">⛶</button></div>`;
    const st = { i: 0, t: 0, play: false, raf: 0, last: 0, sp: +store.get('hvspeed', 1), au: null };
    const stage = $('.hv-stage', el), cam = $('.hv-cam', el), hl = $('.hv-hl', el), chip = $('.hv-chip', el), cap = $('.hv-cap', el), big = $('.hv-big', el), pp = $('.vpp', el), tm = $('.tm', el), segs = $$('.hv-segs i', el);
    const total = SC.reduce((a, s, i) => a + dur(i), 0);
    const fmtT = s => `${(s / 60) | 0}:${String((s | 0) % 60).padStart(2, '0')}`;
    const RATIO = 297 / 210;

    // camera: fit the highlighted rect into the stage, centred, with a little air
    const frame = i => {
      const s = SC[i], W = stage.clientWidth, H = stage.clientHeight;
      const pw = W, ph = W * RATIO; // page drawn at stage width
      const [x, y, w, h] = s.r, whole = w > 0.99 && h > 0.99;
      let k = whole ? H / ph : Math.min((W * 0.86) / (w * pw), (H * 0.62) / (h * ph), 3.2);
      k = Math.max(k, H / ph);
      const cx = (x + w / 2) * pw * k, cy = (y + h / 2) * ph * k;
      let tx = W / 2 - cx, ty = (whole ? H / 2 : H * 0.44) - cy;
      tx = Math.min(0, Math.max(W - pw * k, tx)); if (pw * k < W) tx = (W - pw * k) / 2;
      ty = Math.min(0, Math.max(H - ph * k, ty)); if (ph * k < H) ty = (H - ph * k) / 2;
      cam.style.width = pw + 'px'; cam.style.height = ph + 'px';
      cam.style.transform = `translate(${tx}px, ${ty}px) scale(${k})`;
      $$('.hv-pg', el).forEach(im => im.classList.toggle('on', +im.dataset.p === s.p));
      if (whole) { hl.classList.remove('on'); }
      else { hl.style.left = (x * 100) + '%'; hl.style.top = (y * 100) + '%'; hl.style.width = (w * 100) + '%'; hl.style.height = (h * 100) + '%'; hl.classList.add('on'); }
    };
    const loadAudio = i => {
      if (st.au) { st.au.pause(); st.au = null; }
      if (!AU) return;
      const a = new Audio(`audio/howto/${String(i).padStart(2, '0')}.mp3`); a.preload = 'auto'; a.preservesPitch = true; a.playbackRate = st.sp; st.au = a;
      if (SC[i + 1]) { const n = new Audio(`audio/howto/${String(i + 1).padStart(2, '0')}.mp3`); n.preload = 'auto'; }
    };
    const show = i => {
      const s = SC[i];
      chip.classList.remove('in');
      setTimeout(() => { $('small', chip).textContent = `Step ${i + 1} of ${SC.length} · page ${s.p}`; $('b', chip).textContent = s.move; chip.classList.add('in'); }, 150);
      frame(i);
      segs.forEach((g, k) => { g.classList.toggle('done', k < i); $('b', g).style.width = k < i ? '100%' : '0'; });
      $$('.hv-steps li').forEach((li, k) => li.classList.toggle('lit', k === i));
      loadAudio(i);
    };
    const render = () => {
      const s = SC[st.i], d = dur(st.i);
      const f = AU ? st.t / Math.max(0.1, adur(st.i)) : st.t / (d * 0.8);
      const n = Math.max(0, Math.min(s.say.length, Math.floor(f * s.say.length)));
      cap.textContent = (st.play || st.t > 0) ? s.say.slice(0, n) : s.say;
      $('b', segs[st.i]).style.width = Math.min(100, st.t / d * 100) + '%';
      const el2 = SC.slice(0, st.i).reduce((a, x, k) => a + dur(k), 0) + st.t; tm.textContent = `${fmtT(el2)} / ${fmtT(total)}`;
    };
    const ui = () => { pp.textContent = st.play ? '❚❚' : '▶'; pp.setAttribute('aria-label', st.play ? 'Pause' : 'Play'); big.hidden = st.play || st.t > 0 || st.i > 0; };
    const startAudio = () => { if (st.au) { st.au.playbackRate = st.sp; if (st.t < adur(st.i)) { try { st.au.currentTime = st.t; } catch (e) { } st.au.play().catch(() => { }); } } };
    const tick = ts => {
      if (!st.play) return; const dt = st.last ? (ts - st.last) / 1000 : 0; st.last = ts;
      if (st.au && !st.au.ended && st.t < adur(st.i)) st.t = Math.max(st.t, st.au.currentTime); else st.t += dt * st.sp;
      if (st.t >= dur(st.i)) { if (st.i < SC.length - 1) { st.i++; st.t = 0; show(st.i); startAudio(); } else { st.t = dur(st.i); st.play = false; render(); ui(); return; } }
      render(); st.raf = requestAnimationFrame(tick);
    };
    const play = () => { if (st.i === SC.length - 1 && st.t >= dur(st.i)) { st.i = 0; st.t = 0; show(0); } st.play = true; st.last = 0; ui(); startAudio(); st.raf = requestAnimationFrame(tick); };
    const pause = () => { st.play = false; cancelAnimationFrame(st.raf); if (st.au) st.au.pause(); ui(); };
    const seek = (i, p) => { st.i = Math.max(0, Math.min(SC.length - 1, i)); st.t = 0; show(st.i); render(); if (p) play(); else ui(); };
    pp.onclick = () => st.play ? pause() : play(); big.onclick = play;
    $('.vb', el).onclick = () => seek(st.t > 1.5 ? st.i : st.i - 1, st.play); $('.vf', el).onclick = () => seek(st.i + 1, st.play);
    segs.forEach(g => g.onclick = () => seek(+g.dataset.i, st.play));
    $('select', el).onchange = e => { st.sp = +e.target.value; store.set('hvspeed', st.sp); if (st.au) st.au.playbackRate = st.sp; };
    const cc = $('.cc', el); cc.onclick = () => { const on = !cc.classList.contains('on'); cc.classList.toggle('on', on); cc.setAttribute('aria-pressed', on); cap.hidden = !on; };
    $('.fs', el).onclick = () => { if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen(); };
    el.tabIndex = 0; el.onkeydown = e => { if (e.code === 'Space') { e.preventDefault(); st.play ? pause() : play(); } if (e.key === 'ArrowRight') seek(st.i + 1, st.play); if (e.key === 'ArrowLeft') seek(st.i - 1, st.play); };
    const onResize = () => frame(st.i);
    addEventListener('resize', onResize); document.addEventListener('fullscreenchange', () => setTimeout(onResize, 60));
    cam.classList.add('still'); show(0); render(); requestAnimationFrame(() => requestAnimationFrame(() => cam.classList.remove('still')));
    cap.textContent = AU ? 'Press play to hear how to use the sheet, one step at a time.' : 'Press play to watch how to use the sheet, one step at a time.'; ui();
    return { stop: () => { pause(); removeEventListener('resize', onResize); }, seek };
  }

  window.SPS_HOWTO_VIEW = { view, stop: () => { if (VP) { VP.stop(); VP = null; } } };
})();
