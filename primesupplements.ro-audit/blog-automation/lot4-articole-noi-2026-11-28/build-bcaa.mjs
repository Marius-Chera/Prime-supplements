// Lotul 4 (28.11.2026): RESCRIERE pe aceeași adresă a articolului bcaa-ce-sunt-si-beneficii, în loc de un articol nou
// (evităm canibalizarea): „bcaa ce este” (319 afișări, vizibilitate 28.11), „aminoacizi bcaa” (41), „aminoacizi bcaa efecte secundare” (42),
// seo/CAUTARI-FARA-CONTINUT-2026-11-25.md rândul 7. Doza rămâne în bcaa-doza-si-cand-se-iau, comparația în bcaa-vs-eaa (doar legate).
// Scos din textul vechi (13.10): „reducerea febrei musculare (DOMS)”, „combustibil pentru efort”, „probleme pe care Recovery BCAA le rezolvă”,
//   mTOR prezentat ca efect al produsului. Imaginea principală, adresa și data publicării rămân aceleași. Backup: existente/*.inainte.html.
// Fapte de produs: recovery-bcaa-500g (ACTIVE), Admin API 28.11.2026: 7100 mg BCAA 4:1:1 / 8 g (L-leucină 4733,4 mg), vitamina B6 1,5 mg
//   (106% VNR), 62 de porții, 2–4 porții pe zi, arome Cherry și Pear, atenționări de pe etichetă.
// Mențiuni: BCAA nu au; vitamina B6 da (Reg. 432/2012), condiția 15% VNR (0,21 mg) e îndeplinită (1,5 mg).
// Studii verificate azi (esummary/efetch): 28852372 (Wolfe 2017), 28638350 (Jackman 2017), 27053525 (Moberg 2016).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, REG1169, productBox, table, shortBox, sources, src, SRC_REG432, SRC_REG1169, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'recovery-bcaa-500g', title: 'Aminoacizi Recovery BCAA 4:1:1 – 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_RECOVERYBCAA_Cherry_500g_front.jpg?v=1794828908' };

const SHORT = shortBox([
  'BCAA sunt trei aminoacizi esențiali cu lanț ramificat: leucina, izoleucina și valina. Îi iei zilnic din orice mâncare cu proteine.',
  'Ca supliment, BCAA vin de obicei în raportul 4:1:1 (de patru ori mai multă leucină). Recovery BCAA are 7100 mg de BCAA într-o porție de 8 g.',
  'BCAA nu au mențiuni de sănătate autorizate în UE; în Recovery BCAA, mențiunea autorizată vine de la vitamina B6.',
  'Efectele secundare raportate sunt rare la dozele de pe etichetă; nu se dau copiilor, în sarcină sau alăptare, iar dacă ai o afecțiune întrebi medicul.',
]);

