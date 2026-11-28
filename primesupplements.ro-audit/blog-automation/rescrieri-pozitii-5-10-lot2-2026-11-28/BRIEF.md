# Brief pentru agenții de rescriere – lotul 2, pozițiile 5–10 (28.11.2026)

**Context.** Magazinul e primesupplements.ro (Shopify), proprietar Marius. Pe 28.11 a dat o aprobare generală pentru rescrierea articolelor de pe pozițiile 5–10, ca să urce în top 3.

**Modelul de urmat** e lotul 1, terminat azi:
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

## Date Search Console (29.10–25.11.2026)
Fiecare căutare are formatul „căutare clicuri|afișări|poziție”. Paranteza de după numele articolului dă afișările, poziția medie și clicurile pe toată pagina.

- **cand-se-ia-proteina** (1.392 de afișări, poziția 5,8, 14 clicuri):
  - proteine inainte sau dupa antrenament 0|31|10,0
  - cand se ia proteina 0|27|5,2
  - cand se ia proteina inainte sau dupa antrenament 0|19|9,3
  - proteina inainte sau dupa antrenament 0|17|6,5
  - proteina se ia inainte sau dupa antrenament 0|16|7,5
  - proteine noapte 0|5|6,2
  - cum se ia proteina 0|4|10,5
- **creatina-si-proteina-impreuna** (1.228 de afișări, poziția 5,0, 29 de clicuri):
  - creatina si proteina in acelasi timp 1|18|5,5
  - proteina si creatina 0|16|11,9
  - creatina si proteina 0|12|12,5
  - proteina creatina 0|10|16,3
  - proteine si creatina 0|10|18,9
  - proteina cu creatina 0|9|21,4
  - proteina vs creatina 0|7|7,6
- **cum-se-ia-creatina** (1.109 de afișări, poziția 7,2, 2 clicuri):
  - cate grame de creatina se ia pe kg 0|19|6,9
  - cum se ia creatina 0|15|11,6
  - cate grame de creatina se ia pe zi 0|10|32,2
  - cum se bea creatina 0|3|10,3
  - cata creatina se ia pe zi 0|3|17,3
  - creatina plic 0|2|10,5
  - Pe tot site-ul: „cate grame de creatina se ia pe kg” are 80 de afișări (poziția 8,5), iar „cum se ia creatina” 57 (poziția 10,5).
  - **Intenția acestui articol este DOZA:** grame pe zi, pe kg, cum se amestecă. Momentul zilei e tema articolului `cand-se-ia-creatina-inainte-sau-dupa-antrenament`: aici pui doar un link spre el și nu concurezi cu el.
- **creatina-si-retentia-de-apa** (1.292 de afișări, poziția 6,4, 9 clicuri):
  - creatina retine apa in corp 0|23|7,1
  - creatina cu electroliti 0|19|37,2
  - creatina deshidrata 0|2|4,5
- **ce-este-creatina** (635 de afișări, poziția **32,6**, 0 clicuri) și **la-ce-ajuta-creatina-mentiunea-autorizata** (34 de afișări, poziția 7,4, 0 clicuri) au aceeași intenție și se **comasează**: `la-ce-ajuta-…` primește redirect 301 spre `ce-este-creatina`. Căutările:
  - la ce ajuta creatina 0|80|49,5
  - creatina ce este 0|62|50,2
  - creatina monohidrata beneficii 0|57|45,9
  - beneficii creatina 0|57|51,5
  - creatina beneficii 0|32|44,9
  - la ce te ajuta creatina 0|28|6,7
  - ce este creatina 0|24|36,5
  - creatina masa musculara 0|20|38,2
  - creatina monohidrata afecteaza ficatul 0|15|56,3
  - creatina efecte negative 0|12|44,3
  - „Beneficiile” se tratează cinstit: o singură mențiune UE, plus ce au studiat cercetătorii, fără promisiuni.
- **Retușuri.** Articolele de mai jos sunt deja 100/100. Schimbi doar titlul, titlul SEO, meta descrierea și primul paragraf; eventual adaugi un H2 pentru o căutare reală care lipsește.
  - **epa-dha-explicate-cat-omega-3-trebuie-zi** (1.937 de afișări, poziția 6,4, 51 de clicuri):
    - cat epa si dha se ia pe zi 1|37|5,7
    - cate pastile de omega 3 se ia pe zi 0|27|**33,3**
    - ce este epa si dha 0|16|55
    - ce inseamna epa 0|13|9,6
    - ce cantitate de omega 3 se ia pe zi 0|8|8,5
    - cat timp se ia omega 3 0|4|20,8
  - **leucina-aminoacidul-cheie-muschi** (1.870 de afișări, poziția 7,0, 29 de clicuri):
    - leucina 5|555|7,7
    - unde se găsește 0|109|5,3
    - leucina aminoacid 0|76|8,2
    - ce este leucina 0|55|6,6
    - leucina alimente 0|48|3,4
    - leucina formula 0|34|6,2
    - l-leucina 0|31|13,2
    - l-izoleucina 0|20|14,2
    - alimente bogate in leucina 0|15|5,3
  - **vitamina-c-fierul-iei-impreuna** (1.373 de afișări, poziția 6,9, 10 clicuri):
    - fierul se ia cu vitamina c 1|86|7,8
    - fier si vitamina c 0|30|13,1
    - fier vitamina c 0|14|28
    - fier cu vitamina c 0|13|18,4
  - **cand-se-ia-creatina-inainte-sau-dupa-antrenament** (1.406 de afișări, poziția 6,8, **4** clicuri). Aici tratezi doar momentul; pentru doză pui link spre `cum-se-ia-creatina`.
    - cand se ia creatina dimineata sau seara 2|12|3,3
    - cand se ia creatina inainte sau dupa antrenament 0|42|12,0
    - creatina inainte sau dupa antrenament 0|39|8,6
    - creatina se ia inainte sau dupa antrenament 0|16|8,4
    - cand se ia creatina 0|11|34,5
    - creatina seara 0|5|9,0

**Backup-urile** (corpul vechi, id, titlu, metafield-uri) sunt în `../../backups/blog-pozitii-5-10-lot2-2026-11-28/<handle>.json` (din `blog-automation/<folder>/`: `primesupplements.ro-audit/backups/…`), în câmpul `body`.
