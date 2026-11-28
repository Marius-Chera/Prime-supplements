# Curățarea mențiunilor de sănătate de pe blog – 28.11.2026

Cererea lui Marius: „Curăț blogul” (DE-FACUT, punctul 3).

## Ce s-a făcut
1. **Scanare live:** toate cele 167 de articole publicate (din sitemap, doar textul articolului, fără subsol). 99 de articole aveau 412 fraze cu termeni sensibili (boală, tratament, glicemie, tensiune, ficat, slăbit etc.), după ce am scos formulările corecte („discută cu medicul”, „nu există mențiune” etc.). Scripturile: `scan2.mjs`, `fraze.mjs`, `risc.mjs`.
2. **Verificare frază cu frază** după `GHID-REDACTIONAL.md` §3 și Reg. (UE) 432/2012 (3 loturi): `verdict-lot1..3.json`. Din 429 de elemente, 267 au rămas (descrieri neutre, mențiuni autorizate) și 175 de schimbări au fost propuse (130 de reformulări, 45 de ștergeri, inclusiv titluri).
3. **Aplicare** pe 43 de articole (`SCHIMBARI-TOATE.json`; cele 9 propuse pentru ascundere nu au fost atinse): **136 de schimbări aplicate** în corp, titluri și 2 meta description. Copia de dinainte e în `backups/SLUG.html` și `SLUG.meta.json`. Jurnalele sunt în `log-grupa1..4.json`. Handle-urile, publicarea, imaginile, autorul și etichetele au rămas neschimbate.
4. **Verificarea pe site** (`verificare-site.json`): în niciunul dintre cele 43 de articole nu mai apare vreo frază veche și nu există litere chirilice sau diacritice cu sedilă. 12 pasaje nu au fost găsite (`prospect-spirulina…`: 7, `creatina-si-retentia-de-apa`: 5), pentru că textul lor se schimbase deja. Frazele vechi nu mai apar nici acolo.

Revenire: corpul din `backups/SLUG.html` se pune înapoi cu `articleUpdate`.

## Rămâne la decizia lui Marius
**Ascundere + redirect 301** (9 articole, construite în jurul unui efect interzis; la fel ca pe 13.11, unpublish, nu ștergere):
combinatii-arzatoare-de-grasimi, l-carnitina-pentru-slabit-pareri, arzatoarele-de-grasimi-functioneaza, ashwagandha-in-cat-timp-face-efect, aminoacizi-rezultate-in-cat-timp, cum-alegi-un-arzator-de-grasimi, l-carnitina-rezultate, glutamina-dieta-slabit-are-sens, proteina-whey-satietatea-te-ajuta-controlul-foamei.

**Rescriere completă** (18 articole; frazele cele mai grave sunt deja corectate, dar unghiul articolului rămâne problematic; se rescriu după ghid, cu surse PubMed, la fel ca rescrierile din 13.11):
intra-workout-dozaj-optim-carbohidrati-combatere-stres (handle cu „combatere-stres” → handle nou + redirect), ce-este-intra-workout, prospect-spirulina-cum-sa-alegi-spirulina-de, potasiu-si-retentia-de-apa, cum-combini-aminoacizii-esentiali, arzatoare-de-grasimi-efecte-secundare, cum-se-ia-arzatorul-de-grasimi, vitamine-b12-90-zile-vitamina-d3-k2, ashwagandha-ksm-66-beneficii, magneziu-bisglicinat-rezultate-30-de-zile, suplimente-de-fibre-pe-varste (secțiune și celulă de tabel rămase goale), thermo-core-ghid, ovaz-instant-secrete-nutritie-crema-ovaz-energie (handle cu „energie”), alpinia-galanga-beneficii, fibre-dieta-antiinflamatoare, oboseala-post-antrenament-batoane-proteice, crema-de-orez-dimineata, glutamina-beneficii.

## Limitări
- Scanarea caută cuvinte. Promisiunile implicite (ex. „energie”, „refacere”, „somn” fără cuvintele din listă) nu au fost toate prinse. Rescrierile complete le acoperă.
- Cardurile „Articole similare” arată titlul nou abia după ce se actualizează cache-ul temei.

## Completare: titlul și descrierea din Google (SEO)
După schimbarea titlurilor, titlul SEO (`global.title_tag`) rămăsese pe varianta veche la 18 articole. Acum titlul SEO e egal cu titlul nou al articolului. Am rescris și 9 meta description-uri care promiteau energie, refacere, recuperare sau cortizol (inclusiv la ovăz instant). Titlul articolului despre aminoacizi a devenit „Cum combini aminoacizii esențiali cu BCAA”, fără „pentru recuperare”. Valorile vechi sunt în `backups/SEO-VECHI-titlu-descriere-21-articole.json`. Au rămas cum erau, fiind mențiuni UE autorizate: „Vitamina D și imunitatea: ce spune UE” și „Crom și glicemie: ce spune mențiunea aprobată de UE”.

## 29.11: cele 9 articole, ascunse + redirect 301 (Marius: „Da, ascunde-le”)
Articolele au fost ascunse (`isPublished: false`), nu șterse. Rămân în admin cu tot conținutul, iar o copie a textului publicat e în `backups/ascunse/`. Toate redirecturile sunt verificate pe site și întorc 301.

| Articol ascuns | Redirect 301 spre |
|---|---|
| combinatii-arzatoare-de-grasimi | /blogs/news/arzatoare-de-grasimi-efecte-secundare |
| arzatoarele-de-grasimi-functioneaza | /blogs/news/arzatoare-de-grasimi-efecte-secundare |
| cum-alegi-un-arzator-de-grasimi | /blogs/news/thermo-core-ghid |
| l-carnitina-pentru-slabit-pareri | /blogs/news/l-carnitina-pentru-cine-este-potrivita |
| l-carnitina-rezultate | /blogs/news/l-carnitina-pentru-cine-este-potrivita |
| ashwagandha-in-cat-timp-face-efect | /blogs/news/ashwagandha-ksm-66-beneficii |
| aminoacizi-rezultate-in-cat-timp | /blogs/news/aminoacizi-esentiali-ce-sunt |
| glutamina-dieta-slabit-are-sens | /blogs/news/cand-se-ia-glutamina |
| proteina-whey-satietatea-te-ajuta-controlul-foamei | /blogs/news/proteina-cum-alegi-pudra-proteica-calitate |

Revenire: în admin, articolul → Vizibil, apoi ștergi redirectul din Navigare → Redirecționări URL.
