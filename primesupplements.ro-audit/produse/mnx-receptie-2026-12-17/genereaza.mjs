// Generează intrările productSet pentru hainele MNX recepționate în Oblio care lipseau din Shopify (17.12.2026).
// Sursa textelor: B2B MNX (b2b/b2b-produse.json) – doar date de acolo, traduse și rescrise în română.
// Rulare: node genereaza.mjs  -> scrie produse-noi.json (câte o intrare per produs: { handle, input })
import { readFileSync, writeFileSync } from 'node:fs';

const b2b = JSON.parse(readFileSync(new URL('./b2b/b2b-produse.json', import.meta.url), 'utf8'));
const LOC = 'gid://shopify/Location/106465198455';
const SIZE_MO = { S: '542914675063', M: '542893080951', L: '542893113719', XL: '542893146487', '2XL': '542925554039',
  'S/M': '542896685431', 'L/XL': '542896456055', 'XXL/3XL': '542909530487', '4XL/5XL': '756590215543' };
const CAT = { trening: 'gid://shopify/TaxonomyCategory/aa-1-1-1-7', jogger: 'gid://shopify/TaxonomyCategory/aa-1-12-7',
  hanorac: 'gid://shopify/TaxonomyCategory/aa-1-1-7-2', tricou: 'gid://shopify/TaxonomyCategory/aa-1-1-2-2' };
const COL = '<a href="/collections/haine-mnx">haine MNX</a>';
const DISTR = 'Prime Supplements este distribuitorul oficial MNX în România, așa că primești produsul original, cu etichetele MNX.';
const INGRIJIRE = 'Îngrijire: spălare la 30 °C, fără înălbitor, fără uscător';

// --- rich text helpers (format identic cu produsele MNX existente) ---
const t = (value, bold) => (bold ? { type: 'text', value, bold: true } : { type: 'text', value });
// paragraf din text cu un singur link marcat [[text|url]]
function para(s) {
  const children = []; const re = /\*\*(.+?)\*\*|\[\[(.+?)\|(.+?)\]\]/g; let last = 0, m;
  while ((m = re.exec(s))) {
    if (m.index > last) children.push(t(s.slice(last, m.index)));
    if (m[1]) children.push(t(m[1], true)); else children.push({ type: 'link', url: m[3], children: [t(m[2])] });
    last = re.lastIndex;
  }
  if (last < s.length) children.push(t(s.slice(last)));
  return { type: 'paragraph', children };
}
const rich = (paras) => JSON.stringify({ type: 'root', children: paras.map(para) });
const toHtml = (s) => s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\[\[(.+?)\|(.+?)\]\]/g, '<a href="$2">$1</a>');

function faqRich(faq) {
  const ch = [{ type: 'heading', level: 3, children: [t('Întrebări frecvente')] }];
  for (const [q, a] of faq) { ch.push({ type: 'paragraph', children: [t(q, true)] }); ch.push(para(a)); }
  return JSON.stringify({ type: 'root', children: ch });
}

function faqStd(p) {
  const f = [];
  f.push([`Ce mărime aleg la ${p.nume}?`, p.faqMarime]);
  f.push(['Din ce material este?', p.faqMaterial]);
  f.push(['Cum se spală?', 'Se spală la 30 °C, fără înălbitor și fără uscător.']);
  f.push(['Este un produs MNX original?', 'Da. Prime Supplements este distribuitorul oficial MNX în România, iar produsul vine prin canalul oficial al mărcii, cu etichetele MNX. Toată colecția este în pagina [[haine MNX|/collections/haine-mnx]].']);
  f.push(['Pot returna produsul dacă nu îmi vine?', 'Da, ai 14 zile de la primire pentru retur, în condițiile din [[politica de retur|/pages/politica-de-retur]]. Livrarea se face prin curier în toată România.']);
  return f;
}

