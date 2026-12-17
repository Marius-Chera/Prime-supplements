// Shaker Frutilu 600 ml – textele și variabilele pentru productSet (17.12.2026)
import { writeFileSync } from 'node:fs';
const T = (value, extra = {}) => ({ type: 'text', value, ...extra });
const P = (...children) => ({ type: 'paragraph', children });
const L = (url, text) => ({ type: 'link', url, title: null, target: null, children: [T(text)] });
const rich = (children) => JSON.stringify({ type: 'root', children });

const despre = [
  P(T('Shakerul Frutilu de 600 ml', { bold: true }), T(' este un pahar cu capac pentru shake-uri proteice, creatină și alte suplimente sub formă de pudră, dar și pentru apa de peste zi. Îl găsești în trei culori: negru, albastru și galben.')),
  P(T('Capacul se înfiletează pe pahar și are o clapetă prin care bei, plus o ureche de prindere, ca să-l porți ușor în mână sau agățat de geantă. Pe pahar apar logoul Frutilu și mesajul «Stay hydrated!».')),
  P(T('Dacă vrei apă cu gust, fără zahăr adăugat, încearcă și '), L('/collections/bauturi', 'băuturile instant Frutilu'), T('; pentru restul echipamentului vezi '), L('/collections/accesorii-sala', 'accesoriile de sală'), T('. Spală shakerul înainte de prima utilizare și după fiecare folosire.')),
];
const beneficii = [
  'Capacitate de 600 ml, pentru un shake proteic sau apa de la sală.',
  'Capac înfiletat, cu clapetă prin care bei.',
  'Ureche de prindere pe capac, ușor de purtat în mână sau pe geantă.',
  'Trei culori: negru, albastru și galben.',
  'Logo Frutilu și mesajul «Stay hydrated!» pe pahar.',
];
const detalii = [
  'Capacitate: 600 ml',
  'Culori: negru (pahar și capac negre), albastru și galben (cu clapetă albă)',
  'Capac: înfiletat, cu clapetă și ureche de prindere',
  'Material: plastic',
  'Îngrijire: se spală înainte de prima utilizare și după fiecare folosire',
  'Brand: Frutilu',
];
const faq = [
  ['Cât lichid încape?', 'Shakerul are 600 ml, cât pentru un shake proteic făcut cu apă sau lapte ori pentru o porție de apă la antrenament.'],
  ['Pot face în el băutura Frutilu?', 'Da. Un plic Frutilu de 10 g este gândit pentru cel puțin 1,5 l de apă, așa că în shaker pui doar o parte din plic (cam o pătrime până la o treime) și agiți până se dizolvă.'],
  ['Cum fac un shake proteic fără cocoloașe?', 'Pui întâi apa sau laptele, apoi pudra, închizi bine capacul și clapeta și agiți câteva secunde.'],
  ['Ce culori sunt disponibile?', 'Negru, albastru și galben. Alegi culoarea pe pagina produsului, înainte să-l adaugi în coș.'],
  ['Cum îl spăl?', 'Clătește-l imediat după folosire și spală-l cu apă caldă și detergent de vase, ca să nu rămână resturi de pudră sau miros.'],
];
const faqRich = rich([
  { type: 'heading', level: 3, children: [T('Întrebări frecvente')] },
  ...faq.flatMap(([q, a]) => [P(T(q, { bold: true })), P(T(a))]),
]);
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const html = [
  '<p><strong>Shakerul Frutilu de 600 ml</strong> este un pahar cu capac pentru shake-uri proteice, creatină și alte suplimente sub formă de pudră, dar și pentru apa de peste zi. Îl găsești în trei culori: negru, albastru și galben.</p>',
  '<p>Capacul se înfiletează pe pahar și are o clapetă prin care bei, plus o ureche de prindere, ca să-l porți ușor în mână sau agățat de geantă. Pe pahar apar logoul Frutilu și mesajul «Stay hydrated!».</p>',
  '<p>Dacă vrei apă cu gust, fără zahăr adăugat, încearcă și <a href="/collections/bauturi">băuturile instant Frutilu</a>; pentru restul echipamentului vezi <a href="/collections/accesorii-sala">accesoriile de sală</a>. Spală shakerul înainte de prima utilizare și după fiecare folosire.</p>',
  '<h2>Beneficii cheie</h2><ul>' + beneficii.map(b => `<li>${esc(b)}</li>`).join('') + '</ul>',
  '<h2>Detalii produs</h2><ul>' + detalii.map(b => `<li>${esc(b)}</li>`).join('') + '</ul>',
].join(' ');

