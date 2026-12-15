global.window = {}; require('../../site/guides/sps/topics.js');
const fs = require('fs');
const clean = s => String(s).replace(/\[\[[ftc]:[a-z0-9-]+\|([^\]]+)\]\]/g, '$1').replace(/\*\*?([^*]+)\*\*?/g, '$1')
  .replace(/₹\s?([\d,.]+)\s?crore/g, '$1 crore rupees').replace(/₹\s?([\d,.]+)\s?lakh/g, '$1 lakh rupees').replace(/₹\s?([\d,.]+)/g, '$1 rupees')
  .replace(/\$([\d.]+)\s?bn/g, '$1 billion dollars').replace(/\$([\d.]+)\s?B\b/g, '$1 billion dollars').replace(/\$([\d.]+)\s?m\b/g, '$1 million dollars').replace(/\$([\d.]+)/g, '$1 dollars')
  .replace(/(\d)m\b/g, '$1 million').replace(/→/g, ' to ').replace(/×/g, ' by ').replace(/~/g, 'about ').replace(/\s·\s/g, ', ').replace(/(\d)\s?–\s?(\d)/g, '$1 to $2').replace(/–/g, ' to ')
  .replace(/(\d+):(\d+)/g, '$1 $2').replace(/\bvs\b/g, 'versus').replace(/\bSH(\d)/g, 'S H $1').replace(/\bDAU\b/g, 'daily active users').replace(/\bCMO\b/g, 'C M O').replace(/\bMECE\b/g, 'mee-see').replace(/\s+/g, ' ').trim();
const end = s => /[.!?:”"]$/.test(s) ? s : s + '.';
const treeTxt = n => [end(clean(n.t)), ...(n.k || []).flatMap(treeTxt)];
for (const t of window.SPS_TOPICS) {
  const segs = [[-1, `Topic ${t.n}. ${clean(t.title)}. ${end(clean(t.hook))}`]];
  t.blocks.forEach((b, i) => {
    let s = '';
    if (b.h) s = end(clean(b.h));
    else if (b.p) s = clean(b.p);
    else if (b.ul || b.ol) s = (b.ul || b.ol).map(x => end(clean(x))).join(' ');
    else if (b.table) s = b.table.rows.map(r => end(r.map((c, k) => k === 0 ? clean(c) : (b.table.head[k] ? clean(b.table.head[k]) + ': ' : '') + clean(c)).filter(Boolean).join('. '))).join(' ');
    else if (b.tree) s = treeTxt(b.tree).join(' ');
    else if (b.box) s = ({ exam: 'Exam move. ', trap: 'Watch for this. ', eg: '', note: '' }[b.box]) + (b.t ? end(clean(b.t)) + ' ' : '') + (b.p ? clean(b.p) : '') + (b.ul ? b.ul.map(x => end(clean(x))).join(' ') : '');
    if (s) segs.push([i, s.replace(/\.\./g, '.')]);
  });
  fs.writeFileSync(`text/${t.id}.json`, JSON.stringify(segs, null, 1));
  console.log(t.id, segs.reduce((n, s) => n + s[1].split(' ').length, 0), 'words');
}
