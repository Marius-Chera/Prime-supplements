# Brief pentru agenții de rescriere – lotul 3, pozițiile 5–10 (29.11.2026)

**Context.** Magazinul e primesupplements.ro (Shopify), proprietar Marius. Pe 28.11 a dat o aprobare generală pentru rescrierea articolelor de pe pozițiile 5–10, ca să urce în top 3.

**Modelul de urmat** sunt loturile 1 și 2 (28.11):
- **șablon:** `../rescrieri-pozitii-5-10-2026-11-28/build-magneziu-seara.mjs`, `build-d3-k2.mjs`, `build-scortisoara.mjs` (citește cel puțin unul integral), plus `lib.mjs` din acest folder (productBox, table, sources, related, build, pubmed, REG, A, REG_SRC);
- **retuș** (articol deja 100/100): `../rescrieri-pozitii-5-10-2026-11-28/build-creapure.mjs`. Pornește din corpul din backup și schimbă doar ce trebuie.

## Reguli obligatorii (de la proprietar, nenegociabile)
1. **Doar mențiuni de sănătate autorizate în UE** (Reg. 432/2012): formulate exact, cu link spre `REG` și numai dacă produsul îndeplinește condiția de doză.
   - Interzise: promisiuni de slăbire sau vindecare, „previne”, „tratează”, „detox”, „arde grăsimi”.
   - Nu prezinți ca efect „energie”, „refacere” sau „recuperare”.
   - „Performanță” apare doar în mențiunea exactă a creatinei: „creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate”, la un consum zilnic de 3 g. Copiaz-o din articolele existente.
2. **Nu numești nicăieri furnizorul sau fabrica produselor.** Marca este „Prime Supplements”, nu „Prime” singur ca nume de firmă. „Prime Whey” și „Prime Health” sunt OK ca nume de produs.
3. **Nu schimbi** handle-ul, data de publicare, imaginea principală sau etichetele (tags).
4. **Faptele despre produs** vin DOAR din corpul vechi (backup) sau din `https://primesupplements.ro/products/<handle>.js` (curl, câmpul description). Nu inventezi cifre. Calculele se marchează „calcul aproximativ”.
5. **Surse:** 3–6 lucrări PubMed distincte, fiecare verificată cu eutils.
   - esummary pentru autori, an, titlu și doi;
   - efetch cu rettype=abstract, ca să citești ce spune lucrarea;
   - scrii doar ce spune rezumatul;
   - le refolosești pe cele din `../SURSE-PUBMED.md` când se potrivesc.
6. **Stil:**
   - română corectă, cu diacritice (ș ț cu virgulă), ghilimele „ ” și liniuța –;
   - persoana a II-a și fraze scurte;
   - fără „AI”;
   - vocea autorului: „sportivii cu care lucrăm”;
   - fără numele altor mărci de suplimente.
7. **Structura articolului, în ordine:**
   - caseta „Pe scurt”, cu 4 puncte;
   - primul paragraf `<p><strong>…răspuns direct la căutarea principală…</strong> …</p>`, care începe cu cuvântul-cheie;
   - cuprinsul, cu ancore;
   - cel puțin 5 H2, fiecare cu id;
   - cel puțin un tabel;
   - 2 casete de produs și un link spre colecție;
   - cel puțin 2 linkuri spre alte articole din `/blogs/news/`;
   - H2-ul `<h2 id="intrebari-frecvente">Întrebări frecvente</h2>`, cu 5–6 `<h3>` care se termină cu „?”;
   - sursele, disclaimerul și autorul;
   - „Articole Similare”: 3 articole, doar publicate. Imaginea reală se ia din og:image de pe `https://primesupplements.ro/blogs/news/<handle>` sau din corpul vechi.
8. **Titlul** are cel mult 65 de caractere și începe cu cuvântul-cheie. **Titlul SEO** are cel mult 60 de caractere, iar **meta descrierea** 140–155. Toate trei se scriu pentru clic pe căutarea principală din datele GSC de mai jos.

## Verificare înainte să raportezi
1. Rulează `node build-<x>.mjs`. Afișează lungimile și cuvintele de urmărit.
2. Rulează `node ../scor-articol.mjs <handle>.html <handle>.meta.json`. Rezultatul trebuie să fie **100 SEO / 100 AI**.
3. Rulează `node ../neleg.mjs <handle>.html`. Nu trebuie să afișeze nicio linie.
4. Caută singur în text: slăb, ard, vindec, tratea, previn, detox, energ, recuper, refacer, perform (permis doar în mențiunea exactă a creatinei), imunit (permis doar în mențiunea exactă), furnizor.

