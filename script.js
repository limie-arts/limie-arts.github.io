(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* broken-image fallback (CSS styles .nf) */
  addEventListener('error', e => e.target.tagName === 'IMG' && e.target.classList.add('nf'), true);
  addEventListener('load', () => $$('img').forEach(i => i.complete && !i.naturalWidth && i.classList.add('nf')));

  /* menu */
  const menu = $('#menu'), mb = $('#menuBtn');
  const setMenu = o => { menu.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); };
  mb.onclick = () => setMenu(!menu.classList.contains('open'));
  $$('#menu a').forEach(a => a.onclick = () => setMenu(false));
  $('#logo').onclick = e => { e.preventDefault(); setMenu(false); scrollTo({ top: 0, behavior: 'smooth' }); };

  /* toast */
  const toast = $('#toast'); let tt;
  const say = m => { toast.textContent = m; toast.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toast.classList.remove('show'), 3200); };
  $('#merch').onclick = () => say('Physical merch & goodies are in the works! Follow Instagram for updates 💚');

  /* commission data: [title, thumbnail slug, EUR, USD, prefix, suffix] -> assets/comm/<slug>.png */
  const S = ['Sketchy Colored', 'Flat Color', 'Shaded'], sl = ['sketchy', 'flat', 'shaded'];
  const std = (k, p) => S.map((t, i) => [t, `${k}-${sl[i]}`, ...p[i]]);
  const D = {
    'ICON': std('icon', [[20, 23], [40, 46], [50, 58]]),
    'BUST': std('bust', [[25, 29], [45, 52], [55, 64]]),
    'HIPS UP': std('hipsup', [[35, 40], [55, 64], [70, 81]]),
    'FULLBODY': std('fullbody', [[40, 46], [60, 70], [90, 104]]),
    'REF. SHEET': [['All up to you!', 'ref-open'], ['Symmetrical Fullbody + Clothes', 'ref-symmetrical', 100, 110], ['Fullbody + Clothes + Close-ups', 'ref-closeups', 140, 162], ['Fullbody + Clothes + Headshot + Outfits', 'ref-headshot-outfits', 160, 185], ['Fullbody + Back + Clothes + Close-ups', 'ref-back-closeups', 170, 194]],
    'CUSTOM': [['On Personal Base', 'custom-personal-base', 40, 46, 'From '], ['By Hand / Desc.', 'custom-by-hand', 70, 81, 'From ']],
    'OTHER': [['Chibi Bean', 'other-chibi-bean', 20, 23], ['Flat Chibi', 'other-flat-chibi', 30, 35], ['Shaded Chibi', 'other-shaded-chibi', 40, 46], ['Jelli Custom on Base', 'other-jelli-base', 45, 50], ['Jelli Custom by Hand', 'other-jelli-hand', 80, 88, '', '+']]
  };
  let cur = 'eur', tab = 'ICON';
  const price = c => c[2] ? (c[4] || '') + (cur === 'eur' ? c[2] + '€' : '$' + c[3]) + (c[5] || '') : 'Open to discuss';

  const car = $('#car'), next = $('#next'), tabs = $('#tabs');
  tabs.innerHTML = Object.keys(D).map(k => `<button type="button" role="tab">${k}</button>`).join('');
  const arrow = () => next.hidden = car.scrollWidth <= car.clientWidth + 4;

  function render() {
    car.innerHTML = D[tab].map((c, i) => `<article class="card" data-i="${i}" tabindex="0" role="button" aria-label="${c[0]}"><div class="th"><img src="assets/comm/${c[1]}.png" alt="${c[0]}" loading="lazy"></div><h3>${c[0]}</h3><p class="pr">${price(c)}</p></article>`).join('');
    car.scrollTo({ left: 0 });
    $$('button', tabs).forEach(b => { const on = b.textContent === tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
    arrow();
  }
  function prices() {
    $$('.card .pr').forEach((p, i) => p.textContent = price(D[tab][i]));
    $$('[data-eur]').forEach(e => e.textContent = cur === 'eur' ? e.dataset.eur : e.dataset.usd);
    $$('#cur button').forEach(b => b.classList.toggle('on', b.dataset.c === cur));
  }
  tabs.onclick = e => { const b = e.target.closest('button'); if (b) { tab = b.textContent; render(); } };
  $('#cur').onclick = e => { const b = e.target.closest('button'); if (b) { cur = b.dataset.c; prices(); } };
  next.onclick = () => {
    const end = car.scrollLeft + car.clientWidth >= car.scrollWidth - 4;
    car.scrollBy({ left: end ? -car.scrollWidth : $('.card', car).offsetWidth + 12, behavior: 'smooth' });
  };
  addEventListener('resize', arrow);

  /* lightbox + lore modal */
  const lb = $('#lb'), lore = $('#lore');
  const closeAll = () => [lb, lore].forEach(m => m.classList.remove('open'));
  const openCard = c => {
    $('#lbImg').classList.remove('nf'); $('#lbImg').src = `assets/comm/${c[1]}.png`; $('#lbImg').alt = c[0];
    $('#lbT').textContent = c[0]; $('#lbP').textContent = price(c); lb.classList.add('open');
  };
  car.onclick = e => { const c = e.target.closest('.card'); if (c) openCard(D[tab][c.dataset.i]); };
  car.onkeydown = e => { const c = e.target.closest('.card'); if (c && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openCard(D[tab][c.dataset.i]); } };
  $('#more').onclick = () => lore.classList.add('open');
  $('.gohow').onclick = closeAll;
  [lb, lore].forEach(m => m.onclick = e => { if (e.target === m || e.target.closest('.x')) closeAll(); });
  addEventListener('keydown', e => e.key === 'Escape' && (closeAll(), setMenu(false)));

  /* T.O.S. accordions */
  $$('.ab').forEach(b => b.onclick = () => {
    const o = b.parentElement.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });

  render();
})();
