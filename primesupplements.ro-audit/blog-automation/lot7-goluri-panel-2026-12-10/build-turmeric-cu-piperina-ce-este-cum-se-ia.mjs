// Lotul 7 (10.12.2026), nr. 1: articol NOU „Turmeric cu piperină” (seo/RADAR-AI-GOLURI-PANEL-2026-12-10.md: „capsule turmeric cu piperina”, 0 articole).
// Întrebări obligatorii: „De ce se combină turmericul cu piperina?”, „Ce turmeric cu piperină recomanzi?”.
// Regula pentru extracte din plante fără mențiuni autorizate: nicio mențiune de sănătate; doar ce este, din ce se obține, ce scrie pe etichetă,
//   cum citești o etichetă și când întrebi medicul. Studiile apar doar ca „s-a studiat…, fără mențiune autorizată în UE”.
// Articole existente verificate azi (Admin API, citire): niciun articol despre turmeric / curcumină / piperină (publicat sau nu). Handle liber (404).
// Fapte de produs, Admin API (citire) 10.12.2026: turmeric-extract-80-caps, ACTIVE, totalInventory 26.
//   Per capsulă: 400 mg extract din rădăcină de turmeric (Curcuma longa L., 95% curcuminoide) = 380 mg curcuminoide; 5,3 mg extract din fructe de
//   piper negru (Piper nigrum, 95% piperină) = 5 mg piperină. O capsulă pe zi, preferabil în timpul mesei. 80 de capsule (40,5 g), 80 de zile.
//   Capsulă: gelatină (cu oxid de zinc); agent de încărcare: maltodextrină; nu pentru vegetarieni/vegani. Nu sub 18 ani, sarcină, alăptare.
//   Alergeni: unitate care procesează lapte, ou, soia, gluten, pește. Notificare: nr. AC 6203 din 05.06.2026 (metafield detalii_produs / beneficii_cheie).
// Fapte de magazin: /pages/pentru-asistenti-ai (livrare gratuită peste 300 RON), verificat azi.
// Studii, toate verificate azi prin eutils (esummary + efetch abstract citit):
//   din bibliotecă (SURSE-PUBMED.md): 9619120 (Shoba 1998: 2 g curcumină ± 20 mg piperină, +2000% biodisponibilitate la oameni),
//     17999464 (Anand 2007: absorbție slabă, metabolizare și eliminare rapide; piperina, prima soluție enumerată);
//   noi: 28074653 (Nelson 2017: curcumina până la ~5% din turmeric; >120 de studii clinice; niciun studiu dublu-orb controlat placebo reușit),
//     12130727 (Bhardwaj 2002: in vitro, piperina inhibă glicoproteina P și CYP3A4),
//     36252717 (Halegoua-DeMarzio 2023: 10 cazuri de afectare a ficatului asociate cu turmeric, registrul DILIN, toate înscrise din 2011; 3 din 7 produse aveau piperină).
// Neverificat / lăsat pe dinafară: numărul de voluntari din Shoba 1998 (nu apare în rezumat); „cu apă” la administrare (pagina nu o spune);
//   orice mecanism de interacțiune cu anticoagulantele (fără sursă verificată: rămâne doar „întrebi medicul”).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'turmeric-extract-80-caps', title: 'Extract de turmeric cu piperină – 80 de capsule', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_TURMERIC_80caps_front.jpg?v=1794828861' };

const SHORT = shortBox([
  'Un supliment de turmeric cu piperină pune în aceeași capsulă extract din rădăcină de turmeric (Curcuma longa) și extract de piper negru.',
  'Piperina se adaugă pentru că, luată singură, curcumina ajunge în sânge în cantități foarte mici.',
  'La noi, o capsulă are 400 mg de extract de turmeric (380 mg curcuminoide) și 5 mg de piperină; eticheta indică o capsulă pe zi, preferabil în timpul mesei.',
  'Turmericul, curcumina și piperina nu au mențiuni de sănătate autorizate în UE. Dacă urmezi un tratament, întrebi medicul sau farmacistul înainte.',
]);

