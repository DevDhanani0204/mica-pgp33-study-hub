/* Shared "school workbook" template for worked problems (OSCM hub + HBCV guide).
   Data shape (all text is full sentences; <b>, <mark>, <i> allowed):
   {
     story:  "Word problem in full sentences" | ["paragraph", ...],   (optional: replaces a terse problem line)
     find:   "What we need to find, in one sentence.",
     given:  [["Label", "Value", "Where it comes from, in a sentence."], ...],
     steps:  [{ t: "Short step title", s: ["Full sentence.", ...], calc: "3,600 ÷ 365 = 9.86 units a day",
                from: [["3,600", "the yearly demand from the problem"], ...], so: "So, a full-sentence result." }],
     answer: "The final answer as a full sentence.",
     check:  "Optional: how to check the answer, in a sentence."
   }
*/
(function () {
  'use strict';
  const paras = v => (Array.isArray(v) ? v : (v ? [v] : [])).map(p => `<p>${p}</p>`).join('');
  const esc = s => String(s == null ? '' : s);

  function problem(wb, opts) {
    if (!wb) return '';
    opts = opts || {};
    let h = '<div class="wb wb-problem">';
    if (wb.story) h += `<div class="wb-story"><div class="wb-tag">The problem</div>${paras(wb.story)}</div>`;
    if (wb.find) h += `<div class="wb-find"><span class="wb-ico" aria-hidden="true">?</span><div><div class="wb-tag">What we need to find</div><p>${esc(wb.find)}</p></div></div>`;
    if (wb.given && wb.given.length && !opts.noGiven) h += given(wb.given);
    return h + '</div>';
  }
  function given(rows) {
    return `<div class="wb-given"><div class="wb-tag">What we know</div><table><thead><tr><th>What it is</th><th>Value</th><th>Where it comes from</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r[0])}</td><td class="wb-val">${esc(r[1])}</td><td>${esc(r[2] || '')}</td></tr>`).join('')}</tbody></table></div>`;
  }
  function solution(wb, opts) {
    if (!wb) return '';
    opts = opts || {};
    let h = '<div class="wb wb-solution">';
    if (opts.withGiven && wb.given && wb.given.length) h += given(wb.given);
    if (opts.withFind && wb.find) h += `<div class="wb-find"><span class="wb-ico" aria-hidden="true">?</span><div><div class="wb-tag">What we need to find</div><p>${esc(wb.find)}</p></div></div>`;
    (wb.steps || []).forEach((st, i) => {
      h += `<section class="wb-step"><div class="wb-num" aria-hidden="true">${i + 1}</div><div class="wb-body">
        <h5>Step ${i + 1}${st.t ? ': ' + esc(st.t) : ''}</h5>${paras(st.s)}
        ${st.calc ? `<div class="wb-calc"><span class="wb-calc-l">Working</span><code>${esc(st.calc)}</code></div>` : ''}
        ${st.from && st.from.length ? `<ul class="wb-from" aria-label="Where the numbers come from">${st.from.map(f => `<li><b>${esc(f[0])}</b> ${esc(f[1])}</li>`).join('')}</ul>` : ''}
        ${st.so ? `<p class="wb-so">${esc(st.so)}</p>` : ''}
      </div></section>`;
    });
    if (wb.answer) h += `<div class="wb-answer"><div class="wb-tag">Answer</div><p>${esc(wb.answer)}</p></div>`;
    if (wb.check) h += `<div class="wb-check"><div class="wb-tag">Check your answer</div><p>${esc(wb.check)}</p></div>`;
    return h + '</div>';
  }
  window.Workbook = { problem, solution, given };
})();
