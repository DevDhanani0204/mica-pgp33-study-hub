// Build site/content/concepts.json: every named concept across subjects, with the URL that opens it.
const vm = require('vm'), fs = require('fs'), path = require('path'), R = path.join(__dirname, '..') + '/';
const out = [];
const add = (s, name, url, hint) => { name = String(name).replace(/<[^>]+>/g, '').trim(); if (name) out.push({ s, n: name, u: url, h: (hint || '').replace(/<[^>]+>/g, '').slice(0, 110) }); };
// OSCM / SCSD from the hub search index
for (const x of JSON.parse(fs.readFileSync(R + 'dist/search-index.json'))) {
  if (!['glossary', 'concepts', 'formulas'].includes(x.category)) continue;
  if (!['oscm', 'scsd'].includes(x.subjectId)) continue;
  const url = x.topicId ? `#${x.subjectId}/${x.topicId}/concept` : `#${x.subjectId}`;
  add(x.subjectId, x.title.replace(/^\d+\.\d+\s+/, ''), url, x.text);
}
// HBCV
global.window = global; global.HB = { topics: [], cases: {}, quiz: [] }; HB.start = { html: '' };
for (const f of ['glossary', 'topics1', 'topics2', 'topics3']) { try { vm.runInThisContext(fs.readFileSync(R + 'site/guides/hbcv/content/' + f + '.js', 'utf8').replace(/^window\.HB = .*$/m, '')); } catch (e) { } }
(HB.topics || []).forEach(t => add('hbcv', t.title, `hbcv/#/t/${t.id}`, t.lede));
(HB.glossary || []).forEach(g => add('hbcv', g.k, `hbcv/#/glossary`, g.d));
// CBMD and Semiotics term dictionaries
for (const [sub, file, v] of [['cbmd', 'site/guides/cbmd/content/terms.js', 'CBMD_TERMS'], ['semiotics', 'site/guides/semiotics/content/terms.js', 'SEM_TERMS']]) {
  vm.runInThisContext(fs.readFileSync(R + file, 'utf8'));
  for (const [k, t] of Object.entries(global[v])) add(sub, t.name || k, `${sub}/#/c/${t.ch}${t.at ? '@' + t.at : ''}`, t.def);
}
// SPS & HDT case files
vm.runInThisContext(fs.readFileSync(R + 'site/guides/sps/content.js', 'utf8'));
for (const f of global.SPS.frameworks) {
  add('sps', f.n, `sps/#/f/${f.id}`, f.q);
  if (f.short && f.short.toLowerCase() !== f.n.toLowerCase()) add('sps', f.short, `sps/#/f/${f.id}`, f.q);
  if (f.id === 'biases' || f.id === 'abduction' || f.id === 'scqa' || f.id === 'ooda') f.steps.forEach(s => add('sps', `${s[0]} (${f.short})`, `sps/#/f/${f.id}`, s[1]));
}
add('sps', 'Expected value', 'sps/#/f/decision', 'Probability × payoff, summed per option, to compare paths in a decision tree.');
add('sps', 'Kill criterion', 'sps/#/f/abduction', 'Write what would drop an explanation before you look at the evidence.');
add('sps', 'Governing hypothesis', 'sps/#/f/hyptree', 'Your main answer to the key question, stated as a claim that can be proved or disproved.');
add('sps', 'Answer skeleton for a case question', 'sps/#/method', 'The whole HDT and SPS pipeline for the unseen case and the end-term.');
// dedupe by subject + name
const seen = new Set(), res = out.filter(x => { const k = x.s + '|' + x.n.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
fs.writeFileSync(R + 'site/content/concepts.json', JSON.stringify(res));
const c = {}; res.forEach(x => c[x.s] = (c[x.s] || 0) + 1); console.log(res.length, c);
