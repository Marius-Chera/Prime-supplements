// Lotul 7, extinderea din 10.12.2026, nr. 24: „colagen când se ia”, „colagen înainte sau după masă”, „colagen lichid când se ia”.
// Verificare dublură (10.12): colagen-hidrolizat-lichid-ce-este-cum-se-ia (publicat 28.11) are o secțiune de ~120 de cuvinte „Cum se ia” și
//   o întrebare „Când se ia colagenul hidrolizat lichid?”; vitamina-c-colagenul-rolul-piele-articulatii (publicat 2.12) are studiul Shaw 2017.
//   Nu există un articol dedicat momentului. Aici: DOAR momentul (stomac gol / masă, dimineață / seară, înainte de antrenament, în ce îl pui),
//   cu studii de absorbție care nu apar în cele două (Virgilio 2025 – cafea, Walrand 2008 – lapte fermentat); ce este colagenul, cum îl alegi
//   și ce spun studiile despre efecte rămân în articolul mare (doar link). Nr. 13 (suplimente-pentru-articulatii-la-sala) se scrie în paralel
//   și nu e publicat → fără link spre el.
// Fapte de produs: complete-collagen „Colagen hidrolizat lichid Complete Collagen – 500 ml” (ACTIVE, stoc 13), Admin API doar citire, 10.12.2026:
//   15 ml pe zi = 6 g colagen hidrolizat (peptide din colagen bovin Peptan, 40% din formulă); „simplu sau diluat într-un pahar de apă,
//   de preferat pe stomacul gol”; ~33 de doze; extracte apoase din 8 plante, aloe, vitamina C (cantitate nedeclarată), stevie, acid citric,
//   sorbat de potasiu, benzoat de sodiu; alergii la ingrediente; sarcină/alăptare: sfatul unui specialist. Pagina NU fixează o oră din zi,
//   NU spune cât timp se ia și NU declară tipul de colagen (I, II, III).
// Mențiuni: colagenul nu are; vitamina C din produs nu are cantitate declarată → nicio mențiune pentru produs.
// Studii verificate azi, 10.12.2026 (esummary + rezumat efetch): 40356137 (Virgilio 2025, cafea vs apă, autori angajați ai unui producător
//   de colagen), 18707117 (Walrand 2008, 15 bărbați, 10 g în lapte fermentat vs apă), 27852613 (Shaw 2017, 8 bărbați, gelatină + vitamina C).
//   Din bibliotecă (SURSE-PUBMED.md): 16076145 (Iwai 2005), 31096622 (Paul 2019).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Iei colagenul cum scrie pe eticheta produsului tău. La Complete Collagen: 15 ml pe zi, simplu sau în apă, de preferat pe stomacul gol.',
  'Practic, „pe stomacul gol” înseamnă înainte de masă, de exemplu dimineața, înainte de micul dejun.',
  'Eticheta nu fixează o oră. Studiile de absorbție citate mai jos nu au comparat dimineața cu seara; contează doza zilnică, luată constant.',
  'În UE, colagenul nu are mențiuni de sănătate autorizate, deci niciun moment al zilei nu vine cu o promisiune.',
]);