**NU publici și NU atingi git.**

În raport pui:
- fișierele create;
- scorurile;
- titlul, titlul SEO și meta descrierea;
- lista H2;
- sursele PubMed (PMID și ce ai folosit din fiecare);
- orice afirmație de care nu ești sigur.

## Exemple suplimentare din lotul 2
Rescrieri complete: `../rescrieri-pozitii-5-10-lot2-2026-11-28/build-cand-se-ia-proteina.mjs`, `build-creatina-si-proteina.mjs`. Retușuri: `build-retus-*.mjs` din același folder.

## Articole pe care NU le atingi și NU le legi ca „Articole Similare” noi (lucrează alte sesiuni)
- pe lista de rescrieri „mențiuni”: cum-se-ia-arzatorul-de-grasimi, glutamina-beneficii, ce-este-intra-workout, potasiu-si-retentia-de-apa, crema-de-orez-dimineata, intra-workout-dozaj-…, cum-combini-aminoacizii-esentiali, arzatoare-de-grasimi-efecte-secundare, vitamine-b12-90-zile-vitamina-d3-k2, ashwagandha-ksm-66-beneficii, magneziu-bisglicinat-rezultate-30-de-zile, suplimente-de-fibre-pe-varste, thermo-core-ghid, ovaz-instant-…, alpinia-galanga-beneficii, fibre-dieta-antiinflamatoare, oboseala-post-antrenament-batoane-proteice;
- grupul despre retenția de apă: ceai-diuretic-…, diuretice-naturale-…, picioare-umflate-…, sarea-si-retentia-de-apa-…;
- lotul 4: bcaa-ce-sunt-si-beneficii, coenzima-q10-rezultate, prospect-spirulina-…, colagen…, suplimente-pentru-sala-…;
- articole ascunse (nepublicate): cand-se-ia-nac-dimineata-sau-seara, pre-workout-ce-este-cum-se-ia, la-ce-ajuta-creatina-mentiunea-autorizata. Nu le pui ca link: verifică întâi cu Admin GraphQL (`articles(query:"handle:X"){nodes{isPublished}}`) că orice articol legat e publicat.

## Date Search Console (29.10–25.11.2026; „căutare clicuri|afișări|poziție”)
Paranteza de după numele articolului: afișări pe toată pagina, poziția medie, clicuri. Când lista e scurtă, restul afișărilor sunt căutări rare, anonimizate de Google: rescrierea urmează atunci intenția din titlu.

**Rescrieri complete** (format vechi, fără FAQ sau fără surse):
- **gatit-cu-pudra-proteica** (697, 4,5, 16): cum se consuma pudra proteica 0|5|2,0. Intenție: cum gătești/coci cu pudră proteică (temperatură, rețete, greșeli).
- **dextrina-ciclica-vs-maltodextrina** (516, 7,1, 2): dextrina 0|156|8,6; dextrina ciclica 0|124|8,4; dextrina ce este 0|21|5,8. Titlul trebuie să înceapă cu „Dextrina ciclică” și să răspundă la „ce este”. Fără „energie” ca efect; mențiunea carbohidrați-efort doar dacă un produs Prime îndeplinește exact condițiile (altfel deloc).
- **proteina-din-zer-vs-vegetala** (555, 7,4, 15): proteina vegetala pentru masa musculara 0|30|15,7; ce proteină vegetală pudră are un conținut ridicat de proteine? 0|13|16,9; ce proteină vegetală pudră are puțin zahăr și puțini carbohidrați? 0|12|7,1; cele mai bune proteine din zer 0|10|43,6.
- **pauza-de-creatina** (473, 4,3, 12): creatina expira? 0|1|11. Intenție: „trebuie pauză de la creatină?” (ciclare), plus „creatina expiră?”. Link spre cum-se-ia-creatina.
- **in-cat-timp-face-efect-creatina** (602, 5,2, 10): in cat timp isi face efectul creatina 0|7|2,6; cat timp se ia creatina 0|3|5,0. Doar mențiunea UE exactă + ce au măsurat studiile (saturația musculară în zile/săptămâni), fără promisiuni de rezultate.
- **coenzima-q10-si-omega-3** (522, 6,7, 13): omega 3 si coenzima q10 0|23|12,3; coenzima q10 omega 3 0|12|18,1; coenzima q10 cu omega 3 0|12|18,5; coenzima q10 si omega 3 0|12|21,6; coenzima q10 omega 3 beneficii 0|4|16,2. Fără „energie celulară” ca efect. EPA/DHA: mențiunea pentru inimă doar cu 250 mg/zi; Q10 nu are mențiune UE.
- **crema-orez-inainte-antrenament-cand-cat-mananci** (494, 5,6, 3): crema de orez prime 1|39|5,8; prime crema de orez 0|8|4,0. Are FAQ, dar n-are surse. Fără „energie”; porția din etichetă: 45 g cu 150–200 ml de apă sau lapte rece.
- **bergamota-este-se-foloseste-suplimente** (842, 8,5, 6): ce este bergamota 1|137|10,5; bergamot 0|107|10,5; bergamota 0|65|10,2; bergamota fruct 2|63|7,8; bergamotă 0|49|7,8; bergamotă ce este 0|32|8,2; citrus bergamot 0|21|13,6. FĂRĂ colesterol, glicemie sau inimă ca efect (bergamota nu are mențiune UE). Răspuns direct: ce fel de fruct e, unde crește, la ce se folosește (ceai Earl Grey, parfumerie, arome), apoi suplimentul Citrus Bergamot doar factual (ce conține pe etichetă).

