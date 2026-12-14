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
// dedupe by subject + name
const seen = new Set(), res = out.filter(x => { const k = x.s + '|' + x.n.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
fs.writeFileSync(R + 'site/content/concepts.json', JSON.stringify(res));
const c = {}; res.forEach(x => c[x.s] = (c[x.s] || 0) + 1); console.log(res.length, c);
