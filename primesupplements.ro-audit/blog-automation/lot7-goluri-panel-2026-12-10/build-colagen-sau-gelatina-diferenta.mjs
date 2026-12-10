// Lotul 7, extinderea a doua din 10.12.2026, nr. 80: articol NOU „colagen sau gelatină” (sugestii Google România).
// Anti-dublare (verificat 10.12.2026, articles title:colagen* / title:gelatin*): niciun articol cu „gelatină” în titlu.
//   colagen-hidrolizat-lichid-ce-este-cum-se-ia (publicat 28.11) are un paragraf și un rând de tabel despre gelatină (~60 de cuvinte);
//   în lotul 7: colagen-lichid-sau-pudra-sau-capsule (forme), colagen-bovin-sau-marin-diferenta (sursa),
//   colagen-cand-se-ia-inainte-sau-dupa-masa (momentul), colagen-contraindicatii-cine-nu-il-ia (atenționări). Niciunul nu compară
//   gelatina cu colagenul hidrolizat. Aici DOAR acest unghi: hidroliza, mărimea lanțurilor, cum se folosește fiecare, ce ajunge în sânge.
//   Handle verificat: articles handle:… gol, URL 404.
// Produs pe care NU îl vindem (gelatină alimentară): descris neutru, fără mărci; spus limpede că avem doar colagen hidrolizat lichid.
// Fapte de produs (Admin API, doar citire, 10.12.2026): complete-collagen ACTIVE, totalInventory 13; 15 ml/zi = 6 g colagen hidrolizat
//   (peptide din colagen bovin hidrolizat Peptan, 40% din formulă); 500 ml ≈ 33 de doze; simplu sau diluat într-un pahar de apă, de preferat
//   pe stomacul gol; extracte apoase din 8 plante, aloe, vitamina C (cantitate nedeclarată), stevie, acid citric, sorbat de potasiu,
//   benzoat de sodiu. nac-80-caps și potassium-complex-80-caps: „Capsulă: gelatină” (exemplu de folosire a gelatinei).
// Mențiuni: colagenul și gelatina nu au nicio mențiune autorizată; nimic despre efecte asupra corpului.
// PMID-uri verificate azi, 10.12.2026 (efetch rezumat): 34461513 (Iwasaki 2022: 9 subiecți, gelatină vs hidrolizat vs hidrolizat cu masă
//   moleculară mică), 31703345 (León-López 2019: colagen hidrolizat = peptide de 3–6 kDa, obținute enzimatic), 29893587 (Alcock 2019: supa de oase, aminoacizi puțini și variabili față de 20 g de supliment),
//   30859848 (Lis și Baar 2019: 10 bărbați, 15 g gelatină vs colagen hidrolizat, aminoacizi similari în sânge); din bibliotecă:
//   16076145 (Iwai 2005), 31096622 (Paul 2019).
// NEVERIFICABIL (nefolosit): masa moleculară a gelatinei în kDa – nu apare în niciun rezumat citit; scris doar calitativ („lanțuri lungi”).
// Poză: cele două cadre cu Complete Collagen sunt luate (-2 pe articolul din 28.11, -1 propus de nr. 27) → de generat.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Gelatina și colagenul hidrolizat vin din aceeași materie primă: colagenul din piele și oase de animale.',
  'Diferența este cât de mult a fost tăiat lanțul: gelatina are lanțuri lungi și face gel; colagenul hidrolizat are peptide mici și rămâne lichid.',
  'Gelatina se folosește la gătit; colagenul hidrolizat se bea, cu doza măsurată în grame.',
  'Noi avem doar colagen hidrolizat lichid: Complete Collagen, 6 g în 15 ml pe zi. Nu vindem gelatină alimentară.',
]);

