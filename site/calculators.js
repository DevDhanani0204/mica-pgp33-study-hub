/* ==========================================================================
   Formula Lab: 8 Live Interactive OSCM Calculators
   ========================================================================== */

window.StudyCalculators = (function () {
  function fmt(n, d = 2) {
    return Number.isFinite(n) ? n.toLocaleString('en-IN', { maximumFractionDigits: d }) : '—';
  }

  function normInv(p) {
    // Acklam rational approximation for standard normal inverse
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const plow = 0.02425, phigh = 1 - plow;
    if (p <= 0 || p >= 1) return 0;
    let q, r;
    if (p < plow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
    }
    if (p <= phigh) {
      q = p - 0.5; r = q * q;
      return (((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q / (((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1);
    }
    q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5]) / ((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1);
  }

  function normCdf(z) {
    // Abramowitz & Stegun erf approximation
    const sign = z < 0 ? -1 : 1;
    const x = Math.abs(z) / Math.sqrt(2);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429*t - 1.453152027)*t) + 1.421413741)*t - 0.284496736)*t + 0.254829592)*t * Math.exp(-x*x);
    return 0.5 * (1 + sign * y);
  }

  function renderAll(root) {
    root.innerHTML = `
      <div class="calc-grid">
        <div class="calc-card" id="calc-eoq">
          <span class="micro-label">3.1 · EOQ & Carrying Cost</span>
          <h3>Economic Order Quantity</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="eoq-d">Annual Demand (D)</label><input id="eoq-d" class="field-input" type="number" value="12000" min="1"></div>
            <div class="field-group"><label for="eoq-s">Order Cost (S)</label><input id="eoq-s" class="field-input" type="number" value="4000" min="1"></div>
            <div class="field-group"><label for="eoq-c">Unit Cost (C)</label><input id="eoq-c" class="field-input" type="number" value="500" min="0.01" step="any"></div>
            <div class="field-group"><label for="eoq-i">Holding Rate % (i)</label><input id="eoq-i" class="field-input" type="number" value="20" min="0.1" step="0.5"></div>
          </div>
          <div class="calc-output" id="eoq-out"></div>
        </div>

        <div class="calc-card" id="calc-safety">
          <span class="micro-label">3.2 · Safety Stock & ROP</span>
          <h3>Normal Z-Score & Buffer Lab</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="ss-mu">Period Mean Demand (μ)</label><input id="ss-mu" class="field-input" type="number" value="250" min="0"></div>
            <div class="field-group"><label for="ss-sd">Period Std Dev (σ)</label><input id="ss-sd" class="field-input" type="number" value="22" min="0" step="any"></div>
            <div class="field-group"><label for="ss-l">Lead Time (L)</label><input id="ss-l" class="field-input" type="number" value="1" min="0.1" step="any"></div>
            <div class="field-group"><label for="ss-csl">Target CSL (%)</label><input id="ss-csl" class="field-input" type="number" value="99" min="50" max="99.9" step="0.1"></div>
          </div>
          <div class="calc-output" id="ss-out"></div>
        </div>

        <div class="calc-card" id="calc-pooling">
          <span class="micro-label">3.2 · Network Centralization</span>
          <h3>Risk Pooling (n Regional vs 1 Central)</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="rp-n">Regions (n)</label><input id="rp-n" class="field-input" type="number" value="4" min="2" max="20"></div>
            <div class="field-group"><label for="rp-d">Weekly Demand/WH</label><input id="rp-d" class="field-input" type="number" value="900" min="1"></div>
            <div class="field-group"><label for="rp-sd">Weekly SD/WH</label><input id="rp-sd" class="field-input" type="number" value="250" min="0"></div>
            <div class="field-group"><label for="rp-l">Lead Time (wks)</label><input id="rp-l" class="field-input" type="number" value="3" min="1"></div>
            <div class="field-group"><label for="rp-h">Annual Hold ₹/unit</label><input id="rp-h" class="field-input" type="number" value="176" min="1"></div>
            <div class="field-group"><label for="rp-df">Extra Delivery ₹/unit</label><input id="rp-df" class="field-input" type="number" value="8" step="any"></div>
          </div>
          <div class="calc-output" id="rp-out"></div>
        </div>

        <div class="calc-card" id="calc-transport">
          <span class="micro-label">3.3 · Ex-Works Mode Selection</span>
          <h3>Rail vs Road Total Cost Comparator</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="tr-d">Annual Demand</label><input id="tr-d" class="field-input" type="number" value="4800" min="1"></div>
            <div class="field-group"><label for="tr-s">Order Cost ($)</label><input id="tr-s" class="field-input" type="number" value="180" min="1"></div>
            <div class="field-group"><label for="tr-c">Unit Cost ($)</label><input id="tr-c" class="field-input" type="number" value="120" min="1"></div>
            <div class="field-group"><label for="tr-i">Hold Rate %</label><input id="tr-i" class="field-input" type="number" value="20" min="1"></div>
            <div class="field-group"><label for="tr-l1">Mode A Days / $/unit</label><input id="tr-l1" class="field-input" type="text" value="9, 260"></div>
            <div class="field-group"><label for="tr-l2">Mode B Days / $/unit</label><input id="tr-l2" class="field-input" type="text" value="6, 320"></div>
          </div>
          <div class="calc-output" id="tr-out"></div>
        </div>

        <div class="calc-card" id="calc-pert">
          <span class="micro-label">4.1 · PERT Probability</span>
          <h3>Beta Activity & Project Deadline</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="pt-a">Optimistic (a)</label><input id="pt-a" class="field-input" type="number" value="4" min="0"></div>
            <div class="field-group"><label for="pt-m">Most Likely (m)</label><input id="pt-m" class="field-input" type="number" value="6" min="0"></div>
            <div class="field-group"><label for="pt-b">Pessimistic (b)</label><input id="pt-b" class="field-input" type="number" value="14" min="0"></div>
            <div class="field-group"><label for="pt-cp">CP Mean / SD / Target</label><input id="pt-cp" class="field-input" type="text" value="47, 3.5, 45"></div>
          </div>
          <div class="calc-output" id="pt-out"></div>
        </div>

        <div class="calc-card" id="calc-forecast">
          <span class="micro-label">2.1 · Exponential Smoothing</span>
          <h3>SES Responsiveness Lab</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="fc-a">Actual Series (comma)</label><input id="fc-a" class="field-input" type="text" value="107, 125, 115, 118, 108"></div>
            <div class="field-group"><label for="fc-f1">Initial F1</label><input id="fc-f1" class="field-input" type="number" value="110"></div>
            <div class="field-group"><label for="fc-al">Alpha (α: 0.05–0.95)</label><input id="fc-al" class="field-input" type="number" value="0.30" min="0.05" max="0.95" step="0.05"></div>
          </div>
          <div class="calc-output" id="fc-out"></div>
        </div>

        <div class="calc-card" id="calc-aggplan">
          <span class="micro-label">2.2 · Aggregate Planning</span>
          <h3>Chase vs Level Cost Checker</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="ag-dem">Monthly Demands</label><input id="ag-dem" class="field-input" type="text" value="200, 260, 180"></div>
            <div class="field-group"><label for="ag-u">Units/Worker/Mo</label><input id="ag-u" class="field-input" type="number" value="20" min="1"></div>
            <div class="field-group"><label for="ag-w0">Start / Level Workers</label><input id="ag-w0" class="field-input" type="text" value="9, 11"></div>
            <div class="field-group"><label for="ag-cost">Hire, Layoff, Hold</label><input id="ag-cost" class="field-input" type="text" value="2800, 2200, 90"></div>
          </div>
          <div class="calc-output" id="ag-out"></div>
        </div>

        <div class="calc-card" id="calc-sequencing">
          <span class="micro-label">4.2 · Shop-Floor Dispatching</span>
          <h3>Job Sequencing Rule Solver</h3>
          <div class="calc-inputs">
            <div class="field-group"><label for="sq-jobs">Jobs (p:d comma)</label><input id="sq-jobs" class="field-input" type="text" value="A:3:7, B:6:20, C:2:5, D:5:13, E:4:16, F:3:22"></div>
            <div class="field-group">
              <label for="sq-rule">Rule</label>
              <select id="sq-rule" class="field-input">
                <option value="cr">CR (Critical Ratio)</option>
                <option value="spt">SPT (Shortest Processing)</option>
                <option value="edd">EDD (Earliest Due Date)</option>
                <option value="slack">Minimum Slack</option>
                <option value="lpt">LPT (Longest Processing)</option>
              </select>
            </div>
          </div>
          <div class="calc-output" id="sq-out"></div>
        </div>
      </div>
    `;

    function updateEOQ() {
      const D = +root.querySelector('#eoq-d').value || 0;
      const S = +root.querySelector('#eoq-s').value || 0;
      const C = +root.querySelector('#eoq-c').value || 0;
      const i = (+root.querySelector('#eoq-i').value || 0) / 100;
      const H = i * C;
      const Q = H > 0 ? Math.sqrt((2 * D * S) / H) : 0;
      const orders = Q > 0 ? D / Q : 0;
      const oc = orders * S;
      const hc = (Q / 2) * H;
      root.querySelector('#eoq-out').innerHTML = `
        <div class="calc-kpi">Q* = ${fmt(Q, 2)} units</div>
        <div>H = ${fmt(i, 2)} × ${fmt(C)} = <strong>${fmt(H)}</strong>/unit/yr · Orders = <strong>${fmt(orders, 2)}</strong>/yr</div>
        <div>Ordering Cost = <strong>${fmt(oc)}</strong> · Holding Cost = <strong>${fmt(hc)}</strong> · Total = <strong>${fmt(oc + hc)}</strong></div>`;
    }

    function updateSS() {
      const mu = +root.querySelector('#ss-mu').value || 0;
      const sd = +root.querySelector('#ss-sd').value || 0;
      const L = +root.querySelector('#ss-l').value || 1;
      const csl = Math.min(99.9, Math.max(50, +root.querySelector('#ss-csl').value || 95)) / 100;
      const z = normInv(csl);
      const sdL = sd * Math.sqrt(L);
      const ss = z * sdL;
      const rop = mu * L + ss;
      root.querySelector('#ss-out').innerHTML = `
        <div class="calc-kpi">SS = ${fmt(ss, 1)} · ROP = ${fmt(rop, 1)}</div>
        <div>z = <strong>${fmt(z, 3)}</strong> · σ_L = ${fmt(sd)} × √${fmt(L)} = <strong>${fmt(sdL, 2)}</strong> · μ_L = <strong>${fmt(mu * L, 1)}</strong></div>`;
    }

    function updatePooling() {
      const n = Math.max(2, +root.querySelector('#rp-n').value || 4);
      const d = +root.querySelector('#rp-d').value || 0;
      const sd = +root.querySelector('#rp-sd').value || 0;
      const L = +root.querySelector('#rp-l').value || 1;
      const h = +root.querySelector('#rp-h').value || 0;
      const df = +root.querySelector('#rp-df').value || 0;
      const z = 1.645;
      const ssReg = n * z * sd * Math.sqrt(L);
      const ssCen = Math.sqrt(n) * z * sd * Math.sqrt(L);
      const invSave = (ssReg - ssCen) * h;
      const delExtra = df * n * d * 52;
      root.querySelector('#rp-out').innerHTML = `
        <div class="calc-kpi">SS: ${fmt(ssReg, 0)} → ${fmt(ssCen, 0)} (−${fmt((1 - 1 / Math.sqrt(n)) * 100, 1)}%)</div>
        <div>Annual SS Holding Saved: <strong>₹${fmt(invSave, 0)}</strong></div>
        <div>Extra Outbound Freight (52 wks): <strong>₹${fmt(delExtra, 0)}</strong> · Break-even Facility Savings Needed: <strong>₹${fmt(Math.max(0, delExtra - invSave), 0)}</strong></div>`;
    }

    function updateTransport() {
      const D = +root.querySelector('#tr-d').value || 0;
      const S = +root.querySelector('#tr-s').value || 0;
      const C = +root.querySelector('#tr-c').value || 0;
      const i = (+root.querySelector('#tr-i').value || 20) / 100;
      const [l1, f1] = root.querySelector('#tr-l1').value.split(',').map(Number);
      const [l2, f2] = root.querySelector('#tr-l2').value.split(',').map(Number);
      const H = i * C;
      const Q = Math.sqrt((2 * D * S) / H);
      const base = (Q / 2) * H + (D / Q) * S;
      const p1 = (D * (l1 || 0) / 365) * H, t1 = base + p1 + D * (f1 || 0);
      const p2 = (D * (l2 || 0) / 365) * H, t2 = base + p2 + D * (f2 || 0);
      root.querySelector('#tr-out').innerHTML = `
        <div class="calc-kpi">EOQ = ${fmt(Q, 1)} · Winner: ${t1 <= t2 ? 'Mode A' : 'Mode B'}</div>
        <div>Mode A: Pipe $${fmt(p1, 0)} + Total <strong>$${fmt(t1, 0)}</strong></div>
        <div>Mode B: Pipe $${fmt(p2, 0)} + Total <strong>$${fmt(t2, 0)}</strong> (Δ = $${fmt(Math.abs(t1 - t2), 0)})</div>`;
    }

    function updatePERT() {
      const a = +root.querySelector('#pt-a').value || 0;
      const m = +root.querySelector('#pt-m').value || 0;
      const b = +root.querySelector('#pt-b').value || 0;
      const te = (a + 4 * m + b) / 6;
      const sdAct = (b - a) / 6;
      const [mu, sd, target] = root.querySelector('#pt-cp').value.split(',').map(Number);
      const z = sd > 0 ? ((target - mu) / sd) : 0;
      const pLess = normCdf(z) * 100;
      root.querySelector('#pt-out').innerHTML = `
        <div class="calc-kpi">Activity T_E = ${fmt(te, 2)} · σ² = ${fmt(sdAct * sdAct, 2)}</div>
        <div>CP Z(${fmt(target, 1)}) = <strong>${fmt(z, 3)}</strong> → P(≤${target}) = <strong>${fmt(pLess, 1)}%</strong> · P(&gt;${target}) = <strong>${fmt(100 - pLess, 1)}%</strong></div>`;
    }

    function updateForecast() {
      const actual = root.querySelector('#fc-a').value.split(',').map(s => +s.trim()).filter(n => !Number.isNaN(n));
      let f = +root.querySelector('#fc-f1').value || (actual[0] || 0);
      const al = Math.min(0.99, Math.max(0.01, +root.querySelector('#fc-al').value || 0.3));
      let sumAbs = 0, sumSq = 0, sumPct = 0;
      const rows = actual.map((act, idx) => {
        if (idx > 0) f = f + al * (actual[idx - 1] - f);
        const e = act - f;
        sumAbs += Math.abs(e); sumSq += e * e; sumPct += act ? (Math.abs(e) / act) * 100 : 0;
        return fmt(f, 1);
      });
      const n = actual.length || 1;
      root.querySelector('#fc-out').innerHTML = `
        <div class="calc-kpi">MAD = ${fmt(sumAbs / n, 2)} · MAPE = ${fmt(sumPct / n, 2)}%</div>
        <div>Forecasts: [${rows.join(', ')}] · Next F = <strong>${fmt(f + al * ((actual[n - 1] || 0) - f), 2)}</strong></div>`;
    }

    function updateAgg() {
      const dem = root.querySelector('#ag-dem').value.split(',').map(s => +s.trim()).filter(n => !Number.isNaN(n));
      const u = +root.querySelector('#ag-u').value || 20;
      const [w0, wLvl] = root.querySelector('#ag-w0').value.split(',').map(Number);
      const [cH, cL, cHold] = root.querySelector('#ag-cost').value.split(',').map(Number);
      let prev = w0 || 0, chaseCost = 0;
      dem.forEach(d => {
        const req = Math.ceil(d / u);
        if (req > prev) chaseCost += (req - prev) * (cH || 0);
        else chaseCost += (prev - req) * (cL || 0);
        prev = req;
      });
      let inv = 0, lvlHold = 0, minInv = 0;
      const prod = (wLvl || 0) * u;
      dem.forEach(d => {
        inv = inv + prod - d;
        if (inv < minInv) minInv = inv;
        if (inv > 0) lvlHold += inv * (cHold || 0);
      });
      const upfront = (wLvl > w0 ? (wLvl - w0) * (cH || 0) : (w0 - wLvl) * (cL || 0));
      root.querySelector('#ag-out').innerHTML = `
        <div class="calc-kpi">Chase: ₹${fmt(chaseCost, 0)} vs Level: ₹${fmt(upfront + lvlHold, 0)}</div>
        <div>${minInv < 0 ? `<strong style="color:var(--chart-rose)">⚠ Level has ${Math.abs(minInv)}-unit shortage mid-horizon!</strong>` : `Level ending inv stays feasible (≥0).`}</div>`;
    }

    function updateSeq() {
      const items = root.querySelector('#sq-jobs').value.split(',').map(s => {
        const [name, p, d] = s.trim().split(':');
        return { name: name || '?', p: +p || 0, d: +d || 0 };
      }).filter(x => x.p > 0);
      const rule = root.querySelector('#sq-rule').value;
      items.sort((a, b) => {
        if (rule === 'spt') return a.p - b.p;
        if (rule === 'lpt') return b.p - a.p;
        if (rule === 'edd') return a.d - b.d;
        if (rule === 'slack') return (a.d - a.p) - (b.d - b.p);
        return (a.d / a.p) - (b.d / b.p);
      });
      let t = 0, totLate = 0, totFlow = 0;
      const seq = items.map(j => {
        t += j.p; totFlow += t;
        const late = Math.max(0, t - j.d);
        totLate += late;
        return `${j.name}(F=${t},L=${late})`;
      });
      root.querySelector('#sq-out').innerHTML = `
        <div class="calc-kpi">Total Tardiness = ${totLate} · Avg Flow = ${fmt(totFlow / (items.length || 1), 2)}</div>
        <div class="mono" style="font-size:0.78rem">${seq.join(' → ')}</div>`;
    }

    const pairs = [
      ['#calc-eoq', updateEOQ], ['#calc-safety', updateSS], ['#calc-pooling', updatePooling],
      ['#calc-transport', updateTransport], ['#calc-pert', updatePERT], ['#calc-forecast', updateForecast],
      ['#calc-aggplan', updateAgg], ['#calc-sequencing', updateSeq]
    ];
    pairs.forEach(([sel, fn]) => {
      const card = root.querySelector(sel);
      if (!card) return;
      card.querySelectorAll('input, select').forEach(el => el.addEventListener('input', fn));
      fn();
    });
  }

  return { renderAll, normInv, normCdf };
})();
