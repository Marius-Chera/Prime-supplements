// Lotul 7 (10.12.2026), extindere, nr. 52: articol NOU „Creatină la 16 ani”.
// Căutări (Google România): „creatină la 16 ani”, „pot lua creatină la 16 ani” – puse ca întrebări <h3> în FAQ, plus întrebarea din
//   Radarul AI (nr. 104, verdict GOL): „Este sigur să iei creatină la 16 ani?”.
// Unghi îngust: DOAR creatina la minori. Tabloul general este în articolul nr. 10, suplimente-pentru-adolescenti-sportivi (scris în
//   paralel, 404 până la publicare) – legat, nu repetat.
// REGULA PENTRU ADOLESCENȚI (brief) + seo/creatina/legal_creatina.md rândul 198 („pentru adolescenți, de la 16 ani” = interzis; eticheta
//   spune nu sub 18 ani): răspunsul articolului este NU, citat de pe etichetă. Niciun verdict de siguranță, nicio doză pentru minori.
//   Caseta produsului există (structura obligatorie), cu textul atenționării și butonul „Citește eticheta”, nu „Cumpără”.
// CONSECVENȚĂ cu „blocul FAQ creatină la 16 ani”: DE-FACUT spune că blocul e în lot6/COMPLETARI-FAQ-SI-PAGINA-SIBIU.md, dar fișierul
//   (citit întreg azi) NU îl conține. Rămân consecvent cu ce este publicat în creatina-contraindicatii-cine-nu-o-ia:
//   „Se poate lua creatină sub 18 ani? Nu. Eticheta creatinei Creapure® nu o recomandă persoanelor sub 18 ani, iar cea a creatinei
//   monohidrat nu o recomandă copiilor.” și rândul din tabel „Sub 18 ani … Nu o iei.”
// DUBLURĂ PARȚIALĂ, de decis de sesiunea principală: JURNAL (7.12) a lăsat „creatină la 16 ani” nescris, cu întrebarea de adăugat în
//   FAQ-ul articolului de contraindicații după 26.12 (articol în măsurare). Articolul de față ia unghiul îngust (etichetă + studii la
//   adolescenți + poziția pediatrilor), pe care articolul de contraindicații nu îl are.
// Fapte de produs (Admin API + pagina publică, 10.12.2026):
//   creatina-creapure (ACTIVE, stoc 134): „supliment alimentar pentru adulți, sub formă de pulbere”; „Pentru: adulții care fac
//     antrenamente de mare intensitate”; atenționare: „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină
//     și alăptare”; doza zilnică recomandată 3–5 g; mențiunea: „Creatina crește performanța fizică în eforturi succesive din timpul
//     exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține în condițiile unui consum zilnic de 3 g de
//     creatină. Mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate.”
//   creatina-monohidrat-micronized-300g-fara-aroma (ACTIVE, stoc 183): „supliment alimentar pentru adulți, sub formă de pulbere ce
//     conține 100% creatină monohidrată”; atenționare: „Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare!”
// Studii verificate azi, 10.12.2026 (esummary + efetch, rezumat citit):
//   33670822 (Jagim și Kerksick 2021: date limitate la adolescenți; studiile existente raportează în general îmbunătățiri și niciun
//     eveniment advers; se știe mai puțin decât la adulți; autorii au fost plătiți de sponsorul numărului special, un producător de creatină),
//   30547033 (Jagim 2018: cercetarea la adolescenți este „extrem de limitată”, mai ales la siguranță și eficiență),
//   11483809 (Metzl 2001: 1.103 sportivi de 10–18 ani; 5,6% luau creatină; 44% dintre cei din clasa a XII-a; „până când siguranța poate
//     fi stabilită la adolescenți, folosirea trebuie descurajată”),
//   27354458 (LaBotz și Griesemer 2016, raportul Academiei Americane de Pediatrie: la majoritatea sportivilor tineri, aceste substanțe nu
//     aduc câștiguri semnificative peste cele date de pubertate, alimentație și antrenament; îngrijorări: contaminarea produselor).
//   Din biblioteca SURSE-PUBMED.md: 17430086 (Brosnan 2007: organismul sintetizează creatină și o primește din dietă; vegetarienii aproape
//     deloc din dietă), 28615996 (Kreider 2017: la adulți sănătoși, bine tolerată).
// NEVERIFICAT, lăsat pe dinafară: orice legătură între creatină și creșterea în înălțime sau cartilajele de creștere (fără sursă citită);
//   gramele de creatină din carne și pește; atenționările de pe alte produse cu creatină (Ready To Go, Cluster Bomb) – nu sunt folosite aici.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Creatină la 16 ani: nu este recomandată. Eticheta Creatinei Creapure® spune că produsul „nu se recomandă persoanelor cu vârsta sub 18 ani”.',
  'Mențiunea de sănătate autorizată în UE pentru creatină se referă la adulții care fac exerciții de mare intensitate, la un consum zilnic de 3 g.',
  `Studiile pe adolescenți sunt puține (${pubmed('30547033', 'Jagim și colab., 2018')}); pediatrii americani au recomandat ca folosirea să fie descurajată până când siguranța este stabilită.`,
  'Până la 18 ani contează mesele, antrenamentul și somnul. Dacă iei deja creatină, spune-le părinților și întrebați medicul.',
]);

