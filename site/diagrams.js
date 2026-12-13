/* ==========================================================================
   Role 4: 60fps Animated Canvas Video Engine + Voiceover & Web Audio SFX
   Real continuous motion, smooth cubic-Bezier flows, moving cargo/waves,
   timeline scrubber, scene chapters, and synced SpeechSynthesis narration.
   ========================================================================== */

window.StudyDiagrams = (function () {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const easeOut = (t) => 1 - Math.pow(1 - clamp(t), 3);
  const easeInOut = (t) => {
    const x = clamp(t);
    return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
  };
  const seg = (t, s, e) => easeInOut(clamp((t - s) / Math.max(0.0001, e - s)));

  // ---------------- Web Audio SFX + Web Speech Voiceover ----------------
  const SoundEngine = {
    ctx: null,
    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try { this.ctx = new AC(); } catch (_) {}
    },
    tone(freq, dur = 0.22, gainPeak = 0.055, type = 'sine', delay = 0) {
      if (!this.ctx) return;
      try {
        const c = this.ctx;
        const t = c.currentTime + delay;
        const osc = c.createOscillator();
        const g = c.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, t);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(gainPeak, t + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g);
        g.connect(c.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
      } catch (_) {}
    },
    chime(mood = 'neutral') {
      this.init();
      if (mood === 'good') {
        this.tone(523.25, 0.28, 0.045, 'triangle', 0);
        this.tone(659.25, 0.28, 0.045, 'triangle', 0.08);
        this.tone(783.99, 0.42, 0.05, 'triangle', 0.16);
      } else if (mood === 'warn') {
        this.tone(330, 0.18, 0.05, 'sine', 0);
        this.tone(247, 0.28, 0.05, 'sine', 0.11);
      } else {
        this.tone(440, 0.18, 0.04, 'sine', 0);
        this.tone(587.33, 0.22, 0.035, 'sine', 0.07);
      }
    }
  };

  function pickVoice() {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    const prefs = ['Google UK English', 'Google US English', 'Microsoft Aria', 'Microsoft Jenny', 'Microsoft Ryan', 'Samantha', 'Daniel'];
    for (const p of prefs) {
      const hit = voices.find(v => v.name.includes(p));
      if (hit) return hit;
    }
    return voices.find(v => /^en/i.test(v.lang)) || voices[0] || null;
  }

  function speakText(text, speed, onEnd) {
    if (!window.speechSynthesis || !text) { if (onEnd) onEnd(); return; }
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice();
      if (v) u.voice = v;
      u.rate = clamp(1.02 * speed, 0.7, 1.75);
      u.pitch = 1.0;
      u.onend = () => { if (onEnd) onEnd(); };
      u.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(u);
    } catch (_) {
      if (onEnd) onEnd();
    }
  }

  function cancelSpeech() {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (_) {}
  }

  // ---------------- Theme Token Reader for Crisp Canvas Colors ----------------
  function getPalette() {
    const cs = getComputedStyle(document.documentElement);
    const g = (k, fb) => (cs.getPropertyValue(k) || '').trim() || fb;
    return {
      bg: g('--bg-canvas', '#f8fafd'),
      surface: g('--bg-surface', '#f1f5fa'),
      card: g('--bg-surface-elevated', '#ffffff'),
      ink: g('--ink-primary', '#11141c'),
      ink2: g('--ink-secondary', '#3e4554'),
      muted: g('--ink-muted', '#5c6475'),
      border: g('--border-strong', 'rgba(17,20,28,0.22)'),
      hairline: g('--border-hairline', 'rgba(17,20,28,0.12)'),
      accent: g('--accent-bright', '#3279f9'),
      accentText: g('--accent-primary', '#1a58d2'),
      blue: g('--chart-blue', '#2563eb'),
      green: g('--chart-emerald', '#10b981'),
      amber: g('--chart-amber', '#d97706'),
      rose: g('--chart-rose', '#e11d48'),
      violet: g('--chart-violet', '#7c3aed'),
      grid: g('--chart-grid', 'rgba(17,20,28,0.08)'),
      successBg: g('--feedback-success-bg', '#ebfaf1'),
      errorBg: g('--feedback-error-bg', '#fef1f2'),
      neutralBg: g('--feedback-neutral-bg', '#eef3fc'),
      sans: g('--font-sans', 'system-ui, sans-serif'),
      mono: g('--font-mono', 'monospace')
    };
  }

  // ---------------- Shared Canvas Drawing Primitives ----------------
  function roundRect(ctx, x, y, w, h, r = 12) {
    ctx.beginPath();
    ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
  }

  function drawGridBg(ctx, w, h, P) {
    ctx.fillStyle = P.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = P.grid;
    for (let x = 24; x < w; x += 28) {
      for (let y = 24; y < h; y += 28) {
        ctx.fillRect(x, y, 2, 2);
      }
    }
  }

  function drawNode(ctx, x, y, w, h, title, sub, val, stroke, fill, valCol, P) {
    ctx.save();
    ctx.shadowColor = stroke;
    ctx.shadowBlur = 12;
    roundRect(ctx, x, y, w, h, 14);
    ctx.fillStyle = fill || P.card;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.lineWidth = 2;
    ctx.strokeStyle = stroke;
    ctx.stroke();

    ctx.fillStyle = P.ink;
    ctx.font = `700 14px ${P.sans}`;
    ctx.textAlign = 'center';
    ctx.fillText(title, x + w / 2, y + 27);
    if (sub) {
      ctx.fillStyle = P.ink2;
      ctx.font = `500 12px ${P.mono}`;
      ctx.fillText(sub, x + w / 2, y + 48);
    }
    if (val) {
      ctx.fillStyle = valCol || P.accentText;
      ctx.font = `700 13px ${P.mono}`;
      ctx.fillText(val, x + w / 2, y + (sub ? 70 : 54));
    }
    ctx.restore();
  }

  function drawFlowLine(ctx, x1, y1, x2, y2, cx, cy, col, width, phase, packetCount, P) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.strokeStyle = col;
    ctx.lineWidth = width;
    ctx.globalAlpha = 0.32;
    ctx.stroke();

    ctx.setLineDash([10, 12]);
    ctx.lineDashOffset = -phase * 90;
    ctx.globalAlpha = 0.85;
    ctx.stroke();
    ctx.setLineDash([]);

    for (let k = 0; k < packetCount; k++) {
      const t = (phase + k / packetCount) % 1;
      const omt = 1 - t;
      const px = omt * omt * x1 + 2 * omt * t * cx + t * t * x2;
      const py = omt * omt * y1 + 2 * omt * t * cy + t * t * y2;
      ctx.shadowColor = col;
      ctx.shadowBlur = 10;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(px, py, 5.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawBadge(ctx, cx, cy, text, bg, stroke, textCol, P) {
    ctx.save();
    ctx.font = `700 13px ${P.mono}`;
    const tw = Math.max(150, ctx.measureText(text).width + 32);
    roundRect(ctx, cx - tw / 2, cy - 18, tw, 36, 18);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = stroke;
    ctx.stroke();
    ctx.fillStyle = textCol;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, cx, cy + 1);
    ctx.restore();
  }

  function drawFittedText(ctx, text, x, y, maxW, fontSpec, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = fontSpec;
    ctx.textAlign = 'left';
    let s = String(text || '');
    if (ctx.measureText(s).width > maxW) {
      const m = fontSpec.match(/^(\d+\s+)([\d.]+)px\s+(.+)$/);
      if (m) {
        let px = parseFloat(m[2]);
        while (px > 10.5 && ctx.measureText(s).width > maxW) {
          px -= 0.7;
          ctx.font = `${m[1]}${px.toFixed(1)}px ${m[3]}`;
        }
      }
    }
    ctx.fillText(s, x, y);
    ctx.restore();
  }

  function drawProblemIntro(ctx, w, h, intro, sp, totalT, P) {
    drawGridBg(ctx, w, h, P);
    roundRect(ctx, 38, 22, w - 76, h - 44, 18);
    ctx.fillStyle = P.card;
    ctx.fill();
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = P.accent;
    ctx.stroke();

    drawBadge(ctx, w / 2, 52, 'BEFORE WE SOLVE · MEET THE QUESTION & GIVEN NUMBERS', P.neutralBg, P.accent, P.accentText, P);

    drawFittedText(ctx, intro.heading, 64, 94, w - 128, `700 17px ${P.sans}`, P.ink);

    const lines = intro.lines || [];
    let y = 126;
    lines.forEach((ln, i) => {
      const a = clamp((sp - i * 0.14) / 0.28);
      if (a <= 0.02) return;
      ctx.save();
      ctx.globalAlpha = easeOut(a);
      const slideX = (1 - easeOut(a)) * 18;
      ctx.fillStyle = P.green;
      ctx.beginPath();
      ctx.arc(72 + slideX, y - 4, 4.5, 0, Math.PI * 2);
      ctx.fill();
      drawFittedText(ctx, ln, 86 + slideX, y, w - 156, `500 13.5px ${P.sans}`, P.ink2);
      ctx.restore();
      y += 28;
    });

    const qAlpha = clamp((sp - 0.45) / 0.35);
    if (qAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = easeOut(qAlpha);
      roundRect(ctx, 64, h - 98, w - 128, 56, 12);
      ctx.fillStyle = P.successBg;
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = P.green;
      ctx.stroke();
      ctx.fillStyle = P.green;
      ctx.font = `700 11.5px ${P.mono}`;
      ctx.textAlign = 'left';
      ctx.fillText('QUESTION TO SOLVE', 80, h - 78);
      drawFittedText(ctx, intro.question, 80, h - 56, w - 160, `700 13.5px ${P.sans}`, P.ink);
      ctx.restore();
    }
  }

  // ---------------- 11 Choreographed Animated Video Specs ----------------
  const SPECS = {
    'anim-decoupling': {
      title: 'Cold-Coffee Distribution: Direct Push vs Decoupling Hub',
      intro: {
        label: 'The Question',
        dur: 7.4,
        mood: 'neutral',
        heading: 'Problem Setup: Cold-Coffee Flavors P1 & P2 Across Markets D1 & D2',
        lines: [
          'Factory ships 240 perishable bottles: Price ₹20, Cost ₹15 (₹5 sold / −₹15 spoiled)',
          'Expected forecast: 60 P1 + 60 P2 at Market D1, and 60 P1 + 60 P2 at Market D2',
          'Real swings turn unpredictable: Scenario A (80/40) or Scenario B (100/20)',
          'Option: Rent 1 shared Decoupling Hub in the middle for ₹400/period'
        ],
        question: 'Can paying ₹400 for one central Pull warehouse turn losses into profit?',
        voice: 'First, meet the question we are solving. A cold-coffee factory makes two perishable flavors P1 and P2, earning twenty rupees revenue on fifteen rupees cost. Forecast demand is sixty-sixty per market, but real orders swing randomly. Should it ship blind directly, or pay four hundred rupees for one shared warehouse?',
        caption: 'Question Setup: 240 perishable bottles, 2 markets, random flavor swings vs ₹400 central hub.'
      },
      scenes: [
        {
          label: 'Direct Push',
          dur: 6.5,
          mood: 'neutral',
          voice: 'Picture a cold coffee factory making two new flavors, P1 and P2, for two cities before knowing who wants which. In Direct Push, it ships sixty of each flavor straight to Market D1 and Market D2 blind.',
          caption: 'Factory pushes 60 P1 + 60 P2 per market blind before seeing real demand.'
        },
        {
          label: 'Scenario A (80/40)',
          dur: 6.5,
          mood: 'neutral',
          voice: 'When demand splits eighty-twenty-forty, each store suffers twenty lost sales and twenty expired units, leaving only four hundred rupees profit.',
          caption: 'Mild 80/40 swing burns 20 lost + 20 spoiled units per store → profit shrinks to ₹400.'
        },
        {
          label: 'Scenario B Spike',
          dur: 6.5,
          mood: 'warn',
          voice: 'When volatility widens to one hundred versus twenty, spoilers and missed sales double, flipping total profit to a minus four hundred rupee loss.',
          caption: 'Severe 100/20 spike causes 40 missed + 40 expired units per market → Net Loss = −₹400!'
        },
        {
          label: 'Decoupling Hub',
          dur: 7.5,
          mood: 'good',
          voice: 'By pooling one hundred twenty units of each product in a central decoupling hub, pull shipments react to real orders, yielding plus eight hundred rupees profit even after hub cost!',
          caption: 'Central Decoupling Hub (₹400 rent) converts volatile demand into +₹800 net profit with zero waste!'
        }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const hubAppear = sceneIdx === 3 ? easeOut(sp * 1.4) : 0;
        const phase = totalT * 0.42;

        // Factory
        drawNode(ctx, 34, 140, 152, 94, 'Factory Supply', '120 P1 + 120 P2', sceneIdx === 3 ? 'Push to Hub' : 'Blind Push × 2', P.accent, P.card, P.accentText, P);

        // Decoupling Hub morphing in at Scene 4
        if (hubAppear > 0.01) {
          ctx.save();
          ctx.globalAlpha = hubAppear;
          const hy = lerp(180, 134, hubAppear);
          drawNode(ctx, 315, hy, 196, 108, 'Decoupling Hub', '240 Pooled Units', 'Cost ₹400 · Pull Ready', P.green, P.successBg, P.green, P);
          drawFlowLine(ctx, 188, 187, 313, hy + 54, 250, 187, P.green, 3, phase * 1.3, 3, P);
          drawFlowLine(ctx, 513, hy + 34, 594, 90, 550, 110, P.green, 3, phase * 1.5, 2, P);
          drawFlowLine(ctx, 513, hy + 76, 594, 286, 550, 260, P.green, 3, phase * 1.5, 2, P);
          ctx.restore();
        }

        if (hubAppear < 0.99) {
          ctx.save();
          ctx.globalAlpha = 1 - hubAppear;
          const lCol = sceneIdx === 0 ? P.blue : P.rose;
          drawFlowLine(ctx, 188, 166, 594, 90, 390, 96, lCol, 2.5, phase, 2, P);
          drawFlowLine(ctx, 188, 208, 594, 286, 390, 276, lCol, 2.5, phase + 0.35, 2, P);
          ctx.restore();
        }

        // Rolling profit readout
        const targetP = sceneIdx === 0 ? 1200 : sceneIdx === 1 ? 400 : sceneIdx === 2 ? -400 : 800;
        const prevP = sceneIdx === 0 ? 1200 : sceneIdx === 1 ? 1200 : sceneIdx === 2 ? 400 : -400;
        const curProfit = Math.round(lerp(prevP, targetP, easeInOut(sp * 1.2)));
        const badgeText = sceneIdx === 0
          ? 'Expected Profit: +₹1,200 (if flat)'
          : `Net System Profit: ${curProfit >= 0 ? '+₹' + curProfit : '−₹' + Math.abs(curProfit)}`;
        drawBadge(ctx, 412, sceneIdx === 3 ? 52 : 187, badgeText,
          curProfit < 0 ? P.errorBg : sceneIdx === 3 ? P.successBg : P.neutralBg,
          curProfit < 0 ? P.rose : sceneIdx === 3 ? P.green : P.accent,
          curProfit < 0 ? P.rose : sceneIdx === 3 ? P.green : P.accentText, P);

        // Markets D1 & D2
        const d1Sub = sceneIdx === 0 ? 'Need: 60 / 60' : sceneIdx === 1 ? 'Need: 80 / 40' : 'Need: 100 P1 / 20 P2';
        const d1Val = sceneIdx === 0 ? 'Served 60/60' : sceneIdx === 1 ? 'Profit: +₹200' : sceneIdx === 2 ? 'Loss: −₹200' : 'Pulled: +₹600';
        const d2Sub = sceneIdx === 0 ? 'Need: 60 / 60' : sceneIdx === 1 ? 'Need: 40 / 80' : 'Need: 20 P1 / 100 P2';
        const d2Val = sceneIdx === 0 ? '0 Waste' : sceneIdx === 1 ? '40 Spoiled/Lost' : sceneIdx === 2 ? '80 Spoiled/Lost' : 'Pulled: +₹600';
        const mCol = sceneIdx === 3 ? P.green : sceneIdx === 0 ? P.blue : P.rose;

        drawNode(ctx, 598, 42, 206, 94, 'Market D1', d1Sub, d1Val, mCol, P.card, mCol, P);
        drawNode(ctx, 598, 240, 206, 94, 'Market D2', d2Sub, d2Val, mCol, P.card, mCol, P);
      }
    },

    'anim-bullwhip': {
      title: 'Bullwhip Effect Amplification & POS Remedy (Lee et al., 1997)',
      intro: {
        label: 'The Question',
        dur: 7.2,
        mood: 'neutral',
        heading: 'Problem Setup: 4-Stage Retail Supply Chain Ordering Game',
        lines: [
          'At the store checkout, customer buying stays calm around 100 units/week (±5%)',
          'Retailer orders from Wholesaler, and Wholesaler orders from Factory weekly',
          'No stage shares live checkout numbers—each reacts only to orders below it',
          'Trade promotions + batching + rationing distort signals upward'
        ],
        question: 'Why does ±5% shopper demand become ±70% factory chaos—and how do we stop it?',
        voice: 'Before looking at curves, meet the supply chain setup. Store shoppers buy a steady one hundred bottles every week, varying just five percent. Yet by the time orders reach the factory, factories see huge seventy-percent swings. Let us watch why this game of telephone breaks—and how live point-of-sale data fixes it.',
        caption: 'Question Setup: Steady ±5% retail demand vs 4 disconnected ordering tiers.'
      },
      scenes: [
        { label: 'Retail POS', dur: 6.4, mood: 'neutral', voice: 'Think of one supply chain like a game of telephone from store shelf back to factory. At the checkout counter, shopper demand stays calm, varying only plus or minus five percent.', caption: 'Consumer demand stays smooth around 100 units/week (±5% ripple).' },
        { label: 'Order Batching', dur: 6.2, mood: 'neutral', voice: 'Weekly order batching and local forecast updates stretch those gentle ripples into twenty-five percent swings upstream.', caption: 'Batching and rolling forecasts magnify variance at Retailer and Wholesaler.' },
        { label: 'Factory Whiplash', dur: 6.5, mood: 'warn', voice: 'Add trade promotions and shortage gaming, and factory orders whip violently by plus or minus seventy percent!', caption: 'Shortage gaming + promotions drive huge ±70% upstream order whips.' },
        { label: 'POS + EDLP Cure', dur: 7.0, mood: 'good', voice: 'Sharing live point-of-sale data alongside Everyday Low Pricing collapses upstream whiplash right back near consumer demand.', caption: 'Shared POS telemetry + EDLP flattens factory volatility back down to ±12%.' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const ampsFrom = sceneIdx === 0 ? [8, 8, 8, 8] : sceneIdx === 1 ? [8, 8, 8, 8] : sceneIdx === 2 ? [8, 22, 34, 38] : [8, 26, 48, 70];
        const ampsTo = sceneIdx === 0 ? [8, 9, 10, 10] : sceneIdx === 1 ? [8, 22, 34, 38] : sceneIdx === 2 ? [8, 26, 48, 70] : [8, 10, 12, 14];
        const names = ['1. Retail POS', '2. Retailer Orders', '3. Wholesaler', '4. Factory'];
        const cols = [P.green, P.blue, P.amber, sceneIdx === 3 ? P.green : P.rose];
        const activeProg = easeInOut(sp * 1.15);

        names.forEach((nm, i) => {
          const x = 32 + i * 198;
          const cw = 180;
          const cy = 186;
          const amp = lerp(ampsFrom[i], ampsTo[i], activeProg);
          const col = cols[i];

          roundRect(ctx, x, 56, cw, 250, 16);
          ctx.fillStyle = P.card;
          ctx.fill();
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = i <= sceneIdx ? col : P.hairline;
          ctx.stroke();

          ctx.fillStyle = P.ink;
          ctx.font = `700 13px ${P.sans}`;
          ctx.textAlign = 'center';
          ctx.fillText(nm, x + cw / 2, 84);

          // Center axis
          ctx.beginPath();
          ctx.moveTo(x + 16, cy);
          ctx.lineTo(x + cw - 16, cy);
          ctx.strokeStyle = P.grid;
          ctx.lineWidth = 1;
          ctx.stroke();

          // Live animated sine wave
          ctx.beginPath();
          for (let px = 0; px <= cw - 32; px += 3) {
            const norm = px / (cw - 32);
            const wy = cy + Math.sin(norm * Math.PI * 3.5 - totalT * 4.2 + i * 0.9) * amp * Math.sin(norm * Math.PI * 0.9 + 0.15);
            if (px === 0) ctx.moveTo(x + 16 + px, wy);
            else ctx.lineTo(x + 16 + px, wy);
          }
          ctx.save();
          ctx.shadowColor = col;
          ctx.shadowBlur = 10;
          ctx.strokeStyle = col;
          ctx.lineWidth = 3;
          ctx.stroke();
          ctx.restore();

          ctx.fillStyle = col;
          ctx.font = `700 13px ${P.mono}`;
          ctx.fillText(`Swing ±${Math.round(amp * 1.0)}%`, x + cw / 2, 286);

          if (i < 3) {
            drawFlowLine(ctx, x + cw + 2, 186, x + cw + 16, 186, x + cw + 9, 174, cols[i + 1], 2.5, totalT * 0.8, 1, P);
          }
        });

        drawBadge(ctx, w / 2, 338,
          sceneIdx === 3 ? 'EDLP + Shared POS cuts safety buffer waste across all tiers' : 'Small retail bumps compound into severe upstream volatility',
          sceneIdx === 3 ? P.successBg : P.neutralBg, sceneIdx === 3 ? P.green : P.accent, sceneIdx === 3 ? P.green : P.accentText, P);
      }
    },

    'anim-forecasting': {
      title: 'Exponential Smoothing Race (α = 0.2 vs α = 0.7)',
      intro: {
        label: 'The Question',
        dur: 7.2,
        mood: 'neutral',
        heading: 'Problem Setup: Weekly Demand Jumps +40 Overnight at Week 4',
        lines: [
          'Formula: New Forecast = Old Forecast + α × (Last Actual − Last Forecast)',
          'Weeks 1 to 3 sit quietly near 100 units/week (Actuals: 100, 102, 98)',
          'In Week 4, real neighborhood demand leaps +40 units/week (140, 142, 138)',
          'We test conservative α = 0.2 (20% weight) against aggressive α = 0.7 (70%)'
        ],
        question: 'Which smoothing factor α reacts faster to a shift without panicking at noise?',
        voice: 'Meet the forecasting problem before comparing lines. Sales sit calmly near one hundred units for three weeks, then permanently jump by forty units in week four. We start both forecasts at one hundred and pit cautious alpha zero point two against fast alpha zero point seven.',
        caption: 'Question Setup: Sales ~100 for 3 wks → +40 shift at t=4; testing α = 0.2 vs α = 0.7.'
      },
      scenes: [
        { label: 'Quiet Periods', dur: 6.2, mood: 'neutral', voice: 'Imagine trying to guess next week sales so you neither starve shelves nor waste stock. During quiet weeks near one hundred units, both low alpha zero point two and high alpha zero point seven track steadily.', caption: 'Steady baseline (t = 1..3): both smoothing factors track ~100 calmly.' },
        { label: 'Demand Jump +40', dur: 6.2, mood: 'warn', voice: 'Suddenly actual demand leaps to one hundred forty at period four, creating an immediate forty-unit forecast miss.', caption: 'Period 4 step jump (+40): error e = A − F sparks corrective adjustment.' },
        { label: 'α = 0.7 Sprints', dur: 6.8, mood: 'good', voice: 'High alpha zero point seven closes seventy percent of the gap right away, tracking the new level rapidly.', caption: 'High α = 0.7 leaps 70% toward the step change with minimal lag.' },
        { label: 'Lag vs Noise', dur: 6.5, mood: 'neutral', voice: 'Notice low alpha zero point two lags well behind a structural jump, yet protects against single-week random noise.', caption: 'Exam rule: Low α filters noise; High α adapts quickly to trend/level shifts.' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        roundRect(ctx, 44, 34, w - 88, h - 72, 18);
        ctx.fillStyle = P.card;
        ctx.fill();
        ctx.strokeStyle = P.hairline;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        const actual = [100, 102, 98, 140, 142, 138];
        const fLow = [100, 100, 100.4, 99.9, 107.9, 114.7];
        const fHigh = [100, 100, 101.4, 99.0, 127.7, 137.7];

        const maxPt = sceneIdx === 0 ? lerp(0.4, 2, seg(sp, 0, 0.9))
          : sceneIdx === 1 ? lerp(2, 3.2, seg(sp, 0, 0.85))
          : sceneIdx === 2 ? lerp(3.2, 4.4, seg(sp, 0, 0.9))
          : lerp(4.4, 5.0, seg(sp, 0, 0.8));

        const gx = (i) => 110 + i * 118;
        const gy = (v) => 295 - (v - 85) * 3.1;

        // Axes
        ctx.strokeStyle = P.border;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(88, 70); ctx.lineTo(88, 295); ctx.lineTo(750, 295);
        ctx.stroke();

        for (let i = 0; i < 6; i++) {
          ctx.fillStyle = P.muted;
          ctx.font = `600 12px ${P.mono}`;
          ctx.textAlign = 'center';
          ctx.fillText(`t=${i + 1}`, gx(i), 316);
        }

        function drawSeries(arr, col, width, dash = []) {
          ctx.save();
          ctx.beginPath();
          const whole = Math.floor(maxPt);
          const frac = maxPt - whole;
          for (let i = 0; i <= Math.min(5, whole); i++) {
            const x = gx(i), y = gy(arr[i]);
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          if (whole < 5 && frac > 0) {
            const x = lerp(gx(whole), gx(whole + 1), frac);
            const y = lerp(gy(arr[whole]), gy(arr[whole + 1]), frac);
            ctx.lineTo(x, y);
          }
          ctx.strokeStyle = col;
          ctx.lineWidth = width;
          ctx.setLineDash(dash);
          ctx.shadowColor = col;
          ctx.shadowBlur = 8;
          ctx.stroke();
          ctx.restore();
        }

        drawSeries(actual, P.ink, 3.2);
        drawSeries(fLow, P.blue, 2.8, [7, 5]);
        if (sceneIdx >= 2) drawSeries(fHigh, P.green, 3.2);

        for (let i = 0; i <= Math.min(5, Math.floor(maxPt + 0.05)); i++) {
          ctx.fillStyle = P.ink;
          ctx.beginPath();
          ctx.arc(gx(i), gy(actual[i]), 5.2, 0, Math.PI * 2);
          ctx.fill();
        }

        // Error callout at t=4
        if (maxPt >= 3) {
          ctx.fillStyle = P.rose;
          ctx.font = `700 12px ${P.mono}`;
          ctx.textAlign = 'left';
          ctx.fillText('Step +40', gx(3) + 10, gy(140) + 4);
        }

        // Legend box
        ctx.textAlign = 'left';
        ctx.font = `700 12.5px ${P.sans}`;
        ctx.fillStyle = P.ink; ctx.fillText('● Actual Demand', 565, 68);
        ctx.fillStyle = P.blue; ctx.fillText('-- α = 0.2 (Smooth / Lag)', 565, 90);
        ctx.fillStyle = P.green; ctx.fillText('— α = 0.7 (Fast React)', 565, 112);
      }
    },

    'anim-aggplan': {
      title: 'Home-Appliance Aggregate Planning (Chase vs Level Strategies)',
      intro: {
        label: 'The Question',
        dur: 7.8,
        mood: 'neutral',
        heading: 'Problem Setup: Home-Appliance Plant (July – September Workforce Plan)',
        lines: [
          'Demand Forecast: July = 200 units  |  August = 260 Peak  |  September = 180 units',
          'Starting staff = 9 workers (0 opening stock); Each worker makes 20 units/month',
          'Exact workers needed monthly: July = 10  |  August = 13  |  September = 9',
          'Cost Rates: Hiring = ₹2,800/worker  |  Layoff = ₹2,200/worker  |  Hold = ₹90/unit/mo'
        ],
        question: 'Compare (a) Chase (9→10→13→9), (b) Level 11 workers, and (c) Level 12 workers!',
        voice: 'First, understand the full problem before any numbers move. A home-appliance plant begins July with nine workers and zero stock; each worker builds twenty units monthly. Forecast demand is two hundred in July, peaks at two hundred sixty in August, then dips to one hundred eighty. Hiring costs twenty-eight hundred, layoffs cost twenty-two hundred, and monthly storage costs ninety rupees per unit. Let us test Chase against steady eleven and twelve-worker Level plans.',
        caption: 'Question Setup: 9 staff (20/mo) facing 200→260→180 demand; Hire ₹2.8k, Layoff ₹2.2k, Hold ₹90.'
      },
      scenes: [
        { label: 'Monthly Demand', dur: 6.0, mood: 'neutral', voice: 'On the chart, demand starts at two hundred in July, jumps to two hundred sixty in August, and settles back to one hundred eighty in September.', caption: 'Forecast bars: July 200 → August 260 Peak → September 180.' },
        { label: 'Chase (₹20,000)', dur: 6.4, mood: 'neutral', voice: 'Under Chase, you adjust staffing monthly from nine to ten, thirteen, then nine—paying four hires and four layoffs totaling twenty thousand rupees with zero warehouse stock.', caption: 'Chase matches demand every month (4 hires + 4 layoffs = ₹20,000, zero inventory).' },
        { label: 'Level 11 Trap', dur: 6.8, mood: 'warn', voice: 'Careful with Level eleven workers making two hundred twenty monthly! July builds twenty spare units, so August delivers only two hundred forty—falling twenty units short!', caption: 'TRAP: 11 steady workers hits a −20 SHORTAGE in August despite ₹9,200 spend!' },
        { label: 'Level 12 vs Chase', dur: 7.0, mood: 'good', voice: 'Stepping up to twelve steady workers makes two hundred forty monthly: hiring three costs eight thousand four hundred, plus one hundred forty unit-months held equals twenty-one thousand—meaning Chase wins at twenty thousand rupees!', caption: '12 Level workers holds 40+20+80 = 140 units → ₹21,000 total. Chase wins at ₹20,000!' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const dem = [200, 260, 180];
        const prevP = sceneIdx === 0 ? [0, 0, 0] : sceneIdx <= 2 ? [200, 260, 180] : [220, 220, 220];
        const toP = sceneIdx === 0 ? [0, 0, 0] : sceneIdx === 1 ? [200, 260, 180] : sceneIdx === 2 ? [220, 220, 220] : [240, 240, 240];
        const prevInv = sceneIdx <= 1 ? [0, 0, 0] : sceneIdx === 2 ? [0, 0, 0] : [20, -20, 20];
        const toInv = sceneIdx <= 1 ? [0, 0, 0] : sceneIdx === 2 ? [20, -20, 20] : [40, 20, 80];
        const pAnim = easeInOut(sp * 1.15);
        const months = ['July', 'August (Peak)', 'September'];

        months.forEach((m, i) => {
          const x = 92 + i * 238;
          const base = 262;
          const dh = dem[i] * 0.68 * (sceneIdx === 0 ? easeOut(sp * 1.4) : 1);
          const curP = lerp(prevP[i], toP[i], pAnim);
          const ph = curP * 0.68;
          const curInv = Math.round(lerp(prevInv[i], toInv[i], pAnim));

          // Demand Bar
          roundRect(ctx, x, base - dh, 54, dh, 8);
          ctx.fillStyle = P.blue;
          ctx.fill();
          ctx.fillStyle = P.ink;
          ctx.font = `700 12px ${P.mono}`;
          ctx.textAlign = 'center';
          ctx.fillText(Math.round(dem[i]), x + 27, base - dh - 8);

          // Production Bar
          if (sceneIdx >= 1) {
            roundRect(ctx, x + 64, base - ph, 54, ph, 8);
            ctx.fillStyle = curInv < 0 ? P.rose : P.green;
            ctx.fill();
            ctx.fillStyle = curInv < 0 ? P.rose : P.green;
            ctx.fillText(Math.round(curP), x + 91, base - ph - 8);
          }

          ctx.fillStyle = P.ink;
          ctx.font = `700 14px ${P.sans}`;
          ctx.fillText(m, x + 59, 290);

          const invText = curInv < 0 ? `Inv: ${curInv} SHORT!` : `End Inv: +${curInv}`;
          ctx.fillStyle = curInv < 0 ? P.rose : P.ink2;
          ctx.font = `700 12.5px ${P.mono}`;
          ctx.fillText(invText, x + 59, 314);
        });

        drawBadge(ctx, w / 2, 36,
          sceneIdx === 0 ? '■ Demand Profile' : sceneIdx === 1 ? 'Chase Plan: 10→13→9 Workers · Cost = ₹20,000'
          : sceneIdx === 2 ? 'Level 11 Workers (220/mo) → August Stockout!' : 'Level 12 = ₹21,000 total → Chase Wins at ₹20,000!',
          sceneIdx === 2 ? P.errorBg : sceneIdx === 3 ? P.successBg : P.neutralBg,
          sceneIdx === 2 ? P.rose : sceneIdx === 3 ? P.green : P.accent,
          sceneIdx === 2 ? P.rose : sceneIdx === 3 ? P.green : P.accentText, P);
      }
    },

    'anim-eoq': {
      title: 'EOQ Sawtooth Stock Cycle & Cost Cross-Over',
      intro: {
        label: 'The Question',
        dur: 7.2,
        mood: 'neutral',
        heading: 'Problem Setup: Balancing Fixed Ordering Cost (S) vs Carrying Cost (H)',
        lines: [
          'Every time an order arrives, stock jumps up to Q units and sells down steadily to 0',
          'Ordering tiny lots often lowers storage space, but triggers constant PO fees (D/Q × S)',
          'Ordering huge batches rarely cuts PO fees, but bloats shelf & capital cost (Q/2 × H)',
          'Inputs needed: Annual Demand D, Fixed Cost/Order S, Unit Holding Cost H = i × C'
        ],
        question: 'What exact lot size Q* balances both curves at the lowest possible annual cost?',
        voice: 'Before seeing the curves cross, understand the question EOQ solves. Whenever a warehouse buys steady inventory, small frequent orders multiply delivery paperwork, while giant orders freeze cash on dusty shelves. Let us find the exact order size Q star where both annual costs meet at a minimum.',
        caption: 'Question Setup: Steady demand sawtooth trade-off between Ordering Cost and Holding Cost.'
      },
      scenes: [
        { label: 'Sawtooth Cycle', dur: 6.8, mood: 'neutral', voice: 'Think of filling your pantry: buy giant packs rarely to save delivery trips, or buy small packs daily to save shelf space. Here each order tops stock to Q and steady demand drains it cleanly to zero.', caption: 'Live sawtooth cycle: Q arrives cleanly at zero → average cycle stock = Q / 2.' },
        { label: 'OC vs HC Curve', dur: 6.5, mood: 'neutral', voice: 'Too-small orders send ordering costs sky-high, while oversized orders bloat carrying costs linearly.', caption: 'Ordering Cost (D·S/Q) drops with Q while Holding Cost (Q·H/2) climbs steadily.' },
        { label: 'Minimum at Q*', dur: 7.0, mood: 'good', voice: 'Exact economic order quantity occurs right where the two cost curves intersect, locking in the lowest total annual cost.', caption: 'Optimal lot Q* sits precisely where Annual Ordering Cost equals Holding Cost!' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        // Left: Sawtooth animated live
        roundRect(ctx, 28, 30, 365, 305, 16);
        ctx.fillStyle = P.card; ctx.fill(); ctx.strokeStyle = P.hairline; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = P.ink; ctx.font = `700 14px ${P.sans}`; ctx.textAlign = 'left';
        ctx.fillText('Cycle Inventory Sawtooth (Avg = Q / 2)', 48, 62);

        const sawX0 = 56, sawW = 305, topY = 104, botY = 278;
        const avgY = (topY + botY) / 2;
        ctx.strokeStyle = P.green; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(sawX0, avgY); ctx.lineTo(sawX0 + sawW, avgY); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = P.green; ctx.font = `700 12px ${P.mono}`;
        ctx.fillText('Avg = Q/2', sawX0 + sawW - 72, avgY - 10);

        // Moving sawtooth scroll
        const period = sawW / 3;
        const shift = (totalT * 42) % period;
        ctx.save();
        ctx.beginPath(); ctx.rect(sawX0, topY - 12, sawW, botY - topY + 24); ctx.clip();
        ctx.beginPath();
        for (let k = -1; k <= 4; k++) {
          const sx = sawX0 + k * period - shift;
          if (k === -1) ctx.moveTo(sx, topY);
          else ctx.lineTo(sx, topY);
          ctx.lineTo(sx + period, botY);
          ctx.lineTo(sx + period, topY);
        }
        ctx.strokeStyle = P.blue; ctx.lineWidth = 2.8; ctx.stroke();
        ctx.restore();

        // Axes L
        ctx.strokeStyle = P.border; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(sawX0, topY - 14); ctx.lineTo(sawX0, botY); ctx.lineTo(sawX0 + sawW, botY); ctx.stroke();

        // Right: Animated Cost Crossover
        roundRect(ctx, 412, 30, 400, 305, 16);
        ctx.fillStyle = P.card; ctx.fill(); ctx.strokeStyle = P.hairline; ctx.stroke();
        ctx.fillStyle = P.ink; ctx.font = `700 14px ${P.sans}`;
        ctx.fillText('Annual Cost Trade-Off (OC = HC at Q*)', 432, 62);

        const cX0 = 445, cY0 = 96, cW = 330, cH = 190;
        ctx.strokeStyle = P.border; ctx.beginPath(); ctx.moveTo(cX0, cY0); ctx.lineTo(cX0, cY0 + cH); ctx.lineTo(cX0 + cW, cY0 + cH); ctx.stroke();

        const sweep = sceneIdx === 0 ? 0.25 : sceneIdx === 1 ? lerp(0.25, 1, easeInOut(sp)) : 1;
        const drawCurve = (fn, col, dash = []) => {
          ctx.save(); ctx.beginPath();
          const steps = 40;
          for (let i = 1; i <= Math.max(1, Math.floor(steps * sweep)); i++) {
            const u = i / steps;
            const px = cX0 + u * cW;
            const py = cY0 + cH - fn(u) * cH;
            if (i === 1) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.setLineDash(dash); ctx.stroke(); ctx.restore();
        };

        drawCurve((u) => Math.min(0.95, 0.14 / Math.max(0.14, u)), P.amber); // Ordering Cost
        drawCurve((u) => u * 0.85, P.blue); // Holding Cost
        if (sceneIdx >= 1) drawCurve((u) => Math.min(0.98, 0.14 / Math.max(0.15, u) + u * 0.85 - 0.12), P.ink, [5, 4]);

        if (sceneIdx === 2) {
          const uStar = 0.405;
          const qx = cX0 + uStar * cW;
          const qy = cY0 + cH - (uStar * 0.85) * cH;
          const pulse = 7 + Math.sin(totalT * 6) * 2.5;
          ctx.save();
          ctx.strokeStyle = P.green; ctx.setLineDash([4, 3]);
          ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(qx, cY0 + cH); ctx.stroke();
          ctx.shadowColor = P.green; ctx.shadowBlur = 14;
          ctx.fillStyle = P.green; ctx.beginPath(); ctx.arc(qx, qy, pulse, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = P.green; ctx.font = `700 13px ${P.mono}`;
          ctx.fillText('Q* (Min Total Cost)', qx + 12, qy - 6);
          ctx.restore();
        }
      }
    },

    'anim-riskpool': {
      title: 'Safety Stock Bell Curve & √n Risk Pooling',
      intro: {
        label: 'The Question',
        dur: 7.4,
        mood: 'neutral',
        heading: 'Problem Setup: 4 Regional Warehouses vs 1 Central Hub (95% Service)',
        lines: [
          'Each of 4 regional warehouses faces uncertain weekly demand (σ = 250 units/week)',
          'Supplier replenishment lead time L = 3 weeks; Target Cycle Service = 95% (z = 1.645)',
          'Formula per site: Safety Stock = z × σ × √L = 1.645 × 250 × √3 ≈ 712 units/site',
          'Alternative: Consolidate all 4 regional buffers into 1 Central National Warehouse'
        ],
        question: 'If regional demands vary independently, how much safety stock vanishes when pooled?',
        voice: 'Let us set up the warehouse pooling question first. An online brand runs four separate regional hubs, each facing weekly uncertainty of two hundred fifty units across a three-week delivery lag. To stay ninety-five percent stocked, each warehouse needs seven hundred twelve buffer units. What happens when we combine all four into one central hub?',
        caption: 'Question Setup: 4 hubs × 712 SS units (σ=250, L=3, z=1.645) vs 1 Pooled Hub.'
      },
      scenes: [
        { label: '4 Isolated Hubs', dur: 6.6, mood: 'neutral', voice: 'Imagine four neighborhood bakeries each keeping spare emergency flour for a busy weekend. Alone, each hub holds seven hundred twelve buffer units to guarantee ninety-five percent service.', caption: 'Each regional hub buffers independently: σ = 250/wk over 3 weeks.' },
        { label: '2,849 Total Buffer', dur: 6.0, mood: 'warn', voice: 'Stacking four isolated buffers creates two thousand eight hundred forty-nine total units of safety stock.', caption: 'Linear decentralized sum: 4 × 712 = 2,849 buffer units locked in stock.' },
        { label: 'Square-Root Pooling', dur: 7.2, mood: 'good', voice: 'Because independent variances add while standard deviations scale by the square root of four, pooling cuts total safety stock by fifty percent to one thousand four hundred twenty-five!', caption: 'Centralization divides total SS by √4 = 2 → saves 50% (drops 2,849 → 1,425)!' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const mergeT = sceneIdx === 2 ? easeInOut(sp * 1.15) : 0;

        // Left: Normal Curve + Animated ROP fill
        roundRect(ctx, 28, 34, 355, 290, 16);
        ctx.fillStyle = P.card; ctx.fill(); ctx.strokeStyle = P.hairline; ctx.lineWidth = 1.5; ctx.stroke();
        ctx.fillStyle = P.ink; ctx.font = `700 14px ${P.sans}`; ctx.textAlign = 'left';
        ctx.fillText('Lead-Time Demand Bell Curve', 48, 66);

        const bx = 205, by = 248, bw = 120;
        ctx.beginPath();
        ctx.moveTo(bx - bw, by);
        for (let dx = -bw; dx <= bw; dx += 4) {
          const z = dx / 36;
          const y = by - Math.exp(-0.5 * z * z) * 135;
          ctx.lineTo(bx + dx, y);
        }
        ctx.lineTo(bx + bw, by); ctx.closePath();
        ctx.fillStyle = P.neutralBg; ctx.fill();
        ctx.strokeStyle = P.blue; ctx.lineWidth = 2.6; ctx.stroke();

        // Sweeping ROP line
        const ropX = bx + lerp(44, 62, sceneIdx === 2 ? 0 : Math.sin(totalT * 2) * 0.5 + 0.5);
        ctx.strokeStyle = P.green; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(ropX, by); ctx.lineTo(ropX, by - 90); ctx.stroke();
        ctx.fillStyle = P.muted; ctx.font = `600 12px ${P.mono}`; ctx.textAlign = 'center';
        ctx.fillText('μ_L', bx, 272);
        ctx.fillStyle = P.green; ctx.fillText('ROP = μ_L + SS', ropX + 18, 272);

        // Right: 4 regional bars visually merging and shrinking by 50%!
        roundRect(ctx, 405, 34, 405, 290, 16);
        ctx.fillStyle = P.card; ctx.fill(); ctx.strokeStyle = P.hairline; ctx.stroke();
        ctx.fillStyle = P.ink; ctx.font = `700 14px ${P.sans}`; ctx.textAlign = 'left';
        ctx.fillText('4 Warehouses → 1 Central Pool (÷ √4)', 426, 66);

        const unitTotal = Math.round(lerp(2849, 1425, mergeT));
        for (let k = 0; k < 4; k++) {
          const yStart = 96 + k * 46;
          const yEnd = 165;
          const cy = lerp(yStart, yEnd, mergeT);
          const barW = lerp(74, 152, mergeT);
          const xStart = 434 + k * 84;
          const cx = lerp(xStart, 445, mergeT);
          ctx.save();
          ctx.globalAlpha = mergeT > 0.85 && k > 0 ? 1 - (mergeT - 0.85) * 6 : 1;
          roundRect(ctx, cx, cy, barW, 34, 8);
          ctx.fillStyle = mergeT > 0.5 ? P.green : P.amber;
          ctx.fill();
          ctx.fillStyle = '#fff';
          ctx.font = `700 11.5px ${P.mono}`;
          ctx.textAlign = 'center';
          ctx.fillText(mergeT > 0.7 && k === 0 ? `Central: ${unitTotal}` : `WH${k + 1}: 712`, cx + barW / 2, cy + 21);
          ctx.restore();
        }
        drawBadge(ctx, 608, 286, `Total Safety Stock: ${unitTotal.toLocaleString()} units`,
          mergeT > 0.5 ? P.successBg : P.neutralBg, mergeT > 0.5 ? P.green : P.amber, mergeT > 0.5 ? P.green : P.amber, P);
      }
    },

    'anim-transport': {
      title: 'Sea vs Air Pipeline Stock & Cross-Dock Hub O',
      intro: {
        label: 'The Question',
        dur: 7.4,
        mood: 'neutral',
        heading: 'Problem Setup: Mode Speed (Sea vs Air) & 3-Plant Cross-Dock Hub O',
        lines: [
          'Part A (Mode): Ex-Works buyers own inventory on the move—4-wk Sea (Q=400) vs 1-wk Air (Q=100)',
          'Part B (Network): Plants A, B, C supply 100 units/wk each to Markets X, Y, Z (300/truck)',
          'Transport = ₹2/km | Goods = ₹200/unit (20% holding = ₹40/yr) | Hub O rent = ₹12,000/yr',
          'Compare Direct point-to-point (3,744 km/cycle) vs Cross-Docking weekly via Hub O'
        ],
        question: 'When does paying extra for Air freight or Hub O rent actually cut TOTAL supply cost?',
        voice: 'Let us frame the two logistics problems shown here. First, when you buy goods at the factory gate, every week spent sitting on a slow ocean ship ties up your capital. Second, three factories supplying three cities either run nine separate routes every three weeks or pool weekly loads through central Cross-Dock Hub O.',
        caption: 'Question Setup: Ex-Works pipeline stock trade-off + 3×3 Cross-Docking network design.'
      },
      scenes: [
        { label: '4-Wk Sea Pipeline', dur: 6.8, mood: 'warn', voice: 'Every week a shipment sits at sea is money frozen inside moving boxes. Under slow four-week sea freight, you hold six hundred units in transit and cycle inventory before it ever sells.', caption: 'Slow 4-wk Sea freight drags 400 in-transit + 200 cycle units = 600 avg stock.' },
        { label: '1-Wk Air Speed', dur: 6.5, mood: 'good', voice: 'Switching to one-week air cuts pipeline and safety stock by seventy-five percent, flipping total cost in favor of air for High and Medium gear!', caption: '1-wk Air slashes avg stock 600 → 150 and beats Sea on High & Medium value!' },
        { label: 'Cross-Dock Hub O', dur: 7.2, mood: 'good', voice: 'And for regional networks, routing three plants through Cross-Dock Hub O drops weekly travel from three thousand seven hundred forty-four down to one thousand two hundred ninety-six kilometers!', caption: 'Studio Session 3: Hub O consolidates loads → wins at ₹164,784/yr total.' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        if (sceneIdx < 2) {
          // Moving Ship vs Jet comparison
          const lanes = [
            { y: 54, label: 'SEA FREIGHT (L = 4 wks · Q = 400)', stock: '600 Avg Units + 120 SS', col: P.amber, spd: 0.14, badge: 'Cargo Ship' },
            { y: 204, label: 'AIR FREIGHT (L = 1 wk · Q = 100)', stock: '150 Avg Units (−75% Stock!)', col: P.green, spd: 0.48, badge: 'Air Cargo' }
          ];
          lanes.forEach((ln, idx) => {
            roundRect(ctx, 36, ln.y, 768, 126, 16);
            ctx.fillStyle = P.card; ctx.fill();
            ctx.lineWidth = idx === sceneIdx ? 2.5 : 1.4;
            ctx.strokeStyle = idx === sceneIdx ? ln.col : P.hairline; ctx.stroke();

            ctx.fillStyle = P.ink; ctx.font = `700 14px ${P.sans}`; ctx.textAlign = 'left';
            ctx.fillText(ln.label, 58, ln.y + 30);
            ctx.fillStyle = ln.col; ctx.font = `700 13px ${P.mono}`; ctx.textAlign = 'right';
            ctx.fillText(ln.stock, 780, ln.y + 30);

            // Moving carrier across track
            const trX0 = 60, trX1 = 740;
            ctx.strokeStyle = P.grid; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(trX0, ln.y + 82); ctx.lineTo(trX1, ln.y + 82); ctx.stroke();
            const px = lerp(trX0, trX1 - 96, (totalT * ln.spd) % 1);
            roundRect(ctx, px, ln.y + 64, 96, 34, 10);
            ctx.fillStyle = ln.col; ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = `700 11.5px ${P.mono}`; ctx.textAlign = 'center';
            ctx.fillText(ln.badge, px + 48, ln.y + 85);
          });
        } else {
          // Cross-Dock Hub O animation
          const plants = [[85, 74, 'Plant P1'], [85, 190, 'Plant P2'], [85, 306, 'Plant P3']];
          const stores = [[735, 74, 'Store R1'], [735, 190, 'Store R2'], [735, 306, 'Store R3']];
          const hx = 410, hy = 190;
          plants.forEach(([px, py, lb]) => {
            drawFlowLine(ctx, px + 50, py, hx - 60, hy, 250, py, P.green, 2.5, totalT * 0.6, 2, P);
            drawNode(ctx, px - 55, py - 28, 110, 56, lb, 'Inbound', '', P.blue, P.card, P.blue, P);
          });
          stores.forEach(([sx, sy, lb]) => {
            drawFlowLine(ctx, hx + 60, hy, sx - 55, sy, 570, sy, P.green, 2.5, totalT * 0.6 + 0.3, 2, P);
            drawNode(ctx, sx - 55, sy - 28, 110, 56, lb, 'Consolidated', '', P.green, P.card, P.green, P);
          });
          drawNode(ctx, hx - 74, hy - 54, 148, 108, 'Hub O', '1,296 km/wk', '₹164,784/yr WIN', P.green, P.successBg, P.green, P);
        }
      }
    },

    'anim-pert': {
      title: 'PERT Forward-Backward Pass & Normal Tail Probabilities',
      intro: {
        label: 'The Question',
        dur: 7.6,
        mood: 'neutral',
        heading: 'Problem Setup: 8-Task Installation Project (Optimistic, Likely, Pessimistic)',
        lines: [
          'Each task gives 3 durations (a, m, b): A(4,6,8), B(5,7,15 | A), C(4,8,12 | A), D(10,18,26 | B)',
          'Bottom & end tasks: E(8,9,16 | C), F(4,8,12 | D), G(1,2,3 | E), and merge H(6,7,8 | F,G)',
          'Expected Task Time Tₑ = (a + 4m + b)/6  |  Task Variance σ² = ((b − a)/6)²',
          'Warning: Sum variances ONLY along the zero-slack Critical Path!'
        ],
        question: 'Find expected project completion, Critical Path, and P(NOT finishing within 45 days)!',
        voice: 'Before sweeping the network, look at the project table. Eight tasks from A through H depend on earlier tasks—splitting into a top branch and a bottom branch that merge at H. Each task has optimistic, most likely, and pessimistic day guesses. Let us calculate expected durations, lock down the critical path, and check the probability of running past forty-five days.',
        caption: 'Question Setup: 8 tasks A–H (3-point times a, m, b) merging into H → find CP & P(>45d).'
      },
      scenes: [
        { label: 'Activity Tₑ', dur: 6.6, mood: 'neutral', voice: 'Picture planning a product launch where some tasks wait on earlier ones while others run side by side. Step one turns optimistic, likely, and pessimistic guesses into expected times for tasks A through H.', caption: 'Expected Tₑ computed via (a + 4m + b) / 6 for every task.' },
        { label: 'Forward Pass MAX', dur: 6.5, mood: 'neutral', voice: 'During the forward pass, merge node H compares F at forty against G at twenty-six, taking the maximum of forty for a forty-seven-day project finish.', caption: 'Forward sweep locks project mean μ = 47 days (MAX = 40 at node H).' },
        { label: 'Critical Path', dur: 6.8, mood: 'warn', voice: 'Tracing backward reveals A, B, D, F, H has zero slack—that is our critical path, while C-E-G has fourteen days slack.', caption: 'Critical Path A → B → D → F → H illuminates (Slack = 0; C-E-G = 14 slack).' },
        { label: 'Normal Prob 71.6%', dur: 7.0, mood: 'good', voice: 'Summing variances strictly on the critical path yields standard deviation three point five zero. Finishing after forty-five days holds a seventy-one point six percent probability!', caption: 'Sum CP variances only → σ(CP) = 3.50 → P(Duration > 45) = 71.6%!' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const nodes = [
          { id: 'A', x: 34, y: 148, d: 6, es: 0, ef: 6, cp: true },
          { id: 'B', x: 162, y: 74, d: 8, es: 6, ef: 14, cp: true },
          { id: 'C', x: 162, y: 222, d: 8, es: 6, ef: 14, cp: false },
          { id: 'D', x: 296, y: 74, d: 18, es: 14, ef: 32, cp: true },
          { id: 'E', x: 296, y: 222, d: 10, es: 14, ef: 24, cp: false },
          { id: 'F', x: 430, y: 74, d: 8, es: 32, ef: 40, cp: true },
          { id: 'G', x: 430, y: 222, d: 2, es: 24, ef: 26, cp: false },
          { id: 'H', x: 564, y: 148, d: 7, es: 40, ef: 47, cp: true }
        ];
        const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
        const edges = [['A','B'],['A','C'],['B','D'],['C','E'],['D','F'],['E','G'],['F','H'],['G','H']];
        const waveX = sceneIdx === 1 ? lerp(40, 660, easeInOut(sp)) : sceneIdx === 2 ? lerp(660, 40, easeInOut(sp)) : 700;

        edges.forEach(([u, v]) => {
          const a = byId[u], b = byId[v];
          const isCp = a.cp && b.cp && sceneIdx >= 2;
          const col = isCp ? P.rose : P.border;
          if (isCp) {
            drawFlowLine(ctx, a.x + 96, a.y + 32, b.x, b.y + 32, (a.x + 96 + b.x) / 2, (a.y + b.y) / 2 + 32, P.rose, 3.2, totalT * 0.7, 1, P);
          } else {
            ctx.beginPath(); ctx.moveTo(a.x + 96, a.y + 32); ctx.lineTo(b.x, b.y + 32);
            ctx.strokeStyle = col; ctx.lineWidth = 1.6; ctx.stroke();
          }
        });

        nodes.forEach(n => {
          const litForward = sceneIdx >= 1 && (sceneIdx > 1 || n.x <= waveX);
          const isCp = n.cp && sceneIdx >= 2;
          const col = isCp ? P.rose : litForward ? P.blue : P.border;
          drawNode(ctx, n.x, n.y, 96, 66, `${n.id} (${n.d}d)`, litForward ? `${n.es} → ${n.ef}` : `Tₑ=${n.d}`, '', col, isCp ? P.errorBg : P.card, col, P);
        });

        if (sceneIdx === 3) {
          roundRect(ctx, 680, 64, 134, 240, 16);
          ctx.fillStyle = P.successBg; ctx.fill(); ctx.strokeStyle = P.green; ctx.lineWidth = 2; ctx.stroke();
          ctx.fillStyle = P.green; ctx.font = `700 13px ${P.mono}`; ctx.textAlign = 'center';
          ctx.fillText('μ(CP) = 47', 747, 118);
          ctx.fillText('σ(CP) = 3.50', 747, 148);
          ctx.fillText('Z = −0.57', 747, 184);
          ctx.font = `800 17px ${P.mono}`;
          ctx.fillText('P = 71.6%', 747, 232);
        }
      }
    },

    'anim-toc': {
      title: 'Theory of Constraints & WIP Traffic Jam',
      intro: {
        label: 'The Question',
        dur: 7.2,
        mood: 'neutral',
        heading: 'Problem Setup: 3-Stage Food-Processing Line (120 → 75 → 100 / hr)',
        lines: [
          'Stage 1 (Preparation) processes 120 units/hour into Cooking',
          'Stage 2 (Cooking) processes 75 units/hour into Packing',
          'Stage 3 (Packing) finishes 100 units/hour out to customers',
          'Tests: (a) Upgrade Prep to 150/hr  vs  (b) Upgrade Cooking to 110/hr'
        ],
        question: 'Why does speeding up Prep fail to add a single unit—while upgrading Cooking lifts output +33%?',
        voice: 'First, meet the factory floor question. Food flows sequentially through three rooms: Preparation does one hundred twenty units per hour, Cooking handles seventy-five, and Packing handles one hundred. Watch what happens when management invests money to speed up Preparation first—versus upgrading the real bottleneck.',
        caption: 'Question Setup: 3 serial stages (120 → 75 → 100/hr); test upgrading Prep vs Cooking.'
      },
      scenes: [
        { label: 'Find Bottleneck', dur: 6.8, mood: 'neutral', voice: 'Picture a busy restaurant assembly line: Prep chops one hundred twenty bowls per hour, Cooking sears only seventy-five, and Packing boxes one hundred. The slowest stove sets restaurant speed!', caption: 'Cooking (75/hr) bottlenecks the entire 120 → 75 → 100 service line.' },
        { label: 'Non-Bottleneck Trap', dur: 6.5, mood: 'warn', voice: 'Watch what happens when you boost Prep to one hundred fifty per hour: work-in-process boxes pile into a red jam before Cooking while output stays frozen at seventy-five!', caption: 'Boosting non-bottleneck Prep to 150/hr stacks red WIP jams with ZERO gain!' },
        { label: 'Elevate Cooking', dur: 7.0, mood: 'good', voice: 'Only elevating the Cooking constraint to one hundred ten clears the jam and lifts output thirty-three percent to one hundred per hour, shifting the bottleneck to Packing!', caption: 'Elevate Cooking (75 → 110) → system throughput surges to 100/hr (+33%)!' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const caps = sceneIdx === 0 ? [120, 75, 100] : sceneIdx === 1 ? [150, 75, 100] : [120, 110, 100];
        const bIdx = sceneIdx < 2 ? 1 : 2;
        const names = ['Preparation', 'Cooking', 'Packing'];

        // Moving conveyor track
        ctx.strokeStyle = P.hairline; ctx.lineWidth = 8;
        ctx.beginPath(); ctx.moveTo(60, 175); ctx.lineTo(780, 175); ctx.stroke();

        // Moving workpieces along conveyor; pile up before station 1 in Scene 1
        for (let k = 0; k < 12; k++) {
          let px;
          if (sceneIdx === 1 && k % 2 === 1) {
            px = 278 + ((k * 13) % 44) + Math.sin(totalT * 7 + k) * 3;
          } else {
            px = 60 + ((totalT * (sceneIdx === 2 ? 160 : 115) + k * 60) % 710);
          }
          ctx.fillStyle = (sceneIdx === 1 && px > 270 && px < 328) ? P.rose : P.blue;
          ctx.beginPath(); ctx.arc(px, 175, 6.5, 0, Math.PI * 2); ctx.fill();
        }

        names.forEach((nm, i) => {
          const x = 58 + i * 260;
          const isB = i === bIdx;
          const col = isB ? P.rose : P.blue;
          drawNode(ctx, x, 92, 198, 128, nm, `${caps[i]} units / hr`,
            isB ? 'BOTTLENECK (Drum)' : (i === 0 && sceneIdx === 1 ? 'WIP Overload!' : 'Non-Constraint'),
            col, isB ? P.errorBg : P.card, col, P);
        });

        const outRate = Math.round(lerp(sceneIdx < 2 ? 75 : 75, sceneIdx === 2 ? 100 : 75, easeOut(sp)));
        drawBadge(ctx, w / 2, 294,
          `System Throughput: ${outRate} units/hr${sceneIdx === 2 ? ' (+33% · Constraint moved to Packing)' : ''}`,
          sceneIdx === 2 ? P.successBg : sceneIdx === 1 ? P.errorBg : P.neutralBg,
          sceneIdx === 2 ? P.green : sceneIdx === 1 ? P.rose : P.accent,
          sceneIdx === 2 ? P.green : sceneIdx === 1 ? P.rose : P.accentText, P);
      }
    },

    'anim-circular': {
      title: 'Reverse Logistics Grading & Net Recovery Value Waterfall',
      intro: {
        label: 'The Question',
        dur: 7.2,
        mood: 'neutral',
        heading: 'Problem Setup: Evaluating a Returned ₹8,000 Smartphone Disposition Track',
        lines: [
          'A customer returns a smartphone whose refurbished resale price is ₹8,000',
          'Recovery expenses: Reverse transport ₹400 + Laser grading ₹200',
          'Technician repair ₹1,500 + Fresh retail packaging ₹300 (₹2,400 total cost)',
          'Alternative disposition options: Restock, Refurbish, Remanufacture, or ₹700 Scrap'
        ],
        question: 'Does refurbishing generate positive Net Recovery Value vs scraping for ₹700?',
        voice: 'Meet the returns center problem first. When a shopper sends back a used phone worth eight thousand rupees after refurbishment, it still costs money to ship back, test, repair, and repackage. We sum every hidden reverse expense to see which recovery track leaves the highest Net Recovery Value.',
        caption: 'Question Setup: ₹8,000 refurbished resale minus ₹400+₹200+₹1,500+₹300 costs vs ₹700 scrap.'
      },
      scenes: [
        { label: 'Scan & Grade', dur: 6.4, mood: 'neutral', voice: 'When a shopper returns an eight-thousand-rupee phone, profit depends on how fast you inspect and sort it before electronics lose value. Step one rushes returns through laser grading.', caption: 'Fast gatekeeping & grading prevents steep electronics depreciation.' },
        { label: 'Disposition Tracks', dur: 6.2, mood: 'neutral', voice: 'Returns route dynamically toward the disposition track yielding the highest Net Recovery Value.', caption: 'Compare NRV across Restock, Refurbish, Remanufacture, and Recycle.' },
        { label: '₹5,600 NRV Check', dur: 7.0, mood: 'good', voice: 'From an eight-thousand-rupee resale phone, subtracting four hundred transport, two hundred inspection, fifteen hundred repair, and three hundred packaging yields plus five thousand six hundred rupees Net Recovery Value!', caption: '₹8,000 resale − ₹2,400 recovery costs = +₹5,600 Net Recovery Value!' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        drawNode(ctx, 34, 134, 178, 108, 'Inspect & Grade', 'Laser Triage', 'Fast Turnaround', P.blue, P.card, P.blue, P);

        // Moving scanner beam on box
        const sy = 150 + (Math.sin(totalT * 4) * 0.5 + 0.5) * 60;
        ctx.strokeStyle = P.green; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(50, sy); ctx.lineTo(194, sy); ctx.stroke();

        const routes = [
          { y: 42, t: 'Restock (Unopened)', v: 'Full Margin', c: P.green },
          { y: 122, t: 'Refurbish (Winner)', v: 'NRV = +₹5,600', c: P.blue },
          { y: 202, t: 'Remanufacture', v: 'OEM Spec', c: P.violet },
          { y: 282, t: 'Recycle / EPR', v: 'Materials Only', c: P.muted }
        ];
        routes.forEach((r, idx) => {
          const lit = sceneIdx >= 1;
          if (lit && (sceneIdx === 1 || idx === 1)) {
            drawFlowLine(ctx, 214, 188, 326, r.y + 28, 270, 188, r.c, 2.5, totalT * 0.65, 2, P);
          } else {
            ctx.beginPath(); ctx.moveTo(214, 188); ctx.lineTo(326, r.y + 28);
            ctx.strokeStyle = P.hairline; ctx.lineWidth = 1.5; ctx.stroke();
          }
          roundRect(ctx, 328, r.y, 476, 56, 12);
          ctx.fillStyle = sceneIdx === 2 && idx === 1 ? P.successBg : P.card;
          ctx.fill();
          ctx.lineWidth = sceneIdx === 2 && idx === 1 ? 2.5 : 1.3;
          ctx.strokeStyle = sceneIdx === 2 && idx === 1 ? P.green : P.hairline;
          ctx.stroke();

          ctx.fillStyle = P.ink; ctx.font = `700 13.5px ${P.sans}`; ctx.textAlign = 'left';
          ctx.fillText(r.t, 348, r.y + 33);
          ctx.fillStyle = r.c; ctx.font = `700 13px ${P.mono}`; ctx.textAlign = 'right';
          ctx.fillText(r.v, 782, r.y + 33);
        });
      }
    },

    'anim-orientation': {
      title: 'Structured Exam Case Loop (Thesis → Framework → Rubric)',
      scenes: [
        { label: '1. 1-Line Thesis', dur: 5.5, mood: 'neutral', voice: 'Always lead your exam answer with a sharp one-line verdict so the grader immediately sees your recommendation.', caption: 'Start with a crisp one-line decision before writing any calculations.' },
        { label: '2. Course Framework', dur: 5.5, mood: 'neutral', voice: 'Anchor the case cleanly in the exact framework from your syllabus.', caption: 'Map facts directly onto course Value Stick, RDE, ELM, or SCQA pillars.' },
        { label: '3. Quant + Rubric', dur: 6.0, mood: 'good', voice: 'Back up your verdict with step-by-step numbers, business assumptions, and Examiner’s Eye trap checks.', caption: 'Close with sensitivity checks and full-credit interpretation.' }
      ],
      render(ctx, w, h, sceneIdx, sp, totalT, P) {
        drawGridBg(ctx, w, h, P);
        const cards = [
          { t: '1. 1-Line Thesis', sub: 'Clear Verdict First', c: P.blue },
          { t: '2. Course Framework', sub: 'Syllabus Structure', c: P.violet },
          { t: '3. Quant + Rubric', sub: 'Numbers & Traps', c: P.green }
        ];
        cards.forEach((cd, i) => {
          const x = 48 + i * 260;
          const active = i === sceneIdx;
          if (i < 2) drawFlowLine(ctx, x + 220, 188, x + 258, 188, x + 239, 174, active ? cd.c : P.border, 2.5, totalT * 0.7, 1, P);
          drawNode(ctx, x, 118, 220, 140, cd.t, cd.sub, active ? 'ACTIVE STEP' : i < sceneIdx ? 'COMPLETE' : 'NEXT',
            active ? cd.c : P.hairline, active ? P.neutralBg : P.card, cd.c, P);
        });
      }
    }
  };

  // ---------------- Video Controller Registry & Cleanup ----------------
  const activePlayers = new Set();
  function stopAll() {
    cancelSpeech();
    for (const p of activePlayers) p.destroy();
    activePlayers.clear();
  }

  function mount(container, visualId, videoSetup = null, fmtFn = null) {
    stopAll();
    const baseSpec = SPECS[visualId] || SPECS['anim-orientation'];
    const scenes = baseSpec.intro ? [{ ...baseSpec.intro, isIntro: true }, ...baseSpec.scenes] : baseSpec.scenes;
    const spec = { ...baseSpec, scenes };
    const totalDur = spec.scenes.reduce((a, s) => a + s.dur, 0);
    const sceneStarts = [];
    let acc = 0;
    for (const s of spec.scenes) { sceneStarts.push(acc); acc += s.dur; }

    const fmt = typeof fmtFn === 'function' ? fmtFn : (s => String(s || ''));
    let setupHtml = '';
    if (videoSetup && typeof videoSetup === 'object') {
      const givensHtml = (videoSetup.givens || []).map(g => `<li>${fmt(g)}</li>`).join('');
      const tbl = videoSetup.table
        ? `<div class="data-table-wrap" style="margin:8px 0"><table class="data-table"><thead><tr>${videoSetup.table.headers.map(h => `<th>${fmt(h)}</th>`).join('')}</tr></thead><tbody>${videoSetup.table.rows.map(r => `<tr>${r.map(c => `<td>${fmt(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`
        : '';
      setupHtml = `
        <div class="video-context-brief prose-section">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px">
            <span class="micro-label" style="margin:0;color:var(--accent-primary)">Full Problem Statement &amp; Data Table</span>
          </div>
          <strong style="display:block;margin-bottom:6px;font-size:0.98rem">${fmt(videoSetup.title || '')}</strong>
          <p style="margin:0 0 8px;white-space:pre-line">${fmt(videoSetup.story || '')}</p>
          ${givensHtml ? `<ul style="margin:0 0 8px;padding-left:18px;font-size:0.86rem;color:var(--ink-secondary)">${givensHtml}</ul>` : ''}
          ${tbl}
          <p style="margin:8px 0 0;color:var(--ink-primary)"><strong>Question to Solve:</strong> ${fmt(videoSetup.question || '')}</p>
        </div>`;
    } else if (videoSetup) {
      setupHtml = `<div class="video-context-brief prose-section"><strong>Before You Watch (The Setup):</strong> ${fmt(videoSetup)}</div>`;
    }

    const st = {
      playing: false,
      playedOnce: false,
      voiceOn: true,
      speed: 1,
      t: 0,
      lastTs: 0,
      rafId: null,
      lastSpokenScene: -1,
      speechBusy: false,
      destroyed: false
    };

    container.innerHTML = `
      <div class="anim-stage video-stage">
        <div class="anim-toolbar">
          <div>
            <span class="micro-label" data-v-kicker>Animated Explainer Video · Scene 1 of ${spec.scenes.length}</span>
            <strong>${spec.title}</strong>
          </div>
          <div class="anim-controls">
            <button type="button" class="pill-btn pill-btn-primary" data-v-play aria-label="Play animated video with voice">▶ Play Video</button>
            <button type="button" class="pill-btn pill-btn-accent" data-v-voice aria-pressed="true" aria-label="Toggle voice narration">🔊 Voice On</button>
            <button type="button" class="pill-btn" data-v-prev aria-label="Previous scene">◀</button>
            <button type="button" class="pill-btn" data-v-next aria-label="Next scene">▶</button>
            <button type="button" class="pill-btn" data-v-reset aria-label="Reset video">↺</button>
            <button type="button" class="pill-btn mono" data-v-speed aria-label="Toggle playback speed">1x</button>
            <button type="button" class="pill-btn" data-v-fs aria-label="Toggle fullscreen">⛶</button>
          </div>
        </div>
        ${setupHtml}
        <div class="anim-canvas-wrap">
          <canvas class="anim-video-canvas" width="840" height="380" role="img" aria-label="${spec.title} animated diagram"></canvas>
        </div>
        <div class="video-controls-bar">
          <div class="video-chapters" role="group" aria-label="Video scenes">
            ${spec.scenes.map((sc, i) => `<button type="button" class="chip ${i === 0 ? 'active' : ''}" data-v-scene="${i}">${i + 1}. ${sc.label}</button>`).join('')}
          </div>
          <div class="video-scrubber-row">
            <input type="range" min="0" max="1000" value="0" class="video-scrubber" data-v-scrub aria-label="Scrub video timeline">
            <span class="mono video-time" data-v-time>0:00 / 0:${String(Math.round(totalDur)).padStart(2, '0')}</span>
          </div>
        </div>
        <div class="anim-caption video-subtitles" data-v-sub>
          <span class="sub-dot" aria-hidden="true"></span>
          <span data-v-sub-text><strong>${spec.scenes[0].label}:</strong> ${spec.scenes[0].caption}</span>
        </div>
      </div>`;

    const stage = container.querySelector('.video-stage');
    const canvas = container.querySelector('.anim-video-canvas');
    const ctx = canvas.getContext('2d');
    const btnPlay = container.querySelector('[data-v-play]');
    const btnVoice = container.querySelector('[data-v-voice]');
    const btnSpeed = container.querySelector('[data-v-speed]');
    const scrub = container.querySelector('[data-v-scrub]');
    const timeEl = container.querySelector('[data-v-time]');
    const kickerEl = container.querySelector('[data-v-kicker]');
    const subTextEl = container.querySelector('[data-v-sub-text]');
    const chapBtns = Array.from(container.querySelectorAll('[data-v-scene]'));

    // Scale backing store cleanly for sharp Retina lines without blurring
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = 840 * dpr;
    canvas.height = 380 * dpr;

    function sceneAt(t) {
      for (let i = spec.scenes.length - 1; i >= 0; i--) {
        if (t >= sceneStarts[i] - 0.001) {
          const s = spec.scenes[i];
          return { idx: i, frac: clamp((t - sceneStarts[i]) / s.dur) };
        }
      }
      return { idx: 0, frac: 0 };
    }

    function updateUi(sIdx) {
      const s = spec.scenes[sIdx];
      kickerEl.textContent = `${st.playing ? 'Playing Video' : 'Animated Video'} · Scene ${sIdx + 1} of ${spec.scenes.length}`;
      subTextEl.innerHTML = `<strong>${s.label}:</strong> ${s.caption}`;
      chapBtns.forEach((b, i) => b.classList.toggle('active', i === sIdx));
      scrub.value = Math.round((st.t / totalDur) * 1000);
      const cSec = Math.floor(st.t);
      const tSec = Math.round(totalDur);
      timeEl.textContent = `0:${String(cSec).padStart(2, '0')} / 0:${String(tSec).padStart(2, '0')}`;
      stage.classList.toggle('is-speaking', st.playing && st.voiceOn);
    }

    function triggerSceneAudio(sIdx) {
      if (st.lastSpokenScene === sIdx) return;
      st.lastSpokenScene = sIdx;
      const sc = spec.scenes[sIdx];
      if (!st.voiceOn) return;
      SoundEngine.chime(sc.mood);
      st.speechBusy = true;
      speakText(sc.voice, st.speed, () => { st.speechBusy = false; });
    }

    function renderOnce() {
      const P = getPalette();
      const { idx, frac } = sceneAt(st.t);
      const sp = reducedMotion ? 0.92 : frac;
      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (baseSpec.intro && idx === 0) {
        drawProblemIntro(ctx, 840, 380, baseSpec.intro, sp, st.t, P);
      } else {
        baseSpec.render(ctx, 840, 380, baseSpec.intro ? idx - 1 : idx, sp, st.t, P);
      }
      ctx.restore();
      updateUi(idx);
    }

    function tick(now) {
      if (st.destroyed) return;
      if (!st.lastTs) st.lastTs = now;
      const dt = Math.min(0.1, (now - st.lastTs) / 1000);
      st.lastTs = now;

      if (st.playing && !reducedMotion) {
        const before = sceneAt(st.t);
        const endOfScene = sceneStarts[before.idx] + spec.scenes[before.idx].dur;
        const nextT = st.t + dt * st.speed;

        // Hold gently near scene boundary if speech narration is still finishing a sentence
        if (st.voiceOn && st.speechBusy && nextT >= endOfScene - 0.12 && window.speechSynthesis?.speaking) {
          st.t = endOfScene - 0.12;
        } else {
          st.t = nextT;
        }

        if (st.t >= totalDur) {
          st.t = totalDur;
          renderOnce();
          pause();
          return;
        }
        const after = sceneAt(st.t);
        if (after.idx !== st.lastSpokenScene) triggerSceneAudio(after.idx);
      }

      renderOnce();
      if (st.playing) st.rafId = requestAnimationFrame(tick);
    }

    function play() {
      if (!st.playedOnce) { st.t = 0; st.playedOnce = true; }
      else if (st.t >= totalDur - 0.05) st.t = 0;
      st.playing = true;
      st.lastTs = 0;
      btnPlay.textContent = '⏸ Pause';
      btnPlay.setAttribute('aria-label', 'Pause animated video');
      const cur = sceneAt(st.t);
      st.lastSpokenScene = -1;
      triggerSceneAudio(cur.idx);
      if (st.rafId) cancelAnimationFrame(st.rafId);
      st.rafId = requestAnimationFrame(tick);
    }

    function pause() {
      st.playing = false;
      st.speechBusy = false;
      cancelSpeech();
      btnPlay.textContent = '▶ Play Video';
      btnPlay.setAttribute('aria-label', 'Play animated video with voice');
      if (st.rafId) { cancelAnimationFrame(st.rafId); st.rafId = null; }
      renderOnce();
    }

    function jumpScene(idx, andPlay = true) {
      st.playedOnce = true;
      const safe = ((idx % spec.scenes.length) + spec.scenes.length) % spec.scenes.length;
      st.t = sceneStarts[safe] + (andPlay ? 0.02 : spec.scenes[safe].dur * 0.72);
      st.lastSpokenScene = -1;
      if (andPlay) {
        play();
      } else {
        pause();
        if (st.voiceOn) triggerSceneAudio(safe);
        renderOnce();
      }
    }

    btnPlay.onclick = () => (st.playing ? pause() : play());
    btnVoice.onclick = () => {
      st.voiceOn = !st.voiceOn;
      btnVoice.setAttribute('aria-pressed', String(st.voiceOn));
      btnVoice.textContent = st.voiceOn ? '🔊 Voice On' : '🔇 Muted';
      if (!st.voiceOn) cancelSpeech();
      else if (st.playing) { st.lastSpokenScene = -1; triggerSceneAudio(sceneAt(st.t).idx); }
      updateUi(sceneAt(st.t).idx);
    };
    container.querySelector('[data-v-prev]').onclick = () => jumpScene(sceneAt(st.t).idx - 1, st.playing);
    container.querySelector('[data-v-next]').onclick = () => jumpScene(sceneAt(st.t).idx + 1, st.playing);
    container.querySelector('[data-v-reset]').onclick = () => { st.t = 0; st.lastSpokenScene = -1; pause(); };
    btnSpeed.onclick = () => {
      st.speed = st.speed === 1 ? 1.25 : st.speed === 1.25 ? 1.5 : st.speed === 1.5 ? 0.75 : 1;
      btnSpeed.textContent = `${st.speed}x`;
    };
    container.querySelector('[data-v-fs]').onclick = () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else stage.requestFullscreen?.().catch(() => {});
    };
    chapBtns.forEach(b => { b.onclick = () => jumpScene(Number(b.dataset.vScene), true); });
    scrub.oninput = () => {
      st.t = (Number(scrub.value) / 1000) * totalDur;
      st.lastSpokenScene = sceneAt(st.t).idx;
      cancelSpeech();
      renderOnce();
    };

    // Start preview near end of Scene 1 Problem Setup (t = 0.82 * dur) so numbers & question show immediately; first Play starts cleanly from 0:00
    st.t = Math.min(sceneStarts[0] + spec.scenes[0].dur * 0.82, totalDur);
    renderOnce();

    // Redraw immediately when user switches theme
    const obs = new MutationObserver(() => renderOnce());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    activePlayers.add({
      destroy() {
        st.destroyed = true;
        if (st.rafId) cancelAnimationFrame(st.rafId);
        obs.disconnect();
      }
    });
  }

  return { mount, stopAll };
})();
