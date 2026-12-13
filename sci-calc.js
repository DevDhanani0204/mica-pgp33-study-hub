/* ==========================================================================
   Casio fx-991EX ClassWiz Versatile Scientific Calculator Engine
   Accessible everywhere (Hub, OSCM, HBCV, Semiotics, CBMD, SCSD, All Search Bars)
   Zero eval() recursive-descent parser with SHIFT, ALPHA, S<->D, STO/RCL,
   CALC, SOLVE, Integral, Derivative, Sum, Pol/Rec, nCr/nPr, Normal CDF/InvZ
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'pgp33_scicalc_state_v1';

  const STATE = {
    open: false,
    shift: false,
    alpha: false,
    hyp: false,
    stoPending: false,
    rclPending: false,
    angle: 'DEG',      // DEG | RAD | GRA
    fmt: 'NORM',       // NORM | FIX2 | FIX4 | SCI3
    sdMode: 'DEC',     // DEC | FRAC | MIX
    expr: '',
    cursor: 0,
    lastResult: 0,
    lastResultOk: false,
    ans: 0,
    preAns: 0,
    vars: { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, X: 0, Y: 0, M: 0 },
    history: [],       // { expr, val }
    histIdx: -1,
    activeMenu: null,  // null | 'SETUP' | 'CONST' | 'CONV' | 'CLR'
    calcPrompt: null   // null | { names, idx, values }
  };

  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    if (saved) {
      if (saved.angle) STATE.angle = saved.angle;
      if (saved.fmt) STATE.fmt = saved.fmt;
      if (saved.vars) Object.assign(STATE.vars, saved.vars);
      if (typeof saved.ans === 'number') STATE.ans = saved.ans;
      if (typeof saved.preAns === 'number') STATE.preAns = saved.preAns;
      if (Array.isArray(saved.history)) STATE.history = saved.history.slice(-30);
    }
  } catch (_) {}

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        angle: STATE.angle,
        fmt: STATE.fmt,
        vars: STATE.vars,
        ans: STATE.ans,
        preAns: STATE.preAns,
        history: STATE.history.slice(-30)
      }));
    } catch (_) {}
  }

  // ---------------- Math Helpers (DEG/RAD/GRA, Gamma/Fact, Normal, Calculus) ----------------
  function toRad(v) {
    if (STATE.angle === 'DEG') return (v * Math.PI) / 180;
    if (STATE.angle === 'GRA') return (v * Math.PI) / 200;
    return v;
  }
  function fromRad(r) {
    if (STATE.angle === 'DEG') return (r * 180) / Math.PI;
    if (STATE.angle === 'GRA') return (r * 200) / Math.PI;
    return r;
  }

  function gamma(z) {
    // Lanczos approximation for non-integer factorials
    const g = 7;
    const p = [
      0.99999999999980993, 676.5203681218851, -1259.1392167224028,
      771.32342877765313, -176.61502916214059, 12.507343278686905,
      -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7
    ];
    if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
    z -= 1;
    let x = p[0];
    for (let i = 1; i < g + 2; i++) x += p[i] / (z + i);
    const t = z + g + 0.5;
    return Math.sqrt(2 * Math.PI) * Math.pow(t, z + 0.5) * Math.exp(-t) * x;
  }

  function factorial(n) {
    if (!Number.isFinite(n) || (n < 0 && Math.abs(n - Math.round(n)) < 1e-12)) {
      throw new Error('Math ERROR');
    }
    if (Math.abs(n - Math.round(n)) < 1e-12) {
      const k = Math.round(n);
      if (k > 170) return Infinity;
      let res = 1;
      for (let i = 2; i <= k; i++) res *= i;
      return res;
    }
    return gamma(n + 1);
  }

  function nCr(n, r) {
    n = Math.round(n); r = Math.round(r);
    if (r < 0 || n < 0 || r > n) throw new Error('Math ERROR');
    r = Math.min(r, n - r);
    let res = 1;
    for (let i = 1; i <= r; i++) res = (res * (n - r + i)) / i;
    return Math.round(res * 1e9) / 1e9;
  }

  function nPr(n, r) {
    n = Math.round(n); r = Math.round(r);
    if (r < 0 || n < 0 || r > n) throw new Error('Math ERROR');
    let res = 1;
    for (let i = 0; i < r; i++) res *= (n - i);
    return res;
  }

  function erf(x) {
    const sign = x < 0 ? -1 : 1;
    x = Math.abs(x);
    const t = 1 / (1 + 0.3275911 * x);
    const y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return sign * y;
  }

  function normP(z) {
    return 0.5 * (1 + erf(z / Math.SQRT2));
  }

  function invNorm(p) {
    if (p <= 0 || p >= 1) throw new Error('Math ERROR');
    const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
    const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
    const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
    const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
    const pLow = 0.02425;
    if (p < pLow) {
      const q = Math.sqrt(-2 * Math.log(p));
      return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
    }
    if (p <= 1 - pLow) {
      const q = p - 0.5;
      const r = q * q;
      return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
    }
    const q = Math.sqrt(-2 * Math.log(1 - p));
    return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1);
  }

  function primeFactorize(num) {
    if (!Number.isFinite(num) || Math.abs(num - Math.round(num)) > 1e-9 || Math.abs(num) < 2 || Math.abs(num) > 1e12) {
      return null;
    }
    let n = Math.abs(Math.round(num));
    const parts = [];
    for (let d = 2; d * d <= n; d++) {
      let c = 0;
      while (n % d === 0) { n /= d; c++; }
      if (c > 0) parts.push(c > 1 ? `${d}^${c}` : `${d}`);
    }
    if (n > 1) parts.push(`${n}`);
    return (num < 0 ? '−' : '') + parts.join(' × ');
  }

  // ---------------- Exact Fraction / Surd Formatting for S<->D ----------------
  function toFraction(val, maxDen = 10000) {
    if (!Number.isFinite(val) || Math.abs(val) > 1e7) return null;
    const sign = val < 0 ? -1 : 1;
    const x = Math.abs(val);
    let h1 = 1, h2 = 0, k1 = 0, k2 = 1, b = x;
    for (let i = 0; i < 18; i++) {
      const a = Math.floor(b);
      const h = a * h1 + h2;
      const k = a * k1 + k2;
      if (k > maxDen) break;
      h2 = h1; h1 = h;
      k2 = k1; k1 = k;
      if (Math.abs(x - h1 / k1) < 1e-11) break;
      const frac = b - a;
      if (frac < 1e-12) break;
      b = 1 / frac;
    }
    if (k1 <= 1 || Math.abs(x - h1 / k1) > 1e-9) return null;
    return { sign, num: h1, den: k1 };
  }

  function exactSymbolic(val) {
    if (!Number.isFinite(val)) return null;
    const f = toFraction(val, 2000);
    if (f) return { type: 'frac', ...f };
    // Check clean multiple of pi
    const pf = toFraction(val / Math.PI, 360);
    if (pf && pf.den <= 360 && pf.num <= 360) {
      const s = pf.sign < 0 ? '−' : '';
      const n = pf.num === 1 ? 'π' : `${pf.num}π`;
      return { type: 'sym', text: pf.den === 1 ? `${s}${n}` : `${s}${n}/${pf.den}` };
    }
    // Check clean surd k*sqrt(r)/d
    const sq = val * val;
    const sf = toFraction(sq, 100);
    if (sf && sf.num <= 500 && sf.den <= 100) {
      let rad = sf.num * sf.den;
      let out = 1;
      for (let p = 2; p * p <= rad; p++) {
        while (rad % (p * p) === 0) { rad /= p * p; out *= p; }
      }
      if (rad > 1 && rad <= 200) {
        const g = (a, b) => (b ? g(b, a % b) : a);
        const div = g(out, sf.den);
        const top = out / div;
        const bot = sf.den / div;
        const s = val < 0 ? '−' : '';
        const topTxt = (top === 1 ? '' : String(top)) + `√${rad}`;
        return { type: 'sym', text: bot === 1 ? `${s}${topTxt}` : `${s}${topTxt}/${bot}` };
      }
    }
    return null;
  }

  function formatDecimal(val) {
    if (Number.isNaN(val)) return 'Math ERROR';
    if (!Number.isFinite(val)) return val > 0 ? '∞' : '−∞';
    if (Math.abs(val) < 1e-13) val = 0;
    if (STATE.fmt === 'FIX2') return val.toFixed(2);
    if (STATE.fmt === 'FIX4') return val.toFixed(4);
    if (STATE.fmt === 'SCI3') return val.toExponential(3).replace('e+', '×10^').replace('e-', '×10^−');
    if (Math.abs(val) >= 1e10 || (val !== 0 && Math.abs(val) < 1e-6)) {
      return val.toExponential(6).replace(/\.?0+e/, 'e').replace('e+', '×10^').replace('e-', '×10^−');
    }
    const rounded = Math.round(val * 1e10) / 1e10;
    return String(rounded);
  }

  function formatDisplayResult(val) {
    if (!Number.isFinite(val) || Number.isNaN(val)) return formatDecimal(val);
    if (STATE.sdMode !== 'DEC') {
      const sym = exactSymbolic(val);
      if (sym) {
        if (sym.type === 'frac') {
          const s = sym.sign < 0 ? '−' : '';
          if (STATE.sdMode === 'MIX' && sym.num > sym.den) {
            const whole = Math.floor(sym.num / sym.den);
            const rem = sym.num % sym.den;
            return `${s}${whole} ⌟ ${rem}/${sym.den}`;
          }
          return `${s}${sym.num}/${sym.den}`;
        }
        return sym.text;
      }
    }
    return formatDecimal(val);
  }

  // ---------------- Recursive-Descent Scientific Expression Parser ----------------
  const KEYWORDS = new Set([
    'asin', 'acos', 'atan', 'asinh', 'acosh', 'atanh',
    'sinh', 'cosh', 'tanh', 'sin', 'cos', 'tan',
    'sqrt', 'cbrt', 'nthroot', 'log', 'ln', 'abs', 'round', 'fact',
    'ncr', 'npr', 'pol', 'rec', 'normp', 'invz', 'mean', 'sd', 'ranint',
    'int', 'integ', 'ddx', 'sum', 'solve'
  ]);

  function tokenize(input) {
    let s = String(input || '')
      .replace(/−/g, '-')
      .replace(/×10\^/g, '*10^')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/⌟/g, '/')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/⁻¹/g, '^(-1)')
      .replace(/π/g, ' pi ')
      .replace(/√/g, ' sqrt ')
      .replace(/∛/g, ' cbrt ')
      .replace(/∫/g, ' integ ')
      .replace(/∑|Σ/g, ' sum ')
      .replace(/d\/dx/gi, ' ddx ');

    const tokens = [];
    let i = 0;
    while (i < s.length) {
      const ch = s[i];
      if (/\s/.test(ch)) { i++; continue; }
      if (/\d|\./.test(ch)) {
        let j = i;
        while (j < s.length && /[\d.]/.test(s[j])) j++;
        if (s[j] && (s[j] === 'e' || s[j] === 'E') && /[-+\d]/.test(s[j + 1] || '')) {
          j++;
          if (s[j] === '-' || s[j] === '+') j++;
          while (j < s.length && /\d/.test(s[j])) j++;
        }
        const numVal = parseFloat(s.slice(i, j));
        if (Number.isNaN(numVal)) throw new Error('Syntax ERROR');
        tokens.push({ type: 'num', val: numVal });
        i = j;
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        let j = i;
        while (j < s.length && /[a-zA-Z0-9_]/.test(s[j])) j++;
        const raw = s.slice(i, j);
        const low = raw.toLowerCase();
        // Split variable + operator C / P e.g. 10C3 or 5P2
        if ((low === 'c' || low === 'p') && tokens.length && (tokens[tokens.length - 1].type === 'num' || tokens[tokens.length - 1].val === ')' || tokens[tokens.length - 1].type === 'var')) {
          tokens.push({ type: 'op', val: raw.toUpperCase() });
        } else if (KEYWORDS.has(low)) {
          tokens.push({ type: 'fn', val: low });
        } else if (low === 'preans') {
          tokens.push({ type: 'var', val: 'PREANS' });
        } else if (low === 'ans') {
          tokens.push({ type: 'var', val: 'ANS' });
        } else if (low === 'pi') {
          tokens.push({ type: 'num', val: Math.PI });
        } else if (low === 'e') {
          tokens.push({ type: 'num', val: Math.E });
        } else if (low === 'ran#' || low === 'ran') {
          tokens.push({ type: 'num', val: Math.random() });
        } else if (raw.length > 1 && /^[ABCDEFXYMabcdefxym]+$/.test(raw)) {
          for (const vch of raw) tokens.push({ type: 'var', val: vch.toUpperCase() });
        } else if (/^[ABCDEFXYMabcdefxym]$/.test(raw)) {
          tokens.push({ type: 'var', val: raw.toUpperCase() });
        } else {
          throw new Error('Syntax ERROR');
        }
        i = j;
        continue;
      }
      if (ch === '#') { i++; continue; }
      if ('+-*/^=!%(),:'.includes(ch)) {
        tokens.push({ type: ch === ',' || ch === ':' ? 'sep' : (ch === '(' || ch === ')' ? 'paren' : (ch === '!' || ch === '%' ? 'post' : 'op')), val: ch });
        i++;
        continue;
      }
      throw new Error('Syntax ERROR');
    }

    // Insert implicit multiplication tokens where Casio allows (2pi, 3(4), (2)(3), 2X, 2sin(30))
    const out = [];
    for (let k = 0; k < tokens.length; k++) {
      const cur = tokens[k];
      const prev = out[out.length - 1];
      if (prev) {
        const prevEndsVal = prev.type === 'num' || prev.type === 'var' || prev.val === ')' || prev.type === 'post';
        const curStartsVal = cur.type === 'num' || cur.type === 'var' || cur.type === 'fn' || cur.val === '(';
        if (prevEndsVal && curStartsVal) out.push({ type: 'op', val: '*' });
      }
      out.push(cur);
    }
    return out;
  }

  // Raw expression-text extractor for calculus / solve bounds (finds comma-split top-level args)
  function extractFnRaw(expr, fnAliases) {
    const clean = expr.trim();
    const m = clean.match(new RegExp(`^(${fnAliases.join('|')})\\((.*)\\)$`, 'i'));
    if (!m) return null;
    const inner = m[2];
    const args = [];
    let depth = 0, start = 0;
    for (let i = 0; i < inner.length; i++) {
      if (inner[i] === '(') depth++;
      else if (inner[i] === ')') depth--;
      else if (inner[i] === ',' && depth === 0) {
        args.push(inner.slice(start, i).trim());
        start = i + 1;
      }
    }
    args.push(inner.slice(start).trim());
    return args;
  }

  function evalAst(exprStr, envVars = STATE.vars) {
    const trimmed = String(exprStr || '').trim();
    if (!trimmed) throw new Error('Syntax ERROR');

    // Special top-level symbolic Calculus & Equation Solver forms
    const integArgs = extractFnRaw(trimmed, ['∫', 'integ', 'int']);
    if (integArgs && integArgs.length === 3) {
      const a = evalAst(integArgs[1], envVars);
      const b = evalAst(integArgs[2], envVars);
      const n = 100; // Simpson 1/3 rule
      const h = (b - a) / n;
      let sum = 0;
      for (let k = 0; k <= n; k++) {
        const xVal = a + k * h;
        const w = (k === 0 || k === n) ? 1 : (k % 2 === 1 ? 4 : 2);
        sum += w * evalAst(integArgs[0], { ...envVars, X: xVal });
      }
      return (h / 3) * sum;
    }

    const ddxArgs = extractFnRaw(trimmed, ['d\\/dx', 'ddx']);
    if (ddxArgs && ddxArgs.length === 2) {
      const x0 = evalAst(ddxArgs[1], envVars);
      const h = Math.max(1e-6, Math.abs(x0) * 1e-6);
      const f1 = evalAst(ddxArgs[0], { ...envVars, X: x0 + h });
      const f2 = evalAst(ddxArgs[0], { ...envVars, X: x0 - h });
      return (f1 - f2) / (2 * h);
    }

    const sumArgs = extractFnRaw(trimmed, ['∑', 'Σ', 'sum']);
    if (sumArgs && sumArgs.length === 3) {
      const a = Math.round(evalAst(sumArgs[1], envVars));
      const b = Math.round(evalAst(sumArgs[2], envVars));
      if (b - a > 10000 || b < a) throw new Error('Range ERROR');
      let acc = 0;
      for (let x = a; x <= b; x++) acc += evalAst(sumArgs[0], { ...envVars, X: x });
      return acc;
    }

    const solveArgs = extractFnRaw(trimmed, ['SOLVE', 'solve']);
    if (solveArgs && solveArgs.length >= 1) {
      const eq = solveArgs[0];
      const parts = eq.split('=');
      const fnStr = parts.length === 2 ? `(${parts[0]})-(${parts[1]})` : eq;
      let x = solveArgs[1] ? evalAst(solveArgs[1], envVars) : (envVars.X || 1);
      for (let iter = 0; iter < 60; iter++) {
        const fx = evalAst(fnStr, { ...envVars, X: x });
        if (Math.abs(fx) < 1e-11) break;
        const h = Math.max(1e-6, Math.abs(x) * 1e-6);
        const df = (evalAst(fnStr, { ...envVars, X: x + h }) - evalAst(fnStr, { ...envVars, X: x - h })) / (2 * h);
        if (Math.abs(df) < 1e-12) throw new Error('Can’t Solve');
        x = x - fx / df;
      }
      STATE.vars.X = x;
      return x;
    }

    const toks = tokenize(trimmed);
    let pos = 0;
    const peek = () => toks[pos];
    const eat = () => toks[pos++];

    function parseExpr() { return parseAdd(); }
    function parseAdd() {
      let left = parseMul();
      while (peek() && peek().type === 'op' && (peek().val === '+' || peek().val === '-')) {
        const op = eat().val;
        const right = parseMul();
        left = op === '+' ? left + right : left - right;
      }
      return left;
    }
    function parseMul() {
      let left = parseComb();
      while (peek() && peek().type === 'op' && (peek().val === '*' || peek().val === '/')) {
        const op = eat().val;
        const right = parseComb();
        if (op === '/' && right === 0) throw new Error('Math ERROR');
        left = op === '*' ? left * right : left / right;
      }
      return left;
    }
    function parseComb() {
      let left = parseUnary();
      while (peek() && peek().type === 'op' && (peek().val === 'C' || peek().val === 'P')) {
        const op = eat().val;
        const right = parseUnary();
        left = op === 'C' ? nCr(left, right) : nPr(left, right);
      }
      return left;
    }
    function parseUnary() {
      if (peek() && peek().type === 'op' && (peek().val === '-' || peek().val === '+')) {
        const op = eat().val;
        const v = parseUnary();
        return op === '-' ? -v : v;
      }
      return parsePow();
    }
    function parsePow() {
      let base = parsePostfix();
      if (peek() && peek().type === 'op' && peek().val === '^') {
        eat();
        const exp = parseUnary();
        base = Math.pow(base, exp);
      }
      return base;
    }
    function parsePostfix() {
      let val = parsePrimary();
      while (peek() && peek().type === 'post') {
        const op = eat().val;
        val = op === '!' ? factorial(val) : val / 100;
      }
      return val;
    }
    function parseArgsList() {
      const args = [];
      if (peek() && peek().val === '(') {
        eat();
        if (peek() && peek().val !== ')') {
          args.push(parseExpr());
          while (peek() && peek().type === 'sep') { eat(); args.push(parseExpr()); }
        }
        if (peek() && peek().val === ')') eat();
      } else {
        args.push(parseUnary());
      }
      return args;
    }
    function parsePrimary() {
      const t = peek();
      if (!t) throw new Error('Syntax ERROR');
      if (t.type === 'num') { eat(); return t.val; }
      if (t.type === 'var') {
        eat();
        if (t.val === 'ANS') return STATE.ans;
        if (t.val === 'PREANS') return STATE.preAns;
        return envVars[t.val] ?? 0;
      }
      if (t.val === '(') {
        eat();
        const v = parseExpr();
        if (peek() && peek().val === ')') eat();
        return v;
      }
      if (t.type === 'fn') {
        const name = eat().val;
        const args = parseArgsList();
        const a0 = args[0], a1 = args[1];
        switch (name) {
          case 'sin': return Math.abs(Math.sin(toRad(a0))) < 1e-14 ? 0 : Math.sin(toRad(a0));
          case 'cos': return Math.abs(Math.cos(toRad(a0))) < 1e-14 ? 0 : Math.cos(toRad(a0));
          case 'tan': return Math.tan(toRad(a0));
          case 'asin': if (a0 < -1 || a0 > 1) throw new Error('Math ERROR'); return fromRad(Math.asin(a0));
          case 'acos': if (a0 < -1 || a0 > 1) throw new Error('Math ERROR'); return fromRad(Math.acos(a0));
          case 'atan': return fromRad(Math.atan(a0));
          case 'sinh': return Math.sinh(a0);
          case 'cosh': return Math.cosh(a0);
          case 'tanh': return Math.tanh(a0);
          case 'asinh': return Math.asinh(a0);
          case 'acosh': if (a0 < 1) throw new Error('Math ERROR'); return Math.acosh(a0);
          case 'atanh': if (Math.abs(a0) >= 1) throw new Error('Math ERROR'); return Math.atanh(a0);
          case 'sqrt': if (a0 < 0) throw new Error('Math ERROR'); return Math.sqrt(a0);
          case 'cbrt': return Math.cbrt(a0);
          case 'nthroot': if (a0 === 0) throw new Error('Math ERROR'); return Math.pow(a1, 1 / a0);
          case 'log':
            if (args.length === 2) {
              if (a0 <= 0 || a0 === 1 || a1 <= 0) throw new Error('Math ERROR');
              return Math.log(a1) / Math.log(a0);
            }
            if (a0 <= 0) throw new Error('Math ERROR');
            return Math.log10(a0);
          case 'ln': if (a0 <= 0) throw new Error('Math ERROR'); return Math.log(a0);
          case 'abs': return Math.abs(a0);
          case 'round': return a1 != null ? Math.round(a0 * Math.pow(10, a1)) / Math.pow(10, a1) : Math.round(a0);
          case 'fact': return factorial(a0);
          case 'ncr': return nCr(a0, a1);
          case 'npr': return nPr(a0, a1);
          case 'normp': return normP(a0);
          case 'invz': return invNorm(a0);
          case 'pol': {
            const r = Math.hypot(a0, a1);
            const th = fromRad(Math.atan2(a1, a0));
            STATE.vars.X = r; STATE.vars.Y = th;
            return r;
          }
          case 'rec': {
            const x = a0 * Math.cos(toRad(a1));
            const y = a0 * Math.sin(toRad(a1));
            STATE.vars.X = x; STATE.vars.Y = y;
            return x;
          }
          case 'mean': return args.reduce((acc, v) => acc + v, 0) / args.length;
          case 'sd': {
            const m = args.reduce((acc, v) => acc + v, 0) / args.length;
            return Math.sqrt(args.reduce((acc, v) => acc + (v - m) * (v - m), 0) / args.length);
          }
          case 'ranint': {
            const lo = Math.ceil(a0), hi = Math.floor(a1);
            return Math.floor(Math.random() * (hi - lo + 1)) + lo;
          }
          default: throw new Error('Syntax ERROR');
        }
      }
      throw new Error('Syntax ERROR');
    }

    const res = parseExpr();
    if (pos < toks.length) throw new Error('Syntax ERROR');
    return res;
  }

  // ---------------- Casio fx-991EX Key Specification Table ----------------
  const FN_KEYS = [
    { id: 'optn', m: 'OPTN', s: 'CONST', a: 'NormP', mAct: 'MENU:CONST', sAct: 'MENU:CONST', aAct: 'INS:NormP(' },
    { id: 'calc', m: 'CALC', s: 'SOLVE', a: '=', mAct: 'CMD:CALC', sAct: 'INS:SOLVE(', aAct: 'INS:=' },
    { id: 'int', m: '∫dx', s: 'd/dx', a: ':', mAct: 'INS:∫(', sAct: 'INS:d/dx(', aAct: 'INS:,' },
    { id: 'xvar', m: 'x', s: 'CLR', a: 'Mean', mAct: 'INS:X', sAct: 'MENU:CLR', aAct: 'INS:Mean(' },
    { id: 'inv', m: 'x⁻¹', s: 'x!', a: 'SD', mAct: 'INS:⁻¹', sAct: 'INS:!', aAct: 'INS:SD(' },
    { id: 'logb', m: 'logₐb', s: '∑', a: 'InvZ', mAct: 'INS:log(', sAct: 'INS:∑(', aAct: 'INS:InvZ(' },

    { id: 'frac', m: 'a/b', s: 'ab/c', a: '', mAct: 'INS:/', sAct: 'CMD:MIXFRAC', aAct: '' },
    { id: 'sqrt', m: '√□', s: '∛□', a: '', mAct: 'INS:√(', sAct: 'INS:∛(', aAct: '' },
    { id: 'sq', m: 'x²', s: 'x³', a: '', mAct: 'INS:²', sAct: 'INS:³', aAct: '' },
    { id: 'pow', m: 'x^□', s: 'ˣ√□', a: '', mAct: 'INS:^', sAct: 'INS:nthRoot(', aAct: '' },
    { id: 'log', m: 'log', s: '10^', a: '', mAct: 'INS:log(', sAct: 'INS:10^(', aAct: '' },
    { id: 'ln', m: 'ln', s: 'e^', a: '', mAct: 'INS:ln(', sAct: 'INS:e^(', aAct: '' },

    { id: 'neg', m: '(−)', s: 'Fact', a: 'A', mAct: 'INS:−', sAct: 'CMD:FACT', aAct: 'VAR:A' },
    { id: 'dms', m: '°’”', s: 'CONV', a: 'B', mAct: 'CMD:CONV', sAct: 'MENU:CONV', aAct: 'VAR:B' },
    { id: 'hyp', m: 'hyp', s: 'Abs', a: 'C', mAct: 'CMD:HYP', sAct: 'INS:Abs(', aAct: 'VAR:C' },
    { id: 'sin', m: 'sin', s: 'sin⁻¹', a: 'D', mAct: 'TRIG:sin', sAct: 'INS:asin(', aAct: 'VAR:D' },
    { id: 'cos', m: 'cos', s: 'cos⁻¹', a: 'E', mAct: 'TRIG:cos', sAct: 'INS:acos(', aAct: 'VAR:E' },
    { id: 'tan', m: 'tan', s: 'tan⁻¹', a: 'F', mAct: 'TRIG:tan', sAct: 'INS:atan(', aAct: 'VAR:F' },

    { id: 'sto', m: 'RCL', s: 'STO', a: '', mAct: 'CMD:RCL', sAct: 'CMD:STO', aAct: '' },
    { id: 'eng', m: 'ENG', s: '←ENG', a: '', mAct: 'CMD:ENG1', sAct: 'CMD:ENG_1', aAct: '' },
    { id: 'lp', m: '(', s: '%', a: '', mAct: 'INS:(', sAct: 'INS:%', aAct: '' },
    { id: 'rp', m: ')', s: ',', a: 'X', mAct: 'INS:)', sAct: 'INS:,', aAct: 'VAR:X' },
    { id: 'sd', m: 'S⇔D', s: 'a/b↔', a: 'Y', mAct: 'CMD:SD', sAct: 'CMD:MIXTOGGLE', aAct: 'VAR:Y' },
    { id: 'mp', m: 'M+', s: 'M−', a: 'M', mAct: 'CMD:MPLUS', sAct: 'CMD:MMINUS', aAct: 'VAR:M' }
  ];

  const MAIN_KEYS = [
    { id: 'k7', m: '7', s: 'nPr', a: '', cls: 'scicalc-btn-num', mAct: 'INS:7', sAct: 'INS:P' },
    { id: 'k8', m: '8', s: 'nCr', a: '', cls: 'scicalc-btn-num', mAct: 'INS:8', sAct: 'INS:C' },
    { id: 'k9', m: '9', s: 'Pol', a: '', cls: 'scicalc-btn-num', mAct: 'INS:9', sAct: 'INS:Pol(' },
    { id: 'del', m: 'DEL', s: 'INS', a: '', cls: 'scicalc-btn-del', mAct: 'CMD:DEL', sAct: 'CMD:DEL' },
    { id: 'ac', m: 'AC', s: 'CLR', a: '', cls: 'scicalc-btn-ac', mAct: 'CMD:AC', sAct: 'MENU:CLR' },

    { id: 'k4', m: '4', s: 'Rec', a: '', cls: 'scicalc-btn-num', mAct: 'INS:4', sAct: 'INS:Rec(' },
    { id: 'k5', m: '5', s: 'NormP', a: '', cls: 'scicalc-btn-num', mAct: 'INS:5', sAct: 'INS:NormP(' },
    { id: 'k6', m: '6', s: 'InvZ', a: '', cls: 'scicalc-btn-num', mAct: 'INS:6', sAct: 'INS:InvZ(' },
    { id: 'mul', m: '×', s: 'nPr(', a: '', cls: 'scicalc-btn-op', mAct: 'INS:×', sAct: 'INS:nPr(' },
    { id: 'div', m: '÷', s: 'nCr(', a: '', cls: 'scicalc-btn-op', mAct: 'INS:÷', sAct: 'INS:nCr(' },

    { id: 'k1', m: '1', s: 'x!', a: '', cls: 'scicalc-btn-num', mAct: 'INS:1', sAct: 'INS:!' },
    { id: 'k2', m: '2', s: 'RanInt', a: '', cls: 'scicalc-btn-num', mAct: 'INS:2', sAct: 'INS:RanInt(' },
    { id: 'k3', m: '3', s: 'Ran#', a: '', cls: 'scicalc-btn-num', mAct: 'INS:3', sAct: 'INS:Ran#' },
    { id: 'add', m: '+', s: '∑(', a: '', cls: 'scicalc-btn-op', mAct: 'INS:+', sAct: 'INS:∑(' },
    { id: 'sub', m: '−', s: 'Abs(', a: '', cls: 'scicalc-btn-op', mAct: 'INS:−', sAct: 'INS:Abs(' },

    { id: 'k0', m: '0', s: 'Rnd', a: '', cls: 'scicalc-btn-num', mAct: 'INS:0', sAct: 'INS:round(' },
    { id: 'dot', m: '.', s: 'Ran#', a: '', cls: 'scicalc-btn-num', mAct: 'INS:.', sAct: 'INS:Ran#' },
    { id: 'exp', m: '×10ˣ', s: 'π', a: 'e', cls: 'scicalc-btn-num', mAct: 'INS:×10^', sAct: 'INS:π', aAct: 'INS:e' },
    { id: 'ans', m: 'Ans', s: 'PreAns', a: '%', cls: 'scicalc-btn-num', mAct: 'INS:Ans', sAct: 'INS:PreAns', aAct: 'INS:%' },
    { id: 'eq', m: '=', s: '≈', a: '', cls: 'scicalc-btn-eq', mAct: 'CMD:EVAL', sAct: 'CMD:EVAL_DEC' }
  ];

  // ---------------- DOM Builder & Controller ----------------
  let rootEl = null;

  function renderKeySlot(k) {
    return `
      <div class="scicalc-key-slot">
        <div class="scicalc-legends" aria-hidden="true">
          <span class="scicalc-lbl-s">${k.s || ''}</span>
          <span class="scicalc-lbl-a">${k.a || ''}</span>
        </div>
        <button type="button" class="scicalc-btn ${k.cls || ''}" data-key-id="${k.id}" title="${[k.m, k.s ? 'SHIFT: ' + k.s : '', k.a ? 'ALPHA: ' + k.a : ''].filter(Boolean).join(' · ')}">${k.m}</button>
      </div>`;
  }

  function ensureDom() {
    if (rootEl) return rootEl;
    const backdrop = document.createElement('div');
    backdrop.id = 'scicalc-backdrop';
    backdrop.className = 'scicalc-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'false');
    backdrop.setAttribute('aria-label', 'Casio fx-991EX Scientific Calculator');
    backdrop.hidden = true;

    backdrop.innerHTML = `
      <section class="scicalc-window" id="scicalc-window">
        <header class="scicalc-head" id="scicalc-drag-head">
          <div class="scicalc-brand">
            <span>fx-991EX</span>
            <small>CLASSWIZ</small>
          </div>
          <div class="scicalc-head-btns">
            <button type="button" class="scicalc-icon-btn" id="scicalc-copy" title="Copy result">⧉</button>
            <button type="button" class="scicalc-icon-btn" id="scicalc-close" aria-label="Close scientific calculator">✕</button>
          </div>
        </header>
        <div class="scicalc-body">
          <div class="scicalc-lcd">
            <div class="scicalc-status">
              <div class="scicalc-flags">
                <span class="scicalc-flag scicalc-flag-s" id="flag-s">S</span>
                <span class="scicalc-flag scicalc-flag-a" id="flag-a">A</span>
                <span class="scicalc-flag" id="flag-hyp">HYP</span>
                <span class="scicalc-flag" id="flag-sto">STO</span>
                <span class="scicalc-flag" id="flag-rcl">RCL</span>
                <span class="scicalc-flag" id="flag-m">M</span>
              </div>
              <div class="scicalc-flags">
                <button type="button" class="scicalc-flag scicalc-flag-mode" id="scicalc-angle-btn" title="Cycle Angle Mode (DEG/RAD/GRA)">DEG</button>
                <button type="button" class="scicalc-flag scicalc-flag-mode" id="scicalc-fmt-btn" title="Cycle Number Format (NORM/FIX/SCI)">NORM</button>
              </div>
            </div>
            <div class="scicalc-expr-row" id="scicalc-expr"></div>
            <div class="scicalc-res-row" id="scicalc-res">0</div>
            <div class="scicalc-res-sub" id="scicalc-sub"></div>
            <div class="scicalc-lcd-menu" id="scicalc-lcd-menu" hidden></div>
            <form class="scicalc-calc-prompt" id="scicalc-calc-prompt" hidden>
              <label id="scicalc-calc-lbl" for="scicalc-calc-val">X =</label>
              <input type="text" id="scicalc-calc-val" autocomplete="off">
              <button type="submit" class="scicalc-menu-opt" style="flex:0 0 auto">OK</button>
            </form>
          </div>

          <div class="scicalc-ctrl-row">
            <div class="scicalc-key-slot">
              <div class="scicalc-legends"><span class="scicalc-lbl-s">SHIFT</span><span></span></div>
              <button type="button" class="scicalc-btn scicalc-btn-shift" id="btn-shift">SHIFT</button>
            </div>
            <div class="scicalc-key-slot">
              <div class="scicalc-legends"><span></span><span class="scicalc-lbl-a">ALPHA</span></div>
              <button type="button" class="scicalc-btn scicalc-btn-alpha" id="btn-alpha">ALPHA</button>
            </div>
            <div class="scicalc-dpad" aria-label="Cursor and history navigation">
              <span></span>
              <button type="button" data-nav="up" title="Previous history">▲</button>
              <span></span>
              <button type="button" data-nav="left" title="Cursor left">◀</button>
              <button type="button" data-nav="down" title="Next history">▼</button>
              <button type="button" data-nav="right" title="Cursor right">▶</button>
            </div>
            <div class="scicalc-key-slot">
              <div class="scicalc-legends"><span class="scicalc-lbl-s">SETUP</span><span></span></div>
              <button type="button" class="scicalc-btn" id="btn-menu">MENU</button>
            </div>
            <div class="scicalc-key-slot">
              <div class="scicalc-legends"><span class="scicalc-lbl-s">OFF</span><span></span></div>
              <button type="button" class="scicalc-btn" id="btn-on">ON</button>
            </div>
          </div>

          <div class="scicalc-grid-fn">${FN_KEYS.map(renderKeySlot).join('')}</div>
          <div class="scicalc-grid-main">${MAIN_KEYS.map(renderKeySlot).join('')}</div>
        </div>
      </section>
    `;

    document.body.appendChild(backdrop);
    rootEl = backdrop;
    wireEvents(backdrop);
    makeDraggable(backdrop.querySelector('#scicalc-window'), backdrop.querySelector('#scicalc-drag-head'));
    return backdrop;
  }

  function makeDraggable(win, handle) {
    let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;
    handle.onmousedown = (e) => {
      if (e.target.closest('button')) return;
      dragging = true;
      sx = e.clientX; sy = e.clientY;
    };
    window.addEventListener('mousemove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      win.style.transform = `translate(${ox + dx}px, ${oy + dy}px)`;
    });
    window.addEventListener('mouseup', (e) => {
      if (!dragging) return;
      dragging = false;
      ox += e.clientX - sx;
      oy += e.clientY - sy;
    });
  }

  function insertText(tok) {
    // If previous evaluation just completed and user types an operator, chain Ans!
    if (STATE.lastResultOk && !STATE.expr && /^[+\-×÷^PC]/.test(tok)) {
      STATE.expr = 'Ans' + tok;
      STATE.cursor = STATE.expr.length;
    } else {
      STATE.expr = STATE.expr.slice(0, STATE.cursor) + tok + STATE.expr.slice(STATE.cursor);
      STATE.cursor += tok.length;
    }
    STATE.lastResultOk = false;
  }

  function clearModifiers() {
    STATE.shift = false;
    STATE.alpha = false;
    STATE.hyp = false;
  }

  function showMenu(kind) {
    STATE.activeMenu = STATE.activeMenu === kind ? null : kind;
    updateUi();
  }

  function runMenuAction(act) {
    if (act.startsWith('SET_ANGLE:')) { STATE.angle = act.split(':')[1]; STATE.activeMenu = null; }
    else if (act.startsWith('SET_FMT:')) { STATE.fmt = act.split(':')[1]; STATE.activeMenu = null; }
    else if (act.startsWith('CONST:')) { insertText(act.split(':')[1]); STATE.activeMenu = null; }
    else if (act.startsWith('CONV:')) {
      const factor = act.split(':')[1];
      if (!STATE.expr && STATE.lastResultOk) STATE.expr = 'Ans';
      STATE.expr = `(${STATE.expr || String(STATE.ans)})` + factor;
      STATE.cursor = STATE.expr.length;
      STATE.activeMenu = null;
      evaluateCurrent();
    } else if (act === 'CLR:VARS') {
      Object.keys(STATE.vars).forEach(k => { STATE.vars[k] = 0; });
      STATE.activeMenu = null;
      setSub('All variables A–F, X, Y, M cleared.');
    } else if (act === 'CLR:HIST') {
      STATE.history = [];
      STATE.ans = 0; STATE.preAns = 0;
      STATE.activeMenu = null;
      setSub('History & Ans cleared.');
    } else if (act === 'CLR:ALL') {
      Object.keys(STATE.vars).forEach(k => { STATE.vars[k] = 0; });
      STATE.history = []; STATE.ans = 0; STATE.preAns = 0; STATE.expr = ''; STATE.cursor = 0;
      STATE.lastResult = 0; STATE.lastResultOk = false; STATE.activeMenu = null;
      setSub('Reset All Complete.');
    }
    saveState();
    updateUi();
  }

  let subNotice = '';
  function setSub(txt) { subNotice = txt; }

  function evaluateCurrent(forceDec = false) {
    const targetExpr = STATE.expr.trim() || (STATE.history.length ? STATE.history[STATE.history.length - 1].expr : '');
    if (!targetExpr) return;
    try {
      const val = evalAst(targetExpr, STATE.vars);
      STATE.preAns = STATE.ans;
      STATE.ans = val;
      STATE.lastResult = val;
      STATE.lastResultOk = true;
      if (forceDec) STATE.sdMode = 'DEC';
      else if (STATE.sdMode === 'DEC') {
        // Default exact display for simple rationals/surds like real ClassWiz, toggleable via S<->D
        const sym = exactSymbolic(val);
        if (sym && sym.type === 'frac' && sym.den <= 100) STATE.sdMode = 'FRAC';
      }
      if (!STATE.history.length || STATE.history[STATE.history.length - 1].expr !== targetExpr) {
        STATE.history.push({ expr: targetExpr, val });
        if (STATE.history.length > 40) STATE.history.shift();
      }
      STATE.histIdx = -1;
      setSub(exactSymbolic(val) ? `S⇔D toggles exact / decimal · ${STATE.angle}` : `${STATE.angle} · ${STATE.fmt}`);
      saveState();
    } catch (err) {
      STATE.lastResultOk = false;
      setSub('');
      const resEl = rootEl?.querySelector('#scicalc-res');
      if (resEl) resEl.textContent = err.message || 'Syntax ERROR';
      return;
    }
    updateUi();
  }

  function startCalcPrompt() {
    const matches = (STATE.expr || '').toUpperCase().match(/\b[ABCDEFXYM]\b/g) || [];
    const uniq = Array.from(new Set(matches));
    if (!uniq.length) { evaluateCurrent(); return; }
    STATE.calcPrompt = { names: uniq, idx: 0, values: { ...STATE.vars } };
    updateUi();
    setTimeout(() => rootEl?.querySelector('#scicalc-calc-val')?.focus(), 20);
  }

  function handleKeyPress(keyId) {
    const key = FN_KEYS.concat(MAIN_KEYS).find(k => k.id === keyId);
    if (!key) return;

    // If STO or RCL pending and key defines an ALPHA variable (A..F, X, Y, M)
    if ((STATE.stoPending || STATE.rclPending) && key.aAct && key.aAct.startsWith('VAR:')) {
      const varName = key.aAct.split(':')[1];
      if (STATE.stoPending) {
        const valToStore = STATE.expr.trim() ? (() => { try { return evalAst(STATE.expr); } catch (_) { return STATE.lastResult; } })() : STATE.lastResult;
        STATE.vars[varName] = valToStore;
        STATE.lastResult = valToStore;
        STATE.lastResultOk = true;
        setSub(`Ans → ${varName} = ${formatDecimal(valToStore)}`);
      } else {
        setSub(`${varName} = ${formatDecimal(STATE.vars[varName] || 0)}`);
        const resEl = rootEl?.querySelector('#scicalc-res');
        if (resEl) resEl.textContent = formatDecimal(STATE.vars[varName] || 0);
      }
      STATE.stoPending = false;
      STATE.rclPending = false;
      clearModifiers();
      saveState();
      updateUi();
      return;
    }

    STATE.stoPending = false;
    STATE.rclPending = false;

    const act = STATE.shift && key.sAct ? key.sAct : (STATE.alpha && key.aAct ? key.aAct : key.mAct);
    clearModifiers();

    if (!act) { updateUi(); return; }

    if (act.startsWith('VAR:')) {
      insertText(act.split(':')[1]);
    } else if (act.startsWith('INS:')) {
      insertText(act.slice(4));
    } else if (act.startsWith('TRIG:')) {
      const fn = act.slice(5);
      insertText((STATE.hyp ? fn + 'h' : fn) + '(');
    } else if (act.startsWith('MENU:')) {
      showMenu(act.slice(5));
      return;
    } else if (act === 'CMD:STO') {
      STATE.stoPending = true;
      setSub('Press A–F, X, Y, or M to store…');
    } else if (act === 'CMD:RCL') {
      STATE.rclPending = true;
      setSub('Press A–F, X, Y, or M to recall…');
    } else if (act === 'CMD:HYP') {
      STATE.hyp = true;
      setSub('HYP active: press sin, cos, or tan');
    } else if (act === 'CMD:CALC') {
      startCalcPrompt();
      return;
    } else if (act === 'CMD:DEL') {
      if (STATE.cursor > 0) {
        STATE.expr = STATE.expr.slice(0, STATE.cursor - 1) + STATE.expr.slice(STATE.cursor);
        STATE.cursor--;
      }
    } else if (act === 'CMD:AC') {
      STATE.expr = '';
      STATE.cursor = 0;
      STATE.lastResult = 0;
      STATE.lastResultOk = false;
      STATE.activeMenu = null;
      STATE.calcPrompt = null;
      setSub('');
    } else if (act === 'CMD:EVAL') {
      evaluateCurrent(false);
      return;
    } else if (act === 'CMD:EVAL_DEC') {
      evaluateCurrent(true);
      return;
    } else if (act === 'CMD:SD') {
      if (STATE.lastResultOk) {
        STATE.sdMode = STATE.sdMode === 'DEC' ? 'FRAC' : 'DEC';
        setSub(STATE.sdMode === 'DEC' ? 'Decimal display' : 'Exact Fraction / Surd');
      }
    } else if (act === 'CMD:MIXTOGGLE') {
      if (STATE.lastResultOk) {
        STATE.sdMode = STATE.sdMode === 'MIX' ? 'FRAC' : 'MIX';
        setSub(STATE.sdMode === 'MIX' ? 'Mixed fraction (a b/c)' : 'Improper fraction (d/c)');
      }
    } else if (act === 'CMD:FACT') {
      const val = STATE.lastResultOk ? STATE.lastResult : (() => { try { return evalAst(STATE.expr); } catch (_) { return NaN; } })();
      const pf = primeFactorize(val);
      setSub(pf ? `Prime Factors: ${pf}` : 'Prime factor works on integers 2..10¹²');
    } else if (act === 'CMD:MIXFRAC') {
      insertText('⌟');
    } else if (act === 'CMD:MPLUS' || act === 'CMD:MMINUS') {
      const val = STATE.expr.trim() ? (() => { try { return evalAst(STATE.expr); } catch (_) { return STATE.lastResult; } })() : STATE.lastResult;
      if (Number.isFinite(val)) {
        STATE.vars.M = (STATE.vars.M || 0) + (act === 'CMD:MPLUS' ? val : -val);
        setSub(`Memory M = ${formatDecimal(STATE.vars.M)}`);
        saveState();
      }
    } else if (act === 'CMD:ENG1' || act === 'CMD:ENG_1') {
      if (STATE.lastResultOk && Number.isFinite(STATE.lastResult) && STATE.lastResult !== 0) {
        const exp3 = Math.floor(Math.log10(Math.abs(STATE.lastResult)) / 3) * 3 + (act === 'CMD:ENG_1' ? 3 : 0);
        const mant = STATE.lastResult / Math.pow(10, exp3);
        setSub(`ENG: ${mant.toPrecision(6)} × 10^${exp3}`);
      }
    } else if (act === 'CMD:CONV') {
      showMenu('CONV');
      return;
    }

    updateUi();
  }

  function updateUi() {
    if (!rootEl) return;
    const win = rootEl.querySelector('#scicalc-window');
    win.classList.toggle('mode-shift', STATE.shift);
    win.classList.toggle('mode-alpha', STATE.alpha);

    rootEl.querySelector('#flag-s').classList.toggle('on', STATE.shift);
    rootEl.querySelector('#flag-a').classList.toggle('on', STATE.alpha);
    rootEl.querySelector('#flag-hyp').classList.toggle('on', STATE.hyp);
    rootEl.querySelector('#flag-sto').classList.toggle('on', STATE.stoPending);
    rootEl.querySelector('#flag-rcl').classList.toggle('on', STATE.rclPending);
    rootEl.querySelector('#flag-m').classList.toggle('on', Math.abs(STATE.vars.M || 0) > 1e-12);

    rootEl.querySelector('#scicalc-angle-btn').textContent = STATE.angle;
    rootEl.querySelector('#scicalc-fmt-btn').textContent = STATE.fmt;

    const escHtml = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const pre = escHtml(STATE.expr.slice(0, STATE.cursor));
    const post = escHtml(STATE.expr.slice(STATE.cursor));
    rootEl.querySelector('#scicalc-expr').innerHTML = `${pre}<span class="scicalc-caret"></span>${post}`;

    if (STATE.lastResultOk) {
      rootEl.querySelector('#scicalc-res').textContent = formatDisplayResult(STATE.lastResult);
    } else if (!STATE.expr) {
      rootEl.querySelector('#scicalc-res').textContent = '0';
    }
    rootEl.querySelector('#scicalc-sub').textContent = subNotice;

    // On-LCD Menus
    const menuEl = rootEl.querySelector('#scicalc-lcd-menu');
    if (!STATE.activeMenu) {
      menuEl.hidden = true;
    } else {
      menuEl.hidden = false;
      let opts = [];
      if (STATE.activeMenu === 'SETUP') {
        opts = [
          ['1: Deg (Degrees)', 'SET_ANGLE:DEG'],
          ['2: Rad (Radians)', 'SET_ANGLE:RAD'],
          ['3: Grad', 'SET_ANGLE:GRA'],
          ['4: Norm Format', 'SET_FMT:NORM'],
          ['5: Fix 2 Decimals', 'SET_FMT:FIX2'],
          ['6: Fix 4 Decimals', 'SET_FMT:FIX4'],
          ['7: Sci 3 Sig-Fig', 'SET_FMT:SCI3'],
          ['8: Clear Vars', 'CLR:VARS']
        ];
      } else if (STATE.activeMenu === 'CONST') {
        opts = [
          ['c = 2.9979×10⁸', 'CONST:299792458'],
          ['g = 9.80665', 'CONST:9.80665'],
          ['h = 6.626×10⁻³⁴', 'CONST:6.62607e-34'],
          ['NA = 6.022×10²³', 'CONST:6.02214e23'],
          ['R = 8.31446', 'CONST:8.31446'],
          ['Z 95% = 1.6449', 'CONST:1.6448536'],
          ['Z 90% = 1.2816', 'CONST:1.2815516'],
          ['Z 99% = 2.3263', 'CONST:2.3263479']
        ];
      } else if (STATE.activeMenu === 'CONV') {
        opts = [
          ['lb → kg (×0.4536)', 'CONV:*0.45359237'],
          ['kg → lb (÷0.4536)', 'CONV:/0.45359237'],
          ['mi → km (×1.6093)', 'CONV:*1.609344'],
          ['km → mi (÷1.6093)', 'CONV:/1.609344'],
          ['in → cm (×2.54)', 'CONV:*2.54'],
          ['gal → L (×3.7854)', 'CONV:*3.7854118'],
          ['°C → °F', 'CONV:*1.8+32'],
          ['°F → °C', 'CONV:-32)*5/9']
        ];
      } else if (STATE.activeMenu === 'CLR') {
        opts = [
          ['1: Clear Vars (A–M)', 'CLR:VARS'],
          ['2: Clear History/Ans', 'CLR:HIST'],
          ['3: Initialize All', 'CLR:ALL']
        ];
      }
      menuEl.innerHTML = opts.map(([lbl, act]) => `<button type="button" class="scicalc-menu-opt" data-menu-act="${act}">${lbl}</button>`).join('');
    }

    // CALC Variable Prompt
    const cpEl = rootEl.querySelector('#scicalc-calc-prompt');
    if (!STATE.calcPrompt) {
      cpEl.hidden = true;
    } else {
      cpEl.hidden = false;
      const nm = STATE.calcPrompt.names[STATE.calcPrompt.idx];
      rootEl.querySelector('#scicalc-calc-lbl').textContent = `${nm}?`;
      rootEl.querySelector('#scicalc-calc-val').value = STATE.calcPrompt.values[nm] ?? 0;
    }
  }

  function wireEvents(backdrop) {
    backdrop.querySelector('#scicalc-close').onclick = () => close();
    backdrop.querySelector('#scicalc-copy').onclick = () => {
      const txt = backdrop.querySelector('#scicalc-res').textContent;
      navigator.clipboard?.writeText(txt).catch(() => {});
      setSub('Copied to clipboard.');
      updateUi();
    };
    backdrop.querySelector('#btn-shift').onclick = () => {
      STATE.shift = !STATE.shift;
      if (STATE.shift) STATE.alpha = false;
      updateUi();
    };
    backdrop.querySelector('#btn-alpha').onclick = () => {
      STATE.alpha = !STATE.alpha;
      if (STATE.alpha) STATE.shift = false;
      updateUi();
    };
    backdrop.querySelector('#btn-menu').onclick = () => {
      const target = STATE.shift ? 'SETUP' : 'SETUP';
      clearModifiers();
      showMenu(target);
    };
    backdrop.querySelector('#btn-on').onclick = () => {
      if (STATE.shift) { clearModifiers(); close(); return; }
      clearModifiers();
      handleKeyPress('ac');
    };
    backdrop.querySelector('#scicalc-angle-btn').onclick = () => {
      const next = STATE.angle === 'DEG' ? 'RAD' : STATE.angle === 'RAD' ? 'GRA' : 'DEG';
      STATE.angle = next; saveState(); updateUi();
    };
    backdrop.querySelector('#scicalc-fmt-btn').onclick = () => {
      const order = ['NORM', 'FIX2', 'FIX4', 'SCI3'];
      STATE.fmt = order[(order.indexOf(STATE.fmt) + 1) % order.length];
      saveState(); updateUi();
    };

    backdrop.querySelectorAll('[data-key-id]').forEach(btn => {
      btn.onclick = () => handleKeyPress(btn.dataset.keyId);
    });

    backdrop.querySelectorAll('[data-nav]').forEach(btn => {
      btn.onclick = () => {
        const d = btn.dataset.nav;
        if (d === 'left' && STATE.cursor > 0) STATE.cursor--;
        else if (d === 'right' && STATE.cursor < STATE.expr.length) STATE.cursor++;
        else if (d === 'up' && STATE.history.length) {
          STATE.histIdx = STATE.histIdx < 0 ? STATE.history.length - 1 : Math.max(0, STATE.histIdx - 1);
          const item = STATE.history[STATE.histIdx];
          STATE.expr = item.expr; STATE.cursor = item.expr.length;
          STATE.lastResult = item.val; STATE.lastResultOk = true;
        } else if (d === 'down' && STATE.history.length && STATE.histIdx >= 0) {
          if (STATE.histIdx < STATE.history.length - 1) {
            STATE.histIdx++;
            const item = STATE.history[STATE.histIdx];
            STATE.expr = item.expr; STATE.cursor = item.expr.length;
            STATE.lastResult = item.val; STATE.lastResultOk = true;
          } else {
            STATE.histIdx = -1; STATE.expr = ''; STATE.cursor = 0; STATE.lastResultOk = false;
          }
        }
        updateUi();
      };
    });

    backdrop.querySelector('#scicalc-lcd-menu').onclick = (e) => {
      const opt = e.target.closest('[data-menu-act]');
      if (opt) runMenuAction(opt.dataset.menuAct);
    };

    backdrop.querySelector('#scicalc-calc-prompt').onsubmit = (e) => {
      e.preventDefault();
      if (!STATE.calcPrompt) return;
      const nm = STATE.calcPrompt.names[STATE.calcPrompt.idx];
      const raw = backdrop.querySelector('#scicalc-calc-val').value;
      try { STATE.calcPrompt.values[nm] = evalAst(raw); } catch (_) { STATE.calcPrompt.values[nm] = 0; }
      STATE.vars[nm] = STATE.calcPrompt.values[nm];
      STATE.calcPrompt.idx++;
      if (STATE.calcPrompt.idx >= STATE.calcPrompt.names.length) {
        STATE.calcPrompt = null;
        evaluateCurrent();
      } else {
        updateUi();
        setTimeout(() => backdrop.querySelector('#scicalc-calc-val')?.focus(), 20);
      }
    };

    // Physical keyboard support while calculator window is active
    document.addEventListener('keydown', (e) => {
      if (!STATE.open || !rootEl || rootEl.hidden) return;
      const active = document.activeElement;
      if (active && /INPUT|TEXTAREA|SELECT/.test(active.tagName) && !active.closest('#scicalc-window')) return;
      if (active && active.id === 'scicalc-calc-val') return;

      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Enter') { e.preventDefault(); evaluateCurrent(); return; }
      if (e.key === 'Backspace') { e.preventDefault(); handleKeyPress('del'); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); backdrop.querySelector('[data-nav="left"]').click(); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); backdrop.querySelector('[data-nav="right"]').click(); return; }
      if (e.key === 'ArrowUp') { e.preventDefault(); backdrop.querySelector('[data-nav="up"]').click(); return; }
      if (e.key === 'ArrowDown') { e.preventDefault(); backdrop.querySelector('[data-nav="down"]').click(); return; }

      if (/^[0-9.()+\-*/^,%!]$/.test(e.key)) {
        e.preventDefault();
        const ch = e.key === '*' ? '×' : e.key === '/' ? '÷' : e.key === '-' ? '−' : e.key;
        insertText(ch);
        updateUi();
      }
    });
  }

  function open(initialExpr = '') {
    ensureDom();
    if (typeof initialExpr === 'string' && initialExpr.trim()) {
      STATE.expr = initialExpr.trim();
      STATE.cursor = STATE.expr.length;
      try {
        const v = evalAst(STATE.expr);
        STATE.preAns = STATE.ans; STATE.ans = v;
        STATE.lastResult = v; STATE.lastResultOk = true;
      } catch (_) {}
    }
    STATE.open = true;
    rootEl.hidden = false;
    updateUi();
    rootEl.querySelector('#scicalc-close')?.focus();
  }

  function close() {
    STATE.open = false;
    if (rootEl) rootEl.hidden = true;
  }

  function toggle() {
    if (STATE.open) close(); else open();
  }

  // Global helper to wire any [data-open-scicalc] triggers + Alt+C shortcut anywhere on site
  function wireGlobalTriggers() {
    document.addEventListener('click', (e) => {
      const trig = e.target.closest('#calc-trigger, [data-open-scicalc]');
      if (!trig) return;
      e.preventDefault();
      const expr = trig.dataset.scicalcExpr || '';
      if (expr) open(expr); else toggle();
    });
    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault();
        toggle();
      }
    });
  }

  function looksLikeMath(q) {
    const s = String(q || '').trim();
    if (s.length < 2) return false;
    if (!/[\dπe]/.test(s) && !/^(sin|cos|tan|log|ln|sqrt|abs|ncr|npr|solve)/i.test(s)) return false;
    if (!/[+\-×÷*/^()√]|^(sin|cos|tan|log|ln|sqrt|ncr|npr)/i.test(s)) return false;
    try {
      const val = evalAst(s);
      return Number.isFinite(val) ? formatDecimal(val) : null;
    } catch (_) {
      return null;
    }
  }

  const CALC_KEYWORDS = /\b(calc|calcu|calcul|calculator|scientific|casio|fx991|fx-991|shift|alpha|trig|sin|cos|tan|log|ln|sqrt|fraction|sd|ncr|npr|perm|comb|solve|integral|deriv|factorial|pol|rec|deg|rad|normp|invz|math|tool)\b/i;

  function matchesSearch(q) {
    const s = String(q || '').trim();
    if (!s) return true;
    return CALC_KEYWORDS.test(s) || Boolean(looksLikeMath(s));
  }

  wireGlobalTriggers();

  window.StudySciCalc = {
    open,
    close,
    toggle,
    looksLikeMath,
    matchesSearch,
    evalExpr: (expr) => evalAst(expr)
  };
})();
