// 13.12.2026 – articol NOU „Cea mai bună creatină” (punctul 1 din analiza-concurenta-2026-12-13/INOVATII-CONCURENTI.md §6,
//   aprobat de Marius cu „Da, începe”). Model: articolele „cel mai bun X” ale concurenților, dar DOAR cu produsele noastre
//   și cu costul pe porție. Excepție de la GHID-REDACTIONAL („fără prețuri”), cerută prin aprobarea punctului 1:
//   prețurile au data verificării în text; la o schimbare de preț se actualizează tabelul (vezi PRETURI mai jos).
// Unghi: criteriile după care alegi + costul pe 3 g și pe 5 g. NU repetă cum-alegi-creatina (eticheta, ieftină vs Creapure),
//   creatina-monohidrat-sau-alte-forme (formele chimice), cum-se-ia-creatina (doza) – doar le leagă.
// Fapte de produs: /products/<handle>.js + Admin API (prețuri, status ACTIVE), citite pe 13.12.2026.
// PMID verificate azi (get_article_metadata, rezumat citit): 28615996 (Kreider 2017, poziția ISSN), 33557850 (Antonio 2021),
//   35268011 (Kreider 2022), 21424716 (Jäger 2011). Kreider 2022 / Jäger 2011: legături cu industria → spus ca limită.
// Poza principală: ședința foto (sedinta-foto-exterior-creatina-combat-pro-shaker-1.jpg), NU packshot.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from '../lot6-radar-ai-panel-2026-12-07/_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const DATA = '13 decembrie 2026';
const PRETURI = { micro: 69, crea300: 115, crea500: 180, plic25: 110 };
const lei = v => v.toFixed(2).replace('.', ',') + ' lei';
const C = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };
const P = { handle: 'creatina-monohidrat-micronized-300g-fara-aroma', title: 'Creatină monohidrată micronizată fără aromă, 300 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINE300g1.jpg?v=1794828954' };
const R = { handle: 'creatine-ready-to-go-plicuri-prime-supplements', title: 'Creatină Ready To Go – plicuri efervescente 10 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH-CREATINEBLUE1.jpg?v=1794828957' };

const SHORT = shortBox([
  `Cea mai bună creatină este, după dovezile de până acum, creatina monohidrat: forma cea mai studiată și singura cu dovezi solide de eficacitate și siguranță (${pubmed('35268011', 'Kreider și colab., 2022')}).`,
  'Pe etichetă cauți un singur ingredient (creatină monohidrată) și gramele de creatină scrise pe porție.',
  `Doza folosită de obicei este de 3–5 g pe zi; încărcarea nu este obligatorie (${pubmed('33557850', 'Antonio și colab., 2021')}).`,
  `La prețurile din ${DATA}, porția de 3 g costă între ${lei(PRETURI.micro / 100)} și ${lei(PRETURI.plic25 / 25 * 0.6)}, după format.`,
]);

