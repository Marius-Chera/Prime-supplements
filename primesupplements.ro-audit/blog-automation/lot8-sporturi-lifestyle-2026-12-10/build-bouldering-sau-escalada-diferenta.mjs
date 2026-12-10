// Lotul 8 (10.12.2026), nr. 11: bouldering-sau-escalada-diferenta.
// Căutări: bouldering vs escaladă · bouldering ce înseamnă. Unghi: diferențele, forța degetelor, alimentația; magnezia (cretă) – nu o vindem.
// Dubluri verificate (Admin API, 10.12): handle inexistent; niciun articol cu „bouldering” sau „escalad” în titlu.
//   Creta e tratată pe larg în magneziu-lichid-sau-creta-pentru-sala-diferenta (lot 7) → aici doar link; suplimentele de forță în
//   suplimente-pentru-forta și suplimente-pentru-calisthenics (lot 7) → aici fără lista lor.
// Fără săli, cluburi, competiții, federații, mărci de echipament sau sportivi reali. Fără grade de dificultate sau înălțimi inventate.
// Fapte de produs (Admin API în citire, 10.12.2026; ACTIVE, cu stoc):
//   prime-whey-1000g (465): 30 g cu 150–200 ml apă sau lapte, 1–4 porții/zi; 24,4 g proteine și 120,6 kcal (Blueberry Vanilla); 33 de porții;
//     nu se recomandă copiilor și femeilor în sarcină sau alăptare.
//   creatina-creapure (134): un singur ingredient; porție 5 g; 3–5 g/zi; 300 g = 60 porții, 500 g = 100 porții;
//     nu se recomandă sub 18 ani, în sarcină și alăptare.
// Mențiuni (Reg. 432/2012, formularea de pe paginile produselor): proteinele (creșterea / menținerea masei musculare); creatina (3 g/zi).
// Studii verificate azi cu esummary + efetch (rezumat citit): 28387575 (Smith 2017, nutriție la bouldering: restricția cronică de
//   carbohidrați e frecventă; proteine 0,25–0,3 g/kg la 3–4 ore; creatina și beta-alanina „ar putea aduce un beneficiu”),
//   16737345 (Giles 2006, fiziologia escaladei: contracții izometrice repetate ale antebrațelor; forța mâinii raportată la greutate),
//   39320025 (Skriver 2025, meta-analiză: 960 cățărători, 301 necățărători; forța degetelor mai mare la bouldering decât la escalada cu coardă,
//   SMD 1,08), 26009554 (Woollings 2015, 19 studii, 35 de factori de risc pentru accidentări). Din bibliotecă: 28615996 (Kreider 2017).
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-1000g', title: 'Prime Whey – proteină din zer, 1 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_17_1235a8fc-184f-49c6-a7e6-071c13f20649.jpg?v=1794829000' };
const CREA = { handle: 'creatina-creapure', title: 'Creatină Creapure® monohidrată', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862' };

const SHORT = shortBox([
  'Bouldering sau escaladă: ambele înseamnă cățărare, dar bouldering-ul se face pe pereți joși, fără coardă, cu saltele dedesubt, în trasee scurte și foarte intense.',
  'Escalada cu coardă are trasee mai lungi, cer rezistența antebrațelor, echipament de asigurare și un partener.',
  `Cei care fac bouldering au avut, într-o meta-analiză, degete mai puternice decât cei care urcă cu coarda (${pubmed('39320025', 'Skriver și colab., 2025')}).`,
  'La masă contează carbohidrații suficienți și proteinele împărțite în zi; magnezia albă de pe mâini este cretă, nu supliment.',
]);

const BODY = `<p><strong>Bouldering sau escaladă: diferența este traseul. Bouldering-ul înseamnă cățărare pe pereți joși, fără coardă și fără ham, cu saltele groase dedesubt, pe trasee scurte de câteva mișcări foarte grele. Escalada cu coardă are trasee lungi, cu asigurare și partener, și cere mai multă rezistență a antebrațelor.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente. Nu vindem echipament de cățărare și nici magnezie (cretă); la partea de alimentație dăm exemple cu produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#diferenta">Bouldering sau escaladă: diferența pe scurt</a></li>
  <li><a href="#ce-inseamna">Ce înseamnă bouldering</a></li>
  <li><a href="#degete">Forța degetelor și a antebrațelor</a></li>
  <li><a href="#alimentatie">Ce mănânci când te cațeri</a></li>
  <li><a href="#creatina-creta">Creatina și magnezia: două lucruri diferite</a></li>
  <li><a href="#siguranta">Cum începi fără accidentări</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="diferenta">Bouldering sau escaladă: diferența pe scurt</h2>
<p>Bouldering-ul și escalada cu coardă sunt două feluri de cățărare care diferă prin înălțime, asigurare, durata unui traseu și tipul de efort.</p>
${table(['', 'Bouldering', 'Escaladă cu coardă'], [
  ['Peretele', 'jos, cu saltele groase dedesubt', 'înalt, cu puncte de asigurare'],
  ['Asigurarea', 'fără coardă și ham; cazi pe saltea', 'coardă, ham, partener care te asigură'],
  ['Traseul', 'scurt, câteva mișcări grele', 'lung, multe mișcări mai ușoare'],
  ['Efortul', 'scurt, de mare intensitate, cu pauze lungi', 'susținut, cu rezistența antebrațelor la limită'],
  ['De ce ai nevoie la început', 'încălțări de cățărare și, opțional, cretă', 'încălțări, ham, coardă, instruire pentru asigurare'],
  ['Social', 'te cațeri singur, discuți traseul cu ceilalți', 'lucrezi mereu în doi'],
])}
<p>Pentru un începător, bouldering-ul e mai simplu de pornit: nu ai nevoie de partener și nici de un curs de asigurare. Escalada cu coardă cere instruire înainte de primul traseu.</p>

${productBox(WHEY, 'Proteină din zer: o porție de 30 g are 24,4 g de proteine și 120,6 kcal (aroma Blueberry Vanilla). Eticheta recomandă 1–4 porții pe zi, după necesarul proteic.', 'Vezi Prime Whey')}

<h2 id="ce-inseamna">Ce înseamnă bouldering</h2>
<p>Bouldering înseamnă cățărare pe „bolovani”, adică pe blocuri de piatră sau pe pereți artificiali joși, unde urci fără coardă. Un traseu se numește „problemă” și are de obicei puține mișcări, dar grele.</p>
<p>O recenzie despre alimentația la bouldering descrie sportul ca efort scurt, de mare intensitate, care se bazează pe sistemele anaerobe și pe forța izometrică a mușchilor care închid mâna (${pubmed('28387575', 'Smith și colab., 2017')}). Între încercări stai câteva minute, te uiți la traseu și îl iei de la capăt.</p>
<p>Escalada cu coardă seamănă mai mult cu un efort de rezistență: o recenzie despre fiziologia cățărării o descrie prin contracții izometrice repetate ale antebrațelor, iar oboseala apare odată cu acumularea de lactat, mai mare pe pereții înclinați (${pubmed('16737345', 'Giles și colab., 2006')}).</p>

<h2 id="degete">Forța degetelor și a antebrațelor</h2>
<p>Forța degetelor este calitatea care deosebește cel mai clar cele două stiluri. O meta-analiză din 2025 a adunat date de la 960 de cățărători și 301 persoane care nu se cățărau: cățărătorii au avut o forță de strângere mult mai mare, iar cei care fac bouldering au avut degete mai puternice decât cei care urcă cu coarda (${pubmed('39320025', 'Skriver și colab., 2025')}).</p>
<p>Limita: lucrările adunate în această meta-analiză compară grupuri (${pubmed('39320025', 'Skriver și colab., 2025')}), nu urmăresc aceiași oameni în timp. Nu știm cât vine din antrenament și cât din faptul că sportul îi atrage pe cei cu degete puternice.</p>
<p>Recenzia despre fiziologie notează că forța absolută a mâinii diferă puțin între cățărători și restul populației; diferența apare când o raportezi la greutatea corpului (${pubmed('16737345', 'Giles și colab., 2006')}). De aici obsesia multor cățărători pentru cântar, despre care vorbim mai jos.</p>

<h2 id="alimentatie">Ce mănânci când te cațeri</h2>
<p>Când te cațeri, mănânci suficient și nu tai carbohidrații: recenzia despre bouldering notează că restricția cronică de carbohidrați este frecventă la acești sportivi și le poate afecta sănătatea (${pubmed('28387575', 'Smith și colab., 2017')}). Aceeași lucrare recomandă atenție la carbohidrați, pentru că efortul e intens, și proteine împărțite în zi: aproximativ 0,25–0,3 g pe kg corp la fiecare 3–4 ore.</p>
<ul>
  <li><strong>Înainte de sesiune:</strong> o masă normală cu 2–3 ore înainte; dacă vii direct de la birou, o gustare mică, ca să nu urci pe stomacul plin.</li>
  <li><strong>În sesiune:</strong> apă și, la sesiuni lungi, ceva ușor de mâncat între încercări.</li>
  <li><strong>După:</strong> o masă cu proteine și carbohidrați. La 65 kg, 0,3 g pe kg înseamnă aproximativ 20 g de proteine pe masă (calcul aproximativ).</li>
</ul>
<p>O porție de <a href="/products/prime-whey-1000g">Prime Whey</a> are 24,4 g de proteine, deci acoperă o asemenea masă când nu ai mâncare la îndemână. Din ${REG}: „Proteinele contribuie la creșterea masei musculare” și „Proteinele contribuie la menținerea masei musculare”. Toate variantele sunt în colecția <a href="/collections/pudra-proteica">Proteine</a>, iar momentul shake-ului îl discutăm în articolul <a href="/blogs/news/cand-se-ia-proteina">când se ia proteina</a>.</p>
<p>Dacă vrei să scazi în greutate pentru cățărare, nu o face pe cont propriu, din mâncare tăiată: aceeași recenzie îi îndeamnă pe cei care fac bouldering să ceară sfatul unui specialist în nutriție.</p>

<h2 id="creatina-creta">Creatina și magnezia: două lucruri diferite</h2>
<p>Creatina este un supliment care se înghite; magnezia albă de pe mâini este cretă pentru priză și nu se înghite. Le confundă mulți începători, așa că le luăm pe rând.</p>
<p><strong>Creatina.</strong> Recenzia despre bouldering scrie că suplimentarea cu creatină și beta-alanină ar putea aduce un beneficiu, prin capacitatea sistemelor anaerobe, dar nu dă rezultate măsurate chiar pe cățărători (${pubmed('28387575', 'Smith și colab., 2017')}). Mențiunea autorizată în UE spune: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, cu efect la 3 g pe zi, la adulți (${REG}). Poziția ISSN notează că monohidratul a fost bine tolerat la persoane sănătoase (${pubmed('28615996', 'Kreider și colab., 2017')}).</p>
<p>Pe eticheta <a href="/products/creatina-creapure">Creatinei Creapure®</a>: porție de 5 g, 3–5 g pe zi, cu suficiente lichide; nu se recomandă sub 18 ani, în sarcină și alăptare. Este opțională: un începător progresează din tehnică mult înainte să conteze creatina. Mai multe în <a href="/blogs/news/suplimente-pentru-forta">suplimente pentru forță</a>.</p>
<p><strong>Magnezia.</strong> Pudra albă, blocul sau varianta lichidă sunt carbonat de magneziu pus pe palme, ca să nu alunece. Diferența față de un supliment de magneziu, explicată pe larg: <a href="/blogs/news/magneziu-lichid-sau-creta-pentru-sala-diferenta">magneziu lichid sau cretă pentru sală</a>. Noi nu vindem cretă.</p>

<h2 id="siguranta">Cum începi fără accidentări</h2>
<p>Începi gradual, pentru că degetele și tendoanele se adaptează mai încet decât mușchii. O recenzie sistematică a găsit 19 studii cu 35 de posibili factori de risc; printre ei, vârsta, anii de practică, nivelul cel mai greu urcat, intensitatea mare a cățărării și escalada cu coarda în frunte (${pubmed('26009554', 'Woollings și colab., 2015')}).</p>
<ul>
  <li>2–3 sesiuni pe săptămână la început, cu zile libere între ele.</li>
  <li>Încălzire de 10–15 minute pe trasee ușoare înainte de cele grele.</li>
  <li>Învață să cazi pe saltea: cobori cât poți pe perete, apoi aterizezi pe ambele picioare.</li>
  <li>Durerea în degete care nu trece în câteva zile merge la medic, nu la un supliment.</li>
</ul>

${productBox(CREA, 'Un singur ingredient: creatină monohidrată Creapure®. Porție de 5 g; doza zilnică recomandată pe etichetă: 3–5 g. Nu se recomandă sub 18 ani.', 'Vezi creatina Creapure®')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Care e diferența dintre bouldering și escaladă?</h3>
<p>Bouldering-ul se face pe pereți joși, fără coardă, cu saltele dedesubt, pe trasee scurte și foarte grele. Escalada cu coardă are trasee lungi, cu ham, coardă și partener, și cere mai multă rezistență a antebrațelor.</p>
<h3>Ce înseamnă bouldering?</h3>
<p>Înseamnă cățărare fără coardă pe blocuri de piatră sau pe pereți artificiali joși. Un traseu se numește „problemă” și are puține mișcări, dar grele, cu pauze lungi între încercări.</p>
<h3>Bouldering sau escaladă: ce e mai bun pentru începători?</h3>
<p>Bouldering-ul e mai ușor de pornit, pentru că nu ai nevoie de partener și de curs de asigurare. Escalada cu coardă se începe cu instruire, iar asigurarea se învață de la cineva cu experiență.</p>
<h3>Ce mănânci înainte de bouldering?</h3>
<p>O masă normală, cu carbohidrați și proteine, cu 2–3 ore înainte, sau o gustare mică dacă vii direct de la birou. Nu tăia carbohidrații ca să fii mai ușor pe perete; în sesiune bei apă.</p>
<h3>Magnezia de escaladă e același lucru cu magneziul supliment?</h3>
<p>Nu. Magnezia de pe mâini este carbonat de magneziu pentru priză și nu se înghite. Suplimentul de magneziu este un mineral în capsule, cu doză zilnică pe etichetă.</p>`;

const SOURCES = sources([
  src('Smith EJ, Storey R, Ranchordas MK. Nutritional Considerations for Bouldering. Int J Sport Nutr Exerc Metab. 2017;27(4):314-324.', '28387575', '10.1123/ijsnem.2017-0043'),
  src('Giles LV, Rhodes EC, Taunton JE. The physiology of rock climbing. Sports Med. 2006;36(6):529-45.', '16737345', '10.2165/00007256-200636060-00006'),
  src('Skriver SA și colab. Muscle strength in sport climbing: a systematic review and meta-analysis. J Sports Med Phys Fitness. 2025;65(1):80-89.', '39320025', '10.23736/S0022-4707.24.15925-7'),
  src('Woollings KY, McKay CD, Emery CA. Risk factors for injury in sport climbing and bouldering: a systematic review of the literature. Br J Sports Med. 2015;49(17):1094-9.', '26009554', '10.1136/bjsports-2014-094372'),
  src('Kreider RB și colab. International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine. J Int Soc Sports Nutr. 2017;14:18.', '28615996', '10.1186/s12970-017-0173-z'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'magneziu-lichid-sau-creta-pentru-sala-diferenta', title: 'Magneziu lichid sau cretă pentru sală: care e diferența', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-magneziu-lichid-sau-creta-pentru-sala-diferenta.jpg?v=1796918807', summary: 'Creta pentru priză nu se înghite; suplimentul de magneziu e altceva.' },
  { handle: 'suplimente-pentru-calisthenics', title: 'Suplimente pentru calisthenics: ce are sens și ce nu', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-lot7-suplimente-pentru-calisthenics.jpg?v=1796918787', summary: 'Când îți ridici propriul corp: proteină, creatină opțională și ce nu are rost.' },
]);

const META = {
  handle: 'bouldering-sau-escalada-diferenta',
  title: 'Bouldering sau escaladă: diferența, forța degetelor și masa',
  seoTitle: 'Bouldering sau escaladă: care e diferența',
  seoDesc: 'Bouldering sau escaladă: pereți joși fără coardă sau trasee lungi cu coardă. Diferențe, forța degetelor, ce mănânci și de ce magnezia nu e supliment.',
  summary: 'Bouldering-ul înseamnă cățărare pe pereți joși, fără coardă, cu saltele dedesubt, pe trasee scurte și foarte intense; escalada cu coardă are trasee lungi, cu asigurare și partener. Cei care fac bouldering au, în medie, degete mai puternice, iar la masă contează carbohidrații suficienți și proteinele împărțite în zi.',
  keyword: 'bouldering sau escaladă',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:comparatie:bouldering-vs-escalada'],
  imageAlt: 'Sportiv văzut din spate la tracțiuni în sală, exercițiu de forță pentru brațe și spate',
  intrebariRadar: ['Care e diferența dintre bouldering și escaladă?', 'Ce înseamnă bouldering?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['cel mai bun', ' lei', 'energie', 'sursă de', 'federați', 'olimpi'], ['garantat', 'energie']);