const BODY = `<p><strong>Colagen sau gelatină? Colagenul hidrolizat și gelatina sunt același colagen animal, prelucrat diferit. Gelatina este colagen topit prin fierbere, cu lanțuri lungi, care se încheagă la rece. Colagenul hidrolizat este tăiat mai departe, cu enzime, în peptide mici, care se dizolvă și în lichide reci și nu fac gel. Gelatina o gătești; colagenul hidrolizat îl bei.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu. Vindem un singur colagen, hidrolizat și lichid; nu vindem gelatină alimentară. Exemplele cu cifre folosesc produsul nostru, pentru că îi cunoaștem eticheta; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Colagen sau gelatină: răspunsul scurt</a></li>
  <li><a href="#hidroliza">Ce face hidroliza: de la colagen la gelatină și la peptide</a></li>
  <li><a href="#diferente">Diferențele, una lângă alta</a></li>
  <li><a href="#sange">Ce ajunge în sânge după fiecare</a></li>
  <li><a href="#cum-se-foloseste">Cum se folosește fiecare</a></li>
  <li><a href="#cum-alegi">Cum alegi, pe situații</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Colagen sau gelatină: răspunsul scurt</h2>
<p>Alegi gelatina când vrei să încheagă ceva în bucătărie și colagenul hidrolizat când vrei o doză măsurată, pe care o bei fără să gătești. Ca proteină, sunt rude apropiate.</p>
<p>La suplimente, „colagen” înseamnă aproape mereu colagen hidrolizat, numit și peptide de colagen. Ce este el am explicat în ghidul <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia</a>. Aici îl comparăm doar cu gelatina.</p>
<p>Un lucru este la fel pentru amândouă: în UE, nici colagenul, nici gelatina nu au vreo mențiune de sănătate autorizată în ${REG}. Niciuna nu are voie să promită un efect.</p>

${productBox(P, 'Colagen hidrolizat lichid din gama Prime Health: 6 g de peptide din colagen bovin Peptan în doza zilnică de 15 ml, îndulcit cu stevie. Se bea simplu sau diluat în apă.', 'Vezi Complete Collagen')}

<h2 id="hidroliza">Ce face hidroliza: de la colagen la gelatină și la peptide</h2>
<p>Hidroliza înseamnă ruperea unui lanț de proteină în bucăți mai scurte, cu ajutorul apei, al căldurii sau al enzimelor. Gelatina și colagenul hidrolizat sunt două trepte ale aceluiași drum.</p>
<ol>
  <li><strong>Colagenul din materia primă.</strong> În pielea și oasele animalelor, colagenul este o proteină de structură, cu lanțuri foarte lungi, care nu se dizolvă în apă.</li>
  <li><strong>Gelatina.</strong> Prin fierbere îndelungată, structura se desface și se rupe parțial. Rezultă gelatina: lanțuri încă lungi, care se dizolvă în lichid cald și se încheagă la rece.</li>
  <li><strong>Colagenul hidrolizat.</strong> Lanțurile sunt tăiate mai departe, cu enzime. O recenzie îl descrie ca pe un grup de peptide cu masă moleculară mică, de 3–6 kDa, obținute prin acțiune enzimatică (${pubmed('31703345', 'León-López și colab., 2019')}).</li>
</ol>
<p>Masa moleculară arată cât de mare este o moleculă; se măsoară în daltoni (Da), iar 1 kDa înseamnă 1.000 Da. Peptidele scurte se dizolvă ușor și nu mai pot forma gel.</p>

<h2 id="diferente">Diferențele, una lângă alta</h2>
<p>Diferențele dintre gelatină și colagenul hidrolizat sunt de comportament în pahar și în oală, nu de origine.</p>
${table(['Criteriu', 'Gelatină', 'Colagen hidrolizat'], [
  ['Materia primă', 'colagen din piele și oase de animale', 'aceeași'],
  ['Cât de tăiat e lanțul', 'parțial: lanțuri lungi', 'mult: peptide de 3–6 kDa'],
  ['În lichid rece', 'se umflă, nu se dizolvă', 'se dizolvă'],
  ['La rece, după dizolvare', 'face gel', 'rămâne lichid'],
  ['Unde o găsești', 'la raionul de patiserie, foi sau granule', 'suplimente: pudră, lichid, capsule'],
  ['Cum citești cantitatea', 'gramajul plicului sau al foii', 'grame de colagen pe doza zilnică'],
  ['Mențiuni de sănătate în UE', 'niciuna', 'niciuna'],
])}
<p>Ca valoare nutritivă, amândouă sunt proteină, dar una incompletă: colagenului îi lipsește triptofanul, unul dintre aminoacizii esențiali (${pubmed('31096622', 'Paul și colab., 2019')}). Nici gelatina, nici colagenul hidrolizat nu țin locul cărnii, al ouălor sau al unui shake din zer; necesarul îl calculezi cu ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="sange">Ce ajunge în sânge după fiecare</h2>
<p>Din ce arată studiile de până acum, atât gelatina, cât și colagenul hidrolizat sunt digerate, iar aminoacizii și peptidele lor mici se regăsesc în sânge; diferențele măsurate sunt de cantitate, nu de tip. Un studiu pe 9 persoane a comparat direct gelatina, un hidrolizat și un hidrolizat cu masă moleculară mică. După gelatină, peptida prolil-hidroxiprolină a ajuns în plasmă la un maxim de 15,5 nmol/ml, la două ore. Hidroxiprolina liberă a fost mai puțină după gelatină (94,4 nmol/ml) decât după cele două hidrolizate (150,9 și 169,1 nmol/ml). Hidrolizatul cu masă mică a crescut cel mai mult ambele peptide urmărite (${pubmed('34461513', 'Iwasaki și colab., 2022')}).</p>
<p>Într-un alt studiu, 10 bărbați activi au primit 15 g de gelatină sau de colagen hidrolizat, ambele cu vitamina C. Aminoacizii din sânge au crescut similar după amândouă, iar markerul urmărit de autori nu a diferit semnificativ, din cauza variației mari între participanți (${pubmed('30859848', 'Lis și Baar, 2019')}).</p>
<p>Limitele sunt aceleași: grupuri mici, doze unice, doar măsurători din sânge. Ele arată ce se absoarbe, nu un efect.</p>

<h2 id="cum-se-foloseste">Cum se folosește fiecare</h2>
<p>Gelatina se folosește la cald și se consumă închegată sau în mâncare; colagenul hidrolizat se bea ca atare ori amestecat într-un lichid, fără nicio pregătire.</p>
<ul>
  <li><strong>Gelatina în bucătărie.</strong> O înmoi în lichid rece, o topești în lichid cald și o lași la rece să se prindă: jeleuri, aspic, creme. Tot din gelatină se face învelișul multor capsule; la noi, de exemplu, la capsulele de NAC și de Potassium Complex.</li>
  <li><strong>Colagenul hidrolizat ca supliment.</strong> Pudra se amestecă în apă, cafea sau shake. Lichidul vine gata dizolvat: la <a href="/products/complete-collagen">Complete Collagen</a>, eticheta indică 15 ml pe zi, simplu sau diluat într-un pahar de apă, de preferat pe stomacul gol. Cele 15 ml aduc 6 g de colagen hidrolizat, iar sticla de 500 ml are aproximativ 33 de doze.</li>
  <li><strong>Piftia și supa de oase.</strong> Se încheagă tocmai pentru că fierberea scoate gelatină din oase și șorici. Cât colagen au nu poți ști din rețetă: un studiu care a analizat supe de oase a găsit aminoacizi specifici colagenului în cantități mai mici și foarte variabile față de o doză de 20 g de supliment (${pubmed('29893587', 'Alcock și colab., 2019')}).</li>
</ul>
<p>Diferențele dintre formele de supliment sunt în <a href="/blogs/news/colagen-lichid-sau-pudra-sau-capsule">Colagen lichid, pudră sau capsule</a>.</p>

<h2 id="cum-alegi">Cum alegi, pe situații</h2>
<p>Alegi după ce vrei să faci cu produsul, apoi verifici sursa și gramele de pe etichetă.</p>
${table(['Situația ta', 'Ce alegi', 'De ce'], [
  ['Faci un desert sau un aspic', 'gelatină', 'ai nevoie să se închege'],
  ['Vrei o doză fixă, băută în câteva secunde', 'colagen hidrolizat lichid', 'doza e măsurată în mililitri'],
  ['Îl pui în cafea sau în shake', 'colagen hidrolizat pudră', 'se dizolvă fără să facă gel'],
  ['Ai alergie la pește sau nu mănânci vită ori porc', 'verifici sursa, la oricare', 'ambele pot proveni din bovine, porc sau pește'],
  ['Eviți ingredientele de origine animală', 'niciuna', 'colagenul vine doar din surse animale'],
])}
<p>Despre surse am scris în <a href="/blogs/news/colagen-bovin-sau-marin-diferenta">Colagen bovin sau marin</a>; Complete Collagen este de origine bovină. Mai conține extracte din plante, aloe, vitamina C, stevie și conservanți; despre vitamina C am scris în <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">Vitamina C și colagenul</a>.</p>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Restul gamei este în colecția <a href="/collections/prime-health">Prime Health</a>.</p>

${productBox(P, 'Sticlă de 500 ml, aproximativ 33 de doze de 15 ml, cu 6 g de colagen hidrolizat bovin pe doză. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Colagen sau gelatină?</h3>
<p>Depinde ce faci cu ele. Gelatina se folosește la gătit, pentru că se încheagă. Colagenul hidrolizat se bea, cu doza scrisă în grame pe etichetă. Provin din același colagen animal.</p>
<h3>Care este diferența dintre colagen și gelatină?</h3>
<p>Gradul de hidroliză. Gelatina are lanțuri lungi și face gel la rece. Colagenul hidrolizat are peptide mici, de 3–6 kDa, și rămâne lichid (${pubmed('31703345', 'León-López și colab., 2019')}).</p>
<h3>Gelatina este colagen?</h3>
<p>Da, este colagen desfăcut prin fierbere și rupt parțial. De aceea se dizolvă la cald, lucru pe care colagenul din piele și oase nu îl face.</p>
<h3>Pot înlocui colagenul hidrolizat cu gelatină?</h3>
<p>Într-un studiu mic, aminoacizii din sânge au crescut similar după 15 g din fiecare (${pubmed('30859848', 'Lis și Baar, 2019')}). Practic, gelatina trebuie topită și se încheagă, deci nu o poți bea la fel de simplu.</p>
<h3>Piftia sau supa de oase au colagen?</h3>
<p>Au gelatină, adică colagen fiert, dar cantitatea diferă mult de la o oală la alta. Un studiu a găsit valori mici și variabile față de un supliment (${pubmed('29893587', 'Alcock și colab., 2019')}).</p>
<h3>Vindeți gelatină?</h3>
<p>Nu. Prime Supplements are un singur produs cu colagen: Complete Collagen, colagen hidrolizat lichid, 6 g în 15 ml pe zi.</p>`;