const BODY = `<p><strong>BCAA (aminoacizii cu lanț ramificat) sunt trei aminoacizi esențiali, leucina, izoleucina și valina, pe care corpul nu îi produce și îi ia din proteinele din mâncare.</strong> Ca supliment, BCAA vin ca pudră sau capsule, de obicei în raport 4:1:1. Nu au mențiuni de sănătate autorizate în UE, iar efectele secundare sunt rare la doza de pe etichetă.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">BCAA: ce este și de unde vine numele</a></li>
  <li><a href="#raport">Ce înseamnă 2:1:1, 4:1:1 sau 8:1:1</a></li>
  <li><a href="#ce-face">Ce fac BCAA: ce arată studiile</a></li>
  <li><a href="#efecte-secundare">Aminoacizi BCAA: efecte secundare și cine nu ar trebui să îi ia</a></li>
  <li><a href="#cum-iei">Cum iei Recovery BCAA</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">BCAA: ce este și de unde vine numele</h2>
<p>BCAA vine din engleză, de la „branched-chain amino acids”, adică aminoacizi cu lanț ramificat. Numele descrie forma moleculei: o ramificație laterală pe care ceilalți aminoacizi nu o au.</p>
<p>Sunt trei, toți esențiali, adică trebuie să vină din alimentație:</p>
${table(['Aminoacid', 'Ce trebuie să știi', 'În Recovery BCAA (per 8 g)'], [
  ['L-leucină', 'cel mai studiat dintre cei trei; semnalul pentru sinteza proteinelor musculare', '4733,4 mg'],
  ['L-izoleucină', 'al doilea aminoacid ramificat', 'restul din cei 7100 mg, în raport 4:1:1'],
  ['L-valină', 'al treilea aminoacid ramificat', 'restul din cei 7100 mg, în raport 4:1:1'],
])}
<p>BCAA nu sunt un produs „special”: carnea, peștele, ouăle, lactatele și pudra de proteină din zer conțin deja BCAA, alături de ceilalți aminoacizi esențiali. Suplimentul aduce doar acești trei aminoacizi, în formă liberă, fără calorii semnificative din alte surse.</p>

<h2 id="raport">Ce înseamnă 2:1:1, 4:1:1 sau 8:1:1</h2>
<p>Raportul de pe eticheta unui BCAA arată câtă leucină are față de izoleucină și valină. La 4:1:1, leucina e de patru ori mai multă decât fiecare dintre ceilalți doi.</p>
<ul>
  <li><strong>2:1:1</strong> e raportul apropiat de cel din proteinele din mâncare.</li>
  <li><strong>4:1:1</strong> pune accent pe leucină; e raportul din Recovery BCAA.</li>
  <li><strong>8:1:1</strong> sau mai mult înseamnă și mai multă leucină, dar mai puțin din ceilalți doi.</li>
</ul>
<p>Mai multă leucină nu înseamnă automat un produs mai bun. Ce compari între produse sunt gramele de BCAA și de leucină pe porție, plus ce mai conține pudra (arome, îndulcitori, vitamine).</p>

${productBox(P, 'BCAA 4:1:1, 7100 mg pe porția de 8 g (4733,4 mg L-leucină), plus 1,5 mg vitamina B6 (106% VNR). Arome Cherry și Pear, 62 de porții.', 'Vezi Recovery BCAA')}

<h2 id="ce-face">Ce fac BCAA: ce arată studiile</h2>
<p>Pe scurt: în UE, BCAA nu au nicio mențiune de sănătate autorizată, deci un supliment cu BCAA nu are voie să promită masă musculară sau refacere. Iată ce arată totuși cercetarea, cu limitele ei.</p>
<p>Leucina din BCAA activează semnalul pentru sinteza proteinelor musculare. Un studiu pe 10 bărbați antrenați a comparat 5,6 g de BCAA cu placebo, băute imediat după antrenamentul cu greutăți. Sinteza proteinelor din fibrele musculare a fost cu 22% mai mare cu BCAA în următoarele 4 ore (${pubmed('28638350', 'Jackman și colab., 2017')}). Limitele: doar 10 participanți, un singur antrenament, măsurat câteva ore.</p>
<p>Problema e că mușchiul are nevoie de toți cei 9 aminoacizi esențiali ca să construiască proteine. Un studiu pe 8 voluntari antrenați a găsit că semnalul activat de leucină a fost mai puternic când leucina a venit împreună cu BCAA și și mai puternic cu toți aminoacizii esențiali (${pubmed('27053525', 'Moberg și colab., 2016')}).</p>
<p>O recenzie a studiilor pe oameni conchide că BCAA luați singuri nu pot susține un răspuns anabolic real, pentru că lipsesc ceilalți aminoacizi esențiali (${pubmed('28852372', 'Wolfe, 2017')}). Concluzia practică pe care o dau sportivilor: dacă mănânci destulă proteină completă, BCAA adaugă puțin. Diferențele le-am explicat în articolul <a href="/blogs/news/bcaa-vs-eaa">BCAA vs EAA</a>.</p>
<p>În Recovery BCAA, mențiunea autorizată vine de la vitamina B6. Din ${REG}: „Vitamina B6 contribuie la metabolismul normal al proteinelor și glicogenului.” Condiția este cel puțin 15% din VNR pe porție (0,21 mg din VNR-ul de 1,4 mg, ${REG1169}); porția are 1,5 mg, adică 106% VNR.</p>

<h2 id="efecte-secundare">Aminoacizi BCAA: efecte secundare și cine nu ar trebui să îi ia</h2>
<p>La doza de pe etichetă, BCAA sunt de obicei bine tolerați; cele mai des pomenite neplăceri sunt cele digestive (balonare, stomac deranjat), mai ales pe stomacul gol sau la doze mari. Fiind supliment alimentar, nu medicament, nu are prospect; atenționările sunt cele de pe etichetă.</p>
<ul>
  <li><strong>Nu depăși doza zilnică</strong> de pe etichetă: la Recovery BCAA, maximum 4 porții de 8 g pe zi.</li>
  <li><strong>Copii, sarcină și alăptare:</strong> eticheta spune clar că produsul nu se administrează copiilor și femeilor în perioada de sarcină sau alăptare.</li>
  <li><strong>Afecțiuni sau tratament:</strong> dacă ai o boală de ficat sau de rinichi, o boală metabolică rară (de exemplu leucinoza) sau iei medicamente, întreabă medicul înainte.</li>
  <li><strong>Alergeni:</strong> produsul poate conține urme de lapte, ou, soia și gluten.</li>
  <li><strong>Stomac sensibil:</strong> ia porția diluată în suficientă apă sau între mese, nu pe stomacul complet gol.</li>
</ul>
<p>Dacă apare ceva neobișnuit după ce începi un supliment, îl oprești și vorbești cu medicul.</p>

<h2 id="cum-iei">Cum iei Recovery BCAA</h2>
<p>Recovery BCAA se ia câte 8 g (aproximativ 2 măsuri) cu apă, de 2–4 ori pe zi, înainte, în timpul sau după antrenament ori oricând în timpul zilei. Detaliile despre doză și momentul zilei sunt în ghidul <a href="/blogs/news/bcaa-doza-si-cand-se-iau">BCAA: doza corectă și când se iau</a>.</p>
${table(['Ce scrie pe etichetă', 'Valoare'], [
  ['Porție', '8 g (aproximativ 2 măsuri)'],
  ['BCAA 4:1:1 per porție', '7100 mg, din care 4733,4 mg L-leucină'],
  ['Vitamina B6 per porție', '1,5 mg (106% VNR)'],
  ['Porții pe zi', '2–4'],
  ['Porții în tub', '62 (500 g)'],
  ['Arome', 'Cherry (cireșe), Pear (pere)'],
])}
<p>Dacă abia începi la sală, BCAA nu sunt prima alegere; ordinea în care aș alege suplimentele e în ghidul <a href="/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput">suplimente pentru sală: ce îți trebuie la început</a>.</p>

${productBox(P, 'Pudră cu BCAA 4:1:1 și vitamina B6, tub de 500 g. Livrare gratuită la comenzile de peste 300 de lei.', 'Comandă Recovery BCAA')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>BCAA ce este, pe scurt?</h3>
<p>Un supliment cu trei aminoacizi esențiali cu lanț ramificat: leucina, izoleucina și valina. Aceiași aminoacizi există în toate alimentele cu proteine.</p>
<h3>Ce efecte secundare au aminoacizii BCAA?</h3>
<p>La doza de pe etichetă sunt de obicei bine tolerați; uneori apar balonare sau disconfort digestiv. Nu se dau copiilor, în sarcină sau alăptare, iar dacă ai o afecțiune sau iei tratament, întrebi medicul.</p>
<h3>BCAA sau proteină din zer?</h3>
<p>Proteina din zer aduce toți aminoacizii esențiali, inclusiv BCAA. Dacă poți lua o singură pudră, proteina completă e alegerea mai sigură (${pubmed('28852372', 'Wolfe, 2017')}).</p>
<h3>Ce înseamnă BCAA 4:1:1?</h3>
<p>Că leucina e de patru ori mai multă decât izoleucina și decât valina. La Recovery BCAA, din 7100 mg de BCAA, 4733,4 mg sunt L-leucină.</p>
<h3>Pot lua BCAA în zilele fără antrenament?</h3>
<p>Da, eticheta permite și „oricând în timpul zilei”, în limita a 4 porții pe zi. Totalul de proteine din zi rămâne mai important decât momentul.</p>

<p>Alte suplimente cu aminoacizi găsești în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>`;

