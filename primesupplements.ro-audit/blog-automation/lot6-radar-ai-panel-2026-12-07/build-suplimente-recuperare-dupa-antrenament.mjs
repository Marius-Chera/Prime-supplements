// Lotul 6 (7.12.2026), N17: articol NOU „Suplimente pentru recuperare după antrenament” (seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md, secțiunea 3).
// Întrebare din panel: „Ce suplimente sunt bune pentru recuperare după antrenament?”.
// NU dublează: carbohidrati-dupa-antrenament-refacerea-glicogenului (cât și când carbohidrați; doar legat) și batoane-proteice-pentru-refacere (batoane).
//   Aici e sinteza: ce are mențiune autorizată, ce arată studiile (la timpul prudent, cu limite) și ce nu are dovezi. Ciornele vechi despre „recuperare” nu s-au refolosit.
// Fără promisiuni: niciun supliment nu e prezentat ca micșorând durerea musculară; produsele „Recovery” sunt descrise doar cu ce scrie pe pagina lor.
// Fapte de produs (paginile publice .js, 7.12.2026, toate disponibile):
//   prime-whey-2000g: 24,4 g proteine / porție de 30 g (Bourbon Vanilla; 23,7–24,4 g la celelalte arome), 66 porții, 1–4 porții pe zi; mențiunile despre proteine de pe pagină.
//   recovery-glutamin: L-glutamină Kyowa®, 4000 mg / porție (4 g la Simplu), o măsură în 200 ml apă, o porție pe zi; „aminoacid neesențial”.
//   pachet-recuperare-eaa-glutamina-kyowa: EAA 500 g + L-glutamină Recovery Glutamin Kyowa® 500 g, fiecare după doza de pe propria etichetă (prețul nu se pomenește).
//   eaa-aminoacizi-esentiali: 5350 mg aminoacizi esențiali / porție de 6 g, 1–3 porții pe zi.
//   magneziu-bisglicinat-80-caps: 3 capsule pe zi = aproximativ 64,5% VNR; mențiunile despre magneziu de pe pagină (sistem muscular, sistem nervos).
//   creatina-creapure: porție 5 g, doza zilnică 3–5 g.
// Studii verificate azi (esummary + efetch): 24435468 (Pasiakos 2014), 29462923 (Davies 2018), 25811544 (Legault 2015).
//   Din bibliotecă (SURSE-PUBMED.md): 28642676 (Jäger 2017), 24299050 (Schoenfeld 2013), 21660838 (Burke 2011), 11822473 (Candow 2001),
//   18806122 (Gleeson 2008), 28846654 (Zhang 2017).
// EUR-Lex nu a răspuns azi la curl: formulările mențiunilor sunt cele de pe paginile produselor și cele verificate anterior în repo.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pubmed, REG, productBox, table, shortBox, sources, src, SRC_REG432, DISCLAIMER, AUTHOR, related, write } from './_sablon.mjs';

