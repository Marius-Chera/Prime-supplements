// 13.12.2026 – articol NOU „Cel mai bun omega-3” (#12 din calendarul cel-mai-bun-x-2026-12-13/BRIEF.md), programat 25.12.2026 10:30 UTC.
// Unghi: criteriile (EPA+DHA pe capsulă, forma, prospețimea) + costul pe capsulă și pe 1000 mg EPA+DHA + pentru cine.
//   NU repetă epa-dha-explicate-cat-omega-3-trebuie-zi (doza, câte capsule), cand-se-ia-omega-3-masa-dimineata-seara (momentul),
//   omega-3-ce-este-ce-face (ce este, surse), omega-3-peste-suplimente-alegi (pește vs capsule) – doar le leagă.
// Fapte de produs: Admin API (status ACTIVE, custom.detalii_produs, recenzii Judge.me 5,0 din 3) + /products/omega-3.js, citite pe 13.12.2026.
//   Preț de vânzare 55 lei (fără prețul tăiat). 180 mg EPA + 120 mg DHA + 3 mg vitamina E pe capsulă, 80 de capsule, o porție = 1 capsulă.
//   Rânduri noi în „Detalii produs” (13.12): ISO 22000, cost ≈ 0,69 lei pe porție, notificare AC 4548 din 13.05.2024.
//   Pagina nu declară forma chimică (trigliceride / esteri etilici) – spus deschis în text.
// PMID verificate azi (get_article_metadata, rezumat citit): 20638827 (Dyerberg 2010), 26688721 (Jackowski 2015 – autori de la o firmă),
//   37712532 (Hands 2024 – coautori ConsumerLab), 23738326 (Albert 2013).
// Mențiune: EPA+DHA – funcția normală a inimii la 250 mg/zi (Reg. 432/2012). Mențiunile DHA (250 mg DHA) NU se aplică: 120 mg/capsulă.
// Poza principală: ședința foto (sedinta-foto-sala-prosop-prime-aparat-1.jpg) – singurul cadru cu Omega (capsule-omega-silymarin-spirulina-1)
//   e deja folosit pe 15.12 și 19.12; am ales cea mai neutră poză de sală, fără alt produs.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRET = 55;
const CAPS = 80;
const EPADHA = 300;
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const perCaps = PRET / CAPS;
const per1000 = perCaps / EPADHA * 1000;

const O = { handle: 'omega-3', title: 'Omega-3 din ulei de pește – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_OMEGA_80caps_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'Cel mai bun omega-3 este cel care îți dă cel puțin 250 mg de EPA și DHA pe zi, cu cele două scrise separat pe etichetă, nu doar „1000 mg ulei de pește”.',
  `Forma contează puțin la doza zilnică obișnuită; într-un studiu, trigliceridele reesterificate s-au absorbit mai bine decât esterii etilici (${pubmed('20638827', 'Dyerberg și colab., 2010')}).`,
  `Prospețimea contează: jumătate din 171 de produse analizate în Canada au depășit limitele voluntare de oxidare (${pubmed('26688721', 'Jackowski și colab., 2015')}).`,
  `La prețurile din ${DATA}, Omega-3 de la Prime Supplements costă ${lei(perCaps)} pe capsulă, cu 300 mg EPA + DHA.`,
]);

