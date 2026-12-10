// Lotul 7, extinderea din 10.12.2026, nr. 27: articol NOU „colagen contraindicații” · „colagen lichid contraindicații” · „colagen când alăptezi”.
// Anti-dublare (verificat 10.12.2026, articles title:colagen*): colagen-hidrolizat-lichid-ce-este-cum-se-ia (publicat 28.11) are doar o secțiune
//   scurtă „Cine nu ar trebui să îl ia” (3 puncte) și explică ce este / cum alegi / cum se ia; vitamina-c-colagenul-rolul-piele-articulatii
//   (publicat 2.12) e despre vitamina C. Aici: DOAR atenționările de pe etichetă, alergii (sursa bovină, plantele), sarcină/alăptare, tratamente.
//   Articolele 24–26 și 13 din lotul 7 (în paralel) nu sunt publicate → nu sunt legate. Handle-ul nu există (articles handle:… gol, URL 404).
// Fapte de produs (Admin API, doar citire, 10.12.2026): complete-collagen ACTIVE, totalInventory 13; 15 ml/zi = 6 g colagen hidrolizat bovin
//   (peptide Peptan, 40%); extracte apoase din 8 plante (salcie, soc, mentă, urzică, ienupăr, cătină, măceș, hibiscus), aloe, vitamina C
//   (cantitate nedeclarată), acid citric, sorbat de potasiu, benzoat de sodiu, stevie; „de preferat pe stomacul gol”;
//   Contraindicații (custom.detalii_produs): „nu este recomandat persoanelor alergice la oricare dintre ingrediente; femeile însărcinate sau
//   care alăptează cer sfatul unui specialist înainte de utilizare”; „destinat adulților”; mențiunile standard de supliment alimentar.
// Mențiuni de sănătate: colagenul NU are; nu se folosește niciuna în acest articol (vitamina C din produs nu are cantitate declarată).
// Studii verificate azi, 10.12.2026 (efetch rezumat): 22480538 (Mullins 2012, alergie la carne roșie și gelatină), 25997859 (Shara și Stohs 2015,
//   scoarța de salcie și persoanele sensibile la salicilați); din bibliotecă, recitite azi: 31096622 (Paul 2019), 34491424 (Khatri 2021),
//   33742704 (de Miranda 2021).
// Poză propusă: sedinta-foto-sala-complete-collagen-1.jpg (Ana Savici, sală; -2 e deja poza articolului din 28.11).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, productBox, table, shortBox, sources, src, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const P = { handle: 'complete-collagen', title: 'Colagen hidrolizat lichid Complete Collagen – 500 ml', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECOMPLETECOLLAGEN_500ml_front.jpg?v=1794828862' };

const SHORT = shortBox([
  'Colagenul este un supliment alimentar, nu un medicament: nu are prospect, iar contraindicațiile sunt atenționările de pe eticheta fiecărui produs.',
  'Pe eticheta Complete Collagen: nu este recomandat persoanelor alergice la oricare dintre ingrediente; femeile însărcinate sau care alăptează cer sfatul unui specialist înainte.',
  'La un colagen lichid citești toată lista de ingrediente, nu doar colagenul: sursa (bovină, marină), plantele, conservanții și îndulcitorul.',
  'Dacă ai o afecțiune, iei un tratament sau medicul ți-a limitat proteinele, întrebi medicul sau farmacistul înainte.',
]);

