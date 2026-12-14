// 14.12.2026 – editările pe articolele publicate: linkuri interne spre ținte/ghiduri (max. 3 pe articol)
// + completările minime GEO (dată, nota „Cine scrie”, limitele dovezilor), ca fiecare articol să rămână 100/100/100.
// cine: 'lung' | 'scurt' | null; data: true = adaugă data în disclaimer (articolele care au deja „Cine scrie”);
// limite: textul de după „Lucrările de mai jos au și limite:”; reps: [vechi (unic), nou].
const L = (href, text) => `<a href="${href}">${text}</a>`;
const CE = '/blogs/news/ce-este-creatina', GC = '/pages/ghid-creatina', GP = '/pages/ghid-proteine', GA = '/pages/ghid-aminoacizi',
  GPW = '/pages/ghid-pre-workout', GG = '/pages/ghid-gainer', GCE = '/blogs/news/gainer-ce-este-cum-functioneaza-cine-are-nevoie',
  EAA = '/blogs/news/aminoacizi-esentiali-ce-sunt', BCAA = '/blogs/news/bcaa-ce-sunt-si-beneficii', IZ = '/blogs/news/izolat-proteic-beneficii',
  SALA = '/collections/suplimente-sala';

export default {
  // ---------- canibalizare ----------
  'ceai-diuretic-sfatul-medicului-cauze-retentie-apa': {
    cine: 'lung', limite: null,
    reps: [['Diureticele adevărate sunt medicamente cu prescripție; un ceai nu le ține locul.</p>',
      `Diureticele adevărate sunt medicamente cu prescripție; un ceai nu le ține locul. Despre alimentele și băuturile numite „diuretice naturale” am scris separat, în ${L('/blogs/news/diuretice-naturale-alimente-bauturi', 'diuretice naturale: alimente și băuturi')}.</p>`]],
  },
  // ---------- creatină ----------
  'creatina-monohidrat-sau-alte-forme': {
    cine: null, limite: null,
    reps: [['se schimbă însoțitorul.</p>',
      `se schimbă însoțitorul. Ce este creatina și cum funcționează în mușchi explicăm în ${L(CE, 'ce este creatina')}, iar toate articolele despre ea sunt adunate în ${L(GC, 'ghidul complet despre creatină')}.</p>`]],
  },
  'cu-ce-se-combina-creatina': {
    cine: 'lung', limite: 'loturi mici, mai ales bărbați tineri, măsurători de laborator pe câteva zile și niciuna pe produsele noastre.',
    reps: [['consumi suficiente lichide pe parcursul zilei.</p>',
      `consumi suficiente lichide pe parcursul zilei. Dacă abia începi, citește întâi ${L(CE, 'ce este creatina și cum funcționează')}; restul întrebărilor au răspuns în ${L(GC, 'ghidul nostru despre creatină')}.</p>`]],
  },
  'creatina-femei-beneficii-doza-mituri': {
    cine: 'lung', limite: null,
    reps: [['Suplimentul alimentar conține creatină monohidrată, adică aceeași formă, indiferent cine o ia.',
      `Suplimentul alimentar conține creatină monohidrată, adică aceeași formă, indiferent cine o ia. Pe larg, în ${L(CE, 'ce este creatina și ce spune mențiunea UE')} și în ${L(GC, 'ghidul complet despre creatină')}.`]],
  },
  'creapure-vs-creatina-monohidrata-obisnuita': {
    cine: 'lung', limite: 'multe au loturi mici și durate scurte, analizele de puritate au privit produse din comerț, nu tuburile noastre, iar niciuna nu compară direct două mărci.',
    reps: [['ce se potrivește rutinei mele?”.</p>',
      `ce se potrivește rutinei mele?”. Dacă vrei să pornești de la bază, vezi ${L(CE, 'ce este creatina monohidrată')} și ${L(GC, 'ghidul complet despre creatină')}.</p>`]],
  },
  'pre-workout-cu-creatina': {
    cine: 'lung', limite: 'au studiat ingredientele separat, nu un pre-workout anume, pe loturi mici, iar niciuna nu a folosit Nitrox No-Stim.',
    reps: [['aduni creatina din ambele produse, ca să nu depășești doza zilnică recomandată de pe eticheta creatinei (3–5 g de creatină pe zi).',
      `aduni creatina din ambele produse, ca să nu depășești doza zilnică recomandată de pe eticheta creatinei (3–5 g de creatină pe zi). Celelalte variante sunt în colecția ${L('/collections/suplimente-pre-workout', 'suplimente pre-workout')}, iar ghidurile, în ${L(GPW, 'ghidul complet despre pre-workout')} și ${L(GC, 'ghidul despre creatină')}.`]],
  },
  'ce-suplimente-iau-culturistii': {
    cine: null, data: true, limite: 'recenziile despre culturism se bazează mai ales pe studii de caz și pe loturi mici de sportivi naturali, iar niciuna nu a folosit produsele noastre.',
    reps: [['crește doar rigoarea cu care sunt folosite.</p>',
      `crește doar rigoarea cu care sunt folosite.</p>\n<p>Pentru creatină, pornește de la ${L(CE, 'ce este creatina și cum funcționează')}; toate articolele noastre despre ea sunt în ${L(GC, 'ghidul complet despre creatină')}.</p>`]],
  },
  // ---------- gainer ----------
  'gainer-pentru-masa-musculara': {
    cine: 'lung', limite: null,
    reps: [['>Optimizarea aportului de proteine pentru începători</h2>', '>Câtă proteină îți trebuie ca începător?</h2>'], ['href="#optimizare-proteine">Optimizarea aportului de proteine pentru începători<', 'href="#optimizare-proteine">Câtă proteină îți trebuie ca începător?<'],
      ['ceea ce poate reduce disconfortul digestiv adesea asociat cu dietele hipercalorice.',
        `ceea ce poate reduce disconfortul digestiv adesea asociat cu dietele hipercalorice. Dacă vrei întâi baza, citește ${L(GCE, 'ce este un gainer și cum funcționează')}; restul articolelor sunt în ${L(GG, 'ghidul complet despre gainer')}.`]],
  },
  'gainer-sau-proteina': {
    cine: 'scurt', limite: 'loturi mici, durate scurte și niciuna nu a folosit produsele noastre.',
    reps: [['la proteinele per porție, la lista de ingrediente și la alergeni.',
      `la proteinele per porție, la lista de ingrediente și la alergeni. Pe larg: ${L(GCE, 'ce este un gainer')} și ${L(GG, 'ghidul despre gainer')}.`]],
  },
  'gainerul-te-ingrasa-surplus-caloric-sau-grasime': {
    cine: 'scurt', limite: null,
    reps: [['Un gainer te poate ajuta la prima, iar a doua depinde de felul în care îl folosești.',
      `Un gainer te poate ajuta la prima, iar a doua depinde de felul în care îl folosești. Vezi ${L(GCE, 'ce este un gainer')} și ${L(GG, 'ghidul despre gainer')}.`]],
  },
  // ---------- aminoacizi ----------
  'eaa-post-intermitent-rupe-postul-nu': {
    cine: 'lung', limite: 'nicio lucrare nu a studiat EAA în timpul postului intermitent, iar studiile despre aminoacizi au loturi mici și durate scurte.',
    reps: [['L-fenilalanină, L-treonină, L-metionină și L-triptofan.</p>',
      `L-fenilalanină, L-treonină, L-metionină și L-triptofan. Lista completă și alimentele care îi conțin sunt în ${L(EAA, 'aminoacizii esențiali: ce sunt și lista celor 9')}, iar restul articolelor, în ${L(GA, 'ghidul complet despre aminoacizi')}. Pentru EAA nu există mențiune de sănătate autorizată în UE (<a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">Regulamentul (UE) nr. 432/2012</a>).</p>`]],
  },
  'leucina-aminoacidul-cheie-muschi': {
    cine: 'lung', limite: 'cele mai multe au măsurat sinteza proteică pe câteva ore, în laborator, pe loturi mici, nu masa musculară pe termen lung.',
    reps: [['un produs EAA are în plus ceilalți aminoacizi esențiali din formulă.',
      `un produs EAA are în plus ceilalți aminoacizi esențiali din formulă. Diferențele le găsești în ${L(EAA, 'aminoacizii esențiali: ce sunt')} și în ${L(BCAA, 'BCAA: ce sunt aminoacizii ramificați')}.`]],
  },
  'bcaa-ce-sunt-si-beneficii': {
    cine: 'lung', limite: null,
    reps: [['fără calorii semnificative din alte surse.</p>',
      `fără calorii semnificative din alte surse. Despre setul complet citește ${L(EAA, 'aminoacizii esențiali (EAA): ce sunt și lista lor')}; toate articolele sunt în ${L(GA, 'ghidul complet despre aminoacizi')}.</p>`]],
  },
  'eaa-vegetarieni-completezi-aminoacizii': {
    cine: 'scurt', limite: null,
    reps: [['unde fiecare sursă are un profil mai puțin echilibrat decât al unui ou sau al zerului.',
      `unde fiecare sursă are un profil mai puțin echilibrat decât al unui ou sau al zerului. Lista celor 9 e în ${L(EAA, 'aminoacizii esențiali: ce sunt')}, iar restul, în ${L(GA, 'ghidul despre aminoacizi')}.`]],
  },
  // ---------- proteine ----------
  'cea-mai-buna-proteina-whey': {
    cine: null, limite: null,
    reps: [['La Pure Isolate, 100 g de proteine costă 29,31 lei, față de 23,93 lei la Prime Whey 2 kg.',
      `La Pure Isolate, 100 g de proteine costă 29,31 lei, față de 23,93 lei la Prime Whey 2 kg. Ce aduce izolatul, pe larg: ${L(IZ, 'izolatul proteic din zer explicat')}; toate articolele despre proteine sunt în ${L(GP, 'ghidul complet despre proteine')}.`]],
  },
  'izolat-vs-concentrat-proteic': {
    cine: 'lung', limite: 'studiile pe sinteza proteică au loturi mici de bărbați tineri și durate de câteva ore, iar valorile nutriționale vin din etichetele produselor, nu din analize proprii.',
    reps: [['<h2 id="tabel">Pure Isolate vs Prime Whey, cifră cu cifră</h2>\n',
      '<h2 id="tabel">Pure Isolate vs Prime Whey, cifră cu cifră</h2>\n<p>Tabelul de mai jos pune alături valorile de pe etichetele Pure Isolate și Prime Whey (Bourbon Vanilla), la 100 g și pe porție, ca să vezi cifră cu cifră unde diferă izolatul de concentratul din zer.</p>\n'],
      ['care scoate o parte mai mare din grăsimi și din lactoză, așa că pe 100 g de pudră rămân mai multe proteine.',
        `care scoate o parte mai mare din grăsimi și din lactoză, așa că pe 100 g de pudră rămân mai multe proteine. Ce este izolatul și pentru cine e potrivit explicăm în ${L(IZ, 'izolatul proteic din zer, pe larg')}; restul articolelor sunt în ${L(GP, 'ghidul complet despre proteine')}.`]],
  },
  'efecte-secundare-proteina-whey': {
    cine: 'lung', limite: 'cele despre lactoză au loturi mici și au folosit lapte, nu pudre proteice, iar niciuna nu a folosit produsele noastre.',
    reps: [['(de exemplu glicina și L-lizina din Prime Whey).</p>',
      `(de exemplu glicina și L-lizina din Prime Whey). Toate articolele despre proteina din zer sunt adunate în ${L(GP, 'ghidul complet despre proteine')}.</p>`]],
  },
  'proteina-whey-1-kg-sau-2-kg-cum-alegi': {
    cine: null, data: true, limite: 'pozițiile oficiale dau intervale pentru sportivi în general, iar calculele de porții și de durată sunt făcute de noi, din etichete.',
    reps: [['Alegi mărimea după cât de des iei proteină și cât de sigur ești pe aromă; pudra este aceeași.',
      `Alegi mărimea după cât de des iei proteină și cât de sigur ești pe aromă; pudra este aceeași. Celelalte întrebări despre proteina din zer au răspuns în ${L(GP, 'ghidul complet despre proteine')}.`]],
  },
  'retete-rapide-proteina-whey-micul-dejun': {
    cine: 'lung', limite: 'recomandările de porții sunt pentru adulți care se antrenează, în general, iar rețetele și timpii sunt ai noștri, nu verificați în studii.',
    reps: [['o banană și o linguriță de unt de arahide. Amesteci', `o banană și o linguriță de ${L('/products/unt-de-arahide', 'unt de arahide')}. Amesteci`],
      ['Diferențele le compari în ghidul <a href="/blogs/news/izolat-vs-concentrat-proteic">Izolat vs concentrat proteic</a>.',
        `Diferențele le compari în ghidul <a href="/blogs/news/izolat-vs-concentrat-proteic">Izolat vs concentrat proteic</a>, iar restul, în ${L(GP, 'ghidul complet despre proteine')}.`]],
  },
  // ---------- pre-workout ----------
  'pre-workout-ce-contine-cum-alegi': {
    cine: null, data: true, limite: 'dozele din studii vin din loturi mici, de regulă cu un singur ingredient, nu cu amestecul dintr-un pre-workout.',
    reps: [['Pentru antrenamentele de seară, alegerea firească este <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>.',
      `Pentru antrenamentele de seară, alegerea firească este <a href="/products/nitrox-no-stim">Nitrox No-Stim</a>. Toate articolele noastre pe temă sunt în ${L(GPW, 'ghidul complet despre pre-workout')}.`]],
  },
  'ce-este-un-pre-workout-fara-cofeina': {
    cine: 'lung', limite: 'au studiat ingredientele separat, pe loturi mici și pe durate scurte; niciuna nu a folosit Nitrox NO-STIM.',
    reps: [['Mai multe produse din această categorie găsești în colecția <a href="/collections/suplimente-pre-workout">suplimente pre-workout</a>.',
      `Mai multe produse din această categorie găsești în colecția <a href="/collections/suplimente-pre-workout">suplimente pre-workout</a>, iar articolele, în ${L(GPW, 'ghidul complet despre pre-workout')}.`]],
  },
  // ---------- suplimente sală ----------
  'suplimente-pentru-sala-ce-iti-trebuie-la-inceput': {
    cine: 'lung', limite: null,
    reps: [['>Creatina monohidrată: al doilea</h2>', '>Creatina monohidrată: de ce e a doua?</h2>'], ['href="#creatina">Creatina monohidrată: al doilea<', 'href="#creatina">Creatina monohidrată: de ce e a doua?<'],
      ['Calculul pas cu pas e în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>.',
        `Calculul pas cu pas e în ghidul <a href="/blogs/news/cata-proteina-trebuie-zi-calcul-greutate-obiectiv">câtă proteină pe zi îți trebuie</a>, iar restul, în ${L(GP, 'ghidul complet despre proteine')}.`],
      ['Efectul benefic apare la un consum zilnic de 3 g, iar mențiunea se adresează adulților care fac exe',
        `Pe larg, în ${L(GC, 'ghidul complet despre creatină')}. Efectul benefic apare la un consum zilnic de 3 g, iar mențiunea se adresează adulților care fac exe`]],
  },
  'suplimente-pentru-crossfit': {
    cine: null, data: true, limite: null,
    reps: [['carbohidrații în băutură și pre-workout-ul depind de cât durează sesiunea și de cum tolerezi cafeina.',
      `carbohidrații în băutură și pre-workout-ul depind de cât durează sesiunea și de cum tolerezi cafeina. Le găsești grupate în colecția ${L(SALA, 'suplimente pentru sală')}.`]],
  },
  'suplimente-pentru-box-si-sporturi-de-lupta': {
    cine: null, data: true, limite: null,
    reps: [['au rost suplimentele care completează mâncarea: proteine, creatină și carbohidrați.',
      `au rost suplimentele care completează mâncarea: proteine, creatină și carbohidrați. Le găsești grupate în colecția ${L(SALA, 'suplimente pentru sală')}.`]],
  },
  // ---------- unt de arahide ----------
  'unt-arahide-migdale-caju-comparatie-nutritionala': {
    cine: 'unt', limite: 'recomandările de proteine sunt pentru sportivi în general, iar valorile nutriționale vin din etichetele produselor, nu din analize proprii.',
    reps: [['îl descrie ca bogat în fibre, conform declarației nutriționale.',
      `îl descrie ca bogat în fibre, conform declarației nutriționale. Cum îl folosește un sportiv, cu porții și idei, am scris în ${L('/blogs/news/unt-de-arahide-beneficii-sportivi', 'untul de arahide pentru sportivi')}.`]],
  },
};