const BODY = `<p><strong>Cel mai bun omega-3 este un ulei de pește care îți aduce cel puțin 250 mg de EPA și DHA pe zi, cu cantitățile scrise separat pe etichetă, în capsule fără aromă, păstrate ferit de căldură și lumină. Omega-3 de la Prime Supplements are 300 mg EPA + DHA pe capsulă și costă ${lei(perCaps)} pe capsulă.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul Omega-3. Avem un interes în subiect, așa că exemplele folosesc produsul nostru, cu prețul pe capsulă calculat la vedere, iar afirmațiile despre omega-3 au lângă ele sursa. Aceleași verificări le poți face pe orice flacon.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cel mai bun omega-3”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă: capsula, ziua și 1000 mg de EPA + DHA</a></li>
  <li><a href="#prospetime">Prospețimea: de ce contează și cum o verifici</a></li>
  <li><a href="#pentru-cine">Cui i se potrivește și cui nu</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunea autorizată în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cel mai bun omega-3”</h2>
<p>„Cel mai bun omega-3” înseamnă cantitatea potrivită de EPA și DHA, într-un ulei proaspăt, la un cost pe care îl poți susține luni la rând. Marca de pe flacon contează mai puțin decât cele trei cifre de pe spate: EPA, DHA și numărul de capsule pe zi.</p>
<p>EPA și DHA sunt acizii grași omega-3 cu lanț lung din peștele gras. Ce sunt, de unde vin și ce diferă între pește, alge și semințe am explicat în <a href="/blogs/news/omega-3-ce-este-ce-face">omega-3: ce este și ce face</a>, iar câte capsule iei pe zi în <a href="/blogs/news/epa-dha-explicate-cat-omega-3-trebuie-zi">EPA și DHA pe zi</a>. Aici ne uităm doar la criteriile de alegere și la cost.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<ol>
  <li><strong>EPA și DHA pe capsulă, scrise separat.</strong> „1000 mg ulei de pește” nu spune cât omega-3 primești. Cauți miligramele de EPA și de DHA; la noi sunt 180 mg EPA și 120 mg DHA, adică 300 mg pe capsulă.</li>
  <li><strong>Pragul de 250 mg pe zi.</strong> Mențiunea autorizată pentru inimă cere un consum zilnic de 250 mg de EPA și DHA. Verifici că doza zilnică de pe etichetă trece de el.</li>
  <li><strong>Forma, dacă este declarată.</strong> Uleiul poate fi sub formă de trigliceride, trigliceride reesterificate sau esteri etilici. Pagina produsului nostru nu declară forma, așa că nu o trecem nici noi aici.</li>
  <li><strong>Prospețimea.</strong> Uleiul de pește se oxidează ușor. Alegi capsule fără aromă, flacon opac, bine închis, și verifici data de expirare.</li>
  <li><strong>Costul pe 1000 mg de EPA + DHA.</strong> Împarți prețul la numărul de capsule, apoi la miligramele de EPA + DHA din capsulă. Așa compari corect un produs concentrat cu unul diluat.</li>
</ol>
<p>Despre formă: într-un studiu pe 72 de voluntari care au primit aproximativ 3,3 g de EPA + DHA pe zi timp de 2 săptămâni, trigliceridele reesterificate s-au absorbit cu 24% mai bine decât uleiul de pește natural, iar esterii etilici cu 27% mai slab (${pubmed('20638827', 'Dyerberg și colab., 2010')}). Limita: doza a fost de peste 10 ori mai mare decât o capsulă pe zi, iar studiul a durat doar două săptămâni.</p>

${productBox(O, 'Capsule gelatinoase moi cu ulei de pește concentrat: 180 mg EPA, 120 mg DHA și 3 mg vitamina E pe capsulă. 80 de capsule, o porție = o capsulă. Nota 5 din 5, din 3 recenzii.', 'Vezi Omega-3')}

<h2 id="cost">Cât costă: capsula, ziua și 1000 mg de EPA + DHA</h2>
<p>Costul corect al unui omega-3 se calculează pe 1000 mg de EPA + DHA, nu pe flacon. Mai jos sunt cifrele produsului nostru la prețul de vânzare din ${DATA}; prețul actual este cel de pe pagina produsului.</p>
${table(['Ce calculezi', 'Omega-3 din ulei de pește, 80 de capsule'], [
  ['Preț', `${PRET} lei`],
  ['EPA + DHA pe capsulă', '180 mg + 120 mg = 300 mg'],
  ['Cost pe capsulă (o porție)', lei(perCaps)],
  ['Cost pe 1000 mg de EPA + DHA', lei(per1000)],
  ['EPA + DHA în tot flaconul', '24.000 mg (80 × 300 mg)'],
  ['Cât ține flaconul, la o capsulă pe zi', '80 de zile'],
])}
<p>Dacă eticheta arată doar „ulei de pește”, fără EPA și DHA, nu poți face calculul și nu știi ce plătești. Livrarea este gratuită la comenzile de peste 300 de lei.</p>
<p>O capsulă pe zi trece deja de pragul de 250 mg din mențiunea autorizată. Dacă vrei mai mult, citești întâi doza zilnică de pe etichetă; calculul pe obiective este în <a href="/blogs/news/epa-dha-explicate-cat-omega-3-trebuie-zi">EPA și DHA pe zi</a>, iar momentul din zi în <a href="/blogs/news/cand-se-ia-omega-3-masa-dimineata-seara">când se ia omega-3</a>.</p>

<h2 id="prospetime">Prospețimea: de ce contează și cum o verifici</h2>
<p>Un omega-3 bun pe hârtie poate fi slab în flacon dacă uleiul s-a oxidat. O recenzie din 2013 explică faptul că uleiurile marine se oxidează ușor, că studiile clinice nu raportau de obicei gradul de oxidare al uleiului folosit și că acesta se măsoară simplu, prin indicii de peroxid și de anisidină (${pubmed('23738326', 'Albert și colab., 2013')}).</p>
<ul>
  <li>Într-o analiză a 171 de produse din Canada, 50% au depășit nivelurile voluntare recomandate pentru oxidare, iar capsulele fără aromă au avut valori mai mici decât uleiurile la sticlă și produsele aromate (${pubmed('26688721', 'Jackowski și colab., 2015')}). Limită: o parte dintre autori lucrau la o firmă din domeniu.</li>
  <li>Într-o analiză a 72 de produse din SUA, au depășit limita totală de oxidare 68% dintre cele aromate și 13% dintre cele fără aromă (${pubmed('37712532', 'Hands și colab., 2024')}). Limită: produse americane, iar doi coautori lucrează la o firmă care testează suplimente.</li>
</ul>
<p>Ce faci practic: alegi capsule fără aromă și păstrezi flaconul închis, la temperatura camerei, ferit de lumină. Dacă la deschidere capsulele miros puternic a rânced, nu le mai iei.</p>

<h2 id="pentru-cine">Cui i se potrivește și cui nu</h2>
${table(['Situația ta', 'Ce faci', 'De ce'], [
  ['mănânci rar pește gras', '<a href="/products/omega-3">o capsulă de Omega-3</a> pe zi, la masă', '300 mg EPA + DHA, peste pragul de 250 mg'],
  ['mănânci pește gras de 1–2 ori pe săptămână', 'capsula în zilele fără pește sau deloc', 'mâncarea rămâne baza; capsula completează'],
  ['ești vegetarian sau vegan', 'alt produs, din ulei de alge', 'produsul nostru este din ulei de pește, în capsulă de gelatină'],
  ['ai alergie la pește sau iei anticoagulante', 'întrebi medicul înainte', 'alergen declarat: pește; doza se discută cu medicul'],
])}
<p>La sportivii cu care lucrăm, recomandăm omega-3 când peștele gras lipsește din meniu. Diferența dintre pește și capsule este explicată în <a href="/blogs/news/omega-3-peste-suplimente-alegi">omega-3 din pește sau din suplimente</a>.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunea autorizată în UE</h2>
<p>Singura mențiune pe care o poate face Omega-3 de la Prime Supplements este cea pentru EPA și DHA: „EPA și DHA contribuie la funcționarea normală a inimii”, cu efect benefic la un consum zilnic de 250 mg de EPA și DHA (${REG}). O capsulă aduce 300 mg, deci condiția este îndeplinită.</p>
<p>Mențiunile pentru DHA (creier și vedere) cer 250 mg de DHA pe zi, iar o capsulă are 120 mg, așa că nu le folosim. Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP); Omega-3 este notificat la Ministerul Sănătății ca supliment alimentar, nr. AC 4548 din 13.05.2024.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cel mai bun omega-3?</h3>
<p>Cel care îți aduce cel puțin 250 mg de EPA și DHA pe zi, cu cantitățile scrise separat pe etichetă, într-un ulei proaspăt, în capsule fără aromă. Între două produse corecte alegi după costul pe 1000 mg de EPA + DHA.</p>
<h3>Câte capsule de omega-3 pe zi?</h3>
<p>Câte scrie pe eticheta produsului. La Omega-3 de la Prime Supplements, o porție este o capsulă, cu 300 mg EPA + DHA, peste pragul de 250 mg din mențiunea autorizată. Detaliile sunt în <a href="/blogs/news/epa-dha-explicate-cat-omega-3-trebuie-zi">EPA și DHA pe zi</a>.</p>
<h3>Cât costă omega-3 pe zi?</h3>
<p>La prețurile din ${DATA}, ${lei(perCaps)} pe zi la o capsulă, adică ${lei(per1000)} pentru 1000 mg de EPA + DHA. Flaconul de 80 de capsule ține 80 de zile.</p>
<h3>Omega-3 trigliceride sau esteri etilici: care e mai bun?</h3>
<p>La doze mari, trigliceridele reesterificate s-au absorbit mai bine decât esterii etilici într-un studiu de două săptămâni (${pubmed('20638827', 'Dyerberg și colab., 2010')}). La o capsulă pe zi, contează mai mult să iei constant cantitatea de EPA și DHA de pe etichetă.</p>
<h3>Cum îmi dau seama dacă omega-3 s-a oxidat?</h3>
<p>Un miros puternic de rânced la deschiderea flaconului e un semn de alarmă. Oxidarea se măsoară corect doar în laborator, prin indicii de peroxid și anisidină (${pubmed('23738326', 'Albert și colab., 2013')}); acasă, ții flaconul închis, ferit de căldură și lumină.</p>

<p>Restul vitaminelor și mineralelor sunt în colecția <a href="/collections/vitamine-si-minerale">Vitamine și minerale</a>.</p>`;

