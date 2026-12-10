// Lotul 7 (10.12.2026), extinderea a doua, nr. 69: articol NOU. Căutare Google: „suplimente pentru pomparea musculară”.
// Handle verificat azi în Admin API: nu există.
// Anti-dublură (citite azi): glicerol-culturism-pompare-musculara (publicat 28.05.2025: doar glicerolul / Glycerol Max Pump), pre-workout-ce-contine-cum-alegi
//   (lot 5, programat 13.12: ingredientele unui pre-workout în general), ce-este-un-pre-workout-fara-cofeina, pre-workout-lichid-fiole-cand-are-sens.
//   Niciunul nu răspunde la „suplimente pentru pompare” ca listă de ingrediente comparate. Unghi: ingredientele vândute „pentru pompare” (citrulină,
//   arginină, sfeclă roșie, glicerol), ce scrie pe etichetele noastre și ce au măsurat studiile, cu limite. Fără promisiuni.
// Fapte de produs (Admin API, doar citire, 10.12.2026; toate ACTIVE, cu stoc):
//   nitrox-no-stim (660 g, 30 porții de 22 g; stoc 80): L-citrulină 3753 mg, L-arginină alfa-ketoglutarat 2000 mg, pulbere de suc din sfeclă roșie 1500 mg,
//     glicerol monostearat 770 mg, creatină monohidrată 2200 mg, beta-alanină 1000 mg; cafeina și sinefrina nu apar în listă; 300–400 ml apă;
//     conține citicolină, nu este destinat copiilor; nu sub 18 ani, sarcină, alăptare.
//   nitrox (Nitrox 3D, 500 g, 25 porții de 20 g; stoc 156): L-citrulină 6000 mg („ca atare, nu citrulină malat”), L-arginină AKG 4420 mg, cafeină 200 mg;
//     cu 20–30 min înainte; prima dată 10 g; nu sub 18 ani, sarcină, alăptare, sensibili la cafeină.
//   energy-pump (fiolă 25 ml; stoc 368): DL-malat de L-citrulină 4000 mg, L-arginină AKG 2:1 4000 mg, beta-alanină 3000 mg, cafeină 100 mg;
//     cu cel puțin 30 min înainte; cel mult două fiole pe zi.
//   cluster-bomb-1000g (stoc 145): L-citrulină 2400 mg și 19,9 g carbohidrați la 30 g; pe parcursul antrenamentului.
//   glycerol-max-pump-500g-125-serv (stoc 60): un singur ingredient, monostearat de glicerol, 4000 mg per porție de 4 g, 125 de porții; o porție pe zi,
//     cu 30 de minute înainte de antrenament; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare.
// Mențiuni: în Reg. 432/2012 (text RO citit azi de pe publications.europa.eu/resource/celex/32012R0432) NU apar citrulina, arginina, glicerolul, cafeina.
//   Singura mențiune citată: creatina (3 g/zi), doar ca să arăt că nu ține de pompare.
// PMID-uri verificate azi (esummary + rezumat): 31904714 (Hirono 2022), 31977835 (Gonzalez și Trexler 2020), 31456449 (Trexler 2020),
//   30895562 (Trexler 2019), 22260513 (Bescós 2012), 20092365 (van Rosendal 2010).
// Căutare PubMed făcută azi: „glycerol monostearate exercise” → 0 rezultate (esearch).
// Calcul: glicerolul reprezintă aproximativ un sfert din masa monostearatului de glicerol (92,09 / 358,56 g/mol).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const NOSTIM = { handle: 'nitrox-no-stim', title: 'Pre-workout fără stimulente Nitrox No-Stim, 660 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALLMERCH325.jpg?v=1794829000' };
const GLY = { handle: 'glycerol-max-pump-500g-125-serv', title: 'Glycerol Max Pump – monostearat de glicerol, 500 g', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH.png?v=1794828955' };

const SHORT = shortBox([
  'Pomparea este umflarea trecătoare a mușchiului după serii; o produce antrenamentul, nu un supliment.',
  'Ingredientele vândute „pentru pompare” sunt citrulina, arginina, sfecla roșie (nitrați) și glicerolul.',
  `Niciunul nu are o mențiune de sănătate autorizată în UE, iar studiile despre fluxul de sânge sunt puține și contradictorii (${pubmed('31977835', 'Gonzalez și Trexler, 2020')}).`,
  'Pe etichetă te uiți la gramele declarate pe porție și la cafeină, nu la numele produsului.',
]);

const BODY = `<p><strong>Cele mai multe suplimente pentru pomparea musculară conțin citrulină, arginină, extract de sfeclă roșie sau glicerol. Niciunul dintre aceste ingrediente nu are o mențiune de sănătate autorizată în UE, iar dovezile pentru un flux de sânge mai mare în mușchi sunt puține și contradictorii. Pomparea o produce în primul rând antrenamentul; pe etichetă verifici gramele pe porție și cafeina.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile pre-workout-uri. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#ce-este">Ce este pomparea musculară</a></li>
  <li><a href="#ingrediente">Ce conțin suplimentele pentru pompare</a></li>
  <li><a href="#citrulina">Citrulina: ce au măsurat studiile</a></li>
  <li><a href="#arginina-sfecla">Arginina și sfecla roșie</a></li>
  <li><a href="#glicerol">Glicerolul: ce scrie pe etichetă și ce s-a studiat</a></li>
  <li><a href="#cum-alegi">Cum alegi, după etichetă</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="ce-este">Ce este pomparea musculară</h2>
<p>Pomparea musculară este creșterea trecătoare a volumului unui mușchi imediat după serii, când în el se adună sânge și lichid. Este un efect al seriilor și este trecător.</p>
<p>Într-un studiu pe 22 de bărbați neantrenați, grosimea cvadricepsului, măsurată cu ecograful, a fost cu 8,3% mai mare imediat după primul antrenament de extensii. După 6 săptămâni de antrenament, creșterea de durată a fost de 2,9%, iar cele două valori au fost corelate moderat (${pubmed('31904714', 'Hirono și colab., 2022')}). Limitele: un studiu mic, pe începători, iar o corelație nu arată că pomparea produce creșterea.</p>
${productBox(NOSTIM, 'Pre-workout fără cafeină și fără sinefrină în lista de ingrediente: 3753 mg L-citrulină, 2000 mg L-arginină AKG, 1500 mg pulbere de suc din sfeclă roșie și 770 mg glicerol monostearat pe porția de 22 g. 30 de porții. Nu se recomandă sub 18 ani.', 'Vezi Nitrox No-Stim')}

<h2 id="ingrediente">Ce conțin suplimentele pentru pompare</h2>
<p>Suplimentele pentru pompare se sprijină pe patru ingrediente: citrulina, arginina, nitrații din sfecla roșie și glicerolul. Primele trei sunt legate de producerea oxidului nitric, o moleculă care participă la reglarea vasodilatației și a fluxului de sânge (${pubmed('22260513', 'Bescós și colab., 2012')}); glicerolul are legătură cu reținerea apei.</p>
${table(['Ingredient', 'Ce este', 'Ce arată studiile, pe scurt', 'Unde îl găsești la noi (per porție)'], [
  ['L-citrulină', 'aminoacid neesențial, prezent în pepenele verde', 'crește arginina din sânge; dovezile pentru fluxul de sânge din mușchi sunt puține și contradictorii', 'Nitrox 3D 6000 mg; Nitrox No-Stim 3753 mg; Cluster Bomb 2400 mg'],
  ['L-arginină (AKG)', 'aminoacid, precursorul direct al oxidului nitric', 'rezultate contradictorii, mai slabe la sportivii bine antrenați', 'Nitrox 3D 4420 mg; Energy Pump Shot 4000 mg; Nitrox No-Stim 2000 mg'],
  ['Sfeclă roșie', 'sursă de nitrați', 'depinde de cantitatea de nitrați, care trebuie declarată', 'Nitrox No-Stim 1500 mg pulbere de suc (nitrații nu sunt declarați)'],
  ['Glicerol', 'compus care atrage apa', 'studiat pentru hiperhidratare la sportivii de anduranță, la doze mari', 'Glycerol Max Pump 4000 mg monostearat de glicerol'],
])}
<p>În ${REG} nu există nicio mențiune de sănătate pentru citrulină, arginină sau glicerol.</p>

<h2 id="citrulina">Citrulina: ce au măsurat studiile</h2>
<p>Citrulina este ingredientul „de pompare” cu cele mai multe studii, dar acestea susțin mai degrabă un efect mic asupra numărului de repetări decât o pompare măsurabilă. O recenzie a literaturii arată că suplimentarea crește concentrațiile de citrulină și arginină din sânge, dar că dovezile pentru o îmbunătățire imediată a vasodilatației și a irigării mușchiului sunt „puține și inconsistente” (${pubmed('31977835', 'Gonzalez și Trexler, 2020')}).</p>
<p>Un studiu dublu-orb, încrucișat, pe 27 de bărbați activi, a comparat 8 g de malat de citrulină, suc de sfeclă cu 400 mg de nitrați și placebo. La extensii submaximale de picioare, nici fluxul de sânge, nici aria secțiunii mușchiului, măsurată înainte și după efort, nu au diferit semnificativ între variante (${pubmed('31456449', 'Trexler și colab., 2020')}).</p>
<p>Pe partea de performanță, o meta-analiză a 12 studii (198 de participanți), cu doze de cel puțin 3 g luate cu minimum 30 de minute înainte, a găsit un efect mic, de 0,20, la teste cu multe repetări sau sprinturi scurte (${pubmed('30895562', 'Trexler și colab., 2019')}).</p>
<p>Pe etichetă contează și forma. <a href="/products/nitrox">Nitrox 3D</a> are 6000 mg de L-citrulină ca atare. <a href="/products/energy-pump">Energy Pump Shot</a> are 4000 mg de DL-malat de L-citrulină: o parte din greutate este acid malic, iar raportul nu este declarat.</p>

<h2 id="arginina-sfecla">Arginina și sfecla roșie</h2>
<p>Arginina și nitrații din sfecla roșie sunt celelalte două căi spre oxidul nitric, cu rezultate amestecate în studii. Recenzia despre suplimentele legate de oxidul nitric notează că unele studii au găsit beneficii, iar altele niciunul; efectele au apărut mai ales la persoane neantrenate sau moderat antrenate, nu la sportivii foarte bine antrenați (${pubmed('22260513', 'Bescós și colab., 2012')}).</p>
<p>La sfecla roșie, studiile lucrează cu o cantitate cunoscută de nitrați (400 mg în studiul de mai sus). Eticheta Nitrox No-Stim declară 1500 mg de pulbere de suc din sfeclă roșie, fără conținutul de nitrați, așa că nu o putem compara cu dozele din studii.</p>

<h2 id="glicerol">Glicerolul: ce scrie pe etichetă și ce s-a studiat</h2>
<p>Glicerolul a fost studiat pentru hidratare la sportivii de anduranță, la doze mult mai mari decât cele din suplimentele pentru pompare; pentru pompare nu am găsit studii controlate. Ghidul cel mai citat recomandă, pentru hiperhidratare, 1,2 g de glicerol pe kilogram corp, în 26 ml de lichid pe kilogram, băute în 60 de minute; ca efecte nedorite, rare, enumeră greața, disconfortul gastrointestinal și amețeala (${pubmed('20092365', 'van Rosendal și colab., 2010')}). La 80 kg, asta înseamnă 96 g de glicerol în aproximativ 2 litri de lichid (calcul).</p>
<p><a href="/products/glycerol-max-pump-500g-125-serv">Glycerol Max Pump</a> are un singur ingredient: monostearat de glicerol, 4000 mg pe porția de 4 g. Monostearatul este un ester al glicerolului cu un acid gras, deci doar aproximativ un sfert din greutatea lui este glicerol (calcul din masele moleculare). Cele două situații nu sunt comparabile, iar o căutare pe PubMed după „glycerol monostearate exercise”, făcută pe 10.12.2026, nu a returnat niciun rezultat.</p>
<p>Ce spune eticheta: o porție pe zi, amestecată cu apă, cu 30 de minute înainte de antrenament; nu se recomandă copiilor și femeilor în perioada de sarcină sau alăptare. Despre glicerol am mai scris în <a href="/blogs/news/glicerol-culturism-pompare-musculara">glicerol în culturism</a>.</p>

<h2 id="cum-alegi">Cum alegi, după etichetă</h2>
<p>Alegi după trei lucruri de pe etichetă: gramele declarate pentru fiecare ingredient, prezența cafeinei și ce mai iei în aceeași zi.</p>
<ol>
  <li><strong>Doze declarate.</strong> Cauți cantitatea în miligrame lângă fiecare ingredient, nu un „amestec” cu un singur total.</li>
  <li><strong>Cu sau fără cafeină.</strong> Nitrox 3D are 200 mg de cafeină pe porție, iar o fiolă Energy Pump Shot are 100 mg. În <a href="/products/nitrox-no-stim">Nitrox No-Stim</a> cafeina și sinefrina nu apar în lista de ingrediente, deci se potrivește seara; vezi <a href="/blogs/news/ce-este-un-pre-workout-fara-cofeina">ce este un pre-workout fără cofeină</a>.</li>
  <li><strong>Fără dubluri.</strong> Nu iei două pre-workout-uri în aceeași zi. Dacă bei și <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> la antrenament, aduni citrulina (2400 mg pe porție) și creatina din ambele.</li>
  <li><strong>Atenționările.</strong> Nitrox No-Stim și Nitrox 3D nu se recomandă sub 18 ani, în sarcină sau alăptare. Dacă iei tratament pentru tensiune sau pentru inimă, întrebi medicul înainte.</li>
</ol>
<p>Cum citești o formulă întreagă am scris în <a href="/blogs/news/pre-workout-ce-contine-cum-alegi">pre-workout: ce conține și cum alegi</a>.</p>

${productBox(GLY, 'Un singur ingredient: monostearat de glicerol, 4000 mg pe porția de 4 g. Tub de 500 g, 125 de porții, fără aromă. O porție pe zi, cu 30 de minute înainte de antrenament.', 'Vezi Glycerol Max Pump')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente pentru pomparea musculară există?</h3>
<p>Pre-workout-uri cu citrulină și arginină, produse cu extract sau suc de sfeclă roșie și pudre cu glicerol. Niciunul dintre aceste ingrediente nu are o mențiune de sănătate autorizată în UE.</p>
<h3>Citrulină sau arginină pentru pompare?</h3>
<p>Citrulina are mai multe studii și crește arginina din sânge. Totuși, dovezile că una sau alta mărește fluxul de sânge din mușchi în timpul antrenamentului sunt puține și contradictorii (${pubmed('31977835', 'Gonzalez și Trexler, 2020')}).</p>
<h3>Câtă citrulină are un pre-workout?</h3>
<p>Depinde de produs. La noi: 6000 mg de L-citrulină în Nitrox 3D, 3753 mg în Nitrox No-Stim și 4000 mg de malat de citrulină într-o fiolă Energy Pump Shot.</p>
<h3>Când se ia glicerolul, înainte de antrenament?</h3>
<p>Eticheta Glycerol Max Pump indică o porție de 4 g pe zi, amestecată cu apă, cu 30 de minute înainte de antrenament. Nu depăși doza de pe etichetă.</p>
<h3>Pomparea înseamnă că mușchiul crește?</h3>
<p>Nu neapărat. Pomparea este trecătoare; un studiu mic a găsit doar o corelație moderată între ea și creșterea de după 6 săptămâni (${pubmed('31904714', 'Hirono și colab., 2022')}).</p>

<p>Formulele cu și fără cafeină sunt în colecția <a href="/collections/suplimente-pre-workout">Pre-workout</a>.</p>`;

const SOURCES = sources([
  src('Hirono T și colab. Relationship Between Muscle Swelling and Hypertrophy Induced by Resistance Training. J Strength Cond Res. 2022;36(2):359-364.', '31904714', '10.1519/JSC.0000000000003478'),
  src('Gonzalez AM, Trexler ET. Effects of Citrulline Supplementation on Exercise Performance in Humans: A Review of the Current Literature. J Strength Cond Res. 2020;34(5):1480-1495.', '31977835', '10.1519/JSC.0000000000003426'),
  src('Trexler ET și colab. Effects of Citrulline Malate and Beetroot Juice Supplementation on Energy Metabolism and Blood Flow During Submaximal Resistance Exercise. J Diet Suppl. 2020;17(6):698-717.', '31456449', '10.1080/19390211.2019.1650866'),
  src('Trexler ET și colab. Acute Effects of Citrulline Supplementation on High-Intensity Strength and Power Performance: A Systematic Review and Meta-Analysis. Sports Med. 2019;49(5):707-718.', '30895562', '10.1007/s40279-019-01091-z'),
  src('Bescós R și colab. The effect of nitric-oxide-related supplements on human performance. Sports Med. 2012;42(2):99-117.', '22260513', '10.2165/11596860-000000000-00000'),
  src('van Rosendal SP și colab. Guidelines for glycerol use in hyperhydration and rehydration associated with exercise. Sports Med. 2010;40(2):113-29.', '20092365', '10.2165/11530760-000000000-00000'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'ce-este-un-pre-workout-fara-cofeina', title: 'Ce este un pre-workout fără cofeină: ghid Nitrox NO-STIM', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/HILA_13_15_03_17_1447_cacea2eb-578a-4ba4-84b3-dfcef6abccc8.jpg?v=1791864534', summary: 'Ce rămâne într-o formulă fără cafeină și fără sinefrină și cui i se potrivește.' },
  { handle: 'pre-workout-lichid-fiole-cand-are-sens', title: 'Pre-workout lichid în fiole: când are sens', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-pre-workout-lichid-fiole-cand-are-sens.jpg?v=1796397449', summary: 'O doză gata măsurată, cu 100 mg de cafeină pe fiolă; când o alegi în locul pudrei.' },
]);

const META = {
  handle: 'suplimente-pentru-pompare-musculara',
  title: 'Suplimente pentru pomparea musculară: ce conțin',
  seoTitle: 'Suplimente pentru pomparea musculară: ce conțin',
  seoDesc: 'Suplimente pentru pomparea musculară: citrulină, arginină, sfeclă roșie și glicerol. Ce scrie pe etichetă, ce au măsurat studiile și cum alegi.',
  summary: 'Suplimentele pentru pomparea musculară conțin de obicei citrulină, arginină, sfeclă roșie sau glicerol. Niciunul dintre aceste ingrediente nu are o mențiune de sănătate autorizată în UE, iar studiile despre fluxul de sânge din mușchi sunt puține și contradictorii. Pomparea o produce antrenamentul; pe etichetă verifici gramele pe porție și cafeina.',
  keyword: 'suplimente pentru pomparea musculară',
  tags: ['Pre-workout', 'hub:suplimente-pre-workout', 'intent:cum-alegi:suplimente-pompare-musculara'],
  imageAlt: '',
  intrebariRadar: [
    'suplimente pentru pomparea musculară',
  ],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'pompare garantat', 'pompare maxim', 'pompări intense', 'vene', 'ajută la pompare', 'îmbunătățește pomparea', 'crește fluxul'], ['cel mai bun', 'garantat', 'ajută la pompare']);