const dir = path.dirname(fileURLToPath(import.meta.url));
const WHEY = { handle: 'prime-whey-2000g', title: 'Prime Whey – proteină din zer, 2 kg', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/ALL_MERCH_3_03.jpg?v=1794829000' };
const PACK = { handle: 'pachet-recuperare-eaa-glutamina-kyowa', title: 'Pachet Recuperare: Aminoacizi EAA + L-glutamină Kyowa®', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/files/pachet-recuperare-eaa-glutamina.jpg?v=1792319697' };

const SHORT = shortBox([
  'Pentru recuperarea după antrenament, cele mai solide dovezi le au proteinele suficiente pe zi, carbohidrații (când ai două sesiuni apropiate) și creatina monohidrată.',
  'Mențiuni autorizate în UE au proteinele, creatina (3 g pe zi), carbohidrații și magneziul. Glutamina, EAA și BCAA nu au.',
  'Studiile nu arată clar că un shake proteic micșorează durerea musculară după un singur antrenament.',
  'Somnul, caloriile și zilele de pauză cântăresc mai mult decât orice pudră.',
]);

const BODY = `<p><strong>Pentru recuperarea după antrenament, suplimentele cu cele mai bune dovezi sunt proteina din zer, dacă nu ajungi la proteine din mâncare, carbohidrații, când ai două antrenamente la câteva ore distanță, și creatina monohidrată, 3–5 g pe zi. Magneziul are rost dacă aportul tău e mic. Glutamina și aminoacizii nu au mențiuni autorizate în UE.</strong></p>
<p><em>Cine scrie: Prime Supplements, brand românesc din Sibiu, care vinde propriile suplimente, inclusiv produse cu „Recovery” în nume. Tocmai de aceea spunem aici ce are dovezi și ce nu; exemplele folosesc produsele noastre, pentru că le cunoaștem eticheta cifră cu cifră.</em></p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#raspuns">Ce suplimente sunt bune pentru recuperare: răspunsul scurt</a></li>
  <li><a href="#proteina">Proteina: ce arată studiile despre recuperare</a></li>
  <li><a href="#carbohidrati">Carbohidrații: contează când antrenamentele sunt apropiate</a></li>
  <li><a href="#creatina">Creatina: pentru antrenamentul următor</a></li>
  <li><a href="#aminoacizi">Glutamina și EAA: ce arată studiile și ce nu</a></li>
  <li><a href="#magneziu">Magneziul: când are rost</a></li>
  <li><a href="#baza">Ce contează mai mult decât orice supliment</a></li>
  <li><a href="#intrebari-frecvente">Întrebări frecvente</a></li>
</ul>

<h2 id="raspuns">Ce suplimente sunt bune pentru recuperare: răspunsul scurt</h2>
<p>Sunt bune suplimentele care completează ce îi cere corpului antrenamentul: proteine, energie și, la nevoie, minerale. „Recuperare” nu este un efect pe care legea îl permite pe o etichetă, așa că ne uităm la două lucruri: mențiunile autorizate în UE și ce au măsurat studiile.</p>
${table(['Supliment', 'Mențiune autorizată în UE', 'Ce arată studiile despre recuperare'], [
  ['Proteină din zer', 'da: creșterea și menținerea masei musculare', 'efecte mici spre medii asupra revenirii forței; neclar pentru durerea musculară'],
  ['Carbohidrați', 'da, în condiții stricte de cantitate', 'contează mai ales când ai două sesiuni apropiate'],
  ['Creatină monohidrată', 'da, la 3 g pe zi: eforturi scurte și intense', 'studiată pe performanță, nu pe durere'],
  ['Magneziu', 'da: sistem muscular, sistem nervos', 'suplimentarea ajută mai ales când aportul e mic'],
  ['Glutamină', 'nu', 'un studiu mic, la doze mari, a găsit diferențe; altele nu'],
  ['EAA, BCAA', 'nu', 'adaugă puțin peste o proteină completă'],
])}

${productBox(WHEY, 'Proteină din concentrat de zer: 24,4 g de proteine în porția de 30 g (Bourbon Vanilla), 66 de porții, 7 arome. Proteinele contribuie la creșterea și menținerea masei musculare.', 'Vezi Prime Whey')}

<h2 id="proteina">Proteina: ce arată studiile despre recuperare</h2>
<p>Proteina este primul supliment la care te gândești pentru recuperare, dar ce au măsurat studiile este mai modest decât promit reclamele. Sigur este ce spune ${REG}: proteinele contribuie la creșterea și la menținerea masei musculare.</p>
<p>O recenzie sistematică a 27 de articole a găsit că, după un singur antrenament, nu apare o legătură clară între suplimentele proteice și durerea musculară sau markerii de leziune musculară; efectele au devenit mai vizibile când proteina a fost luată după antrenamente zilnice (${pubmed('24435468', 'Pasiakos și colab., 2014')}). Autorii notează loturile mici și lipsa controlului dietei.</p>
<p>O meta-analiză pe proteina din zer, cu 13 comparații randomizate la adulți tineri, a găsit efecte mici spre medii asupra revenirii forței în primele 24–96 de ore după antrenamentul cu greutăți; totuși, doar jumătate dintre studiile luate separat au raportat un beneficiu (${pubmed('29462923', 'Davies și colab., 2018')}).</p>
<p>Ce rămâne practic este totalul zilei. Poziția Societății Internaționale de Nutriție Sportivă indică 1,4–2,0 g de proteine pe kilogram pe zi pentru cei care se antrenează, în porții de 20–40 g (${pubmed('28642676', 'Jäger și colab., 2017')}). O porție de <a href="/products/prime-whey-2000g">Prime Whey</a> are în jur de 24 g de proteine; eticheta permite 1–4 porții pe zi, în funcție de necesar. Calculul este în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.</p>

<h2 id="carbohidrati">Carbohidrații: contează când antrenamentele sunt apropiate</h2>
<p>Carbohidrații de după antrenament contează cel mai mult când următoarea sesiune vine în câteva ore; altfel, mesele obișnuite ale zilei sunt suficiente. Recomandările pentru sportivi se scalează după durata și intensitatea efortului (${pubmed('21660838', 'Burke și colab., 2011')}).</p>
<p>Cantitățile pe greutate corporală și situațiile cu două antrenamente pe zi sunt în articolul <a href="/blogs/news/carbohidrati-dupa-antrenament-refacerea-glicogenului">carbohidrați după antrenament: cât și când mănânci</a>.</p>

<h2 id="creatina">Creatina: pentru antrenamentul următor</h2>
<p>Creatina nu este un supliment „de recuperare” în sensul durerii musculare, dar are mențiunea cea mai clară pentru cine se antrenează cu greutăți: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate” (${REG}), la un consum zilnic de 3 g.</p>
<p>Se ia zilnic, 3–5 g, inclusiv în zilele de pauză; ora nu contează. La <a href="/products/creatina-creapure">Creatina Creapure®</a>, porția este de 5 g. Restul explicațiilor sunt în <a href="/blogs/news/ce-este-creatina">ce este creatina</a>.</p>

<h2 id="aminoacizi">Glutamina și EAA: ce arată studiile și ce nu</h2>
<p>Glutamina și aminoacizii esențiali nu au mențiuni de sănătate autorizate în UE, iar dovezile pentru recuperare sunt amestecate.</p>
<p>Un studiu încrucișat pe 16 persoane a dat 0,3 g de L-glutamină pe kilogram pe zi, timp de 72 de ore după un antrenament excentric pentru picioare. Participanții au raportat note mai mici la durerea musculară și au avut o forță ceva mai mare la una dintre vitezele testate (${pubmed('25811544', 'Legault și colab., 2015')}). Limitele sunt mari: 16 oameni, un singur exercițiu și o doză de aproximativ 21 g pe zi la 70 kg, de câteva ori peste porția de pe eticheta unui supliment obișnuit.</p>
<p>În sens opus, la 31 de tineri care au făcut șase săptămâni de antrenament de forță, glutamina nu a adus nimic în plus față de placebo (${pubmed('11822473', 'Candow și colab., 2001')}). O recenzie conchide că motivele obișnuite pentru care sportivii iau glutamină au primit puțin sprijin în studiile controlate pe persoane sănătoase (${pubmed('18806122', 'Gleeson, 2008')}).</p>
<p>Despre produsele noastre spunem doar ce scrie pe ele. <a href="/products/recovery-glutamin">Recovery Glutamin</a> are 4000 mg de L-glutamină Kyowa® pe porție; eticheta indică o măsură în 200 ml de apă, o singură porție pe zi. Glutamina este un aminoacid neesențial, pe care organismul îl poate sintetiza. <a href="/products/pachet-recuperare-eaa-glutamina-kyowa">Pachetul Recuperare</a> reunește acest tub cu EAA de 500 g (5350 mg de aminoacizi esențiali pe porția de 6 g); fiecare se ia după propria etichetă. Numele „Recovery” și „Recuperare” sunt nume de produs, nu o promisiune. Mai multe în <a href="/blogs/news/glutamina-beneficii">glutamina: ce este și ce spune UE</a> și în colecția <a href="/collections/aminoacizi">Aminoacizi</a>.</p>

<h2 id="magneziu">Magneziul: când are rost</h2>
<p>Magneziul are rost dacă mănânci puțin din alimentele care îl conțin (nuci, semințe, leguminoase, cereale integrale, legume verzi). Mențiunile autorizate sunt clare: magneziul contribuie la funcționarea normală a sistemului muscular și a sistemului nervos (${REG}).</p>
<p>O recenzie arată că nevoia de magneziu crește odată cu activitatea fizică, dar multe dintre date sunt asocieri din studii transversale, nu efecte dovedite ale unui supliment (${pubmed('28846654', 'Zhang și colab., 2017')}). La <a href="/products/magneziu-bisglicinat-80-caps">Magneziu bisglicinat</a>, doza de pe etichetă este de 3 capsule pe zi, adică aproximativ 64,5% din valoarea nutrițională de referință.</p>

<h2 id="baza">Ce contează mai mult decât orice supliment</h2>
<p>Mai mult decât orice supliment contează somnul, mâncarea suficientă și un program care îți lasă zile de pauză. Nicio pudră nu compensează nopți scurte sau un antrenament zilnic pe aceeași grupă musculară.</p>
<p>Dacă durerea musculară durează neobișnuit de mult, este însoțită de umflături sau de urină închisă la culoare, mergi la medic; nu e o situație pentru suplimente.</p>

${productBox(PACK, 'EAA 500 g și L-glutamină Recovery Glutamin Kyowa® 500 g, cu aroma aleasă pentru fiecare. Fiecare produs se ia după doza de pe propria etichetă.', 'Vezi Pachetul Recuperare')}

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Ce suplimente sunt bune pentru recuperare după antrenament?</h3>
<p>Proteina din zer, dacă nu ajungi la proteine din mâncare, și creatina monohidrată, 3–5 g pe zi, au cele mai bune dovezi și mențiuni autorizate în UE. Carbohidrații contează când ai antrenamente apropiate, iar magneziul când aportul tău e mic. Glutamina și EAA sunt opționale.</p>
<h3>Ce iau după antrenament pentru febra musculară?</h3>
<p>Niciun supliment nu are o mențiune autorizată în UE pentru durerea musculară de după efort. O recenzie a 27 de articole nu a găsit o legătură clară între suplimentele proteice și durerea musculară după un singur antrenament (${pubmed('24435468', 'Pasiakos și colab., 2014')}). De obicei trece singură în câteva zile.</p>
<h3>Trebuie să beau proteina imediat după antrenament?</h3>
<p>Nu neapărat. Într-o meta-analiză, după ce s-a ținut cont de totalul de proteine din zi, momentul nu a mai contat (${pubmed('24299050', 'Schoenfeld și colab., 2013')}). O bei când îți e comod; important este totalul zilei.</p>
<h3>Glutamina ajută la recuperare?</h3>
<p>Dovezile sunt amestecate: un studiu mic, la doze mari, a găsit diferențe, altele nu. În UE nu are nicio mențiune de sănătate autorizată. La Recovery Glutamin, eticheta indică o porție de 4000 mg pe zi.</p>
`;

const SOURCES = sources([
  src('Pasiakos SM și colab. Effects of protein supplements on muscle damage, soreness and recovery of muscle function and physical performance: a systematic review. Sports Med. 2014;44(5):655-70.', '24435468', '10.1007/s40279-013-0137-7'),
  src('Davies RW și colab. The Effect of Whey Protein Supplementation on the Temporal Recovery of Muscle Function Following Resistance Training: A Systematic Review and Meta-Analysis. Nutrients. 2018;10(2):221.', '29462923', '10.3390/nu10020221'),
  src('Jäger R și colab. International Society of Sports Nutrition Position Stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.', '28642676', '10.1186/s12970-017-0177-8'),
  src('Legault Z și colab. The Influence of Oral L-Glutamine Supplementation on Muscle Strength Recovery and Soreness Following Unilateral Knee Extension Eccentric Exercise. Int J Sport Nutr Exerc Metab. 2015;25(5):417-26.', '25811544', '10.1123/ijsnem.2014-0209'),
  src('Candow DG și colab. Effect of glutamine supplementation combined with resistance training in young adults. Eur J Appl Physiol. 2001;86(2):142-9.', '11822473', '10.1007/s00421-001-0523-y'),
  src('Burke LM și colab. Carbohydrates for training and competition. J Sports Sci. 2011;29 Suppl 1:S17-27.', '21660838', '10.1080/02640414.2011.585473'),
  SRC_REG432,
]);

const RELATED = related([
  { handle: 'carbohidrati-dupa-antrenament-refacerea-glicogenului', title: 'Carbohidrați după antrenament: cât și când mănânci', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-carbohidrati-dupa-antrenament-refacerea-glicogenului-din-sedinta-foto-sala-cluster-3.jpg?v=1795348942', summary: 'Carbohidrații contează cel mai mult când ai două sesiuni la mai puțin de 4 ore distanță.' },
  { handle: 'glutamina-beneficii', title: 'Glutamina: ce este, cum se ia și ce spune UE', img: 'https://cdn.shopify.com/s/files/1/0917/5138/3415/articles/blog-l-glutamina-beneficii-recovery-glutamin-future-trends-in-1781255665651.png?v=1792127895', summary: 'Un aminoacid neesențial, fără mențiuni autorizate în UE; ce scrie pe eticheta Recovery Glutamin.' },
]);

const META = {
  handle: 'suplimente-recuperare-dupa-antrenament',
  title: 'Suplimente pentru recuperare după antrenament: ce are dovezi',
  seoTitle: 'Suplimente pentru recuperare după antrenament: ce alegi',
  seoDesc: 'Suplimente pentru recuperare după antrenament: ce are mențiuni autorizate în UE, ce arată studiile despre proteină, creatină, glutamină și magneziu.',
  summary: 'Pentru recuperarea după antrenament, cele mai bune dovezi le au proteina din zer (dacă nu ajungi la proteine din mâncare), carbohidrații, când antrenamentele sunt apropiate, și creatina monohidrată, 3–5 g pe zi. Magneziul are rost când aportul e mic, iar glutamina și EAA nu au mențiuni de sănătate autorizate în UE.',
  keyword: 'suplimente recuperare',
  tags: ['Suplimente de sală', 'hub:suplimente-sala', 'intent:cum-alegi:suplimente-recuperare'],
  imageAlt: '',
  intrebariRadar: ['Ce suplimente sunt bune pentru recuperare după antrenament?'],
};

write(dir, META, [SHORT, BODY, SOURCES, DISCLAIMER, AUTHOR, RELATED], ['repar', 'accelereaz', 'reduce febra', 'scapi de', 'doms', 'refacere musculară', 'regenere'], ['reface', 'repar', 'febr']);