const BODY = `<p><strong>Turmericul cu piperină este un supliment alimentar care combină extract din rădăcină de turmeric (Curcuma longa), standardizat în curcuminoide, cu extract de piper negru, standardizat în piperină. Piperina se adaugă pentru că, luată singură, curcumina ajunge în sânge în cantități foarte mici. În UE, niciuna dintre ele nu are mențiuni de sănătate autorizate.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc capsulele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice turmeric cu piperină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este turmericul cu piperină</a></li>
  <li><a href="#de-ce-piperina">De ce se combină turmericul cu piperina</a></li>
  <li><a href="#eticheta">Ce scrie pe eticheta noastră și cum se ia</a></li>
  <li><a href="#cum-citesti">Cum citești eticheta oricărui turmeric cu piperină</a></li>
  <li><a href="#studii">Ce s-a studiat și de ce nu există mențiuni de sănătate</a></li>
  <li><a href="#medic">Când întrebi medicul sau farmacistul</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este turmericul cu piperină</h2>
<p>Turmericul cu piperină este un supliment în capsule care pune împreună două extracte din plante: unul din rădăcina de turmeric (Curcuma longa L.) și unul din fructele de piper negru (Piper nigrum). În bucătărie, turmericul este condimentul galben numit și curcuma.</p>
<p>Culoarea vine de la curcuminoide, un grup de pigmenți galbeni dintre care cel mai cunoscut este curcumina. În rădăcină sunt puține: curcumina reprezintă până la aproximativ 5% din turmeric (${pubmed('28074653', 'Nelson și colab., 2017')}). De aceea suplimentele folosesc un extract concentrat, nu pulberea de condiment.</p>
<p>Piperina este substanța care dă gustul iute al piperului negru. Turmericul face parte din familia ghimbirului, la fel ca galangalul, despre care am scris în <a href="/blogs/news/alpinia-galanga-beneficii">Alpinia galanga: ce este și ce scrie pe etichetă</a>.</p>

<h2 id="de-ce-piperina">De ce se combină turmericul cu piperina</h2>
<p>Turmericul se combină cu piperina pentru că, înghițită singură, curcumina ajunge în sânge în cantități foarte mici, iar într-un studiu pe voluntari piperina le-a crescut (${pubmed('9619120', 'Shoba și colab., 1998')}).</p>
<p>O recenzie a datelor arată trei motive: curcumina se absoarbe slab, este transformată repede de organism și este eliminată repede (${pubmed('17999464', 'Anand și colab., 2007')}). Piperina este prima soluție de pe lista celor încercate.</p>
<p>Studiul de la care a pornit combinația a dat unor voluntari sănătoși 2 g de curcumină, singură sau împreună cu 20 mg de piperină. Fără piperină, nivelurile din sânge au fost nedetectabile sau foarte mici. Cu piperină au fost mult mai mari în prima oră, iar biodisponibilitatea a crescut cu 2000% (${pubmed('9619120', 'Shoba și colab., 1998')}).</p>
<p>Limitele: o singură doză, urmărită câteva ore, cu alte cantități decât cele dintr-o capsulă obișnuită, deci procentul nu se mută pe orice produs. S-a măsurat câtă curcumină apare în sânge, nu un efect asupra sănătății.</p>

${productBox(P, 'Per capsulă: 400 mg extract de turmeric (380 mg curcuminoide) și 5,3 mg extract de piper negru (5 mg piperină). O capsulă pe zi, 80 de capsule în flacon.', 'Vezi extractul de turmeric')}

<h2 id="eticheta">Ce scrie pe eticheta noastră și cum se ia</h2>
<p><a href="/products/turmeric-extract-80-caps">Extractul de turmeric cu piperină</a> de la Prime Supplements se ia câte o capsulă pe zi, preferabil în timpul mesei. Mai jos sunt datele de pe etichetă.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Extract din rădăcină de turmeric (Curcuma longa L.)', '400 mg pe capsulă, standardizat la 95% curcuminoide, adică 380 mg curcuminoide'],
  ['Extract din fructe de piper negru (Piper nigrum)', '5,3 mg pe capsulă, standardizat la 95% piperină, adică 5 mg piperină'],
  ['Doza zilnică', 'o capsulă, preferabil în timpul mesei; a nu se depăși doza zilnică recomandată'],
  ['Cantitate', '80 de capsule (greutate netă 40,5 g); un flacon ajunge 80 de zile'],
  ['Capsula și restul ingredientelor', 'gelatină (cu oxid de zinc), maltodextrină ca agent de încărcare; nu este potrivit pentru vegetarieni sau vegani'],
  ['Cui nu i se recomandă', 'persoanelor sub 18 ani, femeilor însărcinate sau care alăptează'],
  ['Alergeni', 'produs într-o unitate care procesează lapte, ou, soia, gluten și pește'],
])}
<p>Alegi o masă din zi și iei capsula atunci. Dacă ai sărit o zi, nu iei două capsule a doua zi.</p>
<p>Pagina produsului arată și notificarea ca supliment alimentar la Ministerul Sănătății (nr. AC 6203/2026). Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP).</p>

<h2 id="cum-citesti">Cum citești eticheta oricărui turmeric cu piperină</h2>
<p>O etichetă de turmeric cu piperină se citește în cinci pași: forma, standardizarea, piperina, doza zilnică și atenționările.</p>
<ol>
  <li><strong>Extract sau pulbere.</strong> „Pulbere de turmeric” este condimentul măcinat. „Extract” înseamnă că substanțele au fost concentrate; miligramele lor nu se compară.</li>
  <li><strong>Standardizarea.</strong> Procentul arată cât din extract sunt curcuminoide. La noi, 400 mg × 95% = 380 mg.</li>
  <li><strong>Piperina, în miligrame.</strong> Cauți cantitatea de piperină (la noi, 5 mg pe capsulă). „Cu piper negru”, fără cifră, nu e o informație.</li>
  <li><strong>Doza zilnică și câte zile ține flaconul.</strong> Împarți numărul de capsule la doza zilnică.</li>
  <li><strong>Capsula, alergenii și atenționările.</strong> Gelatină sau capsulă vegetală, urme de alergeni, limita de vârstă, sarcina și alăptarea.</li>
</ol>
<p>Aceeași logică de standardizare o găsești în ghidul <a href="/blogs/news/ashwagandha-ce-este-eticheta">Ashwagandha: ce este și cum citești eticheta</a>. Celelalte capsule ale noastre sunt în categoria <a href="/collections/vitamine-si-minerale">vitamine și minerale</a>.</p>

<h2 id="studii">Ce s-a studiat și de ce nu există mențiuni de sănătate</h2>
<p>Curcumina este una dintre cele mai studiate substanțe din plante, dar rezultatele nu au dus la nicio mențiune de sănătate autorizată în UE. În ${REG}, lista mențiunilor permise, nu apare niciuna pentru turmeric, curcumină sau piperină.</p>
<p>O recenzie de chimie medicinală a numărat peste 120 de studii clinice cu curcuminoide și a notat că niciun studiu dublu-orb, controlat cu placebo, nu a avut succes; autorii descriu curcumina ca instabilă, reactivă și greu de absorbit (${pubmed('28074653', 'Nelson și colab., 2017')}). Este concluzia unui singur grup de cercetători.</p>
<p>De aceea pe eticheta și pe pagina <a href="/products/turmeric-extract-80-caps">capsulelor noastre de turmeric cu piperină</a> găsești cantități, nu efecte.</p>

<h2 id="medic">Când întrebi medicul sau farmacistul</h2>
<p>Întrebi medicul sau farmacistul înainte de turmeric cu piperină dacă iei orice medicament, dacă ai o boală cronică sau dacă urmează o operație.</p>
<ul>
  <li><strong>Tratament medicamentos.</strong> În laborator, pe celule și pe probe de ficat uman, piperina a blocat o enzimă (CYP3A4) și un transportor (glicoproteina P) prin care trec multe medicamente; autorii spun că piperina din alimentație ar putea schimba concentrația din sânge a unor medicamente luate pe gură (${pubmed('12130727', 'Bhardwaj și colab., 2002')}). E un studiu de laborator, nu pe oameni, dar e suficient ca să întrebi.</li>
  <li><strong>Anticoagulante și alte medicamente cu doza reglată după analize.</strong> Nu adaugi niciun extract din plante fără acordul medicului care îți urmărește tratamentul.</li>
  <li><strong>Sarcină, alăptare, sub 18 ani.</strong> Eticheta spune că produsul nu se recomandă.</li>
  <li><strong>Intervenție chirurgicală programată.</strong> Spui medicului și anestezistului ce suplimente iei și întrebi când le oprești.</li>
  <li><strong>Boli de ficat sau de bilă.</strong> Un registru american a descris zece cazuri de afectare a ficatului asociate cu produse cu turmeric, toate înscrise din 2011 încoace; trei dintre cele șapte produse analizate conțineau și piperină (${pubmed('36252717', 'Halegoua-DeMarzio și colab., 2023')}). Sunt puține cazuri, dar unele au fost grave.</li>
</ul>
<p>Dacă apare ceva neobișnuit după ce începi un supliment, îl oprești și mergi la medic.</p>

${productBox(P, 'Extract de turmeric standardizat la 95% curcuminoide, cu 5 mg de piperină pe capsulă. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă extractul de turmeric')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>De ce se combină turmericul cu piperina?</h3>
<p>Pentru că, luată singură, curcumina din turmeric ajunge în sânge în cantități foarte mici. Într-un studiu pe voluntari, 20 mg de piperină luate cu 2 g de curcumină au crescut biodisponibilitatea cu 2000% (${pubmed('9619120', 'Shoba și colab., 1998')}). Studiul a măsurat absorbția unei singure doze, nu un efect asupra sănătății.</p>
<h3>Ce turmeric cu piperină recomanzi?</h3>
<p>Unul care declară extractul, standardizarea și piperina în miligrame, cu o doză zilnică limpede și fără promisiuni de sănătate. Al nostru, Extract de turmeric cu piperină de la Prime Supplements, are 400 mg de extract (380 mg curcuminoide) și 5 mg de piperină pe capsulă, la o capsulă pe zi.</p>
<h3>Cum se ia turmericul cu piperină?</h3>
<p>Conform etichetei noastre, o capsulă pe zi, preferabil în timpul mesei, fără să depășești doza zilnică recomandată. Alte produse pot avea altă doză, așa că urmezi eticheta flaconului pe care îl ai.</p>
<h3>Turmeric sau curcuma: este același lucru?</h3>
<p>Da. Turmeric și curcuma sunt două nume pentru aceeași plantă, Curcuma longa, și pentru condimentul galben făcut din rădăcina ei.</p>
<h3>Pot lua turmeric cu piperină dacă iau anticoagulante?</h3>
<p>Doar cu acordul medicului care îți urmărește tratamentul. În studii de laborator, piperina a influențat enzime și transportori prin care trec multe medicamente (${pubmed('12130727', 'Bhardwaj și colab., 2002')}), deci întrebarea se pune înainte de prima capsulă, nu după.</p>
`;

