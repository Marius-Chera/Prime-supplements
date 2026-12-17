import fs from 'node:fs';
const nr = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter((w) => /[a-zăâîșțA-Z0-9]/.test(w)).length;
const q = (t, r) => `<h3>${t}</h3>\n<p>${r}</p>`;
const ET = { fr: ['Preparare', 'Zahăr și îndulcitori', 'Când se bea', 'Alte arome Frutilu'], 'instant-oat-cream-800g-25-serv': ['Preparare', 'Arome', 'Ingrediente și îndulcitori', 'Când se mănâncă'], 'unt-de-caju': ['Proteine și valori nutriționale', 'Cum se folosește', 'Alergeni', 'Alte unturi din nuci Prime Health'], 'scortisoara-ceylon-bio-200g': ['Ceylon față de cassia', 'Ce conține punga', 'În ce preparate se folosește', 'Păstrare'], 'taurine-80-caps': ['Concentrație', 'Mod de administrare', 'Precauții', 'Alți aminoacizi'] };
const faq = (titlu, items, h) => { const et = ET[h] || ET.fr; return `\n<h2>Pe scurt despre ${titlu}</h2>\n${items.map(([a, b], i) => q(et[i], b)).join('\n')}`; };
const fr = {
  'frutilu-instant-drink-sport-red-orange-10-g': ['Frutilu Sport cu gust de portocale roșii', 'portocale roșii', 'sport'],
  'frutilu-instant-drink-strawberry-10-g': ['Frutilu cu gust de căpșuni', 'căpșuni'],
  'instant-drink-frutilu-pineapple-10g': ['Frutilu cu gust de ananas', 'ananas'],
  'instant-drink-frutilu-watermelon-10g': ['Frutilu cu gust de pepene roșu', 'pepene roșu'],
  'frutilu-instant-drink-tropic-10-g': ['Frutilu Tropic', 'fructe tropicale (ananas, kiwi și papaya)'],
  'instant-drink-frutilu-orange-10g': ['Frutilu cu gust de portocale', 'portocale'],
  'instant-drink-frutilu-mango-10g': ['Frutilu cu gust de mango', 'mango'],
  'instant-drink-frutilu-lemon-lime-10g': ['Frutilu cu gust de lămâie și lime', 'lămâie și lime'],
  'instant-drink-frutilu-lemon': ['Frutilu cu gust de lămâie', 'lămâie'],
  'instant-drink-frutilu-ice-tea-lemon-10g': ['Frutilu cu gust de ceai rece cu lămâie', 'ceai rece cu lămâie'],
  'instant-drink-frutilu-green-apple-10g': ['Frutilu cu aromă de măr verde', 'măr verde'],
  'instant-drink-frutilu-forest-fruits-10g': ['Frutilu cu aromă de fructe de pădure', 'fructe de pădure'],
};
const out = {};
for (const [h, [nume, aroma, tip]] of Object.entries(fr)) {
  const b = fs.readFileSync(h + '.html', 'utf8');
  const stevia = /stevia/i.test(b);
  const dulce = stevia ? 'Gustul dulce vine din stevia' : 'Gustul dulce vine din îndulcitori';
  const items = [
    [`Câtă băutură prepari dintr-un plic de ${nume}?`, `Un plic de 10 g ajunge pentru 1,5 L de apă rece. Pui pulberea în sticlă, bidon sau carafă, agiți câteva secunde și băutura cu gust de ${aroma} este gata. Dacă vrei un gust mai discret, adaugi mai multă apă.`],
    [`Are zahăr ${nume}?`, `Nu are zahăr adăugat. ${dulce}, iar băutura nu conține aspartam și nici acesulfam K. Valorile nutriționale exacte sunt trecute pe eticheta plicului.`],
    tip === 'sport'
      ? [`Când se bea ${nume}?`, `Varianta Sport este gândită pentru antrenament: o prepari în bidon și o bei la sală, la alergare sau pe parcursul zilei. Pe lângă vitamina C, conține electroliți adăugați, trecuți pe eticheta plicului.`]
      : [`Când pot bea ${nume}?`, `Oricând vrei apă cu gust: acasă, la birou, la sală sau pe drum. Plicul de 10 g încape în orice geantă, așa că îl prepari acolo unde ai apă la îndemână.`],
    [`Ce alte arome Frutilu găsești?`, `Gama Frutilu are mai multe arome de fructe, ceai rece și variante speciale, toate în plicuri de 10 g. Le vezi pe toate în colecția <a href="/collections/bauturi">Băuturi Frutilu</a>.`],
  ];
  out[h] = { titlu: nume, items };
}
out['instant-oat-cream-800g-25-serv'] = { titlu: 'Instant Oat Cream', items: [
  ['Cum se prepară Instant Oat Cream?', 'Pui cantitatea dorită într-un bol, adaugi apă fierbinte sau lapte, amesteci și lași crema 1-3 minute să se hidrateze. Cu mai puțin lichid obții o cremă mai densă, cu mai mult lichid una mai fluidă.'],
  ['Ce arome are Instant Oat Cream?', 'Cutia de 800 g este disponibilă în două arome: ciocolată (Chocolate Cream) și biscuiți (Cookie Cream).'],
  ['Cu ce este îndulcită crema de ovăz?', 'Ingredientele sunt făină de ovăz, cacao cu conținut redus de grăsime, arome și îndulcitori (sucraloză și acesulfam-K). Valorile nutriționale pentru fiecare aromă sunt pe eticheta cutiei.'],
  ['Când pot mânca Instant Oat Cream?', 'La micul dejun sau ca gustare înainte ori după antrenament. Poți adăuga fructe, nuci, semințe sau o porție de pudră proteică după ce crema s-a hidratat. Alte creme instant găsești în categoria <a href="/collections/crema-de-orez">Cremă de orez</a>.'],
]};
out['unt-de-caju'] = { titlu: 'untul de caju Prime Health', items: [
  ['Câte proteine are untul de caju?', 'La 100 g, untul de caju Prime Health are 18 g de proteine, 43,8 g de grăsimi, 27 g de glucide și 3,3 g de fibre, cu o valoare energetică de 582 kcal.'],
  ['Cum folosești untul de caju?', 'Îl întinzi pe pâine sau pe clătite ori îl adaugi în smoothie-uri, în terciul de ovăz și în deserturile de casă. Fiind un aliment dens energetic, se consumă în porții mici.'],
  ['Pot consuma untul de caju dacă am alergie la nuci?', 'Produsul conține caju, un fruct cu coajă, și nu este potrivit persoanelor alergice la fructe cu coajă.'],
  ['Ce alte unturi din nuci are gama Prime Health?', 'Pe lângă untul de caju, gama are <a href="/products/unt-de-arahide">untul de arahide</a> și <a href="/products/unt-de-migdale">untul de migdale</a>. Diferă gustul și valorile nutriționale, trecute pe pagina fiecărui produs.'],
]};
out['scortisoara-ceylon-bio-200g'] = { titlu: 'scorțișoara de Ceylon bio', items: [
  ['Prin ce diferă scorțișoara de Ceylon de scorțișoara cassia?', 'Scorțișoara de Ceylon are o aromă fină, ușor dulce, iar scorțișoara cassia are un gust mai intens. De aceea Ceylon se potrivește acolo unde vrei un gust de scorțișoară discret.'],
  ['Ce conține punga de 200 g?', 'Un singur ingredient: scorțișoară de Ceylon pudră, din agricultură ecologică, fără alte adaosuri, într-o pungă din hârtie kraft.'],
  ['În ce preparate folosești scorțișoara de Ceylon?', 'În terciul de ovăz, iaurt, cafea sau ceai, clătite, prăjituri, compot și preparatele cu mere sau dovleac, dar și în tocănițe și marinade de inspirație orientală.'],
  ['Cum se păstrează scorțișoara?', 'Într-un loc răcoros, ferit de lumină, umiditate și căldură excesivă, cu punga bine închisă după fiecare folosire.'],
]};
out['taurine-80-caps'] = { titlu: 'Taurina Prime Supplements', items: [
  ['Câtă taurină are o capsulă?', 'Fiecare capsulă are 1000 mg de taurină, iar flaconul conține 80 de capsule.'],
  ['Cum se ia taurina în capsule?', 'Urmezi dozarea de pe etichetă: între 500 mg și 2000 mg de taurină pe zi, cu sau fără alimente. Nu depăși doza zilnică recomandată.'],
  ['Cine nu ar trebui să ia taurină fără să întrebe medicul?', 'Femeile însărcinate sau care alăptează și persoanele cu afecțiuni ori care urmează un tratament medicamentos trebuie să discute cu medicul înainte de utilizare.'],
  ['Ce alți aminoacizi găsești la Prime Supplements?', 'Aminoacizii în capsule și pudră, de la EAA la glutamină, sunt în categoria <a href="/collections/aminoacizi">Aminoacizi</a>.'],
]};
for (const [h, { titlu, items }] of Object.entries(out)) {
  const b = fs.readFileSync(h + '.html', 'utf8');
  if (/ntrebări frecvente/i.test(b)) { console.log(h, 'ARE DEJA FAQ, sar'); continue; }
  const nou = b.trimEnd() + faq(titlu, items, h) + '\n';
  fs.writeFileSync('nou/' + h + '.html', nou);
  console.log(h, nr(b), '->', nr(nou));
}
