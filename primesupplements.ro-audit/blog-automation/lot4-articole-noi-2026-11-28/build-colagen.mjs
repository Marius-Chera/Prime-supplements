// Lotul 4 (28.11.2026), articol NOU pentru „colagen hidrolizat” (424), „colagen hidrolizat lichid” (133), „colagen lichid” (98),
// „colagen lichid pentru ten” (58): ~814 afișări în 28 de zile, doar pagina de produs pe 35–68 (seo/CAUTARI-FARA-CONTINUT-2026-11-25.md, rândul 1).
// Fără canibalizare: niciun articol publicat nu are „colagen” în titlu (articles query title:*olagen*, 28.11).
// Fapte de produs: complete-collagen (ACTIVE), descriere + custom.detalii_produs / custom.ingrediente citite prin Admin API pe 28.11.2026.
// Mențiuni: colagenul NU are mențiuni autorizate; vitamina C are „contribuie la formarea normală a colagenului…” (Reg. 432/2012),
//   dar eticheta Complete Collagen nu declară cantitatea de vitamina C, deci mențiunea nu se aplică produsului (o explicăm doar general,
//   cu Vitamina C 1000 mg, 1000 mg/capsulă = 1250% VNR).
// Studii verificate azi cu esummary + efetch: 31096622 (Paul 2019), 16076145 (Iwai 2005), 33742704 (de Miranda 2021), 34491424 (Khatri 2021).
// Poză principală: sedinta-foto-sala-complete-collagen-2.jpg (Ana Savici, ședința din sală); în text: sedinta-foto-sala-complete-collagen-1.jpg.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, figure, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };
const FOTO1 = 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-complete-collagen-1.jpg?v=1794335672';

const SHORT = shortBox([
  'Colagenul hidrolizat este colagen tăiat cu enzime în peptide mici, care se dizolvă în apă și nu mai fac gel ca gelatina.',
  'Colagenul hidrolizat lichid este aceeași substanță, gata dizolvată într-o băutură cu doza măsurată în mililitri.',
  'În UE, colagenul nu are nicio mențiune de sănătate autorizată, deci nu promitem efecte pe piele, păr sau articulații.',
  'Complete Collagen din gama Prime Health are 6 g de colagen hidrolizat bovin în doza zilnică de 15 ml; sticla de 500 ml ajunge aproximativ 33 de zile.',
]);

