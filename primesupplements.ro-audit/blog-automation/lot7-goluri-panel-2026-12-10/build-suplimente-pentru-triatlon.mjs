// Lotul 7 (10.12.2026), extinderea a doua, nr. 85: articol NOU „Suplimente pentru triatlon”.
// Întrebare obligatorie în FAQ (întrebare pusă asistenților AI): „Ce suplimente recomanzi pentru triatlon?” + 3 variante.
// Dublură verificată (Admin API + 404 live, 10.12): handle-ul nu există; niciun articol cu „triatlon” în titlu.
// NU repetă articolele-pereche din lot (nepublicate azi, 404 până la publicare; legate aici): suplimente-pentru-alergatori-maraton (curse de alergare,
//   creatina la alergători), suplimente-pentru-ciclism (bidonul, hrănirea pe bicicletă), suplimente-pentru-inotatori (bazin, juniori),
//   geluri-energizante-sau-bautura-cu-carbohidrati (forma: gel, băutură, baton). Unghiul de aici: ce cere triatlonul ca întreg – trei probe la rând,
//   tranziții, unde se poate bea și mânca, stomacul la alergare, sarea și apa la distanțele lungi.
// Fără competiții, cluburi sau sportivi reali în text (numele unei curse apare doar în titlurile bibliografice ale surselor).
// Fapte de produs (Admin API în citire, 10.12.2026; toate ACTIVE):
//   cluster-bomb-1000g (stoc 145): 30 g cu 300–400 ml apă, pe parcursul antrenamentului; 19,9 g carbohidrați (0,44 g zaharuri), 91,5 kcal, sodiu 366 mg,
//     potasiu 369 mg (18,5% VNR), 2400 mg creatină monohidrată, 2400 mg EAA, 2400 mg L-citrulină; 33 porții; cafeina nu apare în lista de ingrediente.
//     Calcul propriu: 19,9 g în 300–400 ml = aproximativ 5–6,6 g la 100 ml.
//   potassium-complex-80-caps (109): 3 capsule/zi = 324 mg potasiu (16,2% VNR) + 240 mg magneziu (63,9% VNR), citrați; în timpul mesei;
//     „nu se recomandă persoanelor cu vârsta sub 18 ani, femeilor în perioada de sarcină și alăptare”. Nu conține sodiu.
//   prime-whey-2000g (624): 24,4 g proteine / 30 g (Bourbon Vanilla); 150–200 ml apă sau lapte; 1–4 porții pe zi; supliment pentru adulți.
// Mențiuni (text oficial RO citit azi din Reg. 432/2012, publications.europa.eu/resource/celex/32012R0432):
//   „Soluțiile carbohidrați – electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” – doar informație
//     generală; NU pentru Cluster Bomb (osmolalitatea nu e declarată pe etichetă). „Potasiul contribuie la funcționarea normală a sistemului muscular”.
//   „Magneziul contribuie la echilibrul electrolitic”. „Proteinele contribuie la menținerea masei musculare”. Creatina: 3 g/zi, eforturi succesive,
//     scurte, de mare intensitate (Cluster Bomb are 2,4 g, deci fără mențiune pentru el).
// Studii verificate azi cu esummary + efetch (rezumat citit): 15707379 (Jeukendrup 2005, triatlon), 21916794 (Jeukendrup 2011),
//   21775906 (Pfeiffer 2012, 221 sportivi), 20739718 (Cox 2010, distanța olimpică), 16505084 (Hew-Butler 2006, 413 triatloniști, tablete de sare),
//   10378907 (Speedy 1999, 330 de sportivi). Citit și nefolosit în text: 26222930 (Wilson 2016, observațional, 53 participanți). Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const CB = { handle: 'cluster-bomb-1000g', title: 'Cluster Bomb – intra-workout cu Cluster Dextrin™, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIMECLUSTER_Pineapple_1000g_front.jpg?v=1794828955' };
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };

const SHORT = shortBox([
  'La triatlon, bicicleta este locul unde bei și mănânci; în apă nu se poate, iar la alergare stomacul tolerează mai puțin.',
  'Recenziile dau ca reper 60–70 g de carbohidrați pe oră la distanțele lungi, dintr-o băutură de 5–8% și din mâncare.',
  'Un studiu pe 413 triatloniști nu a găsit niciun folos al tabletelor de sare pentru sodiul din sânge.',
  'Creatina și pre-workout-urile nu sunt punctul de pornire la un sport de câteva ore la intensitate constantă.',
]);