const BODY = `<p><strong>Cea mai bună creatină este creatina monohidrat cu un singur ingredient, din care iei 3–5 g pe zi. Între două creatine monohidrat corecte, diferența reală o fac formatul (pudră sau plic), marca ingredientului de pe tub și prețul pe porție, nu promisiunile de pe ambalaj.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile creatine. Avem un interes în subiect, așa că în tabelele de mai jos sunt doar produsele noastre, cu prețul pe porție calculat la vedere, iar afirmațiile despre creatină au lângă ele sursa.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-inseamna">Ce înseamnă „cea mai bună creatină”</a></li>
  <li><a href="#criterii">Cele 5 criterii după care alegi</a></li>
  <li><a href="#cost">Cât costă porția: creatinele noastre comparate</a></li>
  <li><a href="#pentru-cine">Care se potrivește, după cum te antrenezi</a></li>
  <li><a href="#mentiune">Ce poți aștepta: mențiunea autorizată în UE</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-inseamna">Ce înseamnă „cea mai bună creatină”</h2>
<p>„Cea mai bună creatină” nu este o marcă anume, ci o creatină care trece câteva verificări simple: forma, doza, puritatea declarată și costul. Partea activă este aceeași moleculă în toate produsele serioase; diferă ce se adaugă lângă ea și cât plătești pentru fiecare gram.</p>
<p>Prima verificare este forma. O analiză din 2011 notează că monohidratul este forma cea mai studiată și că aproape 99 % din creatina monohidrat înghițită este fie preluată de mușchi, fie eliminată prin urină; pentru formele mai noi a găsit „puține sau deloc” dovezi că ar fi mai eficiente (${pubmed('21424716', 'Jäger și colab., 2011')}). Actualizarea din 2022 ajunge la aceeași concluzie (${pubmed('35268011', 'Kreider și colab., 2022')}). Limita lor: autorii declară legături cu industria creatinei. Comparațiile cu HCl, creatina tamponată sau etil esterul sunt explicate în <a href="/blogs/news/creatina-monohidrat-sau-alte-forme">creatină monohidrat sau alte forme</a>.</p>
<p>Poziția oficială a Societății Internaționale de Nutriție Sportivă (ISSN) descrie creatina ca unul dintre cele mai folosite suplimente de către sportivi și consideră suplimentarea pe termen scurt și lung bine tolerată la persoanele sănătoase, în dozele studiate (${pubmed('28615996', 'Kreider și colab., 2017')}). Asta nu înseamnă că poți depăși doza de pe etichetă.</p>

<h2 id="criterii">Cele 5 criterii după care alegi</h2>
<p>Cinci lucruri despart o creatină bună de una slabă: forma chimică, ingredientul unic, gramele de creatină pe porție, marca materiei prime și prețul pe porție. Primele trei se văd pe etichetă, ultimele două pe pagina produsului, iar împreună spun dacă plătești pe creatină sau pe ambalaj.</p>
<ol>
  <li><strong>Forma: monohidrat.</strong> Pe eticheta de ingrediente scrie „creatină monohidrat” sau „creatină monohidrată”. „Micronizată” înseamnă doar măcinată mai fin, iar Creapure® este o marcă de creatină monohidrată; ambele sunt tot monohidrat.</li>
  <li><strong>Un singur ingredient.</strong> La o pudră fără aromă, lista de ingrediente are un singur rând. Dacă vrei aromă sau un format gata dozat, verifici câte grame de creatină rămân în porție.</li>
  <li><strong>Gramele pe porție.</strong> Cauți 3–5 g de creatină pe porție, scrise clar. Mențiunea de sănătate autorizată în UE cere un consum de 3 g de creatină pe zi.</li>
  <li><strong>Produs notificat și etichetă în română.</strong> Un supliment vândut legal în România are eticheta în limba română, cu doza zilnică recomandată și atenționările.</li>
  <li><strong>Prețul pe porție, nu pe tub.</strong> Împarți prețul la numărul de porții. Un tub mai mare poate ieși mai ieftin pe gram, dar contează și cât de repede îl termini.</li>
</ol>
<p>Criteriile de etichetă sunt detaliate în <a href="/blogs/news/cum-alegi-creatina">cum alegi creatina</a>, iar diferența dintre ingredientul de marcă și monohidratul obișnuit în <a href="/blogs/news/creapure-vs-creatina-monohidrata-obisnuita">Creapure® vs creatină monohidrată obișnuită</a>.</p>

${productBox(P, `Creatină monohidrată (100%), un singur ingredient, fără arome sau îndulcitori. 5000 mg pe porția de 5 g, 60 de porții, măsură inclusă. Cea mai mică sumă pe porție din gama noastră.`, 'Vezi creatina micronizată')}

<h2 id="cost">Cât costă porția: creatinele noastre comparate</h2>
<p>Toate cele trei creatine pe care le vindem sunt monohidrat. Mai jos e prețul pe porția de 5 g de creatină și pe doza de 3 g din mențiunea autorizată, calculat la prețurile din ${DATA}. Prețul actual este cel de pe pagina produsului.</p>
${table(['Produs', 'Ce conține', 'Porții de 5 g', 'Preț', 'Cost pe 5 g', 'Cost pe 3 g'], [
  ['<a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">Creatină monohidrată micronizată, 300 g</a>', 'creatină monohidrată (100%)', '60', `${PRETURI.micro} lei`, lei(PRETURI.micro / 60), lei(PRETURI.micro / 100)],
  ['<a href="/products/creatina-creapure">Creatină Creapure®, 500 g</a>', 'creatină monohidrată micronizată (Creapure®)', '100', `${PRETURI.crea500} lei`, lei(PRETURI.crea500 / 100), lei(PRETURI.crea500 / 500 * 3)],
  ['<a href="/products/creatina-creapure">Creatină Creapure®, 300 g</a>', 'creatină monohidrată micronizată (Creapure®)', '60', `${PRETURI.crea300} lei`, lei(PRETURI.crea300 / 60), lei(PRETURI.crea300 / 100)],
  ['<a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatină Ready To Go, cutie cu 25 de plicuri</a>', '5000 mg creatină monohidrat + 200 mg vitamina C pe plic, efervescent, cu aromă', '25', `${PRETURI.plic25} lei`, lei(PRETURI.plic25 / 25), lei(PRETURI.plic25 / 25 * 0.6)],
])}
<p>Cum citești tabelul: la plicuri, „costul pe 3 g” este doar pentru comparație, pentru că un plic se ia întreg (5 g de creatină). La pudră, o măsură de 5 g sau 3 g o alegi tu, după eticheta produsului. Livrarea este gratuită la comenzile de peste 300 de lei.</p>

${productBox(C, 'Creatină monohidrată micronizată (Creapure®), singurul ingredient. Porție de 5 g, doza zilnică recomandată 3–5 g; tub de 300 g (60 de porții) sau 500 g (100 de porții).', 'Vezi Creatina Creapure®')}

<h2 id="pentru-cine">Care se potrivește, după cum te antrenezi</h2>
${table(['Dacă vrei…', 'Alegi', 'De ce'], [
  ['cel mai mic cost pe porție', '<a href="/products/creatina-monohidrat-micronized-300g-fara-aroma">creatina micronizată, 300 g</a>', `${lei(PRETURI.micro / 60)} pe porția de 5 g, un singur ingredient`],
  ['marca ingredientului scrisă pe tub', '<a href="/products/creatina-creapure">Creatina Creapure®</a>', 'ingredient Creapure®, tub de 300 g sau 500 g'],
  ['porția gata măsurată, la sală sau pe drum', '<a href="/products/creatine-ready-to-go-plicuri-prime-supplements">Creatina Ready To Go</a>', 'plic de 10 g cu 5000 mg de creatină, se dizolvă în 200–300 ml de apă'],
])}
<p>Dacă iei creatina în fiecare zi, acasă, pudra are cel mai mic cost pe porție. Plicurile costă mai mult pe gram, dar nu ai nevoie de măsură și nu cari tubul după tine. Diferențele dintre pudră, capsule și plicuri sunt explicate în <a href="/blogs/news/creatina-pastile-sau-praf">creatina pastile, praf sau plicuri</a>.</p>
<p>Doza se ia zilnic, inclusiv în zilele fără antrenament. Recomandarea obișnuită este de 3–5 g pe zi sau aproximativ 0,1 g pe kilogram corp, iar faza de încărcare este opțională (${pubmed('33557850', 'Antonio și colab., 2021')}). Calculul pe greutate e în <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</p>

<h2 id="mentiune">Ce poți aștepta: mențiunea autorizată în UE</h2>
<p>Singura promisiune pe care o poate face o creatină în UE este mențiunea de sănătate autorizată: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}). Efectul benefic se obține la un consum zilnic de 3 g de creatină, iar mențiunea se adresează adulților care fac exerciții fizice de mare intensitate.</p>
<p>Mențiunea este aceeași pentru orice creatină, indiferent de marcă, preț sau formă. Dacă un ambalaj promite mai mult, de exemplu „rezultate de două ori mai rapide”, nu are acoperire în lista oficială. Lucrarea de sinteză din 2021 răspunde și la temerile frecvente, precum reținerea de apă, rinichii sau căderea părului, pe baza dovezilor publicate (${pubmed('33557850', 'Antonio și colab., 2021')}). Dacă ai o afecțiune renală sau urmezi un tratament, întrebi medicul înainte.</p>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care este cea mai bună creatină?</h3>
<p>Creatina monohidrat cu un singur ingredient, din care iei 3–5 g pe zi. Este forma cu cele mai multe dovezi (${pubmed('35268011', 'Kreider și colab., 2022')}); între produsele monohidrat alegi după format și prețul pe porție.</p>
<h3>Creatina Creapure® este mai bună decât creatina micronizată obișnuită?</h3>
<p>Ambele sunt creatină monohidrată. Creapure® este o marcă de ingredient, scrisă pe tub; diferența ține de proveniența ingredientului și de preț, nu de forma chimică sau de mențiunea autorizată.</p>
<h3>Cât costă pe zi creatina?</h3>
<p>La prețurile din ${DATA}, între ${lei(PRETURI.micro / 100)} (3 g din creatina micronizată) și ${lei(PRETURI.plic25 / 25)} (un plic Ready To Go cu 5 g de creatină). Un tub de 300 g ajunge pentru 60 de zile la 5 g pe zi sau 100 de zile la 3 g pe zi.</p>
<h3>Merită creatina cu aromă sau în plicuri?</h3>
<p>Merită dacă îți e mai ușor să o iei zilnic așa: plicul are porția gata măsurată și se dizolvă în apă. Plătești mai mult pe gram, iar plicul nostru are și 200 mg de vitamina C.</p>
<h3>Trebuie să fac încărcare cu creatină?</h3>
<p>Nu este obligatoriu. Cu 3–5 g pe zi, depozitele din mușchi se umplu treptat; încărcarea doar scurtează timpul până se umplu (${pubmed('33557850', 'Antonio și colab., 2021')}).</p>

<p>Toate formatele sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>`;