const SOURCES = sources([
  src('Jackman SR și colab. Branched-Chain Amino Acid Ingestion Stimulates Muscle Myofibrillar Protein Synthesis following Resistance Exercise in Humans. Front Physiol. 2017;8:390.', '28638350', '10.3389/fphys.2017.00390'),
  src('Moberg M și colab. Activation of mTORC1 by leucine is potentiated by branched-chain amino acids and even more so by essential amino acids following resistance exercise. Am J Physiol Cell Physiol. 2016;310(11):C874-84.', '27053525', '10.1152/ajpcell.00374.2015'),
  src('Wolfe RR. Branched-chain amino acids and muscle protein synthesis in humans: myth or reality? J Int Soc Sports Nutr. 2017;14:30.', '28852372', '10.1186/s12970-017-0184-9'),
  SRC_REG432,
  SRC_REG1169,
]);

const RELATED = related([
  { handle: 'bcaa-doza-si-cand-se-iau', title: 'BCAA: doza corectă, pragul de leucină și când se iau', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-l-glutamina-recovery-bcaa-500g-bioavailability-why-1786550552683.png?v=1792128594', summary: 'Cât BCAA iei pe zi și ce înseamnă pragul de leucină.' },
  { handle: 'bcaa-vs-eaa', title: 'BCAA vs EAA: diferențe, beneficii și ce să alegi', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_16_35_43_2090_cc4beccf-dba4-4ecc-9a76-ec4f00f50075.jpg?v=1791878227', summary: 'Trei aminoacizi sau toți nouă: când are sens fiecare.' },
]);

const META = {
  handle: 'bcaa-ce-sunt-si-beneficii',
  id: 'gid://shopify/Article/1024231145847',
  title: 'BCAA: ce este, ce fac aminoacizii ramificați și efecte secundare',
  seoTitle: 'BCAA: ce este, ce face și ce efecte secundare are',
  seoDesc: 'BCAA ce este: leucina, izoleucina și valina, ce înseamnă 4:1:1, ce arată studiile, efectele secundare, cine nu ar trebui să îi ia și cum iei Recovery BCAA.',
  summary: 'BCAA sunt trei aminoacizi esențiali cu lanț ramificat (leucina, izoleucina și valina), pe care corpul îi ia din proteinele din mâncare. Nu au mențiuni de sănătate autorizate în UE, iar efectele secundare sunt rare la doza de pe etichetă; copiii și femeile însărcinate sau care alăptează nu îi iau.',
  keyword: 'bcaa',
  imageAlt: 'BCAA ce este: imaginea principală existentă a articolului (neschimbată)',
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['febr', 'doms', 'combustibil', 'refacere musculară'], ['refacere', 'febr', 'mușchi']);