function build(p) {
  const src = b2b.find((x) => x.sku === p.b2b);
  if (!src) throw new Error('lipsă în B2B: ' + p.b2b);
  const imgs = src.images.slice(0, p.maxImg ?? 6);
  const body = [
    ...p.despre.map((s) => `<p>${toHtml(s)}</p>`),
    '<h2>Beneficii cheie</h2>', `<ul>\n${p.beneficii.map((b) => `<li>${b}</li>`).join('\n')}\n</ul>`,
    '<h2>Material</h2>', `<p>${p.material}</p>`,
    '<h2>Detalii produs</h2>', `<ul>\n${p.detalii.map((d) => `<li>${d}</li>`).join('\n')}\n</ul>`,
  ].join(' ');
  const sizes = p.variante.map((v) => v[0]);
  const input = {
    title: p.titlu, handle: p.handle, vendor: 'MNX', productType: p.tip, status: 'ACTIVE',
    tags: ['fara-email-navigare', 'Îmbrăcăminte'], category: CAT[p.cat], templateSuffix: '',
    descriptionHtml: body,
    seo: { title: p.seoTitle, description: p.seoDesc },
    productOptions: [{ name: 'Size', values: sizes.map((name) => ({ name })) }],
    variants: p.variante.map(([size, sku]) => ({
      optionValues: [{ optionName: 'Size', name: size }], sku, price: p.pret, compareAtPrice: p.pretVechi ?? null,
      inventoryPolicy: 'DENY', taxable: true,
      inventoryItem: { tracked: true, requiresShipping: true, measurement: { weight: { unit: 'KILOGRAMS', value: p.greutate } } },
      inventoryQuantities: [{ locationId: LOC, name: 'available', quantity: 0 }],
    })),
    files: imgs.map((im, i) => ({ originalSource: im.src, contentType: 'IMAGE', alt: `${p.altBaza} – poza ${i + 1}` })),
    metafields: [
      { namespace: 'custom', key: 'despre_produs', type: 'rich_text_field', value: rich(p.despre) },
      { namespace: 'custom', key: 'beneficii_cheie', type: 'list.single_line_text_field', value: JSON.stringify(p.beneficii) },
      { namespace: 'custom', key: 'detalii_produs', type: 'list.single_line_text_field', value: JSON.stringify(p.detalii) },
      { namespace: 'custom', key: 'ingrediente', type: 'rich_text_field', value: rich([p.material]) },
      { namespace: 'custom', key: 'pentru_cine', type: 'multi_line_text_field', value: p.pentruCine },
      { namespace: 'custom', key: 'faq_produs', type: 'rich_text_field', value: faqRich(p.faq ?? faqStd(p)) },
      { namespace: 'mm-google-shopping', key: 'custom_label_0', type: 'single_line_text_field', value: 'exclus' },
      { namespace: 'shopify', key: 'size', type: 'list.metaobject_reference', value: JSON.stringify(sizes.map((s) => `gid://shopify/Metaobject/${SIZE_MO[s]}`)) },
    ],
  };
  return { handle: p.handle, b2b: p.b2b, b2bUrl: src.permalink, skus: p.variante.map((v) => v[1]), sizes, pret: p.pret, pretVechi: p.pretVechi ?? null, titlu: p.titlu, imagini: imgs.length, input };
}

const M8020 = '80% bumbac, 20% poliester (contracție la spălare: 5%).';
const M6535 = '65% bumbac, 35% poliester.';