const BODY = `<p><strong>Colagen când se ia? O dată pe zi, în doza de pe eticheta produsului; ora nu este fixată. La Complete Collagen, eticheta spune 15 ml pe zi, simplu sau diluat într-un pahar de apă, de preferat pe stomacul gol, adică înainte de masă, nu după. Dimineața sau seara rămâne alegerea ta: contează să fie zilnic și să nu depășești doza.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriul colagen lichid. Exemplele folosesc produsul nostru, pentru că îi cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice colagen.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Colagen: când se ia, pe scurt</a></li>
  <li><a href="#inainte-sau-dupa-masa">Colagen înainte sau după masă</a></li>
  <li><a href="#absorbtie">Ce arată studiile despre absorbție</a></li>
  <li><a href="#dimineata-sau-seara">Dimineața sau seara</a></li>
  <li><a href="#antrenament">Înainte de antrenament are sens?</a></li>
  <li><a href="#rutina">Cum îți faci o rutină cu colagenul lichid</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Colagen: când se ia, pe scurt</h2>
<p>Colagenul se ia zilnic, la momentul indicat pe eticheta produsului tău; dacă eticheta nu indică unul, alegi un moment pe care îl poți repeta. Nu există o „oră a colagenului” stabilită de vreun regulament sau de vreo lucrare științifică.</p>
${table(['Întrebarea ta', 'Răspunsul scurt', 'De unde vine'], [
  ['Înainte sau după masă?', 'înainte, pe stomacul gol', 'eticheta Complete Collagen: „de preferat pe stomacul gol”'],
  ['Dimineața sau seara?', 'oricare, dar același în fiecare zi', 'eticheta nu fixează o oră'],
  ['Simplu sau în apă?', 'ambele variante', 'eticheta: „simplu sau diluat într-un pahar de apă”'],
  ['De câte ori pe zi?', 'o dată, 15 ml', 'doza zilnică de pe etichetă, care nu se depășește'],
  ['Înainte de antrenament?', 'se poate, fără promisiuni', 'un singur studiu mic, cu gelatină'],
])}
<p>Ce este colagenul hidrolizat, cum îl alegi și ce arată datele publicate despre el am explicat în ghidul <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia</a>. Aici rămânem la moment.</p>

${productBox(P, 'Colagen hidrolizat lichid din gama Prime Health: 6 g de peptide din colagen bovin Peptan în doza zilnică de 15 ml. Se ia simplu sau în apă, de preferat pe stomacul gol.', 'Vezi Complete Collagen')}

<h2 id="inainte-sau-dupa-masa">Colagen înainte sau după masă</h2>
<p>La <a href="/products/complete-collagen">Complete Collagen</a>, răspunsul este înainte de masă: eticheta recomandă doza „de preferat pe stomacul gol”. „De preferat” înseamnă recomandare, nu obligație.</p>
<p>Pe stomacul gol înseamnă, practic, unul dintre aceste momente:</p>
<ul>
  <li><strong>dimineața</strong>, înainte de micul dejun;</li>
  <li><strong>între mese</strong>, la câteva ore după ultima masă;</li>
  <li><strong>seara</strong>, înainte de cină.</li>
</ul>
<p>Dacă îl simți greu pe stomacul gol, îl diluezi într-un pahar de apă sau îl iei mai aproape de masă. Produsul conține acid citric și extracte din plante, iar unii oameni cu stomacul sensibil preferă să nu îl bea simplu. Doza rămâne aceeași.</p>
<p>Alte produse au alte reguli. Un colagen pudră se amestecă de obicei într-o băutură, iar unele etichete cer să fie luat la masă. Regula generală: citești modul de administrare de pe produsul tău, nu de pe al altcuiva.</p>

<h2 id="absorbtie">Ce arată studiile despre absorbție</h2>
<p>Lucrările de mai jos arată că peptidele de colagen ajung în sânge în una până la două ore, fie că sunt luate în apă, în cafea sau într-un produs lactat; niciuna nu arată că un anumit moment schimbă ceva ce poți simți.</p>
<ul>
  <li><strong>Cât de repede.</strong> La voluntari sănătoși care au luat 9,4–23 g de gelatină hidrolizată, peptidele cu hidroxiprolină au atins vârful în sânge la 1–2 ore (${pubmed('16076145', 'Iwai și colab., 2005')}).</li>
  <li><strong>În cafea.</strong> Un studiu încrucișat a comparat colagen bovin hidrolizat dizolvat în apă cu același colagen dizolvat în cafea, luat pe nemâncate. Aminoacizii liberi au avut curbe diferite în timp, dar absorbția peptidelor a fost similară (${pubmed('40356137', 'Virgilio și colab., 2025')}). Limită: autorii lucrează pentru un producător de colagen.</li>
  <li><strong>Într-un produs lactat.</strong> La 15 bărbați sănătoși, 10 g de colagen hidrolizat într-un lapte fermentat au dus la concentrații maxime mai mari ale aminoacizilor urmăriți decât aceeași cantitate în apă, diferența venind de la prolină (${pubmed('18707117', 'Walrand și colab., 2008')}).</li>
</ul>
<p>Ce reții: mâncarea sau băutura în care pui colagenul nu îl „blochează”. Toate aceste lucrări măsoară doar ce ajunge în sânge după o singură doză, nu un efect. De aceea urmăm eticheta, nu o teorie despre fereastra perfectă.</p>

<h2 id="dimineata-sau-seara">Dimineața sau seara</h2>
<p>Nici eticheta, nici studiile de mai sus nu aleg între dimineață și seară. Alegi momentul în care ai cel mai des stomacul gol și în care nu uiți sticla.</p>
<p>La sportivii cu care lucrăm, varianta care se ține cel mai ușor este dimineața, imediat după trezire, cu un pahar de apă. Cine mănâncă devreme și se antrenează seara îl poate lua după-amiaza, între mese. Important e să nu sari zile și să nu „recuperezi” a doua zi cu o doză dublă.</p>

<h2 id="antrenament">Înainte de antrenament are sens?</h2>
<p>Poți lua colagenul înainte de antrenament, dar dovezile pentru acest moment sunt subțiri și nu se transformă într-o promisiune.</p>
<p>Ideea vine dintr-un studiu pe 8 bărbați sănătoși: 15 g de gelatină cu vitamina C, luate cu o oră înainte de 6 minute de sărit coarda, au dublat un marker din sânge al sintezei de colagen față de placebo (${pubmed('27852613', 'Shaw și colab., 2017')}). Limitele sunt mari: opt participanți, gelatină în loc de colagen hidrolizat lichid, o doză de peste două ori mai mare decât cele 6 g din Complete Collagen și un marker de laborator, nu un rezultat pe care îl vezi.</p>
<p>Despre legătura dintre vitamina C și colagen, inclusiv mențiunea autorizată în UE pentru vitamina C, am scris în <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">ghidul despre vitamina C și colagen</a>. Complete Collagen are vitamina C în lista de ingrediente, dar cantitatea nu este declarată, deci nu îi atribuim nicio mențiune.</p>

<h2 id="rutina">Cum îți faci o rutină cu colagenul lichid</h2>
<p>O rutină bună cu colagenul lichid are trei lucruri fixe: aceeași doză, același moment, aceeași măsură.</p>
${table(['Pas', 'Ce faci', 'De ce'], [
  ['Măsori', '15 ml, cu aceeași măsură de fiecare dată', '15 ml = 6 g de colagen hidrolizat'],
  ['Alegi momentul', 'dimineața, înainte de micul dejun, sau între mese', 'eticheta: de preferat pe stomacul gol'],
  ['Îl bei', 'simplu sau într-un pahar de apă', 'ambele variante sunt pe etichetă'],
  ['Îl ții minte', 'sticla lângă ceva ce folosești zilnic', 'o sticlă de 500 ml are aproximativ 33 de doze'],
  ['Te oprești la doză', 'o singură doză pe zi', 'doza zilnică recomandată nu se depășește'],
])}
<p>Câteva lămuriri practice:</p>
<ul>
  <li><strong>Cu proteina din zer.</strong> Colagenul nu ține locul shake-ului: îi lipsește triptofanul, deci nu e o proteină completă (${pubmed('31096622', 'Paul și colab., 2019')}). Cele 6 g se adună la proteina zilei; restul îl calculezi cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</li>
  <li><strong>Cât timp.</strong> Eticheta nu fixează o durată. O sticlă ajunge aproximativ 33 de zile la doza zilnică.</li>
  <li><strong>Cine întreabă întâi.</strong> Dacă ești însărcinată sau alăptezi, ceri sfatul unui specialist; cu alergii la oricare dintre ingrediente, produsul nu e pentru tine. Cu afecțiuni sau tratament, vorbești cu medicul.</li>
</ul>

${productBox(P, 'Sticlă de 500 ml, aproximativ 33 de doze de 15 ml, cu 6 g de colagen hidrolizat bovin pe doză. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Colagen: când se ia?</h3>
<p>O dată pe zi, în doza și la momentul de pe eticheta produsului tău. La Complete Collagen: 15 ml, de preferat pe stomacul gol. Ora din zi nu e fixată, deci alegi una pe care o poți păstra.</p>
<h3>Colagen înainte sau după masă?</h3>
<p>Înainte, dacă eticheta spune „pe stomacul gol”, cum e la Complete Collagen. E o recomandare, nu o interdicție: dacă te deranjează simplu, îl diluezi în apă sau îl iei mai aproape de masă.</p>
<h3>Colagen lichid: când se ia?</h3>
<p>Colagenul lichid se ia de obicei o dată pe zi, cu doza măsurată în mililitri. La al nostru, 15 ml simplu sau într-un pahar de apă, de preferat înainte de masă.</p>
<h3>Colagenul se ia dimineața sau seara?</h3>
<p>Oricare. Eticheta nu alege, iar lucrările despre absorbție citate mai sus nu au comparat cele două momente. Dimineața, înainte de micul dejun, e cel mai ușor de ținut minte.</p>
<h3>Pot pune colagenul în cafea?</h3>
<p>Un studiu a găsit o absorbție similară a peptidelor din colagen dizolvat în cafea și în apă (${pubmed('40356137', 'Virgilio și colab., 2025')}). Eticheta Complete Collagen indică însă apa, așa că recomandăm varianta de pe etichetă.</p>
<h3>Ce fac dacă am uitat o doză?</h3>
<p>O iei a doua zi, ca de obicei. Nu dublezi doza: 15 ml pe zi este maximul de pe etichetă.</p>

<p>Alte produse din aceeași gamă găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Iwai K și colab. Identification of food-derived collagen peptides in human blood after oral ingestion of gelatin hydrolysates. J Agric Food Chem. 2005;53(16):6531-6.', '16076145', '10.1021/jf050206p'),
  src('Virgilio N și colab. Unravelling the bioavailability of amino acids and bioactive peptides from collagen hydrolysate in coffee in healthy volunteers. Food Res Int. 2025;211:116478.', '40356137', '10.1016/j.foodres.2025.116478'),
  src('Walrand S și colab. Consumption of a functional fermented milk containing collagen hydrolysate improves the concentration of collagen-specific amino acids in plasma. J Agric Food Chem. 2008;56(17):7790-5.', '18707117', '10.1021/jf800691f'),
  src('Shaw G și colab. Vitamin C-enriched gelatin supplementation before intermittent activity augments collagen synthesis. Am J Clin Nutr. 2017;105(1):136-143.', '27852613', '10.3945/ajcn.116.138594'),
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
]);

const RELATED = related([
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Ce este colagenul hidrolizat și ce verifici pe etichetă.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Mențiunea autorizată a vitaminei C și limitele datelor.' },
]);

const META = {
  handle: 'colagen-cand-se-ia-inainte-sau-dupa-masa',
  title: 'Colagen când se ia: înainte sau după masă, dimineața ori seara',
  seoTitle: 'Colagen: când se ia, înainte sau după masă',
  seoDesc: 'Colagen: când se ia? Înainte de masă, pe stomacul gol, cum scrie pe eticheta Complete Collagen. Dimineața sau seara, în apă sau cafea: ce arată studiile.',
  summary: 'Colagenul se ia o dată pe zi, în doza de pe etichetă; ora nu este fixată. La Complete Collagen, eticheta spune 15 ml pe zi, simplu sau diluat în apă, de preferat pe stomacul gol, adică înainte de masă. Dimineața sau seara e alegerea ta, cât timp e zilnic.',
  keyword: 'colagen când se ia',
  tags: ['Colagen', 'hub:prime-health', 'intent:cand-se-ia:colagen-inainte-sau-dupa-masa'],
  imageAlt: '',
  intrebariRadar: ['Colagen: când se ia?', 'Colagen înainte sau după masă?', 'Colagen lichid: când se ia?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['întinerește', 'riduri', 'reface', 'cel mai bun', 'elasticit', 'dureri'], ['piele', 'riduri', 'articula', 'ten ']);