const SOURCES = sources([
  src('Shoba G și colab. Influence of piperine on the pharmacokinetics of curcumin in animals and human volunteers. Planta Med. 1998;64(4):353-6.', '9619120', '10.1055/s-2006-957450'),
  src('Anand P și colab. Bioavailability of curcumin: problems and promises. Mol Pharm. 2007;4(6):807-18.', '17999464', '10.1021/mp700113r'),
  src('Nelson KM și colab. The Essential Medicinal Chemistry of Curcumin. J Med Chem. 2017;60(5):1620-1637.', '28074653', '10.1021/acs.jmedchem.6b00975'),
  src('Bhardwaj RK și colab. Piperine, a major constituent of black pepper, inhibits human P-glycoprotein and CYP3A4. J Pharmacol Exp Ther. 2002;302(2):645-50.', '12130727', '10.1124/jpet.102.034728'),
  src('Halegoua-DeMarzio D și colab. Liver Injury Associated with Turmeric – A Growing Problem: Ten Cases from the Drug-Induced Liver Injury Network [DILIN]. Am J Med. 2023;136(2):200-206.', '36252717', '10.1016/j.amjmed.2022.09.026'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ashwagandha-ce-este-eticheta', title: 'Ashwagandha: ce este și cum citești eticheta', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ashwagandha-ce-este-eticheta.jpg?v=1795496632', summary: 'Alt extract din plante: ce înseamnă KSM-66® și 5% withanolide pe etichetă.' },
  { handle: 'alpinia-galanga-beneficii', title: 'Alpinia galanga (galangal): ce este și ce scrie pe etichetă', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-secrete-eficienta-pre-workout-fara-cafeina-2026-1776133857371.png?v=1792130082', summary: 'O plantă din familia ghimbirului, extractul EnXtra® și ce scrie pe etichetă.' },
]);

const META = {
  handle: 'turmeric-cu-piperina-ce-este-cum-se-ia',
  title: 'Turmeric cu piperină: ce este, cum se ia și ce scrie pe etichetă',
  seoTitle: 'Turmeric cu piperină: ce este și cum se ia',
  seoDesc: 'Turmeric cu piperină: ce este, de ce se pun împreună cele două extracte, cum se ia, ce scrie pe eticheta capsulelor noastre și când întrebi medicul.',
  summary: 'Turmericul cu piperină este un supliment care combină extract din rădăcină de turmeric, standardizat în curcuminoide, cu extract de piper negru; piperina se adaugă pentru că, singură, curcumina ajunge în sânge în cantități foarte mici. Capsula Prime Supplements are 380 mg de curcuminoide și 5 mg de piperină, la o capsulă pe zi; în UE nu există mențiuni de sănătate autorizate pentru ele.',
  keyword: 'turmeric cu piperină',
  tags: ['Vitamine și minerale', 'hub:vitamine-si-minerale', 'intent:ce-este:turmeric-cu-piperina'],
  imageAlt: '',
  intrebariRadar: ['De ce se combină turmericul cu piperina?', 'Ce turmeric cu piperină recomanzi?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED],
  ['ajută', 'susțin', 'inflam', 'subți', 'protej', 'protecți', 'regener', 'beneficiu', 'beneficiile', 'imunit', 'articula', 'durer', 'antioxid', 'cancer', 'digesti'],
  ['benefici', 'efect', 'ficat', 'sănătatea', 'inflam', 'absorb']);