const P = [
  {
    b2b: '500120000', handle: 'mnx-hoodie-original-grey', titlu: 'Hanorac MNX Original cu glugă – gri', nume: 'Hanorac MNX Original', altBaza: 'Hanorac MNX Original gri cu glugă',
    tip: 'Hanorace', cat: 'hanorac', pret: '235.00', pretVechi: '250.00', greutate: 0.7, variante: [['L', '50012003']],
    seoTitle: 'Hanorac MNX Original gri cu glugă | Prime Supplements',
    seoDesc: 'Hanorac MNX Original gri cu glugă reglabilă, buzunare laterale și logo MNX brodat pe mânecă, din 80% bumbac. Distribuitor oficial MNX. Comandă online.',
    despre: [
      '**Hanoracul MNX Original** în varianta gri este un hanorac clasic cu glugă, din bumbac moale, în amestec de 80% bumbac și 20% poliester. Îl porți la încălzirea dinaintea antrenamentului, pe drumul spre sală sau în timpul liber, iar nuanța de gri se asortează ușor cu pantaloni de trening negri, gri sau cu blugi.',
      'Gluga are șnur de ajustare, ca să o poți strânge după nevoie, iar buzunarele laterale îți țin mâinile la cald. Pe mâneca stângă are logoul MNX brodat, un detaliu discret care păstrează designul simplu.',
      `Materialul se strânge cu aproximativ 5% la spălare, așa că, dacă ești între două mărimi, alege-o pe cea mai mare. Modelul se face în mărimile S–3XL; pe pagină vezi ce mărimi sunt acum în stoc. Același model există și în [[negru|/products/mnx-hoodie-original-black]] și [[roșu|/products/mnx-hoodie-original-red]], iar restul pieselor sunt în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Bumbac moale, în amestec de 80% bumbac și 20% poliester.', 'Glugă cu șnur de ajustare și buzunare laterale.', 'Logo MNX brodat pe mâneca stângă.', 'Croială clasică, pentru sală și pentru purtat zilnic.', 'Nuanță de gri ușor de asortat.'],
    material: M8020,
    detalii: ['Material: 80% bumbac, 20% poliester (contracție la spălare: 5%)', 'Detalii: glugă cu șnur, buzunare laterale, logo MNX brodat pe mâneca stângă', 'Croială: clasică', 'Culoare: gri', 'Mărimi în stoc: L (modelul se face în S–3XL)', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru încălzire, drumul spre sală și zilele răcoroase, când vrei un hanorac clasic cu glugă. Material: 80% bumbac, 20% poliester; mărime în stoc: L.',
    faqMarime: 'Acum avem în stoc mărimea L. Croiala este clasică, iar materialul se strânge cu aproximativ 5% la spălare; dacă ești între două mărimi, alege-o pe cea mai mare.',
    faqMaterial: '80% bumbac, 20% poliester, cu contracție la spălare de aproximativ 5%.',
  },
  {
    b2b: '700340000', handle: 'mnx-pants-motion-burgundy', titlu: 'Pantaloni de trening MNX Motion – vișinii', nume: 'Pantaloni de trening MNX Motion', altBaza: 'Pantaloni de trening MNX Motion vișinii',
    tip: 'Pantaloni', cat: 'trening', pret: '235.00', greutate: 0.6, variante: [['S', '70034001'], ['M', '70034002'], ['L', '70034003'], ['XL', '70034004']],
    seoTitle: 'Pantaloni de trening MNX Motion vișinii | Prime Supplements',
    seoDesc: 'Pantaloni de trening MNX Motion vișinii, 80% bumbac, talie elastică cu șnur, buzunare laterale și la spate, croială lejeră. Mărimi S–XL. Comandă online.',
    despre: [
      '**Pantalonii de trening MNX Motion** în varianta vișinie sunt confecționați din bumbac moale, în amestec de 80% bumbac și 20% poliester, și cântăresc aproximativ 600 de grame. Au o croială lejeră, potrivită pentru antrenament, încălzire sau timpul liber, cu un aer urban.',
      'Talia este elastică, cu șnur interior de strângere, iar la glezne au manșete elastice cu șnur reglabil. Au buzunare laterale și la spate, ecusonul original MNX în față și un branding discret pe piciorul drept și pe spate.',
      `Materialul are o contracție la spălare de 5%, de care merită să ții cont când alegi mărimea. Pentru orientare, modelul din fotografiile de studio are 178 cm și 87 kg și poartă mărimea M. Formează un compleu cu [[hanoracul MNX Motion vișiniu|/products/mnx-hoodie-motion-burgundy]], iar alte piese găsești în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Bumbac moale, în amestec de 80% bumbac și 20% poliester, cu o greutate de aproximativ 600 de grame.', 'Talie elastică cu șnur interior și manșete elastice cu șnur la glezne.', 'Buzunare laterale și buzunar la spate.', 'Croială lejeră, ecuson MNX în față și branding discret pe picior.', 'Se asortează cu hanoracul MNX Motion vișiniu.'],
    material: M8020,
    detalii: ['Material: 80% bumbac, 20% poliester (contracție la spălare: 5%)', 'Croială: lejeră (loose fit)', 'Detalii: talie elastică cu șnur interior, buzunare laterale și la spate, manșete elastice cu șnur', 'Culoare: vișiniu (burgundy)', 'Mărimi în stoc: S, M, L, XL', 'Greutate: aprox. 600 g', 'Model: 178 cm, 87 kg, poartă mărimea M', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru antrenament, încălzire și timpul liber, când vrei pantaloni de trening comozi, care merg și în oraș. Material: 80% bumbac, 20% poliester; mărimi: S, M, L, XL.',
    faqMarime: 'Avem în stoc mărimile S, M, L și XL. Croiala este lejeră; modelul din poze are 178 cm și 87 kg și poartă M. Materialul se strânge cu aproximativ 5% la spălare.',
    faqMaterial: '80% bumbac, 20% poliester, cu o greutate de aproximativ 600 g și contracție la spălare de 5%.',
  },
  {
    b2b: '700341000', handle: 'mnx-pants-motion-melange-grey', titlu: 'Pantaloni de trening MNX Motion – gri melanj', nume: 'Pantaloni de trening MNX Motion', altBaza: 'Pantaloni de trening MNX Motion gri melanj',
    tip: 'Pantaloni', cat: 'trening', pret: '235.00', greutate: 0.6, variante: [['M', '70034102'], ['L', '70034103'], ['XL', '70034104']],
    seoTitle: 'Pantaloni de trening MNX Motion gri melanj | Prime Supplements',
    seoDesc: 'Pantaloni de trening MNX Motion gri melanj din 80% bumbac, talie elastică cu șnur, buzunare laterale și la spate, croială lejeră. Mărimi M–XL. Comandă online.',
    despre: [
      '**Pantalonii de trening MNX Motion** în varianta gri melanj sunt confecționați din bumbac moale, în amestec de 80% bumbac și 20% poliester, și cântăresc aproximativ 600 de grame. Nuanța de gri melanj îi face ușor de purtat la sală, la încălzire sau în timpul liber.',
      'Talia este elastică, cu șnur interior de strângere, iar la glezne au manșete elastice cu șnur reglabil. Au buzunare laterale și la spate, ecusonul original MNX în față și un branding discret pe piciorul drept și pe spate.',
      `Materialul are o contracție la spălare de 5%, de care merită să ții cont când alegi mărimea. Pentru orientare, modelul din fotografiile de studio are 178 cm și 87 kg și poartă mărimea M. Același model există și în [[negru|/products/mnx-pants-motion-black]] și [[vișiniu|/products/mnx-pants-motion-burgundy]], iar alte piese găsești în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Bumbac moale, în amestec de 80% bumbac și 20% poliester, cu o greutate de aproximativ 600 de grame.', 'Talie elastică cu șnur interior și manșete elastice cu șnur la glezne.', 'Buzunare laterale și buzunar la spate.', 'Croială lejeră, ecuson MNX în față și branding discret pe picior.', 'Nuanță gri melanj, ușor de asortat.'],
    material: M8020,
    detalii: ['Material: 80% bumbac, 20% poliester (contracție la spălare: 5%)', 'Croială: lejeră (loose fit)', 'Detalii: talie elastică cu șnur interior, buzunare laterale și la spate, manșete elastice cu șnur', 'Culoare: gri melanj', 'Mărimi în stoc: M, L, XL', 'Greutate: aprox. 600 g', 'Model: 178 cm, 87 kg, poartă mărimea M', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru antrenament, încălzire și timpul liber, când vrei pantaloni de trening comozi într-o nuanță neutră. Material: 80% bumbac, 20% poliester; mărimi: M, L, XL.',
    faqMarime: 'Avem în stoc mărimile M, L și XL. Croiala este lejeră; modelul din poze are 178 cm și 87 kg și poartă M. Materialul se strânge cu aproximativ 5% la spălare.',
    faqMaterial: '80% bumbac, 20% poliester, cu o greutate de aproximativ 600 g și contracție la spălare de 5%.',
  },
  {
    b2b: '700315000', handle: 'mnx-mens-pants-oxygen-black', titlu: 'Pantaloni pentru bărbați MNX Oxygen – negri', nume: 'Pantaloni MNX Oxygen', altBaza: 'Pantaloni bărbați MNX Oxygen negri',
    tip: 'Pantaloni', cat: 'trening', pret: '214.00', pretVechi: '238.00', greutate: 0.5, variante: [['S', '70034401'], ['XL', '70034404']],
    seoTitle: 'Pantaloni bărbați MNX Oxygen negri | Prime Supplements',
    seoDesc: 'Pantaloni bărbați MNX Oxygen negri din bumbac moale și călduros, talie elastică cu șnur și buzunare laterale. Asortabili cu hanoracul Oxygen. Comandă online.',
    despre: [
      '**Pantalonii MNX Oxygen** în varianta neagră sunt pantaloni pentru bărbați cu aer de streetwear, confecționați din bumbac moale și călduros, în amestec de 80% bumbac și 20% poliester. Cântăresc aproximativ 500 de grame, așa că sunt potriviți pentru zilele mai răcoroase, la sală sau în oraș.',
      'Talia este elastică, cu șnur reglabil, iar pe ambele părți au buzunare clasice. Designul este simplu, cu detalii MNX discrete, ca să îi poți purta zilnic.',
      `Materialul are o contracție la spălare de 5%, de care merită să ții cont când alegi mărimea. Formează un compleu cu [[hanoracul MNX Oxygen negru|/products/mnx-mens-hoodie-oxygen-black]]; aceeași serie există și în [[bej|/products/mnx-men-s-pants-oxygen-beige]]. Alte piese găsești în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Bumbac moale și călduros, în amestec de 80% bumbac și 20% poliester.', 'Talie elastică cu șnur reglabil.', 'Buzunare clasice pe ambele părți.', 'Greutate de aproximativ 500 de grame, pentru zilele răcoroase.', 'Se asortează cu hanoracul MNX Oxygen negru.'],
    material: M8020,
    detalii: ['Material: 80% bumbac, 20% poliester (contracție la spălare: 5%)', 'Talie: elastică, cu șnur reglabil', 'Buzunare: clasice, pe ambele părți', 'Culoare: negru', 'Mărimi în stoc: S, XL', 'Greutate: aprox. 500 g', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru drumul spre sală, încălzire și zilele răcoroase, când vrei pantaloni moi, călduroși, care merg și în oraș. Material: 80% bumbac, 20% poliester; mărimi: S, XL.',
    faqMarime: 'Avem în stoc mărimile S și XL. Materialul se strânge cu aproximativ 5% la spălare; dacă ești între două mărimi, alege-o pe cea mai mare.',
    faqMaterial: '80% bumbac, 20% poliester, cu o greutate de aproximativ 500 g și contracție la spălare de 5%.',
  },
  {
    b2b: '700312000', handle: 'mnx-ribbed-pants-hammer-2-0-grey', titlu: 'Pantaloni reiați MNX Hammer 2.0 – gri', nume: 'Pantaloni reiați MNX Hammer 2.0', altBaza: 'Pantaloni reiați MNX Hammer 2.0 gri',
    tip: 'Pantaloni', cat: 'jogger', pret: '200.00', pretVechi: '230.00', greutate: 0.45, variante: [['S', '70031201'], ['L', '70031203'], ['XL', '70031204']],
    seoTitle: 'Pantaloni reiați MNX Hammer 2.0 gri | Prime Supplements',
    seoDesc: 'Pantaloni lungi reiați MNX Hammer 2.0 gri, oversized, din 65% bumbac și 35% poliester, cu buzunare cu fermoar și detalii mesh. Mărimi S, L, XL. Comandă online.',
    despre: [
      '**Pantalonii reiați MNX Hammer 2.0** în varianta gri sunt pantaloni lungi de sală cu croială oversized, din material moale, reiat, în amestec de 65% bumbac și 35% poliester. Cântăresc aproximativ 550 de grame și țin de cald la încălzire și pe drumul spre sală.',
      'Au detalii din plasă (mesh), buzunare laterale cu fermoar, în care lucrurile mici rămân la locul lor, un imprimeu din cauciuc în relief și un ecuson textil Hammer 2.0. Croiala largă lasă libertate de mișcare la exercițiile pentru picioare.',
      `Fiind croiți oversized, dacă vrei un pantalon mai aproape de corp, alege mărimea ta obișnuită. Același model există și în [[negru|/products/mnx-ribbed-pants-hammer-2-0-black]] și [[alb|/products/mnx-ribbed-pants-hammer-2-0-white]], iar alte piese din seria Hammer găsești în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Material moale, reiat, din 65% bumbac și 35% poliester.', 'Croială oversized, cu greutate de aproximativ 550 de grame.', 'Buzunare laterale cu fermoar și detalii din plasă (mesh).', 'Imprimeu din cauciuc în relief și ecuson textil Hammer 2.0.', 'Se asortează cu tricourile de antrenament MNX Hammer.'],
    material: M6535,
    detalii: ['Material: 65% bumbac, 35% poliester, reiat', 'Croială: oversized', 'Detalii: detalii mesh, buzunare laterale cu fermoar, imprimeu embossed, ecuson Hammer 2.0', 'Culoare: gri', 'Mărimi în stoc: S, L, XL', 'Greutate: aprox. 550 g', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru încălzire, drumul spre sală și zilele mai răcoroase, când vrei pantaloni lungi comozi, cu croială largă. Material: 65% bumbac, 35% poliester, reiat; mărimi: S, L, XL.',
    faqMarime: 'Avem în stoc mărimile S, L și XL. Croiala este largă (oversized); pentru un croi mai aproape de corp, alege mărimea ta obișnuită sau una mai mică.',
    faqMaterial: '65% bumbac, 35% poliester, reiat. Greutatea este de aproximativ 550 g.',
  },
  {
    b2b: '70020600', handle: 'mnx-bodybuilding-classic-pants-grey', titlu: 'Pantaloni de bodybuilding MNX Classic – gri', nume: 'Pantaloni MNX Bodybuilding Classic', altBaza: 'Pantaloni de bodybuilding MNX Classic gri',
    tip: 'Pantaloni', cat: 'trening', pret: '225.00', pretVechi: '250.00', greutate: 0.5, variante: [['XL', '70020604']],
    seoTitle: 'Pantaloni bodybuilding MNX Classic gri | Prime Supplements',
    seoDesc: 'Pantaloni de bodybuilding MNX Classic gri, din 100% bumbac ușor, cu logo MNX mare din cauciuc, X brodat și talie elastică cu șnur. Mărime XL. Comandă online.',
    despre: [
      '**Pantalonii MNX Bodybuilding Classic** în varianta gri sunt pantaloni de antrenament din 100% bumbac ușor și moale, gândiți pentru confort la sală și în timpul liber. Croiala este lejeră, în stilul clasic al pantalonilor de culturism.',
      'Pe față și pe spate au un X brodat, iar pe picior un logo MNX mare, din cauciuc. Au buzunare clasice pe ambele părți și talie elastică cu șnur reglabil, cu capete din plastic cu designul MNX.',
      `Bumbacul fiind ușor, îi poți purta și la antrenamentele mai intense. Alte modele de pantaloni și hanorace găsești în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['100% bumbac ușor și moale.', 'Logo MNX mare din cauciuc și X brodat pe față și pe spate.', 'Buzunare clasice pe ambele părți.', 'Talie elastică cu șnur reglabil și capete MNX.', 'Croială lejeră, clasică pentru sală.'],
    material: '100% bumbac.',
    detalii: ['Material: 100% bumbac, ușor', 'Croială: lejeră', 'Detalii: logo MNX mare din cauciuc, X brodat pe față și pe spate, buzunare laterale, talie elastică cu șnur', 'Culoare: gri', 'Mărime în stoc: XL (modelul se face în S–3XL)', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru antrenamentele de sală și timpul liber, când vrei pantaloni lejeri din bumbac ușor, în stilul clasic de culturism. Material: 100% bumbac; mărime în stoc: XL.',
    faqMarime: 'Acum avem în stoc mărimea XL. Croiala este lejeră; dacă ești între două mărimi, alege-o pe cea mai mare.',
    faqMaterial: '100% bumbac, un material ușor și moale.',
  },
  ...[['black', '700101000', 'negri', 'negru', '70010104', 'XL', 'mnx-ribbed-shorts-hammer-black', 'Fondul negru este pus în evidență de logoul MNX masiv, 3D, din cauciuc.'],
      ['grey', '700105000', 'gri', 'gri', '70010504', 'XL', 'mnx-ribbed-shorts-hammer-grey', 'Varianta gri are dungi negre, care dau pantalonilor un aspect sport.'],
      ['red', '700102000', 'roșii', 'roșu', '70010202', 'M', null, 'Culoarea roșie îi face ușor de remarcat la sală, cu logoul MNX masiv, 3D, din cauciuc.']].map(([en, sku, ro, roSg, vsku, size, sort, culoareTxt]) => ({
    b2b: sku, handle: `mnx-ribbed-pants-hammer-${en}`, titlu: `Pantaloni reiați MNX Hammer – ${ro}`, nume: 'Pantaloni reiați MNX Hammer', altBaza: `Pantaloni reiați MNX Hammer ${ro}`,
    tip: 'Pantaloni', cat: 'jogger', pret: '200.00', pretVechi: '230.00', greutate: 0.5, variante: [[size, vsku]],
    seoTitle: `Pantaloni reiați MNX Hammer ${ro} | Prime Supplements`,
    seoDesc: `Pantaloni lungi reiați MNX Hammer ${ro}, din 65% bumbac și 35% poliester, cu logo MNX 3D din cauciuc, buzunare laterale și talie elastică. Mărime ${size}. Comandă online.`,
    despre: [
      `**Pantalonii reiați MNX Hammer** în varianta ${roSg === 'roșu' ? 'roșie' : roSg === 'negru' ? 'neagră' : 'gri'} sunt pantaloni lungi de sală din material reiat, în amestec de 65% bumbac și 35% poliester. Sunt gândiți pentru antrenament și pentru ținutele de timp liber, cu o croială lejeră. ${culoareTxt}`,
      'Au buzunare laterale, talie elastică cu șnur interior reglabil și ecusoane MNX brodate. Materialul reiat, cu textură striată, este moale și ține de cald la încălzire.',
      `Pentru orientare, modelul din fotografii are 185 cm și 110 kg și poartă mărimea XL. Seria Hammer de pantaloni lungi este diferită de varianta mai nouă [[Hammer 2.0|/products/mnx-ribbed-pants-hammer-2-0-black]]${sort ? `, iar pentru zilele calde există și [[pantalonii scurți MNX Hammer|/products/${sort}]]` : ''}. Toată colecția este în pagina [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Material reiat, cu textură striată, din 65% bumbac și 35% poliester.', 'Talie elastică cu șnur interior reglabil.', 'Buzunare laterale.', 'Logo MNX masiv, 3D, din cauciuc și ecusoane MNX brodate.', 'Croială lejeră, pentru sală și timp liber.'],
    material: M6535,
    detalii: ['Material: 65% bumbac, 35% poliester, reiat', 'Croială: lejeră', 'Detalii: buzunare laterale, talie elastică cu șnur interior, logo MNX 3D din cauciuc, ecusoane brodate', `Culoare: ${roSg}${en === 'grey' ? ' cu dungi negre' : ''}`, `Mărime în stoc: ${size} (modelul se face în S–3XL)`, 'Model: 185 cm, 110 kg, poartă mărimea XL', INGRIJIRE, 'Brand: MNX'],
    pentruCine: `Pentru antrenament, încălzire și timpul liber, când vrei pantaloni lungi din material reiat, cu logo MNX vizibil. Material: 65% bumbac, 35% poliester; mărime în stoc: ${size}.`,
    faqMarime: `Acum avem în stoc mărimea ${size}. Pentru orientare, modelul din fotografii are 185 cm și 110 kg și poartă XL.`,
    faqMaterial: '65% bumbac, 35% poliester, țesătură reiată.',
  })),
  {
    b2b: '100279000', handle: 'mnx-extra-hc-t-shirt-4-0-washed-look-black', titlu: 'Tricou MNX Extra HC 4.0 cu aspect prespălat – negru', nume: 'Tricoul MNX Extra HC 4.0', altBaza: 'Tricou MNX Extra HC 4.0 negru cu aspect prespălat',
    tip: 'Tricouri', cat: 'tricou', pret: '171.00', pretVechi: '190.00', greutate: 0.35, variante: [['S/M', '10027901'], ['XXL/3XL', '10027903']],
    seoTitle: 'Tricou MNX Extra HC 4.0 washed negru | Prime Supplements',
    seoDesc: 'Tricou oversized MNX Extra HC 4.0 negru, aspect prespălat, 100% bumbac, logo MNX mare pe spate și margini rupte. Mărimi S/M și XXL/3XL. Comandă online.',
    despre: [
      '**Tricoul MNX Extra HC 4.0** în varianta neagră este un tricou pentru bărbați cu croială oversized, din 100% bumbac moale. Are aspect prespălat (washed look), care îi dă un aer vintage, potrivit atât la sală, cât și în ținutele de zi cu zi.',
      'Pe față are logouri MNX brodate, iar pe spate un logo MNX foarte mare, imprimat. Tivul de jos este rotunjit, iar marginile rupte îi dau un aspect mai dur. Tricoul cântărește aproximativ 320 de grame.',
      `Bumbacul are o contracție la spălare de 5%, de care merită să ții cont când alegi mărimea. Pentru orientare, modelul din fotografiile de studio are 178 cm și 84 kg și poartă mărimea L. Același model există și în [[albastru|/products/mnx-extra-hc-t-shirt-4-0-washed-look-blue]] și [[mov|/products/mnx-extra-hc-t-shirt-4-0-washed-look-purple]]; restul colecției e în pagina [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['100% bumbac moale, cu aspect prespălat.', 'Croială oversized, cu tiv rotunjit și margini rupte.', 'Logouri MNX brodate în față și logo MNX mare imprimat pe spate.', 'Greutate de aproximativ 320 de grame.', 'Mărimi S/M și XXL/3XL în stoc.'],
    material: '100% bumbac (contracție la spălare: 5%).',
    detalii: ['Material: 100% bumbac (contracție la spălare: 5%)', 'Croială: oversized', 'Detalii: aspect prespălat, logouri brodate, logo mare imprimat pe spate, tiv rotunjit, margini rupte', 'Culoare: negru, aspect prespălat', 'Mărimi în stoc: S/M, XXL/3XL', 'Greutate: aprox. 320 g', 'Model: 178 cm, 84 kg, poartă mărimea L', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru sală și ținutele de zi cu zi, când vrei un tricou larg, cu aspect vintage și logo vizibil. Material: 100% bumbac; mărimi: S/M, XXL/3XL.',
    faqMarime: 'Avem în stoc mărimile S/M și XXL/3XL. Croiala este oversized; modelul din poze are 178 cm și 84 kg și poartă L. Bumbacul se strânge cu aproximativ 5% la spălare.',
    faqMaterial: '100% bumbac, cu o greutate de aproximativ 320 g.',
  },
  {
    b2b: '100254000', handle: 'mnx-workout-top-golden-era-yellow', titlu: 'Tricou de antrenament MNX Golden Era – galben', nume: 'Tricoul de antrenament MNX Golden Era', altBaza: 'Tricou de antrenament MNX Golden Era galben',
    tip: 'Tricouri', cat: 'tricou', pret: '180.00', pretVechi: '200.00', greutate: 0.45, variante: [['L/XL', '10025402'], ['XXL/3XL', '10025403'], ['4XL/5XL', '10025404']],
    seoTitle: 'Top sport MNX Golden Era galben | Prime Supplements',
    seoDesc: 'Tricou de antrenament MNX Golden Era galben, oversized, din 100% bumbac, cu imprimeu MNX original și margini rupte. Mărimi L/XL–4XL/5XL. Comandă online.',
    despre: [
      '**Tricoul de antrenament MNX Golden Era** în varianta galbenă este un top de sală cu croială oversized, din 100% bumbac moale și călduros, cu o greutate de aproximativ 450 de grame. Culoarea galbenă îl face ușor de remarcat la antrenament.',
      'Are imprimeul original MNX Golden Era, un ecuson brodat și margini rupte la mâneci, în stilul clasic al sălilor de culturism. Croiala largă lasă libertate de mișcare la antrenament.',
      `Materialul are o contracție la spălare de 5%, de care merită să ții cont când alegi mărimea. Același model există și în [[albastru deschis|/products/mnx-workout-top-golden-era-sky-blue]] și [[mov închis|/products/mnx-workout-top-golden-era-deep-purple]]; restul pieselor sunt în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['100% bumbac moale și călduros, aproximativ 450 de grame.', 'Croială oversized, pentru libertate de mișcare.', 'Imprimeu original MNX Golden Era și ecuson brodat.', 'Margini rupte la mâneci.', 'Mărimi mari în stoc: L/XL, XXL/3XL, 4XL/5XL.'],
    material: '100% bumbac (contracție la spălare: 5%).',
    detalii: ['Material: 100% bumbac (contracție la spălare: 5%)', 'Croială: oversized', 'Detalii: imprimeu MNX Golden Era, ecuson brodat, margini rupte', 'Culoare: galben', 'Mărimi în stoc: L/XL, XXL/3XL, 4XL/5XL', 'Greutate: aprox. 450 g', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru antrenamentele de sală, când vrei un top larg, din bumbac gros, în stilul Golden Era; bun și pentru sportivii cu gabarit mare. Material: 100% bumbac; mărimi: L/XL, XXL/3XL, 4XL/5XL.',
    faqMarime: 'Avem în stoc mărimile L/XL, XXL/3XL și 4XL/5XL. Croiala este oversized, iar bumbacul se strânge cu aproximativ 5% la spălare.',
    faqMaterial: '100% bumbac, cu o greutate de aproximativ 450 g.',
  },
  {
    b2b: '500131000', handle: 'mnx-mens-hoodie-oxygen-black', titlu: 'Hanorac pentru bărbați MNX Oxygen – negru', nume: 'Hanoracul MNX Oxygen', altBaza: 'Hanorac bărbați MNX Oxygen negru',
    tip: 'Hanorace', cat: 'hanorac', pret: '227.00', pretVechi: '253.00', greutate: 0.7, variante: [['L/XL', '50013102'], ['XXL/3XL', '50013103']],
    seoTitle: 'Hanorac bărbați MNX Oxygen negru | Prime Supplements',
    seoDesc: 'Hanorac bărbați MNX Oxygen negru, din bumbac moale și călduros, cu glugă cu șnur, buzunare și manșete reiate. Asortabil cu pantalonii Oxygen. Comandă online.',
    despre: [
      '**Hanoracul MNX Oxygen** în varianta neagră este un hanorac pentru bărbați cu aer de streetwear, confecționat din bumbac moale și călduros, în amestec de 80% bumbac și 20% poliester. Cântărește aproximativ 650 de grame, așa că este potrivit pentru drumul spre sală în zilele reci sau pentru încălzire.',
      'Are glugă cu șnur, pe care o poți ajusta după nevoie, buzunare laterale și manșete și tiv reiate, care țin hanoracul pe loc. Croiala este comodă, de purtat zilnic.',
      `Materialul are o contracție la spălare de 5%, de care merită să ții cont când alegi mărimea. Formează un compleu cu [[pantalonii MNX Oxygen negri|/products/mnx-mens-pants-oxygen-black]]; seria există și în [[bej|/products/mnx-men-s-hoodie-oxygen-beige]]. Alte modele găsești în colecția [[haine MNX|/collections/haine-mnx]]. ${DISTR}`,
    ],
    beneficii: ['Bumbac moale și călduros, în amestec de 80% bumbac și 20% poliester.', 'Glugă cu șnur reglabil și buzunare laterale.', 'Manșete și tiv reiate.', 'Greutate de aproximativ 650 de grame.', 'Se asortează cu pantalonii MNX Oxygen negri.'],
    material: M8020,
    detalii: ['Material: 80% bumbac, 20% poliester (contracție la spălare: 5%)', 'Detalii: glugă cu șnur, buzunare laterale, manșete și tiv reiate', 'Croială: comodă, de purtat zilnic', 'Culoare: negru', 'Mărimi în stoc: L/XL, XXL/3XL', 'Greutate: aprox. 650 g', INGRIJIRE, 'Brand: MNX'],
    pentruCine: 'Pentru drumul spre sală, încălzire și zilele reci, când vrei un hanorac gros și moale. Material: 80% bumbac, 20% poliester; mărimi: L/XL, XXL/3XL.',
    faqMarime: 'Avem în stoc mărimile L/XL și XXL/3XL. Materialul se strânge cu aproximativ 5% la spălare; dacă ești între două mărimi, alege-o pe cea mai mare.',
    faqMaterial: '80% bumbac, 20% poliester, cu o greutate de aproximativ 650 g și contracție la spălare de 5%.',
  },
];

const out = P.map(build);
// verificări: lungimi SEO, SKU unice
for (const o of out) {
  const s = o.input.seo; const e = [];
  if (s.title.length > 65) e.push(`titlu SEO ${s.title.length}`);
  if (s.description.length < 110 || s.description.length > 170) e.push(`meta ${s.description.length}`);
  const words = o.input.descriptionHtml.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (words < 150) e.push(`text ${words} cuvinte`);
  console.log(o.handle.padEnd(46), o.skus.join(','), '| SEO', s.title.length, '/', s.description.length, '|', words, 'cuv |', o.imagini, 'poze', e.length ? '!! ' + e.join('; ') : 'OK');
}
const all = out.flatMap((o) => o.skus); if (new Set(all).size !== all.length) throw new Error('SKU duplicat');
console.log('produse', out.length, 'variante', all.length);
writeFileSync(new URL('./produse-noi.json', import.meta.url), JSON.stringify(out, null, 1));