const BODY = `<p><strong>La 16 ani, creatina nu este recomandată: eticheta Creatinei Creapure® spune că produsul nu se recomandă persoanelor cu vârsta sub 18 ani, iar mențiunea de sănătate autorizată în UE pentru creatină se referă la adulți. Studiile pe adolescenți sunt puține. Până la 18 ani, rămâi la mese regulate, antrenament și somn.</strong> Sursa: ${pubmed('30547033', 'Jagim și colab., 2018')}.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde creatină. Tocmai de aceea spunem limpede ce scrie pe eticheta noastră: produsul este pentru adulți. Atenționările sunt citate exact de pe paginile produselor; aceleași rânduri le poți căuta pe orice tub de creatină.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Pot lua creatină la 16 ani? Ce scrie pe etichetă</a></li>
  <li><a href="#mentiune">Ce spune mențiunea autorizată în UE</a></li>
  <li><a href="#studii">Ce arată studiile la adolescenți</a></li>
  <li><a href="#pediatri">Ce spun pediatrii</a></li>
  <li><a href="#pana-la-18">Ce faci până la 18 ani</a></li>
  <li><a href="#parinti">Pentru părinți</a></li>
  <li><a href="#dupa-18">După 18 ani</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Pot lua creatină la 16 ani? Ce scrie pe etichetă</h2>
<p>Nu, dacă urmezi eticheta: creatina noastră este un supliment alimentar pentru adulți și nu se recomandă sub 18 ani. Tabelul arată formularea exactă de pe fiecare produs.</p>
${table(['Produs', 'Denumirea de pe etichetă', 'Atenționarea despre vârstă'], [
  ['Creatină Creapure® monohidrată', '„supliment alimentar pentru adulți, sub formă de pulbere”', '„nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”'],
  ['Creatină monohidrată micronizată, 300 g', '„supliment alimentar pentru adulți, sub formă de pulbere ce conține 100% creatină monohidrată”', '„Nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare!”'],
])}
<p>Una dintre etichete spune „sub 18 ani”, cealaltă spune „copiilor”, fără o vârstă în ani. Noi le citim la fel: până la 18 ani, nu o iei. Același răspuns îl dăm și în articolul <a href="/blogs/news/creatina-contraindicatii-cine-nu-o-ia">creatina: contraindicații și cine nu o ia</a>.</p>
<p>Fiind supliment alimentar, nu medicament, creatina nu are prospect. Regula este cea de pe tub.</p>

${productBox(P, 'Supliment alimentar pentru adulți. Atenționare de pe etichetă: „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”.', 'Citește eticheta')}

<h2 id="mentiune">Ce spune mențiunea autorizată în UE</h2>
<p>Mențiunea de sănătate autorizată în UE pentru creatină este scrisă pentru adulți, nu pentru adolescenți. Textul din ${REG}, așa cum apare și pe pagina produsului: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate.”</p>
<p>Condițiile fac parte din mențiune: efectul benefic se obține în condițiile unui consum zilnic de 3 g de creatină, iar mențiunea se referă la adulții care efectuează exerciții fizice de mare intensitate. Cu alte cuvinte, nimeni nu are voie să promită acest efect unui tânăr de 16 ani.</p>

<h2 id="studii">Ce arată studiile la adolescenți</h2>
<p>Studiile despre creatină la adolescenți sunt puține, iar asta este chiar concluzia recenziilor care le-au adunat. La adulții sănătoși, creatina monohidrată este printre cele mai cercetate suplimente și a fost bine tolerată (${pubmed('28615996', 'Kreider și colab., 2017')}). La minori, tabloul este mult mai sărac.</p>
<ul>
  <li>O recenzie din 2018 despre siguranța creatinei la adolescenți activi notează că cercetarea pe această vârstă este „extrem de limitată”, mai ales când e vorba de siguranță și eficiență (${pubmed('30547033', 'Jagim și colab., 2018')}).</li>
  <li>O recenzie din 2021 scrie că studiile existente pe adolescenți sportivi raportează în general îmbunătățiri și niciun eveniment advers, dar că se știe mai puțin decât la adulți (${pubmed('33670822', 'Jagim și Kerksick, 2021')}).</li>
</ul>
<p>Limita celei de-a doua recenzii (${pubmed('33670822', 'Jagim și Kerksick, 2021')}), declarată de autori: au fost plătiți pentru articol de sponsorul numărului special al revistei, un producător de creatină. „Niciun eveniment advers raportat” în câteva studii mici și scurte nu înseamnă că siguranța pe termen lung a fost dovedită la minori.</p>

<h2 id="pediatri">Ce spun pediatrii</h2>
<p>Pediatrii au recomandat ca folosirea creatinei de către adolescenți să fie descurajată până când siguranța ei este stabilită la această vârstă. Recomandarea încheie un studiu american pe 1.103 sportivi de 10–18 ani (${pubmed('11483809', 'Metzl și colab., 2001')}).</p>
<p>În acel studiu (${pubmed('11483809', 'Metzl și colab., 2001')}), 5,6% dintre elevi au spus că iau creatină, iar în clasa a XII-a procentul ajungea la 44%. Motivele cele mai dese: rezultate mai bune în sport și un aspect mai bun. Studiul este vechi și făcut într-o singură zonă din SUA, dar arată că subiectul nu e nou.</p>
<p>Un raport din 2016 al Academiei Americane de Pediatrie adaugă două idei (${pubmed('27354458', 'LaBotz și Griesemer, 2016')}):</p>
<ul>
  <li>Maturizarea fizică din adolescență aduce, singură, creșteri mari de forță. La majoritatea sportivilor tineri, substanțele pentru performanță nu aduc câștiguri semnificative peste cele date de pubertate, de o alimentație potrivită și de antrenament.</li>
  <li>Printre îngrijorări se află contaminarea frecventă a suplimentelor și felul în care ele schimbă ce înseamnă sportul pentru un tânăr.</li>
</ul>

<h2 id="pana-la-18">Ce faci până la 18 ani</h2>
<p>Până la 18 ani, progresul vine din antrenament bine făcut, mese regulate și somn, nu din creatină. Organismul își produce singur creatină și mai primește din alimentație, mai ales din carne și pește (${pubmed('17430086', 'Brosnan și Brosnan, 2007')}).</p>
<ul>
  <li><strong>Antrenament:</strong> învață tehnica cu un antrenor și crește greutățile treptat.</li>
  <li><strong>Mâncare:</strong> proteine și carbohidrați la fiecare masă, plus apă.</li>
  <li><strong>Somn:</strong> ore regulate de culcare, mai ales în zilele de antrenament.</li>
</ul>
<p>Dacă vrei să înțelegi ce este creatina și cum lucrează în mușchi, citește <a href="/blogs/news/ce-este-creatina">ce este creatina</a>. Să știi cum funcționează nu înseamnă că trebuie să o iei acum.</p>

<h2 id="parinti">Pentru părinți</h2>
<p>Dacă adolescentul vă cere creatină sau o ia deja, începeți cu eticheta și cu o discuție calmă, apoi mergeți la medic.</p>
<ul>
  <li><strong>Citiți împreună atenționarea.</strong> Căutați „adulți”, „sub 18 ani”, „copiilor”.</li>
  <li><strong>Verificați și celelalte produse.</strong> Unele pudre pentru antrenament au creatină în lista de ingrediente.</li>
  <li><strong>Întrebați medicul.</strong> Medicul de familie sau un medic de medicină sportivă poate judeca situația unui sportiv de performanță. Noi nu dăm doze pentru minori.</li>
</ul>
<p>Ce scrie despre vârstă pe proteine, pre-workout și alte produse este în articolul <a href="/blogs/news/suplimente-pentru-adolescenti-sportivi">suplimente pentru adolescenți sportivi</a>.</p>

<h2 id="dupa-18">După 18 ani</h2>
<p>După 18 ani, creatina se ia după eticheta produsului: la <a href="/products/creatina-creapure">Creatina Creapure®</a>, doza zilnică recomandată este de 3–5 g, cu suficiente lichide pe parcursul zilei. Dacă ai o afecțiune sau iei un tratament, întrebi medicul înainte. Toate formatele sunt în colecția <a href="/collections/creatina">Creatină</a>.</p>

${productBox(P, 'Un singur ingredient: creatină monohidrată micronizată (Creapure®). Pentru adulții care fac antrenamente de mare intensitate; nu se recomandă persoanelor cu vârsta sub 18 ani.', 'Vezi eticheta produsului')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Creatină la 16 ani: este recomandată?</h3>
<p>Nu. Eticheta Creatinei Creapure® spune că produsul nu se recomandă persoanelor cu vârsta sub 18 ani, iar cea a creatinei monohidrate micronizate spune că nu se recomandă copiilor. Mențiunea autorizată în UE se referă la adulți.</p>
<h3>Pot lua creatină la 16 ani?</h3>
<p>Dacă urmezi eticheta, nu: creatina este un supliment alimentar pentru adulți. La 16 ani, orice excepție o hotărăsc părinții împreună cu medicul, nu vânzătorul și nu colegii de sală.</p>
<h3>Este sigur să iei creatină la 16 ani?</h3>
<p>Nu putem da un verdict de siguranță pentru minori. Studiile pe adolescenți sunt puține și scurte (${pubmed('30547033', 'Jagim și colab., 2018')}), iar pediatrii americani au recomandat ca folosirea să fie descurajată până când siguranța este stabilită. Eticheta noastră nu recomandă produsul sub 18 ani.</p>
<h3>De la ce vârstă se poate lua creatină?</h3>
<p>De la 18 ani, conform etichetei Creatinei Creapure®. Doza zilnică recomandată pentru adulți este de 3–5 g.</p>
<h3>Ce fac dacă am luat deja creatină la 16 ani?</h3>
<p>Oprește-te și spune-le părinților ce ai luat și cât. Dacă ai o afecțiune, iei un tratament sau ai observat ceva neobișnuit, mergeți la medic cu tubul, ca să vadă eticheta.</p>`;

