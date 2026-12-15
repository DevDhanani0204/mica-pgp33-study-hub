/* Quirky subject switcher: one everyday situation, six reactions, each in the voice of a course. */
(function () {
  const C = {
    oscm: { name: 'Operations & Supply Chain', url: '../#oscm', c: '#3279f9' },
    hbcv: { name: 'How Businesses Create Value', url: '../hbcv/', c: '#188038' },
    semiotics: { name: 'Semiotics', url: '../#semiotics', c: '#7c3aed' },
    cbmd: { name: 'Consumer Behaviour (you are here)', url: '#/', c: '#9b2c4a' },
    scsd: { name: 'Storytelling with Data', url: '../#scsd', c: '#0891b2' },
    sps: { name: 'Structured Problem Solving', url: '../sps/', c: '#D8402F' }
  };
  const S = [
    { q: 'A new cold-coffee brand has just launched in Mumbai. What is your first thought?', o: {
      oscm: 'How many cases should each dark store hold so it never runs out on a hot afternoon?',
      hbcv: 'Will it ever earn more than its cost of capital, or is this growth that destroys value?',
      semiotics: 'The frosted glass bottle and the hand-drawn logo: what kind of person are they saying I am?',
      cbmd: 'Why would someone who drinks cutting chai every day switch to this?',
      scsd: 'Which single chart would make its first month of sales obvious in five seconds?',
      sps: 'If it flops by Diwali, what are the three rival explanations, and which test kills two of them?' } },
    { q: 'Diwali is three weeks away. Which question grabs you?', o: {
      oscm: 'Can the warehouses handle three times the usual orders without delays?',
      hbcv: 'Do festive discounts create value, or just move next month’s sales into this month?',
      semiotics: 'Why do diyas, gold and red mean prosperity in nearly every Diwali ad?',
      cbmd: 'Why does the whole family suddenly agree that this is the year to buy a new TV?',
      scsd: 'How would you show five years of festive sales so the spike tells its own story?',
      sps: 'Imagine the sale already flopped. What went wrong, and who owns the fix?' } },
    { q: 'Your favourite café has just raised its prices by ₹20. What do you wonder?', o: {
      oscm: 'Is the cost of milk and beans driving this, or is it their delivery and storage?',
      hbcv: 'Will the extra margin raise their return on capital, or will customers walk away?',
      semiotics: 'Did the new menu font and the kraft-paper cups make the higher price feel natural?',
      cbmd: 'Will regulars even notice, or is ₹20 below the difference they can detect?',
      scsd: 'What is the clearest way to show the price change next to the number of daily visits?',
      sps: 'Is it really the cost of beans? Ask why five times before believing the first answer.' } },
    { q: 'A quick-commerce app promises delivery in ten minutes. Pick your reaction.', o: {
      oscm: 'Ten minutes means tiny stores close to every home: how do they plan the stock?',
      hbcv: 'Does the unit economics of each order ever turn positive?',
      semiotics: 'What does the countdown timer on the screen signify about modern life?',
      cbmd: 'Has instant delivery turned planned shopping into impulse buying?',
      scsd: 'How would you map delivery times across the city so the gaps stand out?',
      sps: 'What must be true for ten minutes to pay off, and which assumption is both critical and uncertain?' } }
  ];
  function open() {
    const s = S[Math.floor(Math.random() * S.length)], keys = Object.keys(s.o).sort(() => Math.random() - .5);
    let m = document.getElementById('switcher');
    if (!m) { m = document.createElement('div'); m.id = 'switcher'; m.className = 'sw-wrap'; document.body.appendChild(m); }
    m.innerHTML = `<div class="sw" role="dialog" aria-modal="true" aria-labelledby="swq"><button class="sw-x" aria-label="Close">×</button><div class="sw-k">Switch subject</div><h3 id="swq">${s.q}</h3><p class="sw-h">Pick the thought that sounds most like you right now. Each one leads to a different subject.</p><div class="sw-o">${keys.map((k, i) => `<a href="${C[k].url}" data-k="${k}"><span class="sw-l">${'ABCDEF'[i]}</span><span class="sw-t">${s.o[k]}</span></a>`).join('')}</div><button class="sw-more">Show me another situation</button></div>`;
    m.hidden = false;
    m.querySelector('.sw-x').onclick = close; m.onclick = e => { if (e.target === m) close(); };
    m.querySelector('.sw-more').onclick = open;
    m.querySelector('[data-k="cbmd"]').onclick = e => { e.preventDefault(); close(); };
    m.querySelector('.sw-o a').focus();
  }
  function close() { const m = document.getElementById('switcher'); if (m) m.hidden = true; }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  window.CBMD_SWITCH = open;
})();