const BODY = `<p><strong>Colagenul hidrolizat nu are un prospect cu contraindicații, pentru că este supliment alimentar; contraindicațiile sunt atenționările de pe eticheta produsului. La Complete Collagen, eticheta spune că nu este recomandat persoanelor alergice la oricare dintre ingrediente, iar femeile însărcinate sau care alăptează cer sfatul unui specialist înainte de utilizare.</strong> Restul ține de lista de ingrediente și de situația ta: alergii, tratamente, afecțiuni.</p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplul folosește colagenul nostru lichid, pentru că îi cunoaștem eticheta rând cu rând; aceleași verificări le poți face pe orice colagen.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#pe-eticheta">Colagen: contraindicații de pe etichetă</a></li>
  <li><a href="#alergii">Alergii: sursa colagenului și plantele din formulă</a></li>
  <li><a href="#alaptare">Colagen în sarcină și când alăptezi</a></li>
  <li><a href="#tratamente">Tratamente, afecțiuni și minori</a></li>
  <li><a href="#ce-nu-stim">Ce nu au urmărit studiile</a></li>
  <li><a href="#cum-il-iei">Cum îl iei ca să rămâi în ce scrie pe etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="pe-eticheta">Colagen: contraindicații de pe etichetă</h2>
<p>Contraindicațiile unui colagen sunt cele tipărite pe eticheta lui, iar ele diferă de la un produs la altul, pentru că diferă ingredientele. Mai jos sunt atenționările de pe <a href="/products/complete-collagen">Complete Collagen</a>, cuvânt cu cuvânt, și ce înseamnă fiecare.</p>
${table(['Ce scrie pe etichetă', 'Ce faci tu'], [
  ['„Nu este recomandat persoanelor alergice la oricare dintre ingrediente”', 'citești toată lista de ingrediente, inclusiv plantele și conservanții'],
  ['„Femeile însărcinate sau care alăptează cer sfatul unui specialist înainte de utilizare”', 'întrebi medicul înainte, nu după prima doză'],
  ['„A nu se depăși doza zilnică recomandată”', 'rămâi la 15 ml pe zi'],
  ['„A nu se lăsa la îndemâna și la vederea copiilor mici”', 'ții sticla închisă, sus'],
  ['„Consultați medicul înainte de utilizare în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos”', 'spui medicului sau farmacistului ce conține produsul'],
  ['„Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată și un stil de viață sănătos”', 'colagenul se adaugă la mâncare, nu ține locul ei'],
])}
<p>Produsul este destinat adulților. Ce este colagenul hidrolizat și cum îl alegi am explicat separat, în ghidul <a href="/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia">colagen hidrolizat lichid: ce este și cum se ia</a>; aici rămânem la cine nu ar trebui să îl ia.</p>

${productBox(P, 'Colagen hidrolizat lichid din gama Prime Health: 6 g de peptide din colagen bovin în doza zilnică de 15 ml. Lista completă de ingrediente și atenționările sunt pe pagina produsului.', 'Vezi Complete Collagen')}

<h2 id="alergii">Alergii: sursa colagenului și plantele din formulă</h2>
<p>Prima contraindicație a oricărui colagen este alergia la unul dintre ingrediente, iar la un colagen lichid lista e mai lungă decât pare. Verifici trei lucruri: sursa colagenului, extractele din plante și aditivii.</p>
<ul>
  <li><strong>Sursa colagenului.</strong> Complete Collagen conține peptide din colagen bovin. Alte produse folosesc colagen marin (din pește) sau porcin; noi nu vindem colagen marin. Dacă ai alergie la pește, la un colagen marin citești eticheta cu atenție.</li>
  <li><strong>Alergia la carne roșie.</strong> Într-o evaluare pe 1.335 de adulți testați pentru alergii, 30 din cei 40 de pacienți cu alergie la carne roșie au avut test pozitiv și la gelatină, iar 12 dintre ei erau alergici clinic și la gelatină (${pubmed('22480538', 'Mullins și colab., 2012')}). Studiul a testat gelatină, nu colagen hidrolizat băut, dar amândouă vin din aceeași materie primă. Dacă ai alergie la carne roșie sau la gelatină, întreabă alergologul înainte de orice colagen bovin.</li>
  <li><strong>Plantele.</strong> Formula are extracte apoase din scoarță de salcie, flori de soc, frunze de mentă și de urzică, fructe de ienupăr, cătină și măceș, flori de hibiscus, plus extract de aloe. Eticheta nu declară cantitatea fiecărui extract. O recenzie despre scoarța de salcie notează că principalul motiv de prudență sunt reacțiile alergice la persoanele sensibile la salicilați (${pubmed('25997859', 'Shara și Stohs, 2015')}). Dacă știi că ești alergic la aspirină sau la una dintre aceste plante, produsul nu e pentru tine.</li>
  <li><strong>Aditivii.</strong> Acid citric, conservanții sorbat de potasiu și benzoat de sodiu, îndulcitor din extract de stevie și vitamina C (acid L-ascorbic).</li>
</ul>

<h2 id="alaptare">Colagen în sarcină și când alăptezi</h2>
<p>Când alăptezi sau ești însărcinată, eticheta Complete Collagen cere sfatul unui specialist înainte de utilizare; nu îl începi din proprie inițiativă. Motivul nu este colagenul în sine, care e o proteină ca cele din carne, ci faptul că produsul are și extracte din plante, în cantități pe care eticheta nu le declară.</p>
<p>Ce duci la medic sau la farmacist: lista completă de ingrediente de pe pagina produsului și doza zilnică de 15 ml. Aceeași regulă se aplică oricărui colagen lichid cu plante, vitamine sau arome adăugate. Nu putem spune noi dacă îl poți lua; asta o decide medicul care te cunoaște.</p>

<h2 id="tratamente">Tratamente, afecțiuni și minori</h2>
<p>Dacă iei un tratament sau ai o afecțiune, întrebi medicul sau farmacistul înainte de colagen, cum scrie și pe etichetă. Câteva situații în care merită să pui întrebarea direct:</p>
<ul>
  <li><strong>Tratament medicamentos zilnic,</strong> mai ales anticoagulante sau medicamente pe care le iei pe stomacul gol, cum se ia și colagenul nostru. Spui ce plante conține produsul.</li>
  <li><strong>O intervenție chirurgicală programată:</strong> spui medicului ce suplimente iei.</li>
  <li><strong>Proteine limitate de medic.</strong> Cele 6 g de colagen din doză se adună la proteinele zilei.</li>
  <li><strong>Minori.</strong> Produsul este destinat adulților.</li>
  <li><strong>Alimentație fără ingrediente de origine animală.</strong> Colagenul este bovin, deci nu ți se potrivește.</li>
</ul>
<p>Un colagen nu este un tratament. Dacă ai dureri sau o problemă de piele care te îngrijorează, mergi la medic.</p>

<h2 id="ce-nu-stim">Ce nu au urmărit studiile</h2>
<p>Studiile despre colagen s-au făcut mai ales pe adulți sănătoși, deci nu spun mare lucru despre sarcină, alăptare sau persoane cu afecțiuni. O recenzie sistematică a 15 studii randomizate a inclus 12 studii pe sportivi amatori, două pe vârstnici și unul pe femei neantrenate, înainte de menopauză (${pubmed('34491424', 'Khatri și colab., 2021')}). O meta-analiză cu 19 studii și 1.125 de participanți de 20–70 de ani, 95% femei, a urmărit pielea, nu siguranța la grupuri speciale (${pubmed('33742704', 'de Miranda și colab., 2021')}). În UE, colagenul nu are nicio mențiune de sănătate autorizată, așa că nu promitem niciun efect.</p>
<p>O limită care nu e contraindicație, dar trebuie știută: colagenului îi lipsește triptofanul, deci este o proteină incompletă (${pubmed('31096622', 'Paul și colab., 2019')}). Nu îl folosi în locul unei mese sau al proteinei din zer; despre necesar citește <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="cum-il-iei">Cum îl iei ca să rămâi în ce scrie pe etichetă</h2>
<p>Complete Collagen se ia câte 15 ml pe zi, simplu sau diluat într-un pahar de apă, de preferat pe stomacul gol, fără să depășești doza. Sticla de 500 ml ajunge aproximativ 33 de zile.</p>
<ul>
  <li>Nu dubla doza dacă ai sărit o zi.</li>
  <li>Dacă apare ceva neobișnuit după ce îl începi (mâncărimi, erupție, stomac deranjat), îl oprești și vorbești cu medicul.</li>
  <li>Dacă iei și alte suplimente cu aceleași plante sau cu vitamina C, spune-i farmacistului tot ce iei.</li>
</ul>
<p>Toate produsele Prime Supplements sunt fabricate în UE, într-o unitate certificată ISO 22000 (include HACCP). Despre vitamina C și colagen am scris în <a href="/blogs/news/vitamina-c-colagenul-rolul-piele-articulatii">vitamina C și colagenul: ce spune UE</a>.</p>

${productBox(P, 'Sticlă de 500 ml, 15 ml pe zi, cu 6 g de colagen hidrolizat bovin pe doză. Citește lista de ingrediente înainte de comandă dacă ai alergii.', 'Comandă Complete Collagen')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce contraindicații are colagenul?</h3>
<p>Cele de pe eticheta produsului pe care îl iei, pentru că un supliment nu are prospect. De regulă: alergia la unul dintre ingrediente și sfatul medicului în sarcină, alăptare, afecțiuni sau tratament medicamentos.</p>
<h3>Ce contraindicații are colagenul lichid?</h3>
<p>Aceleași ca la orice colagen, plus cele care vin din restul formulei: plante, conservanți, îndulcitori. La Complete Collagen, eticheta spune că nu este recomandat persoanelor alergice la oricare dintre ingrediente și că femeile însărcinate sau care alăptează cer sfatul unui specialist.</p>
<h3>Pot lua colagen când alăptez?</h3>
<p>Doar după ce întrebi medicul. Eticheta Complete Collagen cere sfatul unui specialist înainte de utilizare în sarcină și alăptare, iar produsul conține și extracte din plante.</p>
<h3>Cine nu are voie să ia colagen?</h3>
<p>Persoanele alergice la un ingredient din produs. Cine este însărcinată, alăptează, are o afecțiune sau ia medicamente întreabă întâi medicul. Colagenul bovin nu se potrivește nici celor care evită ingredientele de origine animală.</p>
<h3>Colagenul are efecte secundare?</h3>
<p>Eticheta nu enumeră efecte secundare, ci atenționări. Dacă observi ceva neobișnuit după ce îl începi, îl oprești și vorbești cu medicul; nu depăși 15 ml pe zi.</p>
<h3>Pot lua colagen bovin dacă sunt alergic la carne de vită?</h3>
<p>Întreabă alergologul înainte. Într-un studiu, majoritatea pacienților cu alergie la carne roșie au avut test pozitiv și la gelatină (${pubmed('22480538', 'Mullins și colab., 2012')}).</p>

<p>Alte produse din aceeași gamă găsești în colecția <a href="/collections/prime-health">Prime Health</a>.</p>`;