const BODY = `<p><strong>La triatlon, suplimentele care au rost sunt puține: o băutură cu carbohidrați și săruri minerale pe bicicletă, mâncare ușoară sau geluri la distanțele lungi și o proteină după antrenamentele duble. Contează mai mult unde le iei: în apă nu se poate, pe bicicletă se poate cel mai bine, iar la alergare stomacul tolerează mai puțin.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră; aceleași verificări le poți face pe orice produs. Nu vindem geluri și nici tablete de sare.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Suplimente pentru triatlon: răspunsul scurt</a></li>
  <li><a href="#trei-probe">Ce cere triatlonul: trei probe la rând</a></li>
  <li><a href="#bicicleta">Bicicleta: locul unde bei și mănânci</a></li>
  <li><a href="#alergarea">Alergarea de la final și stomacul</a></li>
  <li><a href="#sare-si-apa">Sarea și apa la distanțele lungi</a></li>
  <li><a href="#dupa">După antrenamentele duble</a></li>
  <li><a href="#ce-nu-are-rost">Ce nu are rost la triatlon</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Suplimente pentru triatlon: răspunsul scurt</h2>
<p>Planul se face pe probe, nu pe produse: fiecare dintre cele trei probe îți lasă altceva la îndemână.</p>
${table(['Proba', 'Ce poți lua', 'Ce contează'], [
  ['Înot', 'nimic; ultima gustare și ultimele înghițituri se iau înainte de start', 'să nu pornești cu stomacul plin'],
  ['Bicicletă', 'băutură cu carbohidrați și săruri minerale, mâncare ușoară', 'aici se face cea mai mare parte din aport'],
  ['Tranziții și alergare', 'apă, înghițituri mici, eventual un gel', 'stomacul tolerează mai puțin'],
  ['După', 'masă cu carbohidrați și proteine', 'mai ales când urmează alt antrenament'],
])}
<p>Ghiduri separate: <a href="/blogs/news/suplimente-pentru-inotatori">suplimente pentru înotători</a>, <a href="/blogs/news/suplimente-pentru-ciclism">suplimente pentru ciclism</a> și <a href="/blogs/news/suplimente-pentru-alergatori-maraton">suplimente pentru alergători</a>. Aici rămâne ce apare doar când le legi.</p>

${productBox(CB, 'Pudră pentru băutura din timpul efortului: 19,9 g de carbohidrați, 366 mg de sodiu și 369 mg de potasiu la porția de 30 g. Pentru adulți.', 'Vezi Cluster Bomb')}

<h2 id="trei-probe">Ce cere triatlonul: trei probe la rând</h2>
<p>Triatlonul cere un efort continuu de la aproape două ore până la peste o jumătate de zi, fără pauză între probe. O recenzie dedicată notează că o cursă durează de la aproximativ 1 oră și 50 de minute, la distanța olimpică, până la 14 ore, la distanța lungă (${pubmed('15707379', 'Jeukendrup și colab., 2005')}).</p>
<p>Aceeași recenzie spune că, indiferent de distanță, cauzele cele mai probabile ale oboselii sunt deshidratarea și epuizarea carbohidraților. Problemele gastrointestinale, supraîncălzirea și scăderea sodiului din sânge apar mai ales la probele lungi.</p>
<p>De aici vine ordinea: întâi apa și carbohidrații, apoi toleranța stomacului. Recomandările mai noi cer ca pierderile prin transpirație să rămână în jur de 2–3% din greutatea corporală (${pubmed('21916794', 'Jeukendrup, 2011')}).</p>

<h2 id="bicicleta">Bicicleta: locul unde bei și mănânci</h2>
<p>Pe bicicletă ai cea mai bună ocazie să bei, spune recenzia despre triatlon; reperul ei este o băutură cu 5–8% carbohidrați și un aport de 60–70 g de carbohidrați pe oră (${pubmed('15707379', 'Jeukendrup și colab., 2005')}).</p>
<p>În practică, sportivii iau foarte diferit. Într-un studiu pe 221 de sportivi de anduranță, aportul raportat a variat între 6 și 136 g pe oră; la triatlonul pe distanță lungă media a fost de 62–71 g pe oră, față de 35 g pe oră la maraton (${pubmed('21775906', 'Pfeiffer și colab., 2012')}). La distanța olimpică, 51 de triatloniști de elită au raportat în medie 23–25 g pe oră (${pubmed('20739718', 'Cox și colab., 2010')}).</p>
<p>O porție de <a href="/products/cluster-bomb-1000g">Cluster Bomb</a> are 19,9 g de carbohidrați și se amestecă cu 300–400 ml de apă. Asta înseamnă aproximativ 5–6,6 g la 100 ml (calculul nostru), adică în intervalul din recenzie. Doza de pe etichetă este o porție, deci nu o înmulțești: la o cursă lungă, restul carbohidraților vine din mâncare ușoară sau din geluri.</p>
<p>În UE există o mențiune autorizată pentru băuturile de acest tip: „Soluțiile carbohidrați – electroliți contribuie la menținerea rezistenței la efort în timpul exercițiilor fizice prelungite” (${REG}). Ea cere condiții stricte de compoziție și osmolalitate, pe care eticheta noastră nu le declară; de aceea nu o atribuim produsului. Vezi și <a href="/blogs/news/geluri-energizante-sau-bautura-cu-carbohidrati">geluri sau băutură cu carbohidrați</a> și <a href="/blogs/news/intra-workout-doza-carbohidrati-antrenament">doza de carbohidrați intra-workout</a>.</p>

<h2 id="alergarea">Alergarea de la final și stomacul</h2>
<p>La alergare, ce ai luat pe bicicletă se vede în stomac: simptomele gastrointestinale serioase au fost raportate de aproximativ 31% dintre participanții la triatlonul pe distanță lungă și de 14% la jumătatea de distanță, față de 4% la maraton (${pubmed('21775906', 'Pfeiffer și colab., 2012')}).</p>
<p>În același studiu, aportul mare de carbohidrați a mers împreună cu mai multă greață, dar și cu timpi mai buni la final, iar simptomele au fost legate de istoricul personal de probleme digestive la efort.</p>
<p>Practic: nimic nou în ziua cursei. Băutura, diluția și mâncarea se testează la antrenamentele legate, bicicletă urmată de alergare.</p>

<h2 id="sare-si-apa">Sarea și apa la distanțele lungi</h2>
<p>Tabletele de sare nu au arătat un folos într-un studiu mare: la 413 triatloniști care au terminat o cursă pe distanță lungă, cei care au luat tablete de sare, placebo sau nimic au avut același sodiu în sânge la final (${pubmed('16505084', 'Hew-Butler și colab., 2006')}).</p>
<p>Problema a venit mai des din prea mult lichid: într-un studiu pe 330 de sportivi care au terminat o cursă lungă, 18% aveau sodiul sub limita normală, de cele mai multe ori fără simptome; cele mai multe cazuri severe au apărut la sportivi care și-au menținut greutatea sau au luat în greutate în timpul cursei (${pubmed('10378907', 'Speedy și colab., 1999')}). Dacă după un efort lung ai greață, dureri de cap sau confuzie, mergi la medic.</p>
<p><a href="/products/potassium-complex-80-caps">Potassium Complex</a> nu este un produs de cursă. Se ia zilnic, la masă: 3 capsule aduc 324 mg de potasiu (16,2% VNR) și 240 mg de magneziu (63,9% VNR). Potasiul contribuie la funcționarea normală a sistemului muscular, iar magneziul contribuie la echilibrul electrolitic (${REG}). Nu conține sodiu și nu se recomandă sub 18 ani, în sarcină și în alăptare.</p>

<h2 id="dupa">După antrenamentele duble</h2>
<p>Triatlonul înseamnă des două antrenamente în aceeași zi, așa că masa dintre ele contează mai mult decât orice pudră. Carbohidrații refac rezervele pentru a doua ședință; cantitățile sunt în <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament</a>.</p>
<p>Pentru proteine, poziția ISSN indică 1,4–2,0 g pe kilogram corp pe zi la cei care se antrenează (${pubmed('28642676', 'Jäger și colab., 2017')}). Proteinele contribuie la menținerea masei musculare (${REG}). O porție de 30 g de <a href="/products/prime-whey-2000g">Prime Whey</a> are 24,4 g de proteine (Bourbon Vanilla) și e utilă când masa e departe. Calculul pe greutatea ta: <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi</a>.</p>

<h2 id="ce-nu-are-rost">Ce nu are rost la triatlon</h2>
<p>Trei lucruri cerute des nu sunt punctul de pornire la un sport de câteva ore.</p>
<ul>
  <li><strong>Creatina.</strong> Mențiunea autorizată privește eforturile succesive, de scurtă durată și de mare intensitate, la 3 g pe zi (${REG}). Triatlonul este opusul, iar un studiu făcut pe triatloniști, pe care să îl putem cita, nu am găsit. O porție de Cluster Bomb conține deja 2400 mg de creatină.</li>
  <li><strong>Tabletele de sare luate „preventiv”.</strong> Vezi studiul de mai sus; sarea din mâncare și din băutură a fost suficientă.</li>
  <li><strong>Pre-workout-urile cu cafeină luate prima dată în ziua cursei.</strong> Cafeina nu are mențiuni de sănătate autorizate în UE, iar stomacul la alergare este deja punctul sensibil.</li>
</ul>
<p>Restul gamei pentru timpul efortului este în colecția <a href="/collections/suplimente-intra-workout">Intra-workout</a>.</p>

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine la porția de 30 g (Bourbon Vanilla), 66 de porții. Proteinele contribuie la menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente recomanzi pentru triatlon?</h3>
<p>O băutură cu carbohidrați și săruri minerale pentru bicicletă, mâncare ușoară sau geluri la distanțele lungi și o proteină din zer după antrenamentele duble. Din gama noastră se potrivesc Cluster Bomb și Prime Whey; geluri nu vindem.</p>
<h3>Ce mănânci și ce bei în timpul unui triatlon?</h3>
<p>În apă, nimic. Pe bicicletă bei regulat o băutură de 5–8% carbohidrați și, la distanțele lungi, adaugi mâncare ușoară. La alergare rămân apa și înghițiturile mici.</p>
<h3>Ai nevoie de tablete de sare la triatlon?</h3>
<p>Un studiu pe 413 triatloniști nu a găsit nicio diferență de sodiu în sânge între cei care au luat tablete de sare și cei care nu au luat (${pubmed('16505084', 'Hew-Butler și colab., 2006')}). Mai important este să nu bei mult peste cât pierzi.</p>
<h3>Se ia creatină la triatlon?</h3>
<p>Nu este un supliment de bază pentru triatlon: mențiunea autorizată în UE privește eforturile scurte, repetate, de mare intensitate, la 3 g pe zi.</p>`;