const SOURCES = sources([
  src('León-López A, Morales-Peñaloza A, Martínez-Juárez VM și colab. Hydrolyzed Collagen-Sources and Applications. Molecules. 2019;24(22):4031.', '31703345', '10.3390/molecules24224031'),
  src('Iwasaki Y, Nakatogawa M, Shimizu A, Sato Y, Shigemura Y. Comparison of gelatin and low-molecular weight gelatin hydrolysate ingestion on hydroxyproline (Hyp), Pro-Hyp and Hyp-Gly concentrations in human blood. Food Chem. 2022;369:130869.', '34461513', '10.1016/j.foodchem.2021.130869'),
  src('Lis DM, Baar K. Effects of Different Vitamin C-Enriched Collagen Derivatives on Collagen Synthesis. Int J Sport Nutr Exerc Metab. 2019;29(5):526-531.', '30859848', '10.1123/ijsnem.2018-0385'),
  src('Alcock RD, Shaw GC, Burke LM. Bone Broth Unlikely to Provide Reliable Concentrations of Collagen Precursors Compared With Supplemental Sources of Collagen Used in Collagen Research. Int J Sport Nutr Exerc Metab. 2019;29(3):265-272.', '29893587', '10.1123/ijsnem.2018-0139'),
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Ce este colagenul hidrolizat și ce verifici pe etichetă.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Mențiunea autorizată a vitaminei C și limitele dovezilor.' },
]);

