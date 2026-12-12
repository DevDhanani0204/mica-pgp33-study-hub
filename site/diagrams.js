/* ==========================================================================
   Role 4: Interactive Animated SVG Learning Visuals
   Supports Play/Pause, Step Back/Forward, Reset, 0.5x/1x/1.5x Speed,
   and prefers-reduced-motion static stepped frames.
   ========================================================================== */

window.StudyDiagrams = (function () {
  const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const SPECS = {
    'anim-decoupling': {
      title: 'Decoupling Point & Warehouse Pooling (Studio Session 1)',
      steps: [
        { label: '1. Direct Push Baseline', caption: 'Factory pushes 60 P1 + 60 P2 directly to D1 and D2 before seeing actual demand.' },
        { label: '2. Scenario A Split (80/40)', caption: 'Actual demand splits 80 P1 / 40 P2: 20 P1 lost sales + 20 P2 expire unsold → Net Profit = ₹400.' },
        { label: '3. Scenario B Spike (100/20)', caption: 'Higher volatility (100 P1 / 20 P2) causes 40 lost + 40 expired per market → Net Loss = −₹400!' },
        { label: '4. Pooled Decoupling Warehouse', caption: 'Pooling 120 P1 + 120 P2 at a ₹400/day hub lets Pull dispatch match actual demand → Profit holds at +₹800!' }
      ],
      render: (step) => `
        <svg class="anim-svg" viewBox="0 0 760 260" role="img" aria-label="Decoupling point warehouse pooling diagram">
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-secondary)"/>
            </marker>
          </defs>
          <rect x="24" y="92" width="120" height="72" rx="14" fill="var(--bg-surface)" stroke="var(--border-strong)" stroke-width="1.5"/>
          <text x="84" y="124" text-anchor="middle" fill="var(--ink-primary)" font-size="13" font-weight="700">Factory</text>
          <text x="84" y="144" text-anchor="middle" fill="var(--ink-muted)" font-size="11" font-family="var(--font-mono)">120 P1 + 120 P2</text>

          ${step === 3 ? `
            <line x1="146" y1="128" x2="258" y2="128" stroke="var(--chart-blue)" stroke-width="2.5" marker-end="url(#arr)"/>
            <rect x="262" y="76" width="176" height="104" rx="16" fill="var(--feedback-neutral-bg)" stroke="var(--chart-blue)" stroke-width="2"/>
            <text x="350" y="106" text-anchor="middle" fill="var(--accent-primary)" font-size="13" font-weight="700">Decoupling Hub</text>
            <text x="350" y="126" text-anchor="middle" fill="var(--ink-secondary)" font-size="11">Pooled Pull Buffer</text>
            <text x="350" y="146" text-anchor="middle" fill="var(--chart-emerald)" font-size="12" font-weight="700" font-family="var(--font-mono)">Cost: ₹400/day</text>
            <text x="350" y="166" text-anchor="middle" fill="var(--chart-emerald)" font-size="11">0 Stockouts · 0 Waste</text>
            <line x1="440" y1="108" x2="544" y2="66" stroke="var(--chart-emerald)" stroke-width="2.5" marker-end="url(#arr)"/>
            <line x1="440" y1="148" x2="544" y2="190" stroke="var(--chart-emerald)" stroke-width="2.5" marker-end="url(#arr)"/>
          ` : `
            <line x1="146" y1="112" x2="544" y2="66" stroke="${step === 0 ? 'var(--chart-blue)' : 'var(--chart-rose)'}" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arr)"/>
            <line x1="146" y1="144" x2="544" y2="190" stroke="${step === 0 ? 'var(--chart-blue)' : 'var(--chart-rose)'}" stroke-width="2" stroke-dasharray="6 4" marker-end="url(#arr)"/>
            <rect x="255" y="108" width="190" height="40" rx="20" fill="${step === 0 ? 'var(--bg-surface)' : 'var(--feedback-error-bg)'}" stroke="${step === 0 ? 'var(--border-hairline)' : 'var(--feedback-error-border)'}"/>
            <text x="350" y="133" text-anchor="middle" fill="${step === 0 ? 'var(--ink-secondary)' : 'var(--feedback-error-ink)'}" font-size="12" font-weight="700">
              ${step === 0 ? 'Direct Push: 60 P1 + 60 P2 each' : step === 1 ? 'Scenario A: Net Profit = +₹400' : 'Scenario B: Net Loss = −₹400!'}
            </text>
          `}

          <rect x="550" y="24" width="186" height="84" rx="14" fill="var(--bg-surface)" stroke="${step === 3 ? 'var(--chart-emerald)' : 'var(--border-strong)'}" stroke-width="1.5"/>
          <text x="643" y="50" text-anchor="middle" fill="var(--ink-primary)" font-size="13" font-weight="700">Market D1</text>
          <text x="643" y="70" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-family="var(--font-mono)">
            ${step === 0 ? 'Expected: 60 P1 / 60 P2' : step === 1 ? 'Demand: 80 P1 / 40 P2' : step === 2 ? 'Demand: 100 P1 / 20 P2' : 'Exact Pull: 100 P1 / 20 P2'}
          </text>
          <text x="643" y="92" text-anchor="middle" fill="${step === 3 ? 'var(--chart-emerald)' : step === 0 ? 'var(--ink-muted)' : 'var(--chart-rose)'}" font-size="12" font-weight="700" font-family="var(--font-mono)">
            ${step === 0 ? 'Shipped: 60 / 60' : step === 1 ? 'Profit: +₹200' : step === 2 ? 'Loss: −₹200' : 'Profit: +₹600'}
          </text>

          <rect x="550" y="148" width="186" height="84" rx="14" fill="var(--bg-surface)" stroke="${step === 3 ? 'var(--chart-emerald)' : 'var(--border-strong)'}" stroke-width="1.5"/>
          <text x="643" y="174" text-anchor="middle" fill="var(--ink-primary)" font-size="13" font-weight="700">Market D2</text>
          <text x="643" y="194" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-family="var(--font-mono)">
            ${step === 0 ? 'Expected: 60 P1 / 60 P2' : step === 1 ? 'Demand: 40 P1 / 80 P2' : step === 2 ? 'Demand: 20 P1 / 100 P2' : 'Exact Pull: 20 P1 / 100 P2'}
          </text>
          <text x="643" y="216" text-anchor="middle" fill="${step === 3 ? 'var(--chart-emerald)' : step === 0 ? 'var(--ink-muted)' : 'var(--chart-rose)'}" font-size="12" font-weight="700" font-family="var(--font-mono)">
            ${step === 0 ? 'Total Cap: 240' : step === 1 ? 'Total: +₹400' : step === 2 ? 'Total: −₹400' : 'Net After Hub: +₹800'}
          </text>
        </svg>`
    },

    'anim-bullwhip': {
      title: 'Bullwhip Effect Amplification & POS Remedy (Lee et al., 1997)',
      steps: [
        { label: '1. Steady Consumer POS', caption: 'End consumers buy steadily (±5% noise around 100 units/week).' },
        { label: '2. Retailer & Wholesaler Batching', caption: 'Forecast updating + batch ordering amplify swings to ±25% at Wholesaler.' },
        { label: '3. Factory & Supplier Whiplash', caption: 'Promotions + shortage gaming blow up Manufacturer orders to ±70% swings!' },
        { label: '4. Coordinated POS + EDLP Cure', caption: 'Sharing real-time POS + Everyday Low Pricing collapses upstream variance back near true demand.' }
      ],
      render: (step) => {
        const amp = step === 0 ? [8, 8, 8, 8] : step === 1 ? [8, 22, 34, 34] : step === 2 ? [8, 24, 46, 72] : [8, 11, 13, 15];
        const tiers = ['Retail POS', 'Retailer Orders', 'Wholesaler', 'Factory → Supplier'];
        const colors = ['var(--chart-emerald)', 'var(--chart-blue)', 'var(--chart-amber)', step === 3 ? 'var(--chart-emerald)' : 'var(--chart-rose)'];
        const paths = amp.map((a, idx) => {
          const x0 = 40 + idx * 175;
          const midY = 130;
          return `
            <rect x="${x0}" y="28" width="150" height="196" rx="12" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
            <text x="${x0 + 75}" y="50" text-anchor="middle" fill="var(--ink-primary)" font-size="12" font-weight="700">${tiers[idx]}</text>
            <line x1="${x0 + 16}" y1="${midY}" x2="${x0 + 134}" y2="${midY}" stroke="var(--chart-grid)" stroke-dasharray="4 3"/>
            <polyline fill="none" stroke="${colors[idx]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"
              points="${x0+18},${midY} ${x0+38},${midY-a} ${x0+60},${midY+a*0.8} ${x0+82},${midY-a*1.05} ${x0+104},${midY+a*0.95} ${x0+132},${midY-a*0.3}"/>
            <text x="${x0 + 75}" y="210" text-anchor="middle" fill="${colors[idx]}" font-size="11" font-family="var(--font-mono)" font-weight="700">Swing ±${Math.round(a * 0.9)}%</text>
          `;
        }).join('');
        return `<svg class="anim-svg" viewBox="0 0 760 250" role="img" aria-label="Bullwhip order variability across supply chain tiers">${paths}</svg>`;
      }
    },

    'anim-forecasting': {
      title: 'Exponential Smoothing Responsiveness (Low α vs High α)',
      steps: [
        { label: '1. Steady Baseline', caption: 'Actual demand sits steadily around 100 units; both α = 0.2 and α = 0.7 track closely.' },
        { label: '2. Sudden Demand Step (+40)', caption: 'Actual demand jumps to 140! At t = 4, forecast error e = +40 triggers adjustment.' },
        { label: '3. α = 0.7 Reacts Rapidly', caption: 'High smoothing constant α = 0.7 jumps 70% of the gap immediately, minimizing lag.' },
        { label: '4. Noise vs Lag Trade-off', caption: 'Low α = 0.2 lags behind step shifts (higher bias) but resists random one-period spikes.' }
      ],
      render: (step) => {
        const actual = [100, 102, 98, 140, 142, 138];
        const fLow = [100, 100, 100.4, 99.9, 107.9, 114.7];
        const fHigh = [100, 100, 101.4, 99.0, 127.7, 137.7];
        const showN = step === 0 ? 3 : step === 1 ? 4 : step === 2 ? 5 : 6;
        const pts = (arr) => arr.slice(0, showN).map((v, i) => `${90 + i * 115},${220 - (v - 80) * 2.2}`).join(' ');
        return `
          <svg class="anim-svg" viewBox="0 0 760 250" role="img" aria-label="Exponential smoothing comparison chart">
            <line x1="60" y1="210" x2="710" y2="210" stroke="var(--border-strong)"/>
            <line x1="60" y1="30" x2="60" y2="210" stroke="var(--border-strong)"/>
            <polyline fill="none" stroke="var(--ink-primary)" stroke-width="3" points="${pts(actual)}"/>
            <polyline fill="none" stroke="var(--chart-blue)" stroke-width="2.5" stroke-dasharray="6 4" points="${pts(fLow)}"/>
            ${step >= 2 ? `<polyline fill="none" stroke="var(--chart-emerald)" stroke-width="3" points="${pts(fHigh)}"/>` : ''}
            ${actual.slice(0, showN).map((v, i) => `<circle cx="${90 + i * 115}" cy="${220 - (v - 80) * 2.2}" r="4.5" fill="var(--ink-primary)"/>`).join('')}
            <text x="510" y="42" fill="var(--ink-primary)" font-size="12" font-weight="700">● Actual Demand</text>
            <text x="510" y="62" fill="var(--chart-blue)" font-size="12" font-weight="700">-- Forecast (α = 0.2)</text>
            <text x="510" y="82" fill="var(--chart-emerald)" font-size="12" font-weight="700">— Forecast (α = 0.7)</text>
          </svg>`;
      }
    },

    'anim-aggplan': {
      title: 'Aggregate Planning: Chase vs Level Inventory & Shortage Check',
      steps: [
        { label: '1. Seasonal Demand Profile', caption: 'Practice Q3 demand: July 200, August 260 (peak), September 180 (20 units/worker/mo).' },
        { label: '2. Chase Strategy (₹20,000)', caption: 'Hire/layoff workers monthly (10 → 13 → 9) so inventory stays 0. Total adjust cost = ₹20,000.' },
        { label: '3. Level 11 Workers (220/mo)', caption: 'July builds +20 surplus, but August needs 260 vs 240 available → −20 shortage trap!' },
        { label: '4. Level 12 Workers or Mixed OT', caption: '12 workers (240/mo) clears August at 0 stockout (₹17,400) — or 11 workers + 20 OT units!' }
      ],
      render: (step) => {
        const months = ['July (200)', 'August (260)', 'September (180)'];
        const dem = [200, 260, 180];
        const prod = step <= 1 ? [200, 260, 180] : step === 2 ? [220, 220, 220] : [240, 240, 240];
        const inv = step <= 1 ? [0, 0, 0] : step === 2 ? [20, -20, 20] : [40, 20, 80];
        return `
          <svg class="anim-svg" viewBox="0 0 760 250" role="img" aria-label="Chase versus Level aggregate planning chart">
            ${months.map((m, i) => {
              const x = 90 + i * 220;
              const dh = dem[i] * 0.55;
              const ph = prod[i] * 0.55;
              return `
                <rect x="${x}" y="${185 - dh}" width="46" height="${dh}" rx="6" fill="var(--chart-blue)" opacity="0.85"/>
                <rect x="${x + 54}" y="${185 - ph}" width="46" height="${ph}" rx="6" fill="${inv[i] < 0 ? 'var(--chart-rose)' : 'var(--chart-emerald)'}" opacity="0.88"/>
                <text x="${x + 50}" y="206" text-anchor="middle" fill="var(--ink-primary)" font-size="12" font-weight="700">${m}</text>
                <text x="${x + 50}" y="226" text-anchor="middle" fill="${inv[i] < 0 ? 'var(--chart-rose)' : 'var(--ink-secondary)'}" font-size="11" font-family="var(--font-mono)" font-weight="700">
                  End Inv: ${inv[i] < 0 ? inv[i] + ' SHORT!' : '+' + inv[i]}
                </text>
              `;
            }).join('')}
            <text x="580" y="34" fill="var(--chart-blue)" font-size="12" font-weight="700">■ Demand</text>
            <text x="580" y="54" fill="var(--chart-emerald)" font-size="12" font-weight="700">■ Production</text>
          </svg>`;
      }
    },

    'anim-eoq': {
      title: 'EOQ Sawtooth Depletion & Total Cost Cross-Over',
      steps: [
        { label: '1. Sawtooth Cycle Stock', caption: 'Order Q arrives when stock hits 0; steady sales drain stock linearly → Average Inventory = Q / 2.' },
        { label: '2. Ordering vs Holding Trade-off', caption: 'Tiny orders (Q=100) spike annual Ordering Cost; huge orders (Q=4,000) bloat Holding Cost.' },
        { label: '3. Cost Curves Cross at Q*', caption: 'At EOQ = √(2DS / (iC)), Ordering Cost equals Holding Cost — minimizing Total Annual Cost!' }
      ],
      render: (step) => `
        <svg class="anim-svg" viewBox="0 0 760 250" role="img" aria-label="EOQ sawtooth and cost crossover diagram">
          <!-- Left: Sawtooth -->
          <rect x="24" y="20" width="330" height="210" rx="14" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="42" y="44" fill="var(--ink-primary)" font-size="12" font-weight="700">Sawtooth Stock (Avg = Q/2)</text>
          <polyline fill="none" stroke="var(--chart-blue)" stroke-width="2.5"
            points="52,70 52,70 135,190 135,70 218,190 218,70 301,190"/>
          <line x1="48" y1="130" x2="315" y2="130" stroke="var(--chart-emerald)" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="240" y="122" fill="var(--chart-emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">Avg = Q/2</text>

          <!-- Right: Cost Cross -->
          <rect x="380" y="20" width="356" height="210" rx="14" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="400" y="44" fill="var(--ink-primary)" font-size="12" font-weight="700">Annual Cost Curve (OC = HC at Q*)</text>
          <path d="M415,64 Q470,150 695,188" fill="none" stroke="var(--chart-amber)" stroke-width="2.5"/>
          <line x1="415" y1="196" x2="695" y2="74" stroke="var(--chart-blue)" stroke-width="2.5"/>
          ${step >= 1 ? `<path d="M415,52 Q525,152 695,62" fill="none" stroke="var(--ink-primary)" stroke-width="2.5" stroke-dasharray="5 3"/>` : ''}
          ${step >= 2 ? `
            <circle cx="534" cy="144" r="7" fill="var(--chart-emerald)"/>
            <line x1="534" y1="144" x2="534" y2="205" stroke="var(--chart-emerald)" stroke-dasharray="4 3"/>
            <text x="544" y="142" fill="var(--chart-emerald)" font-size="12" font-family="var(--font-mono)" font-weight="700">Q* (Min TC)</text>
          ` : ''}
        </svg>`
    },

    'anim-riskpool': {
      title: 'Safety Stock Bell Curve & √n Risk Pooling (4 WH → 1 Central)',
      steps: [
        { label: '1. Regional Uncertainty', caption: 'Each of 4 warehouses faces weekly demand SD = 250 over 3-wk lead time (SS = 712 units each).' },
        { label: '2. Decentralized Total = 2,849', caption: 'Four isolated buffers stack linearly: 4 × 712 = 2,849 units of safety stock.' },
        { label: '3. Central Pooling (√4 Factor)', caption: 'Variances add, not SDs! σ_central = √4 × 250 = 500 → Total SS drops 50% to 1,425 units!' }
      ],
      render: (step) => `
        <svg class="anim-svg" viewBox="0 0 760 250" role="img" aria-label="Risk pooling safety stock comparison">
          <rect x="28" y="26" width="330" height="198" rx="14" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="48" y="52" fill="var(--ink-primary)" font-size="13" font-weight="700">Normal Lead-Time Demand (CSL 95%)</text>
          <path d="M55,186 C110,186 135,74 190,74 C245,74 270,186 325,186" fill="var(--accent-soft)" stroke="var(--chart-blue)" stroke-width="2.5"/>
          <line x1="190" y1="74" x2="190" y2="186" stroke="var(--ink-muted)" stroke-dasharray="4 3"/>
          <line x1="248" y1="115" x2="248" y2="186" stroke="var(--chart-emerald)" stroke-width="2.5"/>
          <text x="190" y="206" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-family="var(--font-mono)">μ_L</text>
          <text x="258" y="206" text-anchor="middle" fill="var(--chart-emerald)" font-size="11" font-family="var(--font-mono)" font-weight="700">ROP = μ_L + SS</text>

          <rect x="382" y="26" width="350" height="198" rx="14" fill="var(--bg-surface)" stroke="var(--border-hairline)"/>
          <text x="404" y="52" fill="var(--ink-primary)" font-size="13" font-weight="700">Safety Stock Pooling Savings</text>
          <rect x="420" y="84" width="240" height="36" rx="8" fill="var(--chart-amber)" opacity="0.88"/>
          <text x="432" y="107" fill="#fff" font-size="12" font-weight="700" font-family="var(--font-mono)">4 Regional WH: 2,849 units</text>
          ${step >= 2 ? `
            <rect x="420" y="142" width="120" height="36" rx="8" fill="var(--chart-emerald)"/>
            <text x="432" y="165" fill="#fff" font-size="12" font-weight="700" font-family="var(--font-mono)">1 Central: 1,425 (−50%)</text>
          ` : `<text x="420" y="164" fill="var(--ink-muted)" font-size="12">Step forward to pool via √4…</text>`}
        </svg>`
    },

    'anim-transport': {
      title: 'Sea vs Air Pipeline Stock & Cross-Docking (Sessions 10, 15.2 & Studio 3)',
      steps: [
        { label: '1. Sea Freight (4-wk Pipeline)', caption: 'Sea carries Q=400 (200 cycle + 400 in-transit = 600 avg stock) — cheap freight but huge capital lockup.' },
        { label: '2. Air Freight (1-wk Pipeline)', caption: 'Air carries Q=100 (50 cycle + 100 in-transit = 150 avg stock) — wins on High-End & flips Medium with SS!' },
        { label: '3. Cross-Docking Hub O', caption: 'Studio Session 3: consolidating 3 plants at hub O cuts weekly distance 3,744 → 1,296 km & wins at ₹1.65L.' }
      ],
      render: (step) => `
        <svg class="anim-svg" viewBox="0 0 760 250" role="img" aria-label="Transport pipeline inventory and cross docking diagram">
          <rect x="30" y="34" width="330" height="184" rx="14" fill="var(--bg-surface)" stroke="${step === 0 ? 'var(--chart-amber)' : 'var(--border-hairline)'}" stroke-width="2"/>
          <text x="50" y="64" fill="var(--ink-primary)" font-size="13" font-weight="700">Sea (L = 4 wks · Q = 400)</text>
          <rect x="50" y="88" width="95" height="34" rx="8" fill="var(--chart-blue)"/>
          <text x="97" y="109" text-anchor="middle" fill="#fff" font-size="11" font-family="var(--font-mono)">Cycle 200</text>
          <rect x="152" y="88" width="185" height="34" rx="8" fill="var(--chart-amber)"/>
          <text x="244" y="109" text-anchor="middle" fill="#fff" font-size="11" font-family="var(--font-mono)">Pipeline 400 (Ex-Works)</text>
          <text x="50" y="156" fill="var(--ink-secondary)" font-size="12" font-family="var(--font-mono)">Avg Total: 600 units · +120 SS</text>
          <text x="50" y="182" fill="var(--chart-rose)" font-size="12" font-weight="700">HE + ME lose to Air w/ Safety Stock</text>

          <rect x="394" y="34" width="336" height="184" rx="14" fill="var(--bg-surface)" stroke="${step >= 1 ? 'var(--chart-emerald)' : 'var(--border-hairline)'}" stroke-width="2"/>
          <text x="414" y="64" fill="var(--ink-primary)" font-size="13" font-weight="700">${step === 2 ? 'Cross-Dock Hub O (₹164,784/yr)' : 'Air (L = 1 wk · Q = 100)'}</text>
          <rect x="414" y="88" width="46" height="34" rx="8" fill="var(--chart-blue)"/>
          <rect x="466" y="88" width="70" height="34" rx="8" fill="var(--chart-emerald)"/>
          <text x="550" y="109" fill="var(--ink-primary)" font-size="11" font-family="var(--font-mono)">Avg: 150 units (−75%)</text>
          <text x="414" y="156" fill="var(--ink-secondary)" font-size="12" font-family="var(--font-mono)">
            ${step === 2 ? '1,296 km/wk · ₹18k Holding + ₹12k Rent' : 'HE: ₹27.12L vs Sea ₹33.48L'}
          </text>
          <text x="414" y="182" fill="var(--chart-emerald)" font-size="12" font-weight="700">
            ${step === 2 ? 'Beats Direct (₹1.84L) & Milk Run (₹1.80L)' : 'ME: ₹25.02L (Flips to Air!)'}
          </text>
        </svg>`
    },

    'anim-pert': {
      title: 'PERT/CPM Forward-Backward Pass & Normal Tail (Session 15.1 Flagship)',
      steps: [
        { label: '1. AON Network & T_E', caption: 'Compute T_E = (a+4m+b)/6 for A(6), B(8), C(8), D(18), E(10), F(8), G(2), H(7).' },
        { label: '2. Forward Pass (MAX at Merge)', caption: 'At merge node H (from F=40 & G=26), take MAX = 40 → Project Expected Duration = 47 days.' },
        { label: '3. Backward Pass & Critical Path', caption: 'Critical Path A → B → D → F → H has Slack = 0; C-E-G carries 14 days of slack.' },
        { label: '4. Critical Path SD & P(>45)', caption: 'Sum variances on CP ONLY → σ_CP = 3.50. Because 45 < 47, P(not finishing in 45) = 71.6%!' }
      ],
      render: (step) => {
        const cpColor = step >= 2 ? 'var(--chart-rose)' : 'var(--chart-blue)';
        const nodes = [
          { id: 'A', x: 32, y: 98, d: 6, es: 0, ef: 6, cp: true },
          { id: 'B', x: 158, y: 42, d: 8, es: 6, ef: 14, cp: true },
          { id: 'C', x: 158, y: 154, d: 8, es: 6, ef: 14, cp: false },
          { id: 'D', x: 294, y: 42, d: 18, es: 14, ef: 32, cp: true },
          { id: 'E', x: 294, y: 154, d: 10, es: 14, ef: 24, cp: false },
          { id: 'F', x: 430, y: 42, d: 8, es: 32, ef: 40, cp: true },
          { id: 'G', x: 430, y: 154, d: 2, es: 24, ef: 26, cp: false },
          { id: 'H', x: 566, y: 98, d: 7, es: 40, ef: 47, cp: true }
        ];
        const edges = [['A','B'],['A','C'],['B','D'],['C','E'],['D','F'],['E','G'],['F','H'],['G','H']];
        const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
        return `
          <svg class="anim-svg" viewBox="0 0 760 240" role="img" aria-label="PERT AON critical path network diagram">
            ${edges.map(([u,v]) => {
              const a = byId[u], b = byId[v];
              const isCp = a.cp && b.cp && step >= 2;
              return `<line x1="${a.x+92}" y1="${a.y+26}" x2="${b.x}" y2="${b.y+26}" stroke="${isCp ? cpColor : 'var(--border-strong)'}" stroke-width="${isCp ? 3 : 1.5}"/>`;
            }).join('')}
            ${nodes.map(n => `
              <rect x="${n.x}" y="${n.y}" width="92" height="52" rx="10" fill="var(--bg-surface)" stroke="${n.cp && step >= 2 ? cpColor : 'var(--border-strong)'}" stroke-width="${n.cp && step >= 2 ? 2.5 : 1.5}"/>
              <text x="${n.x+46}" y="${n.y+22}" text-anchor="middle" fill="var(--ink-primary)" font-size="13" font-weight="700">${n.id} (${n.d})</text>
              <text x="${n.x+46}" y="${n.y+41}" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5" font-family="var(--font-mono)">
                ${step >= 1 ? `${n.es} → ${n.ef}` : 'T_E = ' + n.d}
              </text>
            `).join('')}
            ${step === 3 ? `
              <rect x="668" y="54" width="84" height="132" rx="12" fill="var(--feedback-success-bg)" stroke="var(--feedback-success-border)"/>
              <text x="710" y="96" text-anchor="middle" fill="var(--feedback-success-ink)" font-size="11" font-weight="700">μ = 47</text>
              <text x="710" y="118" text-anchor="middle" fill="var(--feedback-success-ink)" font-size="11" font-weight="700">σ = 3.50</text>
              <text x="710" y="146" text-anchor="middle" fill="var(--feedback-success-ink)" font-size="11" font-weight="700">P(&gt;45)</text>
              <text x="710" y="166" text-anchor="middle" fill="var(--feedback-success-ink)" font-size="13" font-weight="800" font-family="var(--font-mono)">71.6%</text>
            ` : ''}
          </svg>`;
      }
    },

    'anim-toc': {
      title: 'Theory of Constraints & Drum-Buffer-Rope (Practice Q8)',
      steps: [
        { label: '1. Identify Bottleneck', caption: 'Prep (120/hr) → Cooking (75/hr) → Packing (100/hr). Cooking caps total line output at 75/hr.' },
        { label: '2. Non-Bottleneck Trap', caption: 'Boosting Prep to 150/hr adds ZERO throughput and stacks wasteful WIP queue in front of Cooking!' },
        { label: '3. Elevate Constraint + Shift', caption: 'Elevating Cooking to 110/hr raises system output to 100/hr — now Packing becomes the new constraint.' }
      ],
      render: (step) => {
        const caps = step === 0 ? [120, 75, 100] : step === 1 ? [150, 75, 100] : [120, 110, 100];
        const names = ['Preparation', 'Cooking', 'Packing'];
        const bIdx = step <= 1 ? 1 : 2;
        return `
          <svg class="anim-svg" viewBox="0 0 760 240" role="img" aria-label="Theory of constraints bottleneck flow diagram">
            ${names.map((nm, i) => {
              const x = 44 + i * 240;
              const isB = i === bIdx;
              return `
                <rect x="${x}" y="60" width="184" height="106" rx="14" fill="${isB ? 'var(--feedback-error-bg)' : 'var(--bg-surface)'}" stroke="${isB ? 'var(--chart-rose)' : 'var(--border-strong)'}" stroke-width="${isB ? 2.5 : 1.5}"/>
                <text x="${x + 92}" y="94" text-anchor="middle" fill="var(--ink-primary)" font-size="14" font-weight="700">${nm}</text>
                <text x="${x + 92}" y="122" text-anchor="middle" fill="${isB ? 'var(--chart-rose)' : 'var(--chart-blue)'}" font-size="16" font-weight="800" font-family="var(--font-mono)">${caps[i]} / hr</text>
                <text x="${x + 92}" y="148" text-anchor="middle" fill="var(--ink-muted)" font-size="11">${isB ? 'BOTTLENECK (Drum)' : (i === 0 && step === 1 ? 'WIP Pile-up!' : 'Non-constraint')}</text>
              `;
            }).join('')}
            <rect x="210" y="190" width="340" height="34" rx="17" fill="var(--feedback-success-bg)" stroke="var(--feedback-success-border)"/>
            <text x="380" y="212" text-anchor="middle" fill="var(--feedback-success-ink)" font-size="12.5" font-weight="700" font-family="var(--font-mono)">
              System Max Output: ${step <= 1 ? '75 units/hr' : '100 units/hr (+33%)'}
            </text>
          </svg>`;
      }
    },

    'anim-circular': {
      title: 'Reverse Logistics Disposition & Net Recovery Value (RMG Session 14)',
      steps: [
        { label: '1. Return & Early Inspection', caption: 'Uncertain returns enter fast Inspection & Grading to preserve remaining resale value.' },
        { label: '2. NRV Disposition Routing', caption: 'Compare Net Recovery Value = Expected Resale − Recovery Costs across Restock, Repair, Refurbish, Remanufacture.' },
        { label: '3. Smartphone Example (₹5,600)', caption: '₹8,000 resale − (₹400 transport + ₹200 test + ₹1,500 repair + ₹300 pack) = ₹5,600 NRV!' }
      ],
      render: (step) => `
        <svg class="anim-svg" viewBox="0 0 760 240" role="img" aria-label="Reverse logistics disposition waterfall">
          <rect x="28" y="80" width="176" height="84" rx="14" fill="var(--bg-surface)" stroke="var(--chart-blue)" stroke-width="2"/>
          <text x="116" y="114" text-anchor="middle" fill="var(--ink-primary)" font-size="13" font-weight="700">Inspect & Grade</text>
          <text x="116" y="136" text-anchor="middle" fill="var(--ink-muted)" font-size="11">Condition Check</text>

          ${[
            { y: 24, t: 'Restock (Unopened)', v: 'Full Retail', c: 'var(--chart-emerald)' },
            { y: 84, t: 'Refurbish (NRV > 0)', v: '₹5,600 Net', c: 'var(--chart-blue)' },
            { y: 144, t: 'Remanufacture', v: 'OEM Spec', c: 'var(--chart-violet)' },
            { y: 196, t: 'Recycle / Dispose', v: 'EPR Compliant', c: 'var(--ink-muted)' }
          ].map((r, idx) => `
            <line x1="206" y1="122" x2="292" y2="${r.y + 20}" stroke="${step >= 1 ? r.c : 'var(--border-hairline)'}" stroke-width="2"/>
            <rect x="296" y="${r.y}" width="424" height="38" rx="10" fill="var(--bg-surface)" stroke="${step === 2 && idx === 1 ? 'var(--chart-emerald)' : 'var(--border-hairline)'}" stroke-width="${step === 2 && idx === 1 ? 2.5 : 1.2}"/>
            <text x="316" y="${r.y + 24}" fill="var(--ink-primary)" font-size="12.5" font-weight="700">${r.t}</text>
            <text x="698" y="${r.y + 24}" text-anchor="end" fill="${r.c}" font-size="12" font-family="var(--font-mono)" font-weight="700">${r.v}</text>
          `).join('')}
        </svg>`
    },

    'anim-orientation': {
      title: 'Structured Case-Solving Loop (Thesis → Framework → Trade-off)',
      steps: [
        { label: '1. Lead with 1-Line Thesis', caption: 'Open every exam answer with an unambiguous verdict so examiners immediately know your stance.' },
        { label: '2. Apply Core Framework', caption: 'Map facts systematically onto course tools (Value Stick, RDE, ELM, SCQA/MECE).' },
        { label: '3. Quantify Trade-Offs & Risks', caption: 'Support your verdict with unit numbers, assumptions, and Examiner\'s Eye edge checks.' }
      ],
      render: (step) => `
        <svg class="anim-svg" viewBox="0 0 760 200" role="img" aria-label="Structured case solving flow">
          ${['1. 1-Line Thesis', '2. Core Framework', '3. Trade-offs & Rubric'].map((t, i) => {
            const x = 40 + i * 240;
            const active = i <= step;
            return `
              <rect x="${x}" y="54" width="200" height="92" rx="16" fill="${active ? 'var(--feedback-neutral-bg)' : 'var(--bg-surface)'}" stroke="${active ? 'var(--chart-blue)' : 'var(--border-hairline)'}" stroke-width="2"/>
              <text x="${x + 100}" y="106" text-anchor="middle" fill="var(--ink-primary)" font-size="13.5" font-weight="700">${t}</text>
            `;
          }).join('')}
        </svg>`
    }
  };

  const instances = new Map();

  function mount(container, visualId) {
    const spec = SPECS[visualId] || SPECS['anim-orientation'];
    const id = 'anim_' + Math.random().toString(36).slice(2, 8);
    const state = { step: 0, playing: false, speed: 1, timer: null };
    instances.set(id, { spec, state, container });

    function draw() {
      const s = spec.steps[state.step];
      container.innerHTML = `
        <div class="anim-stage" data-anim-id="${id}">
          <div class="anim-toolbar">
            <div>
              <span class="micro-label">Interactive Visual · Step ${state.step + 1} of ${spec.steps.length}</span>
              <strong>${spec.title}</strong>
            </div>
            <div class="anim-controls">
              <button type="button" class="pill-btn pill-btn-primary" data-act="play" aria-label="${state.playing ? 'Pause animation' : 'Play animation'}">
                ${state.playing ? '⏸ Pause' : '▶ Play'}
              </button>
              <button type="button" class="pill-btn" data-act="prev" aria-label="Step backward">◀</button>
              <button type="button" class="pill-btn" data-act="next" aria-label="Step forward">▶</button>
              <button type="button" class="pill-btn" data-act="reset" aria-label="Reset animation">↺ Reset</button>
              <button type="button" class="pill-btn mono" data-act="speed" aria-label="Toggle animation speed">${state.speed}x</button>
            </div>
          </div>
          <div class="anim-canvas-wrap">${spec.render(state.step)}</div>
          <div class="anim-caption"><strong>${s.label}:</strong> ${s.caption}</div>
        </div>`;

      container.querySelector('[data-act="play"]').onclick = () => togglePlay();
      container.querySelector('[data-act="prev"]').onclick = () => { stop(); state.step = (state.step - 1 + spec.steps.length) % spec.steps.length; draw(); };
      container.querySelector('[data-act="next"]').onclick = () => { stop(); state.step = (state.step + 1) % spec.steps.length; draw(); };
      container.querySelector('[data-act="reset"]').onclick = () => { stop(); state.step = 0; draw(); };
      container.querySelector('[data-act="speed"]').onclick = () => {
        state.speed = state.speed === 1 ? 1.5 : state.speed === 1.5 ? 0.5 : 1;
        if (state.playing) { stop(); start(); } else draw();
      };
    }

    function stop() {
      state.playing = false;
      if (state.timer) { clearInterval(state.timer); state.timer = null; }
    }
    function start() {
      if (reducedMotion) {
        state.playing = false;
        state.step = (state.step + 1) % spec.steps.length;
        draw();
        return;
      }
      state.playing = true;
      draw();
      state.timer = setInterval(() => {
        state.step = (state.step + 1) % spec.steps.length;
        draw();
      }, Math.round(2400 / state.speed));
    }
    function togglePlay() {
      if (state.playing) { stop(); draw(); } else start();
    }

    draw();
  }

  return { mount };
})();