const stg = 'https://shopify-staged-uploads.storage.googleapis.com/tmp/91751383415/files/';
const img = {
  negru: { originalSource: stg + '9787dd01-3835-412d-8193-822038cc76ba/shaker-frutilu-600ml-negru.jpg', alt: 'Shaker Frutilu 600 ml negru, cu capac negru cu clapetă și logo Frutilu alb', contentType: 'IMAGE', filename: 'shaker-frutilu-600ml-negru.jpg' },
  albastru: { originalSource: stg + '7e22a1ce-bdc4-46ac-b352-35824fddb782/shaker-frutilu-600ml-albastru.jpg', alt: 'Shaker Frutilu 600 ml albastru, cu clapetă albă și mesajul Stay hydrated!', contentType: 'IMAGE', filename: 'shaker-frutilu-600ml-albastru.jpg' },
  galben: { originalSource: stg + 'c3f3725f-c04a-4ad3-a515-977698e591d9/shaker-frutilu-600ml-galben.jpg', alt: 'Shaker Frutilu 600 ml galben, cu clapetă albă și mesajul Stay hydrated!', contentType: 'IMAGE', filename: 'shaker-frutilu-600ml-galben.jpg' },
  toate: { originalSource: stg + 'f445642a-ef0c-4b78-a694-55626b279ae3/shaker-frutilu-600ml-3-culori.jpg', alt: 'Shakerele Frutilu de 600 ml în cele trei culori: negru, albastru și galben', contentType: 'IMAGE', filename: 'shaker-frutilu-600ml-3-culori.jpg' },
};
const variant = (culoare, sku, im) => ({
  optionValues: [{ optionName: 'Culoare', name: culoare }],
  sku, price: '30.00', taxable: true, inventoryPolicy: 'DENY', file: im,
  inventoryItem: { tracked: true, requiresShipping: true, cost: '11.75', measurement: { weight: { unit: 'KILOGRAMS', value: 0.1 } } },
});
const input = {
  title: 'Shaker Frutilu 600 ml',
  handle: 'shaker-frutilu-600-ml',
  status: 'DRAFT',
  vendor: 'Frutilu',
  productType: 'Shakere',
  tags: ['Accesorii', 'fara-email-navigare', 'shaker'],
  category: 'gid://shopify/TaxonomyCategory/sg-2-29',
  descriptionHtml: html,
  seo: {
    title: 'Shaker Frutilu 600 ml – negru, albastru, galben | Prime Supplements',
    description: 'Shaker Frutilu de 600 ml cu capac înfiletat și clapetă, în negru, albastru sau galben. Pentru shake-uri proteice, creatină și apă. Livrare rapidă în România.',
  },
  collections: ['gid://shopify/Collection/699312505207'],
  productOptions: [{ name: 'Culoare', values: [{ name: 'Negru' }, { name: 'Albastru' }, { name: 'Galben' }] }],
  files: [img.negru, img.albastru, img.galben, img.toate],
  variants: [variant('Negru', 'SHAKER-04', img.negru), variant('Albastru', 'SHAKER-03', img.albastru), variant('Galben', 'SHAKER-02', img.galben)],
  metafields: [
    { namespace: 'custom', key: 'despre_produs', type: 'rich_text_field', value: rich(despre) },
    { namespace: 'custom', key: 'beneficii_cheie', type: 'list.single_line_text_field', value: JSON.stringify(beneficii) },
    { namespace: 'custom', key: 'detalii_produs', type: 'list.single_line_text_field', value: JSON.stringify(detalii) },
    { namespace: 'custom', key: 'faq_produs', type: 'rich_text_field', value: faqRich },
    { namespace: 'custom', key: 'pentru_cine', type: 'multi_line_text_field', value: 'Pentru cine își face shake-ul proteic sau creatina la sală și vrea un pahar de 600 ml colorat, ușor de luat în geantă; merge și pentru apă cu Frutilu.' },
    { namespace: 'custom', key: 'short_description', type: 'multi_line_text_field', value: 'Shaker Frutilu de 600 ml cu capac înfiletat și clapetă, în negru, albastru sau galben. Pentru shake-uri proteice, creatină și apă cu gust.' },
    { namespace: 'custom', key: 'ghiduri', type: 'list.article_reference', value: JSON.stringify(['gid://shopify/Article/1025286996343', 'gid://shopify/Article/1023559172471', 'gid://shopify/Article/1024181141879']) },
    { namespace: 'mm-google-shopping', key: 'google_product_category', type: 'string', value: '6497' },
    { namespace: 'mc-facebook', key: 'google_product_category', type: 'string', value: '6497' },
  ],
};
writeFileSync(new URL('./productSet-variabile.json', import.meta.url), JSON.stringify({ input }, null, 1));
console.log(JSON.stringify({ input }));
console.error('seo title', input.seo.title.length, 'desc', input.seo.description.length);