const SOURCES = sources([
  src('Jagim AR, Kerksick CM. Creatine Supplementation in Children and Adolescents. Nutrients. 2021;13(2):664.', '33670822', '10.3390/nu13020664'),
  src('Jagim AR și colab. Safety of Creatine Supplementation in Active Adolescents and Youth: A Brief Review. Front Nutr. 2018;5:115.', '30547033', '10.3389/fnut.2018.00115'),
  src('Metzl JD și colab. Creatine use among young athletes. Pediatrics. 2001;108(2):421-5.', '11483809', '10.1542/peds.108.2.421'),
  src('LaBotz M, Griesemer BA; Council on Sports Medicine and Fitness. Use of Performance-Enhancing Substances. Pediatrics. 2016;138(1):e20161300.', '27354458', '10.1542/peds.2016-1300'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  src('Brosnan JT, Brosnan ME. Creatine: endogenous metabolite, dietary, and therapeutic supplement. Annu Rev Nutr. 2007;27:241-61.', '17430086', '10.1146/annurev.nutr.27.061406.093621'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'creatina-contraindicatii-cine-nu-o-ia', title: 'Creatina: contraindicații și cine nu ar trebui să o ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-creatina-contraindicatii-cine-nu-o-ia.jpg?v=1792667467', summary: 'Cine nu o ia și când întrebi medicul.' },
  { handle: 'ce-este-creatina', title: 'Ce este creatina: la ce ajută, beneficii, doză și mituri', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-ce-este-creatina.jpg?v=1794568247', summary: 'Ce este, de unde vine și ce spune mențiunea autorizată în UE.' },
]);

const META = {
  handle: 'creatina-la-16-ani',
  title: 'Creatină la 16 ani: ce scrie pe etichetă și ce arată studiile',
  seoTitle: 'Creatină la 16 ani: se poate lua? Ce spune eticheta',
  seoDesc: 'Creatină la 16 ani: eticheta nu o recomandă sub 18 ani, mențiunea UE se referă la adulți, iar studiile pe adolescenți sunt puține. Ce faci până atunci.',
  summary: 'La 16 ani, creatina nu este recomandată: eticheta Creatinei Creapure® spune că produsul nu se recomandă persoanelor cu vârsta sub 18 ani, iar mențiunea de sănătate autorizată în UE se referă la adulți. Studiile pe adolescenți sunt puține; până la 18 ani contează mesele, antrenamentul și somnul.',
  keyword: 'creatină la 16 ani',
  tags: ['Creatină', 'hub:creatina', 'intent:public-tinta:creatina-la-16-ani'],
  imageAlt: '',
  intrebariRadar: ['creatină la 16 ani', 'pot lua creatină la 16 ani', 'Este sigur să iei creatină la 16 ani?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'masă musculară', 'masa musculară', 'înălțime', 'cumpără', 'este sigură', 'e sigură', 'fără riscuri', 'fără efecte'], ['garantat', 'cel mai bun', 'este sigur ']);