const SOURCES = sources([
  src('Mullins RJ, James H, Platts-Mills TA, Commins S. Relationship between red meat allergy and sensitization to gelatin and galactose-α-1,3-galactose. J Allergy Clin Immunol. 2012;129(5):1334-1342.e1.', '22480538', '10.1016/j.jaci.2012.02.038'),
  src('Shara M, Stohs SJ. Efficacy and Safety of White Willow Bark (Salix alba) Extracts. Phytother Res. 2015;29(8):1112-6.', '25997859', '10.1002/ptr.5377'),
  src('Khatri M și colab. The effects of collagen peptide supplementation on body composition, collagen synthesis, and recovery from joint injury and exercise: a systematic review. Amino Acids. 2021;53(10):1493-1506.', '34491424', '10.1007/s00726-021-03072-x'),
  src('de Miranda RB, Weimer P, Rossi RC. Effects of hydrolyzed collagen supplementation on skin aging: a systematic review and meta-analysis. Int J Dermatol. 2021;60(12):1449-1461.', '33742704', '10.1111/ijd.15518'),
  src('Paul C, Leser S, Oesser S. Significant Amounts of Functional Collagen Peptides Can Be Incorporated in the Diet While Maintaining Indispensable Amino Acid Balance. Nutrients. 2019;11(5):1079.', '31096622', '10.3390/nu11051079'),
]);