**Retușuri** (articole deja 100/100 sau aproape; titlu, titlu SEO, meta, primul paragraf, cel mult un H2 nou și cel mult o întrebare frecventă nouă):
- **coenzima-q10-ubiquinona-ubiquinol-forma-alegi** (476, 4,9, 13): coenzima q10 ubiquinol 0|27|10,2; q10 ubiquinol 1|15|9,2; ubiquinona 0|7|6,1; ubiquinona vs ubiquinol 0|3|1,7.
- **cand-se-ia-coenzima-q10-dimineata-masa-grasimi** (508, 7,0, 4): cand se ia coenzima q10 dimineata sau seara 0|42|7,0; cand se ia coenzima q10 0|5|4,0.
- **picolinat-crom-cand-se-ia-doza** (909, 4,5, 14): cand se ia cromul dimineata sau seara 1|17|1,5; picolinat de crom 0|26|8,0; cand se ia cromul 0|21|3,6; cum se ia cromul 0|7|9,3; câte capsule se ia pe zi 0|5|10,8.
- **shake-proteic-apa-lapte-diferente-alegi** (606, 6,9, 2): lapte proteic 0|114|12,9; pahar shake proteic 0|6|11,3. („Lapte proteic” = shake cu lapte; nu promite nimic.)
- **cata-vitamina-d-zi-doze-analize-greseli** (896, 5,8, 17): ce doza de vitamina d se ia pe zi 1|3|6,3; dozare vitamina d 0|9|60,8; cata vitamina d se ia pe zi 0|7|14,4; doza recomandata de vitamina d 0|5|43,6. (Are deja un link nou spre cand-se-ia-vitamina-d3-k2, pus pe 28.11; păstrează-l.)
- **cand-se-ia-glutamina** (455, 6,3, 4): cand se ia glutamina 0|53|16,3; l glutamina pt stomac 0|17|11,5. Glutamina NU are mențiune UE: la „pentru stomac” răspunzi cinstit (nu există mențiune; ce au studiat cercetătorii doar dacă ai un rezumat PubMed clar; altfel „întreabă medicul”).
- **creatina-sau-creatinina-diferenta** (879, 5,9, 7): creatina vs creatinina 2|88|3,0; creatina sau creatinina 0|70|4,2; creatinina vs creatina 0|20|2,8; diferenta dintre creatina si creatinina 0|12|5,4. În plus: un link vizibil spre ghidul principal `/blogs/news/ce-este-creatina` (dacă există un link spre `la-ce-ajuta-creatina-mentiunea-autorizata`, îl înlocuiești cu `ce-este-creatina`).

**Backup-urile** (corpul vechi, id, titlu, metafield-uri) sunt în `primesupplements.ro-audit/backups/blog-pozitii-5-10-lot3-2026-11-29/<handle>.json`, câmpul `body` (din folderul de lucru: `../../backups/blog-pozitii-5-10-lot3-2026-11-29/`).
