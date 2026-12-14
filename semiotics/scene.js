/* The decoding-lens street scene. One drawing, rendered twice: muted with denotations, and in full colour with connotations and myths. */
window.SEM_SIGNS = [
  { k: 'flag', x: 205, y: 70, r: 60, lx: 258, ly: 52, a: 'start', go: 's02@barthes-myth-and-the-naturalised', d: 'a striped cloth on a pole', c: 'Our nation', m: 'Symbol, then myth: one family' },
  { k: 'board', x: 175, y: 228, r: 80, lx: 175, ly: 330, a: 'middle', go: 's05@anchorage-and-relay', d: 'a woman, a scooter, two words', c: 'Freedom, for a price', m: 'Anchorage: the words fix it' },
  { k: 'light', x: 380, y: 300, r: 60, lx: 414, ly: 186, a: 'start', go: 's03@icon-index-and-symbol', d: 'a red lamp on a pole', c: 'Stop', m: 'Symbol: a rule we learned' },
  { k: 'clouds', x: 975, y: 88, r: 90, lx: 975, ly: 156, a: 'middle', go: 's03@icon-index-and-symbol', d: 'grey clouds', c: 'Rain is coming', m: 'Index: cause and effect' },
  { k: 'radio', x: 505, y: 505, r: 45, lx: 560, ly: 592, a: 'end', go: 's08@diegetic-and-extra-diegetic-sound', d: 'a box with a speaker', c: 'The street can hear it', m: 'Diegetic sound' },
  { k: 'queue', x: 690, y: 515, r: 80, lx: 602, ly: 592, a: 'start', go: 's03@icon-index-and-symbol', d: 'five people in a line', c: 'It must be good', m: 'Index of popularity' },
  { k: 'shutter', x: 900, y: 420, r: 80, lx: 900, ly: 278, a: 'middle', go: 's03@icon-index-and-symbol', d: 'a shutter, half down', c: 'Closing time', m: 'Index, read by convention' },
  { k: 'rose', x: 1120, y: 470, r: 60, lx: 1188, ly: 372, a: 'end', go: 's02@denotation-and-connotation', d: 'a red flower', c: 'Love', m: 'Myth: love is something you buy' }
];
window.SEM_SCENE = function (mode) {
  const colour = mode === 'reveal';
  const S = window.SEM_SIGNS;
  const pill = (x, y, w, h, a) => { const x0 = a === 'middle' ? x - w / 2 : a === 'end' ? x - w : x; return `<rect x="${x0 - 8}" y="${y}" width="${w + 16}" height="${h}" rx="6" fill="rgba(14,10,9,.72)"/>`; };
  let labels = '';
  S.forEach(s => {
    if (colour) {
      const w = Math.max(s.c.length * 10.4, s.m.length * 7.3);
      labels += pill(s.lx, s.ly - 24, w, 52, s.a) + `<text class="lbl-c" x="${s.lx}" y="${s.ly}" text-anchor="${s.a}">${s.c}</text><text class="lbl-m" x="${s.lx}" y="${s.ly + 20}" text-anchor="${s.a}">${s.m}</text>`;
    } else {
      const w = s.d.length * 7.6;
      labels += pill(s.lx, s.ly - 17, w, 26, s.a) + `<text class="lbl-d" x="${s.lx}" y="${s.ly + 1}" text-anchor="${s.a}">${s.d}</text>`;
    }
  });
  const win = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const lit = (r * 7 + c * 3) % 5 < 2; win.push(`<rect x="${66 + c * 58}" y="${372 + r * 44}" width="34" height="24" fill="${lit ? '#F2C46B' : '#2a1d1b'}" opacity="${lit ? .85 : 1}"/>`); }
  const people = [[610, '#5E8FB8', '#2a1d1b'], [648, '#C9B458', '#6b4a3a'], [686, '#A99BD6', '#3a2a24'], [724, '#E07A3F', '#8a5a44'], [762, '#7FA7A0', '#4a3228']]
    .map(([x, b, h], i) => `<rect x="${x - 12}" y="${505 + (i % 2) * 3}" width="24" height="${55 - (i % 2) * 3}" rx="10" fill="${b}"/><circle cx="${x}" cy="${492 + (i % 2) * 3}" r="10" fill="${h}"/>`).join('');
  const sky = colour ? ['#2a1730', '#7a2b33', '#d0623f'] : ['#2a1730', '#7a2b33', '#d0623f'];
  return `<svg viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
<defs><linearGradient id="sk${mode}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset=".62" stop-color="${sky[1]}"/><stop offset="1" stop-color="${sky[2]}"/></linearGradient>
<radialGradient id="gl${mode}"><stop offset="0" stop-color="#ff3b30" stop-opacity=".8"/><stop offset="1" stop-color="#ff3b30" stop-opacity="0"/></radialGradient></defs>
<g class="scn">
<rect width="1200" height="640" fill="url(#sk${mode})"/>
<circle cx="640" cy="250" r="70" fill="#f0a35a" opacity=".55"/>
<g fill="#24161b"><rect x="300" y="215" width="90" height="345"/><rect x="420" y="170" width="70" height="390"/><rect x="760" y="200" width="110" height="360"/><rect x="1000" y="240" width="200" height="320"/><rect x="560" y="230" width="60" height="330"/></g>
<g fill="#4b3a45"><ellipse cx="930" cy="88" rx="70" ry="30"/><ellipse cx="1000" cy="72" rx="62" ry="34"/><ellipse cx="1050" cy="96" rx="58" ry="26"/><ellipse cx="980" cy="104" rx="90" ry="22"/></g>
<g stroke="#8fa3b5" stroke-width="2" opacity=".55"><line x1="925" y1="125" x2="918" y2="140"/><line x1="965" y1="128" x2="958" y2="143"/><line x1="1005" y1="126" x2="998" y2="141"/><line x1="1045" y1="122" x2="1038" y2="137"/></g>
<rect x="40" y="150" width="270" height="410" fill="#3b2a2a"/>${win.join('')}
<line x1="205" y1="150" x2="205" y2="36" stroke="#c9beb5" stroke-width="4"/>
<path d="M205 38 q18 -8 36 0 t36 0 v14 q-18 -8 -36 0 t-36 0z" fill="#FF9933"/><path d="M205 52 q18 -8 36 0 t36 0 v14 q-18 -8 -36 0 t-36 0z" fill="#F3EFE6"/><path d="M205 66 q18 -8 36 0 t36 0 v14 q-18 -8 -36 0 t-36 0z" fill="#138808"/>
<rect x="58" y="168" width="234" height="134" fill="#EDE6DF"/><rect x="66" y="176" width="218" height="92" fill="#7FA7A0"/>
<circle cx="250" cy="196" r="12" fill="#F2C46B"/>
<g stroke="#1C1412" stroke-width="5" stroke-linecap="round" fill="none"><path d="M120 252 h62 l14 -30"/><path d="M190 222 h14"/><path d="M150 248 l6 -26 l10 -8"/></g>
<circle cx="168" cy="206" r="9" fill="#1C1412"/><path d="M160 214 q-14 10 -6 32" stroke="#C8322A" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="124" cy="256" r="10" fill="#1C1412"/><circle cx="194" cy="256" r="10" fill="#1C1412"/>
<text x="175" y="292" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="22" fill="#1C1412">Move freely.</text>
<rect x="450" y="300" width="340" height="260" fill="#4a2f26"/>
<path d="M440 300 h360 v26 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12 l-18 12 l-18 -12z" fill="#C8322A"/>
<rect x="640" y="252" width="130" height="40" rx="3" fill="#D9A441"/><text x="705" y="282" text-anchor="middle" font-family="Instrument Serif,Georgia,serif" font-size="30" fill="#140E0D">Chai</text>
<rect x="610" y="352" width="160" height="96" fill="#F2C46B" opacity=".75"/><rect x="466" y="368" width="64" height="192" fill="#2c1b15"/>
<rect x="478" y="532" width="54" height="28" fill="#6b4a3a"/><rect x="482" y="494" width="46" height="34" rx="5" fill="#7FA7A0"/><circle cx="496" cy="511" r="9" fill="#1C1412"/><line x1="512" y1="504" x2="522" y2="504" stroke="#1C1412" stroke-width="3"/><line x1="520" y1="494" x2="530" y2="476" stroke="#c9beb5" stroke-width="2"/>
<g fill="#F2C46B"><path d="M540 478 v-22 l14 -4 v20" stroke="#F2C46B" stroke-width="3" fill="none"/><circle cx="537" cy="479" r="5"/><circle cx="551" cy="473" r="5"/><path d="M560 450 v-18" stroke="#F2C46B" stroke-width="3"/><circle cx="557" cy="451" r="5"/></g>
${people}
<rect x="800" y="320" width="200" height="240" fill="#3a2b2b"/><rect x="830" y="326" width="140" height="18" fill="#5E8FB8"/>
<rect x="815" y="352" width="170" height="208" fill="#120c0b"/><rect x="815" y="352" width="170" height="104" fill="#8A817A"/>
<g stroke="#5b534d" stroke-width="2">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<line x1="815" y1="${362 + i * 12}" x2="985" y2="${362 + i * 12}"/>`).join('')}</g>
<rect x="830" y="456" width="140" height="104" fill="#F2C46B" opacity=".12"/>
<rect x="1086" y="482" width="32" height="78" rx="12" fill="#A99BD6"/><circle cx="1102" cy="466" r="13" fill="#b07b5e"/>
<path d="M1114 492 l22 -26" stroke="#b07b5e" stroke-width="7" stroke-linecap="round"/><path d="M1138 466 l-6 -26" stroke="#5f9e57" stroke-width="3"/><path d="M1135 452 q10 -2 12 6 q-10 2 -12 -6" fill="#5f9e57"/>
<circle cx="1131" cy="436" r="10" fill="#C8322A"/><path d="M1125 434 q6 -6 12 0" stroke="#7a1a14" stroke-width="2" fill="none"/>
<rect x="374" y="330" width="12" height="230" fill="#2a2a2a"/><rect x="356" y="236" width="48" height="122" rx="9" fill="#1d1b1b"/>
<circle cx="380" cy="258" r="34" fill="url(#gl${mode})"/><circle cx="380" cy="258" r="13" fill="#ff3b30"/><circle cx="380" cy="296" r="13" fill="#3a2f12"/><circle cx="380" cy="334" r="13" fill="#12301a"/>
<rect y="560" width="1200" height="80" fill="#1a1312"/>
<g fill="#3A2C28">${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${i * 126 + 20}" y="626" width="60" height="5"/>`).join('')}</g>
</g>
${labels}
</svg>`;
};
