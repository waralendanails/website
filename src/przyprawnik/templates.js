import { SPICES, DUETS, KOMPAS_COLUMNS } from './content/spices.js';
import { ATLAS, FAMILIAR } from './content/atlas.js';
import { RECIPES, EXPERIMENTS, KINDS } from './content/recipes.js';

const ASSETS = '/przyprawnik-assets';
const spice = id => SPICES.find(s => s.id === id);
const shortName = s => s.short || s.pl;
const en = (text, tag = 'span', cls = 'en') => `<${tag} class="${cls}" lang="en">${text}</${tag}>`;
const list = (items, cls = '') => `<ul${cls ? ` class="${cls}"` : ''}>${items.map(x => `<li>${x}</li>`).join('')}</ul>`;

/** Twarde spacje po jednoliterowych słowach i między liczbą a jednostką (tylko w tekście, nie w znacznikach). */
const typo = html => html.replace(/>[^<]+/g, t => t
  .replace(/(?<=^>|[\s(„])([aiouwzAIOUWZ]) (?=\S)/g, '$1\u00a0')
  .replace(/([\d½¼¾⅛]) (?=(?:g|ml|cm|mm|min|łyż|godz|minut|porcj|×|ok\.))/g, '$1\u00a0')
  .replace(/([\d½¼¾⅛])–(?=[\d½¼¾⅛])/g, '$1\u2060–\u2060')
  .replace(/ (–) /g, '\u00a0$1 '));

const rule = '<div class="ornament" aria-hidden="true"><span></span></div>';

function plate(image, alt, { sizes, eager = false, cls = 'plate' }) {
  const src = w => `${ASSETS}/img/${image}-${w}.webp`;
  return `<img class="${cls}" src="${src(640)}" srcset="${[320, 640, 960].map(w => `${src(w)} ${w}w`).join(', ')}" sizes="${sizes}" width="960" height="960" alt="${alt}"${eager ? '' : ' loading="lazy"'} decoding="async">`;
}

/* ── Wspólny layout ───────────────────────────────────── */

const NAV = [['/przyprawnik', 'Przyprawnik'], ['/skladniki', 'Atlas składników'], ['/przepisy', 'Przepisy']];
const ICON = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23FAF8F3'/%3E%3Cpath d='M16 5l11 11-11 11L5 16z' fill='%2348281D'/%3E%3C/svg%3E";

function layout({ path, title, description, body }) {
  const nav = NAV.map(([href, label]) => `<li><a href="${href}"${href === path ? ' aria-current="page"' : ''}>${label}</a></li>`).join('');
  return `<!DOCTYPE html>
<html lang="pl">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<meta name="description" content="${description}">
<meta name="color-scheme" content="only light">
<meta name="theme-color" content="#FAF8F3">
<title>${title}</title>
<link rel="icon" href="${ICON}">
<link rel="preload" href="${ASSETS}/fonts/cormorant-garamond-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${ASSETS}/fonts/lora-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${ASSETS}/przyprawnik.css">
</head>
<body class="pa">
<a class="skip" href="#tresc">Przejdź do treści</a>
<header class="masthead"><nav aria-label="Nawigacja przyprawnika"><ul>${nav}</ul></nav></header>
<main id="tresc" tabindex="-1">
${typo(body)}
</main>
<footer class="colophon">
${rule}
${typo(`<p>Produkty mogą zawierać śladowe ilości orzechów.</p>`)}
${path === '/przyprawnik' ? '' : '<p><a href="/przyprawnik">Przyprawnik australijski</a></p>'}
</footer>
</body>
</html>
`;
}

/* ── /przyprawnik ─────────────────────────────────────── */

function kompas() {
  const MARK = { 2: ['dot', 'szczególnie polecane'], 1: ['ring', 'warto eksperymentować'], 0: ['', 'brak rekomendacji'] };
  const head = KOMPAS_COLUMNS.map(c => `<th scope="col">${c}</th>`).join('');
  const rows = SPICES.map(s => `<tr><th scope="row"><a href="/skladniki#${s.id}">${shortName(s)}</a>${en(s.en)}</th>${s.kompas.map(v => `<td>${MARK[v][0] ? `<span class="${MARK[v][0]}" aria-hidden="true"></span>` : ''}<span class="sr">${MARK[v][1]}</span></td>`).join('')}</tr>`).join('');
  const pick = (s, v) => KOMPAS_COLUMNS.filter((_, n) => s.kompas[n] === v).join(', ').toLowerCase();
  const cards = SPICES.map(s => `<li><h3><a href="/skladniki#${s.id}">${shortName(s)}</a></h3>${en(s.en, 'p')}<dl>
<div><dt><span class="dot" aria-hidden="true"></span><span class="sr">Szczególnie polecane:</span></dt><dd>${pick(s, 2)}</dd></div>${pick(s, 1) ? `
<div><dt><span class="ring" aria-hidden="true"></span><span class="sr">Warto eksperymentować:</span></dt><dd>${pick(s, 1)}</dd></div>` : ''}</dl></li>`).join('');
  return `<section class="kompas" aria-labelledby="kompas-smakow">
<h2 id="kompas-smakow">Kompas smaków</h2>
<p class="sub">Przyprawy i ich kulinarne połączenia</p>
<p class="legend"><span><span class="dot" aria-hidden="true"></span> Szczególnie polecane</span><span><span class="ring" aria-hidden="true"></span> Warto eksperymentować</span></p>
<table class="kompas-table"><caption class="sr">Dopasowanie siedmiu przypraw do rodzajów dań</caption><thead><tr><th scope="col"><span class="sr">Przyprawa</span></th>${head}</tr></thead><tbody>${rows}</tbody></table>
<ul class="kompas-list">${cards}</ul>
</section>
<section class="duets" aria-labelledby="australijskie-duety">
<h2 id="australijskie-duety">Australijskie duety</h2>
<dl>${DUETS.map(d => `<div><dt>${d.label}</dt><dd>${d.text}</dd></div>`).join('')}</dl>
</section>`;
}

export const landingPage = () => layout({
  path: '/przyprawnik', title: 'Przyprawnik australijski',
  description: 'Przewodnik po smakach, aromatach i kulinarnych eksperymentach.',
  body: `<div class="frontispiece"><div class="frame">
${plate('wattleseed', '', { sizes: '(min-width: 700px) 210px, 120px', eager: true, cls: 'plate plate-front' })}
<h1>Przyprawnik australijski</h1>
<p class="subtitle">Przewodnik po smakach, aromatach i kulinarnych eksperymentach</p>
${rule}
<p class="dedication">Twoja własna, supertajna strona z dodatkowymi informacjami i przepisami ;)</p>
</div></div>
<div class="chapters">
<a class="chapter" href="/skladniki">${plate('lemon-myrtle', '', { sizes: '(min-width: 700px) 180px, 96px', eager: true })}<span class="chapter-text"><span class="chapter-title">Atlas składników australijskich</span><span>Botaniczny atlas rodzimych roślin, ich historii, aromatów i kulinarnych właściwości.</span><span class="go">Otwórz atlas</span></span></a>
<a class="chapter" href="/przepisy">${plate('pepperberry', '', { sizes: '(min-width: 700px) 180px, 96px', eager: true })}<span class="chapter-text"><span class="chapter-title">Australijskie inspiracje kulinarne</span><span>Więcej przepisów, pomysłów na połączenia przypraw i eksperymentów w kuchni.</span><span class="go">Zobacz przepisy</span></span></a>
</div>
${rule}
${kompas()}`,
});

/* ── /skladniki ───────────────────────────────────────── */

/** Mieszanki i przepisy, w których występuje składnik. */
function whereFound(id) {
  const blends = SPICES.filter(s => s.packet?.some(p => p.id === id));
  const own = spice(id);
  const out = [];
  if (own) out.push(`Torebka: <b lang="en">${own.en}</b>`);
  for (const b of blends) out.push(`Mieszanka: <a href="#${b.id}">${b.pl}</a>`);
  if (id === 'red-gum') out.push('Torebka: <a href="#wedzona-sol">sól wędzona</a> (sam dym)');
  const cooked = RECIPES.filter(r => [r.spice, ...(r.also || [])].includes(id));
  const viaBlend = RECIPES.filter(r => blends.some(b => b.id === r.spice));
  const recipes = (own ? cooked : id === 'red-gum' ? RECIPES.filter(r => r.spice === 'wedzona-sol') : viaBlend).slice(0, 4);
  if (recipes.length) out.push(`Przepisy: ${recipes.map(r => `<a href="/przepisy#${r.id}">${r.title}</a>`).join('; ')}`);
  return list(out);
}

const label = (title, html) => `<h4>${title}</h4>${html}`;

const atlasEntry = e => `<article class="entry${e.image ? '' : ' entry-text'}" id="${e.id}">
${e.image ? `<div class="entry-plate">${plate(e.image, e.alt, { sizes: '(min-width: 900px) 340px, (min-width: 500px) 320px, 70vw' })}</div>` : ''}
<div class="entry-body">
<header><h3>${e.pl}</h3>${en(e.en, 'p')}${e.latin ? `<p class="latin" lang="la">${e.latin}</p>` : ''}${e.note ? `<p class="note">${e.note}</p>` : ''}</header>
${label('Czym jest?', e.what.map(p => `<p>${p}</p>`).join(''))}
${label('Smak i aromat', `<p>${e.taste}</p>`)}
${label('Zastosowanie w kuchni', `<p>${e.use}</p>`)}
${e.dosage ? label('Dawkowanie', `<p>${e.dosage}</p>`) : ''}
<div class="aside">${label('Warto wiedzieć', `<p>${e.know}</p>`)}</div>
${label('Gdzie znajdziesz ten składnik?', whereFound(e.id))}
</div></article>`;

const familiarEntry = e => `<article class="familiar" id="${e.id}">${e.image ? plate(e.image, e.alt, { sizes: '160px' }) : ''}<div><h3>${e.pl}</h3>${en(e.en, 'p')}<p class="latin" lang="la">${e.latin}</p><p>${e.text}</p>${whereFound(e.id)}</div></article>`;

const product = s => s.packet
  ? `<article class="product" id="${s.id}"><header><h3>${s.pl}</h3>${en(s.en, 'p')}</header>
<p>${s.taste}</p>
${label('Skład z etykiety', `<p class="packet">${s.packet.map(p => p.id ? `<a href="#${p.id}">${p.pl}</a>` : p.pl).join(', ')}.</p>`)}
${label('Najlepiej pasuje do', `<p>${s.matches}</p>`)}
${label('Dawkowanie', `<p>${s.dosage}</p>`)}
<p class="more"><a href="/przepisy#${s.id}">Przepisy z tą mieszanką</a></p></article>`
  : `<article class="product product-single"><header><h3>${s.pl}</h3>${en(s.en, 'p')}</header><p>${s.summary}</p><p class="more"><a href="#${s.id}">Atlas</a> <a href="/przepisy#${s.id}">Przepisy</a></p></article>`;

export function atlasPage() {
  return layout({
    path: '/skladniki', title: 'Atlas składników australijskich',
    description: 'Botaniczny atlas rodzimych roślin z australijskich przypraw.',
    body: `<header class="page-head"><h1>Atlas składników australijskich</h1>
<p class="subtitle">Co właściwie kryje się w tych torebkach?</p>${rule}</header>
<nav class="toc" aria-labelledby="spis-tresci"><h2 id="spis-tresci">Spis treści</h2>
<div class="toc-cols"><div><h3>Składniki</h3>${list(ATLAS.map(e => `<a href="#${e.id}">${e.pl}</a>`))}</div>
<div><h3>Dobrze znane</h3>${list(FAMILIAR.map(e => `<a href="#${e.id}">${e.pl}</a>`))}
<h3>Przyprawy i mieszanki</h3>${list(SPICES.filter(s => s.packet).map(s => `<a href="#${s.id}">${s.pl}</a>`).concat('<a href="#przyprawy">Wszystkie siedem torebek</a>'))}</div></div></nav>
<section aria-labelledby="skladniki"><h2 id="skladniki" class="section-title">Składniki</h2>
${ATLAS.map(atlasEntry).join('\n')}</section>
<section aria-labelledby="dobrze-znane"><h2 id="dobrze-znane" class="section-title">Dobrze znane, tylko z Australii</h2>
<div class="familiars">${FAMILIAR.map(familiarEntry).join('')}</div></section>
<section aria-labelledby="przyprawy"><h2 id="przyprawy" class="section-title">Przyprawy i mieszanki z przyprawnika</h2>
<div class="products products-single">${SPICES.filter(s => !s.packet).map(product).join('')}</div>
<div class="products">${SPICES.filter(s => s.packet).map(product).join('')}</div></section>`,
  });
}

/* ── /przepisy ────────────────────────────────────────── */

function recipe(r) {
  const tags = [r.spice, ...(r.also || [])].map(id => `<a href="/skladniki#${id}">${shortName(spice(id))}</a>`).join(', ');
  const meta = [r.serves, r.time].join(' • ');
  return `<article class="recipe" id="${r.id}"><header>
<p class="origin">${r.printed ? 'Z przyprawnika' : 'Nowy pomysł'}</p>
<h3>${r.title}</h3><p class="meta">${meta}</p>${r.lead ? `<p class="lead">${r.lead}</p>` : ''}</header>
<div class="recipe-cols"><div><h4>Składniki</h4>${list(r.ingredients, 'ingredients')}</div>
<div><h4>Przygotowanie</h4><ol>${r.steps.map(s => `<li>${s}</li>`).join('')}</ol>${r.tip ? `<p class="tip">${r.tip}</p>` : ''}</div></div>
${r.variant ? `<div class="aside"><h4>Wariant: ${r.variant.title.toLowerCase()}</h4><p>${r.variant.text}</p></div>` : ''}
<p class="tags">Atlas: ${tags}</p></article>`;
}

const experiment = x => `<div class="aside experiment" id="${x.id}"><p class="origin">${x.printed ? 'Z przyprawnika' : 'Nowy pomysł'}</p><h4>${x.title}</h4><p>${x.text}</p></div>`;

const spiceSection = s => `<section class="spice" aria-labelledby="${s.id}"><header class="spice-head"><p class="no" aria-hidden="true">${s.no}</p><h2 id="${s.id}">${s.pl}</h2>${en(s.en, 'p')}</header>
${RECIPES.filter(r => r.spice === s.id).map(recipe).join('\n')}
<div class="experiments"><h3>Eksperyment kulinarny</h3>${EXPERIMENTS.filter(x => x.spice === s.id).map(experiment).join('')}</div></section>`;

export const recipesPage = () => layout({
  path: '/przepisy', title: 'Australijskie inspiracje kulinarne',
  description: 'Przepisy i eksperymenty z siedmioma australijskimi przyprawami.',
  body: `<header class="page-head"><h1>Australijskie inspiracje kulinarne</h1>
<p class="subtitle">Siedem przypraw i sporo powodów, żeby nabrudzić w kuchni</p>${rule}</header>
<nav class="toc" aria-labelledby="wybierz"><h2 id="wybierz">Wybierz przyprawę</h2>
${list(SPICES.map(s => `<a href="#${s.id}">${s.pl}</a>${en(s.en)}`), 'spice-index')}
<details><summary>Spis według dania</summary><div class="kinds">${Object.entries(KINDS).map(([k, name]) => `<div><h3>${name}</h3>${list(RECIPES.filter(r => r.kind === k).map(r => `<a href="#${r.id}">${r.title}</a>`))}</div>`).join('')}</div></details></nav>
${SPICES.map(spiceSection).join('\n')}
<section class="sources" aria-labelledby="temperatury"><h2 id="temperatury">Temperatury w środku</h2>
<p>Drób, także mielony: 74°C. Mielona wołowina: 71°C. Ryby: 63°C.</p></section>`,
});