const META = {
  handle: 'colagen-sau-gelatina-diferenta',
  title: 'Colagen sau gelatină: diferența și cum se folosește fiecare',
  seoTitle: 'Colagen sau gelatină: care este diferența?',
  seoDesc: 'Colagen sau gelatină? Vin din același colagen animal: gelatina are lanțuri lungi și face gel, colagenul hidrolizat are peptide mici și se bea.',
  summary: 'Gelatina și colagenul hidrolizat provin din același colagen animal, prelucrat diferit: gelatina are lanțuri lungi și se încheagă la rece, iar colagenul hidrolizat este tăiat cu enzime în peptide mici, care se dizolvă și nu fac gel. Gelatina se folosește la gătit; colagenul hidrolizat se bea, cu doza măsurată în grame.',
  keyword: 'colagen sau gelatină',
  tags: ['Colagen', 'hub:prime-health', 'intent:comparatie:colagen-sau-gelatina'],
  imageAlt: '',
  intrebariRadar: ['Colagen sau gelatină?', 'Care este diferența dintre colagen și gelatină?', 'Gelatina este colagen?', 'Pot înlocui colagenul hidrolizat cu gelatină?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['întinerește', 'riduri', 'reface', 'cel mai bun', 'elasticit', 'dureri', 'articulații', 'unghii', 'tendoane', 'beneficii', 'ajută la'], ['piele', 'riduri', 'articula', 'beneficii']);