const RELATED = related([
  { handle: 'colagen-hidrolizat-lichid-ce-este-cum-se-ia', title: 'Colagen hidrolizat lichid: ce este, cum îl alegi și cum se ia', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/sedinta-foto-sala-complete-collagen-2.jpg?v=1795895521', summary: 'Ce este colagenul hidrolizat, ce citești pe etichetă și cum iei cei 15 ml.' },
  { handle: 'vitamina-c-colagenul-rolul-piele-articulatii', title: 'Vitamina C și colagenul: ce spune UE și ce arată studiile', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-vitamina-c-colagenul-rolul-piele-articulatii-din-sedinta-foto-plaja-capsule-nac-vitamina-c-water-out-2.jpg?v=1796101418', summary: 'Singura mențiune autorizată care pomenește colagenul aparține vitaminei C.' },
]);

const META = {
  handle: 'colagen-contraindicatii-cine-nu-il-ia',
  title: 'Colagen: contraindicații și cine nu ar trebui să îl ia',
  seoTitle: 'Colagen contraindicații: cine nu ar trebui să îl ia',
  seoDesc: 'Colagen contraindicații: ce scrie pe eticheta unui colagen lichid, alergii la sursa bovină și la plante, sarcină, alăptare și când întrebi medicul.',
  summary: 'Colagenul este supliment alimentar, deci contraindicațiile sunt atenționările de pe etichetă: la Complete Collagen, nu este recomandat persoanelor alergice la oricare dintre ingrediente, iar femeile însărcinate sau care alăptează cer sfatul unui specialist. Cu afecțiuni sau tratament, întrebi medicul înainte.',
  keyword: 'colagen contraindicații',
  tags: ['Colagen', 'hub:prime-health', 'intent:contraindicatii:colagen'],
  imageAlt: '',
  intrebariRadar: ['Ce contraindicații are colagenul?', 'Ce contraindicații are colagenul lichid?', 'Pot lua colagen când alăptez?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['întinerește', 'riduri', 'reface', 'cel mai bun', 'antiinflam', 'ajută la'], [' ten ', 'piele', 'riduri', 'articula']);
