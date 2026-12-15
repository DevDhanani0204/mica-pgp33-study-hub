/* Study Hub doors: each subject room opens only after a small task in that subject's own language,
   followed by an entry animation unique to that subject. Wrong answers shake, give a hint, and allow a retry. */
(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RM = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAL = {
    oscm: { bg: '#12355B', ink: '#EAF2FF', acc: '#FFD23F', k: 'Factory blueprint', t: 'Balance the line' },
    hbcv: { bg: '#0F3D2E', ink: '#EEE8D6', acc: '#C9A227', k: 'Annual report', t: 'Fix the ledger' },
    semiotics: { bg: '#140E0D', ink: '#EDE6DF', acc: '#C8322A', k: 'Darkroom', t: 'Sort the signs' },
    cbmd: { bg: '#0f2e33', ink: '#eaf2ef', acc: '#f2a541', k: 'Deep teal studio', t: 'Order the journey' },
    scsd: { bg: '#2B2B2E', ink: '#E7E5E1', acc: '#9AA0A6', k: 'Storytelling with data', t: 'Clean the chart' },
    sps: { bg: '#2A1D14', ink: '#F1E7D3', acc: '#E0563F', k: 'The Case Room', t: 'Kill the wrong explanations' }
  };

  function frame(id) {
    const P = PAL[id], m = document.createElement('div'); m.className = 'dr-modal';
    m.innerHTML = `<div class="dr-card" data-room="${id}" style="--rb:${P.bg};--ri:${P.ink};--ra:${P.acc}" role="dialog" aria-modal="true" aria-label="${P.t}" tabindex="-1"><button class="dr-x" type="button" aria-label="Close">×</button><small>${P.k} · the door</small><h2>${P.t}</h2><div class="dr-body"></div><p class="dr-msg" aria-live="polite"></p></div>`;
    document.body.appendChild(m);
    const card = $('.dr-card', m);
    const close = () => { m.remove(); document.removeEventListener('keydown', k); }; const k = e => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', k); $('.dr-x', m).onclick = close; m.onclick = e => { if (e.target === m) close(); };
    const msg = $('.dr-msg', m);
    return {
      m, card, body: $('.dr-body', m), close,
      wrong(h) { card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); msg.innerHTML = `<b>Not yet.</b> ${h}`; },
      say(h) { msg.innerHTML = h; },
      right(h) { card.classList.add('pass'); msg.innerHTML = `<b>That opens it.</b> ${h}`; }
    };
  }

  /* ---------- OSCM: balance the line ---------- */
  function oscm(F, done) {
    const ST = [['Cut', 2], ['Assemble', 1], ['Pack', 2]], RATE = 6, DEMAND = 12;
    F.body.innerHTML = `<p class="dr-q">Demand is ${DEMAND} units an hour. Each worker adds ${RATE} units an hour to their station. You have one spare worker: drag them (or click a station) to the place that lets the line meet demand.</p>
      <div class="ol-line">${ST.map((s, i) => `${i ? '<span class="ol-arr" aria-hidden="true">→</span>' : ''}<button type="button" class="ol-st" data-i="${i}"><b>${s[0]}</b><span class="ol-w">${'<i></i>'.repeat(s[1])}</span><span class="ol-r">${s[1] * RATE} / hr</span></button>`).join('')}</div>
      <div class="ol-foot"><span class="ol-spare" draggable="true" aria-label="Spare worker"><i></i> Spare worker</span><span class="ol-out">Line output <b>6</b> / hr · demand ${DEMAND} / hr</span></div>`;
    const spare = $('.ol-spare', F.body); let ok = false;
    const place = i => {
      if (ok) return; const st = $(`.ol-st[data-i="${i}"]`, F.body), ws = $('.ol-w', st);
      const tmp = document.createElement('i'); tmp.className = 'new'; ws.appendChild(tmp);
      const rates = ST.map((s, j) => (s[1] + (j === i ? 1 : 0)) * RATE); $('.ol-r', st).textContent = rates[i] + ' / hr';
      const out = Math.min(...rates); $('.ol-out b', F.body).textContent = out;
      if (out >= DEMAND) { ok = true; spare.remove(); st.classList.add('ok'); F.right('Assemble was the bottleneck: the slowest station caps the whole line. Topic 4.2, the Theory of Constraints.'); setTimeout(done, 1300); }
      else { st.classList.add('no'); F.wrong('Output is still capped by the slowest station. Which one has the lowest rate?'); setTimeout(() => { tmp.remove(); st.classList.remove('no'); $('.ol-r', st).textContent = ST[i][1] * RATE + ' / hr'; $('.ol-out b', F.body).textContent = 6; }, 900); }
    };
    $$('.ol-st', F.body).forEach(b => { b.onclick = () => place(+b.dataset.i); b.addEventListener('dragover', e => { e.preventDefault(); b.classList.add('over'); }); b.addEventListener('dragleave', () => b.classList.remove('over')); b.addEventListener('drop', e => { e.preventDefault(); b.classList.remove('over'); place(+b.dataset.i); }); });
    spare.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', 'w'));
  }
  function oscmAnim(go) {
    const o = overlay('oscm'); let lines = '';
    for (let x = 0; x <= 1600; x += 40) lines += `<path d="M${x} 0V900" class="g"/>`; for (let y = 0; y <= 900; y += 40) lines += `<path d="M0 ${y}H1600" class="g"/>`;
    o.innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${lines}<g class="pl"><rect x="200" y="380" width="220" height="140"/><rect x="560" y="380" width="220" height="140"/><rect x="920" y="380" width="220" height="140"/><rect x="1280" y="380" width="160" height="140"/><path d="M80 450H200M420 450H560M780 450H920M1140 450H1280M1440 450H1560"/><path d="M200 600H1440M200 590v20M1440 590v20"/></g><g class="tx"><text x="230" y="460">CUT</text><text x="590" y="460">ASSEMBLE</text><text x="950" y="460">PACK</text><text x="1300" y="460">SHIP</text></g></svg>`;
    play(o, 1500, go);
  }

  /* ---------- HBCV: fix the ledger ---------- */
  function hbcv(F, done) {
    F.body.innerHTML = `<p class="dr-q">This business earns less on its capital than the capital costs. Move the two dials until the return beats the 10% cost of capital, then let go.</p>
      <div class="hl"><label><span>NOPAT margin <output data-o="m">4.0%</output></span><input type="range" data-k="m" min="1" max="15" step="0.5" value="4"></label><label><span>Capital turns <output data-o="t">1.5×</output></span><input type="range" data-k="t" min="0.5" max="3" step="0.1" value="1.5"></label></div>
      <table class="hl-t"><tr><td>Return on invested capital</td><td class="n" data-o="r">6.0%</td></tr><tr><td>Cost of capital (WACC)</td><td class="n">10.0%</td></tr><tr class="hl-ep"><td>Spread</td><td class="n" data-o="s">−4.0 pts</td></tr></table>`;
    const v = k => parseFloat($(`[data-k="${k}"]`, F.body).value); let ok = false;
    const calc = () => { const m = v('m'), t = v('t'), r = m * t, s = r - 10; $('[data-o=m]', F.body).textContent = m.toFixed(1) + '%'; $('[data-o=t]', F.body).textContent = t.toFixed(1) + '×'; $('[data-o=r]', F.body).textContent = r.toFixed(1) + '%'; const se = $('[data-o=s]', F.body); se.textContent = (s >= 0 ? '+' : '−') + Math.abs(s).toFixed(1) + ' pts'; se.parentNode.dataset.state = s > 0 ? 'up' : 'down'; return s; };
    F.body.addEventListener('input', calc);
    F.body.addEventListener('change', () => { if (ok) return; const s = calc(); if (s > 0) { ok = true; $$('input', F.body).forEach(i => i.disabled = true); F.right('ROIC = margin × turns. Once it beats WACC, every rupee of growth adds economic profit.'); setTimeout(done, 1300); } else F.wrong('ROIC is margin × capital turns. It still sits below 10%: push either dial further.'); });
  }
  function hbcvAnim(go) { const o = overlay('hbcv'); o.innerHTML = `<div class="hb-cover"><span>Annual Report 2026</span><b>Profit is not value.</b></div><div class="hb-foil"></div>`; play(o, 1700, go); }

  /* ---------- Semiotics: sort the signs ---------- */
  function semiotics(F, done) {
    const ITEMS = [
      { k: 'symbol', n: 'A national flag', svg: '<path d="M14 8v48" stroke-width="3"/><path d="M14 10h34v8H14z" fill="#FF9933" stroke="none"/><path d="M14 18h34v8H14z" fill="#F3EFE6" stroke="none"/><path d="M14 26h34v8H14z" fill="#138808" stroke="none"/>' },
      { k: 'index', n: 'Footprints in wet sand', svg: '<ellipse cx="22" cy="44" rx="6" ry="9"/><ellipse cx="40" cy="22" rx="6" ry="9"/><circle cx="18" cy="32" r="1.6"/><circle cx="23" cy="31" r="1.6"/><circle cx="36" cy="10" r="1.6"/><circle cx="41" cy="9" r="1.6"/>' },
      { k: 'icon', n: 'A portrait of a person', svg: '<rect x="10" y="8" width="44" height="48" rx="3"/><circle cx="32" cy="26" r="9"/><path d="M18 52c2-10 26-10 28 0"/>' }
    ];
    const ord = ITEMS.map((x, i) => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(a => a[1]);
    F.body.innerHTML = `<p class="dr-q">Drag each sign into the tray that names how it connects to what it stands for. Or click a sign, then a tray.</p>
      <div class="ss-items">${ord.map(i => `<button type="button" class="ss-it" draggable="true" data-k="${ITEMS[i].k}"><svg viewBox="0 0 64 64" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">${ITEMS[i].svg}</g></svg><span>${ITEMS[i].n}</span></button>`).join('')}</div>
      <div class="ss-trays">${[['icon', 'Icon', 'looks like it'], ['index', 'Index', 'caused by it'], ['symbol', 'Symbol', 'learned by convention']].map(t => `<div class="ss-tr" data-t="${t[0]}" tabindex="0" role="button" aria-label="${t[1]} tray"><b>${t[1]}</b><small>${t[2]}</small><div class="ss-in"></div></div>`).join('')}</div>`;
    let pick = null, placed = 0;
    const drop = (el, tray) => {
      if (!el || el.disabled) return;
      if (el.dataset.k === tray.dataset.t) { el.disabled = true; el.classList.remove('sel'); $('.ss-in', tray).appendChild(el); placed++; if (placed === 3) { F.right('Resemblance makes an icon, a physical trace makes an index, a learned rule makes a symbol.'); setTimeout(done, 1300); } else F.say(''); }
      else { el.classList.remove('sel'); F.wrong('An icon resembles its object, an index is physically caused by it, and a symbol is a learned convention.'); }
      pick = null;
    };
    $$('.ss-it', F.body).forEach(b => { b.onclick = () => { $$('.ss-it', F.body).forEach(x => x.classList.remove('sel')); pick = b; b.classList.add('sel'); }; b.addEventListener('dragstart', e => { pick = b; e.dataTransfer.setData('text/plain', b.dataset.k); }); });
    $$('.ss-tr', F.body).forEach(t => { t.onclick = () => pick && drop(pick, t); t.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && pick) { e.preventDefault(); drop(pick, t); } }; t.addEventListener('dragover', e => { e.preventDefault(); t.classList.add('over'); }); t.addEventListener('dragleave', () => t.classList.remove('over')); t.addEventListener('drop', e => { e.preventDefault(); t.classList.remove('over'); drop(pick, t); }); });
  }
  function semAnim(go) { const o = overlay('semiotics'); o.innerHTML = `<div class="sm-tray"><div class="sm-print"><b>Nothing means only what it shows</b></div></div>`; play(o, 1900, go); }

  /* ---------- CBMD: order the journey ---------- */
  function cbmd(F, done) {
    const STG = ['Need recognition', 'Information search', 'Evaluation of alternatives', 'Purchase', 'Post-purchase'];
    let ord = STG.map((s, i) => i); do { ord = ord.map(i => [Math.random(), i]).sort((a, b) => a[0] - b[0]).map(a => a[1]); } while (ord.every((x, i) => x === i));
    F.body.innerHTML = `<p class="dr-q">A shopper is about to buy a new phone. Put the five stages of the decision journey in the order they happen. Drag the cards, or use the arrows.</p><ol class="cj">${ord.map(i => `<li draggable="true" data-i="${i}"><span class="cj-g" aria-hidden="true">≡</span><span class="cj-t">${STG[i]}</span><button type="button" class="cj-u" aria-label="Move up">↑</button><button type="button" class="cj-d" aria-label="Move down">↓</button></li>`).join('')}</ol><button type="button" class="dr-go">Check the order</button>`;
    const list = $('.cj', F.body); let drag = null;
    $$('li', list).forEach(li => {
      li.addEventListener('dragstart', () => { drag = li; li.classList.add('drag'); }); li.addEventListener('dragend', () => { li.classList.remove('drag'); drag = null; });
      li.addEventListener('dragover', e => { e.preventDefault(); if (!drag || drag === li) return; const r = li.getBoundingClientRect(); list.insertBefore(drag, e.clientY < r.top + r.height / 2 ? li : li.nextSibling); });
      $('.cj-u', li).onclick = () => { if (li.previousElementSibling) list.insertBefore(li, li.previousElementSibling); };
      $('.cj-d', li).onclick = () => { if (li.nextElementSibling) list.insertBefore(li.nextElementSibling, li); };
    });
    $('.dr-go', F.body).onclick = () => {
      const cur = $$('li', list).map(li => +li.dataset.i); const wrongAt = cur.findIndex((x, i) => x !== i);
      $$('li', list).forEach((li, i) => li.classList.toggle('bad', +li.dataset.i !== i));
      if (wrongAt < 0) { F.right('Need, search, evaluate, buy, then live with it: the classic five-stage journey from lesson 11.'); $('.dr-go', F.body).disabled = true; setTimeout(done, 1300); }
      else F.wrong(`Stage ${wrongAt + 1} is out of place. A journey starts with noticing a gap, and ends after the purchase.`);
    };
  }
  function cbmdAnim(go) { const o = overlay('cbmd'); o.innerHTML = `<svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice"><path class="cj-path" d="M120 700 C 360 380, 520 760, 780 450 S 1220 200, 1480 260"/>${[[120, 700], [430, 560], [780, 450], [1130, 300], [1480, 260]].map((p, i) => `<circle cx="${p[0]}" cy="${p[1]}" r="16" style="animation-delay:${.15 + i * .16}s"/>`).join('')}</svg><div class="cj-flood"></div>`; play(o, 1700, go); }

  /* ---------- SCSD: clean the chart ---------- */
  function scsd(F, done) {
    const D = [42, 68, 55, 81];
    const clutter = `<svg viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#3a3a40"/>${[20, 40, 60, 80, 100, 120].map(y => `<path d="M20 ${y}H210" stroke="#8a8a90" stroke-width="2"/>`).join('')}${D.map((d, i) => `<rect x="${34 + i * 44}" y="${126 - d}" width="26" height="${d}" fill="${['#e6194b', '#3cb44b', '#ffe119', '#4363d8'][i]}"/><path d="M${60 + i * 44} ${126 - d} l8 -6 v${d} l-8 6z" fill="#000" opacity=".45"/><path d="M${34 + i * 44} ${126 - d} l8 -6 h26 l-8 6z" fill="#fff" opacity=".35"/>`).join('')}<rect x="150" y="6" width="64" height="34" fill="#55555c" stroke="#ccc"/><text x="156" y="20" font-size="9" fill="#fff">Legend</text><text x="156" y="33" font-size="9" fill="#fff">■■■■ Q1–Q4</text></svg>`;
    const clean = `<svg viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#2B2B2E"/><path d="M20 126H210" stroke="#9AA0A6"/>${D.map((d, i) => `<rect x="${34 + i * 44}" y="${126 - d}" width="26" height="${d}" fill="${i === 3 ? '#E7E5E1' : '#6b6e74'}"/><text x="${47 + i * 44}" y="${120 - d}" text-anchor="middle" font-size="10" fill="#E7E5E1">${d}</text><text x="${47 + i * 44}" y="137" text-anchor="middle" font-size="9" fill="#9AA0A6">Q${i + 1}</text>`).join('')}</svg>`;
    const sw = Math.random() < .5;
    F.body.innerHTML = `<p class="dr-q">Both charts show the same four numbers to a board. Which one has the higher data-ink ratio?</p><div class="sc-pair">${(sw ? [['clean', clean], ['clutter', clutter]] : [['clutter', clutter], ['clean', clean]]).map((c, i) => `<button type="button" class="sc-ch" data-c="${c[0]}">${c[1]}<span>Chart ${'AB'[i]}</span></button>`).join('')}</div>`;
    $$('.sc-ch', F.body).forEach(b => b.onclick = () => {
      if (b.dataset.c === 'clean') { b.classList.add('ok'); $$('.sc-ch', F.body).forEach(x => x.disabled = true); F.right('Most of its ink shows data. 3D, heavy gridlines and a legend box only add clutter.'); setTimeout(done, 1300); }
      else { b.classList.add('no'); F.wrong('Count how much of each chart’s ink actually shows the four numbers.'); setTimeout(() => b.classList.remove('no'), 900); }
    });
  }
  function scsdAnim(go) { const o = overlay('scsd'); o.innerHTML = `<div class="sc-junk">${'<i></i>'.repeat(10)}</div><div class="sc-bars">${[42, 68, 55, 81].map((h, i) => `<i style="--h:${h}%;animation-delay:${.35 + i * .1}s"></i>`).join('')}</div>`; play(o, 1700, go); }

  /* ---------- SPS & HDT: kill the wrong explanations ---------- */
  function sps(F, done) {
    const EX = [
      { k: 'A', n: 'Recognition', t: 'Shoppers could not recognise the new carton on the shelf.', p: 'Rivals gain while Tropicana falls.', live: true },
      { k: 'B', n: 'Economy', t: 'A weak economy cut spending on juice.', p: 'Every juice brand falls.' },
      { k: 'C', n: 'Season', t: 'A routine seasonal dip.', p: 'Rivals dip too.' }
    ];
    F.body.innerHTML = `<div class="kx-sur"><span>The surprise</span>Tropicana Pure Premium unit sales fell 20% in under two months, right after the new carton.</div>
      <div class="kx-ev"><span>Cheapest test first · rivals’ sales, same weeks</span>Rivals gained double digits on some varieties.</div>
      <p class="dr-q">Three rival explanations. Strike out every one the evidence kills, and leave the survivor standing.</p>
      <div class="kx">${EX.map((e, i) => `<div class="kx-c" data-i="${i}"><i class="kx-pin" aria-hidden="true"></i><small>${e.k} · ${e.n}</small><b>${e.t}</b><em>If true, then: ${e.p}</em><button type="button">Kill it</button></div>`).join('')}</div>`;
    let killed = 0, ok = false;
    $$('.kx-c', F.body).forEach(c => $('button', c).onclick = () => {
      if (ok) return; const e = EX[+c.dataset.i];
      if (e.live) { c.classList.remove('no'); void c.offsetWidth; c.classList.add('no'); F.wrong('Check its prediction against the test: if shoppers lost the carton, rivals should gain. Did they?'); return; }
      c.classList.add('dead'); $('button', c).disabled = true; killed++;
      if (killed === 2) { ok = true; const a = $('.kx-c[data-i="0"]', F.body); a.classList.add('best'); $('button', a).disabled = true; F.right('Rivals grew, so a market-wide cause can’t be it. Recognition survives: best available, not proven. Session 1, the Abduction Loop.'); setTimeout(done, 1500); }
      else F.say('One down. Which other prediction does the rivals’ growth contradict?');
    });
  }
  function spsAnim(go) {
    const P = [[12, 30, 'NOTICE'], [31, 62, 'EXPLAIN'], [50, 26, 'PREDICT'], [69, 62, 'TEST'], [88, 30, 'RANK']];
    let d = `M${P[0][0] * 16} ${P[0][1] * 9}`;
    for (let i = 1; i < P.length; i++) { const a = P[i - 1], b = P[i]; d += ` Q${(a[0] + b[0]) * 8} ${Math.max(a[1], b[1]) * 9 + 120} ${b[0] * 16} ${b[1] * 9}`; }
    const o = overlay('sps');
    o.innerHTML = `<div class="ks-board">${P.map((p, i) => `<div class="ks-card${i === 4 ? ' last' : ''}" style="left:${p[0]}%;top:${p[1]}%;--i:${i}"><b>${p[2]}</b>${i === 4 ? '<span>Best available</span>' : ''}</div><i class="ks-pin" style="left:${p[0]}%;top:${p[1]}%;--i:${i}"></i>`).join('')}<svg viewBox="0 0 1600 900" preserveAspectRatio="none"><path d="${d}" vector-effect="non-scaling-stroke"/></svg></div>`;
    play(o, 1950, go);
  }

  /* ---------- plumbing ---------- */
  function overlay(id) { const P = PAL[id], o = document.createElement('div'); o.className = `dr-tr tr-${id}`; o.style.cssText = `--rb:${P.bg};--ri:${P.ink};--ra:${P.acc}`; document.body.appendChild(o); return o; }
  function play(o, ms, go) { requestAnimationFrame(() => o.classList.add('run')); setTimeout(() => go(o), ms); }
  const TASK = { oscm, hbcv, semiotics, cbmd, scsd, sps }, ANIM = { oscm: oscmAnim, hbcv: hbcvAnim, semiotics: semAnim, cbmd: cbmdAnim, scsd: scsdAnim, sps: spsAnim };
  function open(id, href, enterSpa) {
    if (!TASK[id] || $('.dr-modal')) return;
    const F = frame(id);
    TASK[id](F, () => {
      F.close();
      const finish = o => { if (href.startsWith('#')) { enterSpa(); setTimeout(() => { o.classList.add('out'); setTimeout(() => o.remove(), 500); }, 50); } else location.href = href; };
      if (RM()) return finish(document.createElement('div'));
      ANIM[id](finish);
    });
    F.card.focus({ preventScroll: true });
  }
  window.HubDoors = { open };
})();