const BODY = `<p><strong>Colagenul hidrolizat este colagen descompus cu enzime în peptide mici, care se dizolvă ușor în apă; colagenul hidrolizat lichid este același ingredient, vândut gata dizolvat.</strong> Îl alegi după cantitatea de colagen pe doză, sursă (bovină sau marină) și restul ingredientelor. Complete Collagen are 6 g de colagen la 15 ml pe zi. În UE, colagenul nu are mențiuni de sănătate autorizate.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este colagenul hidrolizat</a></li>
  <li><a href="#lichid-sau-pudra">Colagen lichid sau pudră: ce diferă</a></li>
  <li><a href="#cum-alegi">Cum alegi un colagen hidrolizat: ce citești pe etichetă</a></li>
  <li><a href="#studii">Ce spun studiile și ce spune legea UE</a></li>
  <li><a href="#cum-se-ia">Cum se ia colagenul hidrolizat lichid</a></li>
  <li><a href="#cine-nu">Cine nu ar trebui să îl ia</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este colagenul hidrolizat</h2>
<p>Colagenul este o proteină de structură din piele, tendoane, oase și cartilaje. Numele vine din grecescul „kolla”, adică clei, pentru că din oase și piele fierte se obținea în trecut clei.</p>
<p>Gelatina este colagen fiert, cu lanțuri lungi care se încheagă în apă rece. Colagenul hidrolizat merge un pas mai departe: lanțurile sunt tăiate cu enzime în bucăți mici, numite peptide. De aceea se dizolvă și în apă rece și nu mai face gel, iar pe etichete îl găsești ca „peptide de colagen” sau „colagen hidrolizat”.</p>
<p>Corpul digeră peptidele de colagen ca pe orice proteină. Un studiu pe voluntari sănătoși care au luat 9,4–23 g de gelatină hidrolizată a găsit în sânge peptide cu hidroxiprolină, cu un vârf la 1–2 ore după ingestie și scădere la jumătate după 4 ore (${pubmed('16076145', 'Iwai și colab., 2005')}). Studiul arată doar că peptidele ajung în sânge, nu ce efect au.</p>
<p>Un lucru pe care îl spun des sportivilor: colagenul nu este o proteină completă. Îi lipsește triptofanul, unul dintre aminoacizii esențiali, deci nu ține locul cărnii, ouălor sau shake-ului de proteină din zer (${pubmed('31096622', 'Paul și colab., 2019')}).</p>
${table(['Formă', 'Ce este', 'Cum se folosește'], [
  ['Gelatină', 'colagen fiert, lanțuri lungi', 'face gel la rece (jeleuri, deserturi)'],
  ['Colagen hidrolizat pudră', 'peptide mici, uscate', 'se dizolvă în apă, cafea sau shake'],
  ['Colagen hidrolizat lichid', 'peptide dizolvate într-o băutură', 'doză măsurată în mililitri, simplu sau în apă'],
])}

<h2 id="lichid-sau-pudra">Colagen lichid sau pudră: ce diferă</h2>
<p>Colagenul lichid și cel pudră conțin același ingredient; diferă doar forma. Alegerea ține de comoditate, de cantitatea pe doză și de ce altceva mai e în produs.</p>
<ul>
  <li><strong>Lichidul</strong> e gata de băut și are doza măsurată, de obicei între 10 și 25 ml. Are nevoie de conservanți ca să se păstreze după deschidere, iar gustul vine din arome sau îndulcitori.</li>
  <li><strong>Pudra</strong> se dizolvă de fiecare dată, poate avea doze mai mari pe lingură și, de regulă, mai puține ingrediente adăugate.</li>
  <li><strong>Cantitatea reală de colagen</strong> e ce contează la comparație: unele lichide au 2–3 g pe doză, altele peste 5 g. Citește gramele de colagen, nu doar mililitrii.</li>
</ul>

${productBox(P, 'Colagen hidrolizat lichid din gama Prime Health: 6 g de peptide din colagen bovin Peptan în doza zilnică de 15 ml, cu extracte apoase din 8 plante, aloe și vitamina C, îndulcit cu stevie.', 'Vezi Complete Collagen')}

<h2 id="cum-alegi">Cum alegi un colagen hidrolizat: ce citești pe etichetă</h2>
<p>Un colagen hidrolizat bun se recunoaște după etichetă: câte grame de colagen are doza zilnică, din ce sursă vine și ce mai conține.</p>
${table(['Ce verifici', 'De ce contează', 'La Complete Collagen'], [
  ['Grame de colagen pe doza zilnică', 'cantitatea reală, comparabilă între produse', '6 g la 15 ml'],
  ['Sursa colagenului', 'bovină, porcină sau marină; contează pentru alergii și alimentație', 'bovină (peptide Peptan, 40% din formulă)'],
  ['Restul ingredientelor', 'arome, îndulcitori, extracte din plante', 'extracte apoase din 8 plante, aloe, vitamina C, stevie'],
  ['Conservanți', 'necesari la lichide după deschidere', 'sorbat de potasiu, benzoat de sodiu'],
  ['Doza și durata', 'cât îți ajunge un ambalaj', '15 ml pe zi, aproximativ 33 de zile'],
  ['Atenționările', 'cine nu ar trebui să îl ia', 'alergii la ingrediente; sarcină și alăptare doar cu sfatul specialistului'],
])}
<p>Dacă produsul are vitamina C, uită-te dacă eticheta îi declară cantitatea. Fără cantitate declarată, nu se poate verifica nicio mențiune despre vitamina C. La Complete Collagen, vitamina C apare în lista de ingrediente, dar cantitatea nu e declarată separat.</p>
<p>Colagenul de origine animală nu e potrivit dacă eviți ingredientele de origine animală. Pentru cine vrea aminoacizii esențiali completi, alternativa e un supliment de <a href="/blogs/news/aminoacizi-esentiali-ce-sunt">aminoacizi esențiali (EAA)</a> sau o proteină din zer.</p>

<h2 id="studii">Ce spun studiile și ce spune legea UE</h2>
<p>Pe scurt: în UE nu există nicio mențiune de sănătate autorizată pentru colagen, deci un supliment cu colagen nu are voie să promită efecte pe piele, păr, unghii sau articulații.</p>
<p>Cea mai citată meta-analiză despre piele a adunat 19 studii randomizate, cu 1.125 de participanți între 20 și 70 de ani, din care 95% femei, și a raportat diferențe față de placebo la hidratare și elasticitate (${pubmed('33742704', 'de Miranda și colab., 2021')}). Limitele ei: studii mici, doze și produse diferite, aproape numai femei, iar evaluarea pielii variază de la un studiu la altul.</p>
<p>La sportivi, o recenzie sistematică a 15 studii randomizate a analizat colagenul luat împreună cu antrenamentul. A găsit rezultate mai bune la funcția articulațiilor și la durere, dar autorii cer studii mai mari. La sinteza proteinelor musculare, colagenul nu s-a descurcat mai bine decât proteinele de calitate mai bună, la aceeași cantitate de azot (${pubmed('34491424', 'Khatri și colab., 2021')}).</p>
<p>Ce înseamnă asta practic: colagenul poate face parte din alimentația ta ca sursă de proteină, dar nu înlocuiește proteina completă și nu e un tratament. Dacă ai dureri articulare, mergi la medic; nu le trata singur cu un supliment.</p>
<p>Singura mențiune autorizată care pomenește colagenul aparține vitaminei C. Din ${REG}, textul exact: „Vitamina C contribuie la formarea normală a colagenului pentru funcționarea normală a pielii.” Mențiunea cere cel puțin 15% din VNR pe doza zilnică (12 mg, din VNR-ul de 80 mg din ${REG1169}). O capsulă de <a href="/products/vitamin-c-1000-80-caps">Vitamina C 1000 mg</a> are 1000 mg (1250% VNR). Pe vitamina C am scris separat despre <a href="/blogs/news/vitamina-c-doza-pe-varste">doza zilnică pe vârste</a>.</p>

${figure(FOTO1, 'Sticlă de Complete Collagen, colagen hidrolizat lichid din gama Prime Health, ținută în palmă de o sportivă în sală', 'Complete Collagen la ședința foto Prime Supplements din sală.')}

<h2 id="cum-se-ia">Cum se ia colagenul hidrolizat lichid</h2>
<p>Complete Collagen se ia câte 15 ml pe zi, simplu sau diluat într-un pahar de apă, de preferat pe stomacul gol, fără să depășești doza. Ora din zi nu e fixată pe etichetă, așa că alegi un moment pe care îl repeți zilnic, de exemplu dimineața, înainte de micul dejun.</p>
<ul>
  <li><strong>Doza:</strong> 15 ml pe zi = 6 g de colagen hidrolizat.</li>
  <li><strong>Cum îl bei:</strong> simplu sau într-un pahar de apă; unii îl pun în apă rece sau într-un smoothie.</li>
  <li><strong>Cât ține o sticlă:</strong> 500 ml ÷ 15 ml = aproximativ 33 de zile.</li>
  <li><strong>Păstrare:</strong> cu capacul închis, departe de copii, cum scrie pe etichetă.</li>
</ul>
<p>Cei 6 g de colagen se adună la proteina din restul zilei. Dacă îți calculezi necesarul, ghidul despre <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a> te ajută să vezi cât mai ai de completat din mâncare.</p>

<h2 id="cine-nu">Cine nu ar trebui să îl ia</h2>
<p>Complete Collagen nu este recomandat persoanelor alergice la oricare dintre ingrediente, iar în sarcină sau alăptare se cere sfatul unui specialist înainte. Fiind supliment alimentar, nu medicament, nu are prospect; atenționările sunt cele de pe etichetă.</p>
<ul>
  <li><strong>Alergii la plante:</strong> verifică lista: salcie, soc, mentă, urzică, ienupăr, cătină, măceș, hibiscus și aloe.</li>
  <li><strong>Tratament medicamentos sau afecțiuni:</strong> discută cu medicul înainte de orice supliment.</li>
  <li><strong>Alimentație fără ingrediente animale:</strong> colagenul este bovin, deci produsul nu ți se potrivește.</li>
</ul>

${productBox(P, 'Sticlă de 500 ml, 15 ml pe zi, cu 6 g de colagen hidrolizat bovin pe doză. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce este colagenul hidrolizat?</h3>
<p>Este colagen descompus cu enzime în peptide mici, care se dizolvă ușor în apă și nu mai fac gel ca gelatina. Pe etichete apare ca „peptide de colagen” sau „colagen hidrolizat”.</p>
<h3>Colagenul hidrolizat lichid e mai bun decât pudra?</h3>
<p>Nu neapărat; ingredientul e același. Lichidul e mai comod și are doza măsurată, pudra are de obicei mai puține ingrediente adăugate. Compară gramele de colagen pe doza zilnică.</p>
<h3>Colagenul lichid e bun pentru ten?</h3>
<p>În UE nu există nicio mențiune autorizată despre colagen și piele, așa că nu promitem asta. Mențiunea autorizată aparține vitaminei C: contribuie la formarea normală a colagenului pentru funcționarea normală a pielii.</p>
<h3>Când se ia colagenul hidrolizat lichid?</h3>
<p>Complete Collagen se ia o dată pe zi, 15 ml, de preferat pe stomacul gol, simplu sau diluat în apă. Ora exactă nu contează; contează să nu depășești doza.</p>
<h3>Cât colagen hidrolizat pe zi?</h3>
<p>Cât scrie pe eticheta produsului tău. La Complete Collagen, doza zilnică de 15 ml are 6 g de colagen hidrolizat. Nu o depăși.</p>
<h3>Colagenul înlocuiește proteina din zer?</h3>
<p>Nu. Colagenul nu are triptofan, deci nu e o proteină completă (${pubmed('31096622', 'Paul și colab., 2019')}). Proteina din zer aduce toți aminoacizii esențiali.</p>

<p>Alte produse din aceeași gamă găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Iwai K și colab. Identification of food-derived collagen peptides in human blood after oral ingestion of gelatin hydrolysates. J Agric Food Chem. 2005;53(16):6531-6.', '16076145', '10.1021/jf050206p'),
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
  src('de Miranda RB, Weimer P, Rossi RC. Effects of hydrolyzed collagen supplementation on skin aging: a systematic review and meta-analysis. Int J Dermatol. 2021;60(12):1449-1461.', '33742704', '10.1111/ijd.15518'),
  src('Khatri M și colab. The effects of collagen peptide supplementation on body composition, collagen synthesis, and recovery from joint injury and exercise: a systematic review. Amino Acids. 2021;53(10):1493-1506.', '34491424', '10.1007/s00726-021-03072-x'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'vitamina-c-doza-pe-varste', title: 'Doza zilnică de vitamina C pe vârste: VNR și doza maximă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-magneziu-l-threonate-vitamin-c-1000-80-caps-1779519670450.png?v=1792128373', summary: 'Cât înseamnă VNR-ul de 80 mg, ce propune EFSA și unde e limita superioară.' },
  { handle: 'aminoacizi-esentiali-ce-sunt', title: 'Aminoacizi esențiali (EAA): ce sunt, lista celor 9 și alimente', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-aminoacizi-eaa-aminoacizi-esentiali-how-to-1778477544241.png?v=1792128221', summary: 'Cei nouă aminoacizi pe care corpul nu îi produce și unde îi găsești.' },
]);

const META = {
  handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia',
  title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia',
  seoTitle: 'Colagen hidrolizat lichid: ce este și cum se ia',
  seoDesc: 'Colagen hidrolizat lichid: ce este, prin ce diferă de pudră și gelatină, ce verifici pe etichetă, ce spun studiile și cum iei 15 ml de Complete Collagen.',
  summary: 'Colagenul hidrolizat este colagen descompus cu enzime în peptide mici, care se dizolvă ușor în apă; varianta lichidă e același ingredient, gata dizolvat. În UE, colagenul nu are mențiuni de sănătate autorizate; Complete Collagen are 6 g de colagen la 15 ml pe zi.',
  keyword: 'colagen hidrolizat',
  imageAlt: 'Colagen hidrolizat lichid: sportivă așezată pe o bancă în sală, desfăcând o sticlă de Complete Collagen din gama Prime Health',
  image: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/sedinta-foto-sala-complete-collagen-2.jpg?v=1794335672',
  tags: ['Colagen', 'hub:prime-health', 'intent:ce-este/beneficii:colagen-hidrolizat'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['întinerește', 'riduri', 'reface'], ['ten', 'piele', 'riduri', 'articula']);