const SOURCES = sources([
  src('Dyerberg J și colab. Bioavailability of marine n-3 fatty acid formulations. Prostaglandins Leukot Essent Fatty Acids. 2010;83(3):137-41.', '20638827', '10.1016/j.plefa.2010.06.007'),
  src('Jackowski SA și colab. Oxidation levels of North American over-the-counter n-3 (omega-3) supplements and the influence of supplement formulation and delivery form on evaluating oxidative safety. J Nutr Sci. 2015;4:e30.', '26688721', '10.1017/jns.2015.21'),
  src('Hands JM și colab. A Multi-Year Rancidity Analysis of 72 Marine and Microalgal Oil Omega-3 Supplements. J Diet Suppl. 2024;21(2):195-206.', '37712532', '10.1080/19390211.2023.2252064'),
  src('Albert BB și colab. Oxidation of marine omega-3 supplements and human health. Biomed Res Int. 2013;2013:464921.', '23738326', '10.1155/2013/464921'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'epa-dha-explicate-cat-omega-3-trebuie-zi', title: 'EPA și DHA pe zi: cât Omega-3 îți trebuie și câte capsule iei', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-epa-dha-explicate-cat-omega-3-trebuie-zi.jpg?v=1792123760', summary: 'Câte miligrame de EPA și DHA pe zi și cum le transformi în capsule, după eticheta produsului.' },
  { handle: 'omega-3-ce-este-ce-face', title: 'Omega-3: ce este, ce face și din ce surse vine (pește, alge)', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-produse-capsule-omega-silymarin-spirulina-1.jpg?v=1796655070', summary: 'Ce sunt EPA, DHA și ALA, de unde le iei din mâncare și ce mențiuni sunt autorizate în UE.' },
]);

const META = {
  handle: 'cel-mai-bun-omega-3',
  title: 'Cel mai bun omega-3: cum alegi și cât costă capsula',
  seoTitle: 'Cel mai bun omega-3: criterii și cost pe capsulă',
  seoDesc: 'Cel mai bun omega-3: minimum 250 mg EPA și DHA pe zi, scrise separat pe etichetă, ulei proaspăt. Criteriile și costul pe capsulă, calculat la vedere.',
  summary: 'Cel mai bun omega-3 este un ulei de pește care îți aduce cel puțin 250 mg de EPA și DHA pe zi, scrise separat pe etichetă, în capsule fără aromă și păstrate corect. Mai jos ai criteriile și costul pe capsulă și pe 1000 mg de EPA + DHA.',
  keyword: 'cel mai bun omega-3',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:cel-mai-bun:omega-3'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-prosop-prime-aparat-1.jpg?v=1794336094',
  imageAlt: 'Prosop negru Prime Supplements agățat de un aparat de forță, în sală, la ședința foto',
  preturiVerificate: '2026-12-13',
  publishDate: '2026-12-25T10:30:00Z',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['somn', 'stres', 'energie', 'refacere', 'rezultate', 'testat', 'inflama', 'creier mai'], ['ieftin']);