const SOURCES = sources([
  src('Kreider RB, Jäger R, Purpura M. Bioavailability, Efficacy, Safety, and Regulatory Status of Creatine and Related Compounds: A Critical Review. Nutrients. 2022;14(5):1035.', '35268011', '10.3390/nu14051035'),
  src('Jäger R și colab. Analysis of the efficacy, safety, and regulatory status of novel forms of creatine. Amino Acids. 2011;40(5):1369-83.', '21424716', '10.1007/s00726-011-0874-6'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Antonio J și colab. Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show? J Int Soc Sports Nutr. 2021;18(1):13.', '33557850', '10.1186/s12970-021-00412-w'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-monohidrat-sau-alte-forme', title: 'Creatină monohidrat sau alte forme (HCl, malat, tamponată)?', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-exterior-creatina-creapure-nitrox-3d-vitamina-c-1.jpg?v=1796655001', summary: 'Ce arată comparațiile directe dintre monohidrat și HCl, creatina tamponată, etil ester sau malat.' },
  { handle: 'cum-se-ia-creatina', title: 'Câte grame de creatină pe zi și pe kg: cum se ia creatina', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-dozaj-optim-creatina-rezultate-2026-1780293841528_cfe02841-b7ae-4cfa-a5f1-c8b67746e5e5.png?v=1792106086', summary: 'De obicei 3–5 g pe zi; faza de încărcare este opțională și se calculează după greutate.' },
]);

const META = {
  handle: 'cea-mai-buna-creatina',
  title: 'Cea mai bună creatină: cum alegi și cât costă porția',
  seoTitle: 'Cea mai bună creatină: criterii și cost pe porție',
  seoDesc: 'Cea mai bună creatină: monohidrat cu un singur ingredient, 3–5 g pe zi. Criteriile după care alegi și costul pe porție, calculat la creatinele noastre.',
  summary: 'Cea mai bună creatină este creatina monohidrat cu un singur ingredient, din care iei 3–5 g pe zi. Între două creatine monohidrat corecte, diferența o fac formatul, marca ingredientului și prețul pe porție; mai jos le compari pe ale noastre, cu costul calculat la vedere.',
  keyword: 'cea mai bună creatină',
  tags: ['Creatină', 'hub:creatina', 'intent:comparatie:cea-mai-buna-creatina'],
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-exterior-creatina-combat-pro-shaker-1.jpg?v=1794336057',
  imageAlt: 'Creatină Creapure® Prime Supplements lângă Combat Pro 2.0, shaker și Prime Whey, pe un coș de răchită, la ședința foto',
  preturiVerificate: '2026-12-13',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['nr. 1', 'kre-alk', 'alzchem', 'puritate 99', 'energie'], ['ieftin']);