const SOURCES = sources([
  src('Jeukendrup AE, Jentjens RL, Moseley L. Nutritional considerations in triathlon. Sports Med. 2005;35(2):163-81.', '15707379', '10.2165/00007256-200535020-00005'),
  src('Jeukendrup AE. Nutrition for endurance sports: marathon, triathlon, and road cycling. J Sports Sci. 2011;29 Suppl 1:S91-9.', '21916794', '10.1080/02640414.2011.610348'),
  src('Pfeiffer B și colab. Nutritional intake and gastrointestinal problems during competitive endurance events. Med Sci Sports Exerc. 2012;44(2):344-51.', '21775906', '10.1249/MSS.0b013e31822dc809'),
  src('Cox GR, Snow RJ, Burke LM. Race-day carbohydrate intakes of elite triathletes contesting olympic-distance triathlon events. Int J Sport Nutr Exerc Metab. 2010;20(4):299-306.', '20739718', '10.1123/ijsnem.20.4.299'),
  src('Hew-Butler TD și colab. Sodium supplementation is not required to maintain serum sodium concentrations during an Ironman triathlon. Br J Sports Med. 2006;40(3):255-9.', '16505084', '10.1136/bjsm.2005.022418'),
  src('Speedy DB și colab. Hyponatremia in ultradistance triathletes. Med Sci Sports Exerc. 1999;31(6):809-15.', '10378907', '10.1097/00005768-199906000-00008'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'antrenamente-peste-90-minute-carbohidrati-hidratare', title: 'Antrenamente de peste 90 de minute: carbohidrați și hidratare', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-antrenamente-peste-90-minute-carbohidrati-hidratare.jpg?v=1792665179', summary: 'Ce bei și ce mănânci când efortul trece de o oră și jumătate.' },
  { handle: 'intra-workout-doza-carbohidrati-antrenament', title: 'Doza de carbohidrați intra-workout: câte grame pe oră', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-cluster-bomb-sedinta-foto-sala-16x9.jpg?v=1795908881', summary: 'Câte grame pe oră, după durata efortului, și în câtă apă diluezi.' },
]);

const META = {
  handle: 'suplimente-pentru-triatlon',
  title: 'Suplimente pentru triatlon: ce iei la fiecare probă',
  seoTitle: 'Suplimente pentru triatlon: ce iei la fiecare probă',
  seoDesc: 'Suplimente pentru triatlon: ce bei pe bicicletă, ce tolerează stomacul la alergare, ce arată studiile despre tabletele de sare și ce nu are rost.',
  summary: 'La triatlon au rost puține suplimente: o băutură cu carbohidrați și săruri minerale pe bicicletă, mâncare ușoară sau geluri la distanțele lungi și o proteină după antrenamentele duble. În apă nu se poate lua nimic, iar la alergare stomacul tolerează mai puțin; tabletele de sare nu au arătat un folos într-un studiu pe 413 triatloniști.',
  keyword: 'suplimente pentru triatlon',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:public-tinta:suplimente-triatlon'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente recomanzi pentru triatlon?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['crampe', 'energie rapid', 'sursă de energie', 'sursă de carbohidra', 'refacere musculară', 'accelereaz', 'cel mai bun', 'febr', 'hawaii', 'arde'], ['reface', 'energie', 'cramp', 'ironman']);
