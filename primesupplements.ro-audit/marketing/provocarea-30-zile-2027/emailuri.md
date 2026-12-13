# E-mailurile provocării (theMarketer) – texte gata de pus în șablon

Scrise pe 13.12.2026. **Nimic nu e creat și nimic nu e trimis în theMarketer.** Fiecare e-mail se face întâi ca test către marius.chera@yahoo.com și adelina.chera@gmail.com, apoi pleacă doar cu „da”-ul lui Marius.

## Reguli comune (din `email-marketing/design/DESIGN-EMAIL-PRIME.md`)
- Antet negru cu logo-ul alb (`afiliati-logo-prime-alb.png`, 190 px), linie roșie de 4 px #ec1e24.
- Imagine principală de 600 px (fișier de 1200 px, sub 200 KB), cu alt text corect.
- Etichetă mică roșie, MAJUSCULE, 12 px, spațiere 3 px. Titlu Impact (rezervă Arial Black), 28–36 px, MAJUSCULE. Text Poppins (rezervă Arial), 15–16 px, #222, centrat.
- **Un singur buton roșu**, text alb MAJUSCULE, colțuri 3 px.
- Subsol negru: logo alb mic, datele firmei, dezabonare vizibilă și mențiunea legală pentru suplimente: „Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată. Nu depășiți doza zilnică recomandată. A nu se lăsa la îndemâna copiilor mici.”
- Semnătura: „Echipa Prime Supplements”. Sfatul săptămânii apare „de la Marius Chera, antrenor de culturism din 2009”.
- Interzis: preț tăiat, coduri noi, cuvântul „ofertă”, urgență falsă, superlative, mențiuni de sănătate neautorizate, promisiuni de kilograme.
- Fără comentarii HTML (editorul theMarketer le afișează). Salut fără prenume dacă lipsește: „Salut!”.
- Linkuri cu UTM: `?utm_source=themarketer&utm_medium=email&utm_campaign=provocare30-<cod>`; pagina: `https://primesupplements.ro/pages/provocarea-prime-30-de-zile`.
- Cardurile de produs (doar unde scrie, opțional): numele bold, prețul în MAJUSCULE și prețul pe porție. **Prețurile se reverifică în ziua trimiterii** (după Christmas Sale 21–27.12 pot fi altele). Valori la 13.12: Prime Whey 1 kg – 215 lei, 33 de porții, 6,52 lei/porție; creatină monohidrată micronizată 300 g – 69 lei, 0,69 lei pentru 3 g pe zi; cremă de orez Prime Creamy Rice 1 kg – 65 lei, 22 de porții, 2,95 lei/porție.

## Cum ajung oamenii în theMarketer (de ales de Marius, vezi README §4)
- Formularul de pe pagină creează clientul în Shopify cu etichetele `newsletter` și `provocare-2027`. Footer-ul face la fel azi, iar abonații nu trec singuri în theMarketer (`email-marketing/themarketer/SYSTEM.md`, punctul 3 din audit).
- Între 2 și 11 ianuarie, Claude citește de 2 ori pe zi clienții Shopify cu eticheta `provocare-2027` și abonare SUBSCRIBED și îi adaugă în theMarketer cu tag-ul `provocare-2027` (conectorul theMarketer; adresele nu se scriu în repo).
- Automatizarea de bun venit (E1) pornește la **„Tag added: provocare-2027”** (trigger `tag_added`, există pe cont, verificat 13.12), o singură dată pe contact.
- E-mailurile săptămânale (S1–S4) și finalul sunt campanii către segmentul „tag = provocare-2027”.

---

## E0 – Anunțul (campanie, sâmbătă 2 ianuarie 2027, 10:00)
- **Către:** segmentul „E · Implicați 180 zile” (abonați activi). Fără cumpărători neabonați.
- **Subiect (A/B):** A: „Provocarea de 30 de zile începe pe 5 ianuarie” · B: „Un plan gratuit de 4 săptămâni, de la Marius Chera”
- **Preheader:** „Antrenament, 4 obiceiuri zilnice și 500 de Prime Puncte pentru cine termină.”
- **Imagine:** `email-mihai-diaconu-crema-de-orez.jpg` (Shopify Files; Mihai Diaconu). Alt: „Mihai Diaconu în sală, cu crema de orez Prime Creamy Rice”.
- **Etichetă:** PROVOCAREA PRIME SUPPLEMENTS
- **Titlu:** 30 DE ZILE, PAS CU PAS
- **Text:**
  > Salut!
  >
  > Pe 5 ianuarie pornim **Provocarea Prime Supplements – 30 de zile**, iar tu ești invitat.
  >
  > Primești gratuit un plan de 4 săptămâni scris de Marius Chera, antrenor de culturism din 2009: antrenament de 3–4 zile pe săptămână, la sală sau acasă, reguli simple de mâncare și un tabel de bifat.
  >
  > În fiecare zi bifezi patru lucruri: antrenament sau mișcare, pași, somn și proteină la fiecare masă. O dată pe săptămână faci un check-in pe Instagram sau Facebook cu #ProvocareaPrimeSupplements.
  >
  > Cine termină (minimum 4 check-in-uri din 5) primește **500 de Prime Puncte**. Nu e tragere la sorți și nu trebuie să cumperi nimic.
  >
  > Înscrierile sunt deschise până pe 11 ianuarie.
- **Buton:** MĂ ÎNSCRIU GRATUIT → pagina (`utm_campaign=provocare30-anunt`)
- **Rând mic sub buton:** „Regulamentul complet e pe aceeași pagină.”
- **Opțional, 9 ianuarie, 18:00:** reamintire scurtă doar către cei care au deschis E0 și nu au tag-ul `provocare-2027`. Subiect: „Mai poți intra în provocare până luni”. Text de 2 rânduri + același buton. (Fără „ultima șansă”.)

## E1 – Bun venit, cu planul (automatizare, imediat după înscriere)
- **Declanșare:** tag adăugat `provocare-2027`, o singură dată pe contact, fără smart sending (pleacă imediat).
- **Subiect:** „Planul tău de 30 de zile e aici”
- **Preheader:** „Descarcă PDF-ul, printează tabelul și ne vedem pe 5 ianuarie.”
- **Imagine:** `sedinta-foto-sala-fandare-instant-oats-1.jpg` (Ana Savici). Alt: „Ana Savici la antrenament, fandare cu kettlebell”.
- **Etichetă:** BUN VENIT ÎN PROVOCARE
- **Titlu:** PLANUL TĂU E GATA
- **Text:**
  > Salut! (cu prenumele, dacă există: „Salut, [prenume]!”)
  >
  > Te-ai înscris în **Provocarea Prime Supplements – 30 de zile**. Mai jos ai planul complet: antrenamentul de sală și varianta de acasă, regulile de mâncare și tabelul de bifat.
  >
  > **Ce faci până pe 5 ianuarie:**
  > 1. Descarci planul și printezi pagina 8 (tabelul), sau o salvezi în telefon.
  > 2. Te uiți în telefon la media ta de pași din ultima săptămână și îți scrii ținta.
  > 3. **Răspunzi la acest e-mail cu numele contului tău de Instagram sau Facebook.** Așa legăm check-in-urile de adresa ta și îți putem da punctele la final.
  >
  > **Check-in-urile:** o poză sau un story pe săptămână, cu #ProvocareaPrimeSupplements și @primesupplements_ro menționat. Poza nu trebuie să arate corpul. Termene: 11, 18, 25 ianuarie, 1 și 3 februarie. Ai nevoie de 4 din 5.
- **Buton:** DESCARCĂ PLANUL (PDF) → linkul PDF-ului din Shopify Files (se urcă după aprobare, vezi README) (`utm_campaign=provocare30-bunvenit` pe linkul paginii, dacă se trimite spre pagină)
- **Sub buton:** „Ai o întrebare? Răspunde direct la acest e-mail.”
- **Notă tehnică:** adresa de răspuns a e-mailului trebuie să fie contact@primesupplements.ro (de verificat în setările campaniei). Numele de cont primite se trec în evidența privată (Google Sheet din contul contact@), nu în repo.

## S1 – Săptămâna 1 (campanie, marți 5 ianuarie 2027, 07:30)
- **Subiect:** „Ziua 1: azi începem”
- **Preheader:** „Ziua A, prima bifă și check-in-ul până luni.”
- **Imagine:** `sedinta-foto-sala-crema-de-orez-2.jpg` (Mihai Diaconu)
- **Etichetă:** SĂPTĂMÂNA 1 DIN 4
- **Titlu:** AZI E ZIUA 1
- **Text:**
  > Salut!
  >
  > Azi începe provocarea. Săptămâna asta are un singur scop: **înveți mișcările**. Faci 2–3 serii și te oprești când mai puteai face 3 repetări. Fără epuizare, fără grabă.
  >
  > **Săptămâna 1, pe scurt:**
  > - 3 antrenamente: A – B – A, cu o zi de pauză între ele;
  > - pași: media ta + 1.000;
  > - somn: cel puțin 7 ore;
  > - proteină la fiecare masă principală.
  >
  > **Check-in S1: până luni, 11 ianuarie.** O poză sau un story cu #ProvocareaPrimeSupplements și @primesupplements_ro.
  >
  > **Sfatul lui Marius Chera:** „Scrie-ți greutățile și repetările de la Ziua A de azi. Pe 3 februarie le compari. Progresul se vede în caiet.”
- **Buton:** DESCHIDE PLANUL → PDF

## S2 – Săptămâna 2 (campanie, marți 12 ianuarie 2027, 07:30)
- **Subiect:** „Săptămâna 2: acum faci toate seriile”
- **Preheader:** „Plus un truc simplu pentru proteina de la micul dejun.”
- **Imagine:** `sedinta-foto-sala-sportiva-nitrox-3d-prime-whey-1.jpg` (Paula Adelina Chera)
- **Etichetă:** SĂPTĂMÂNA 2 DIN 4
- **Titlu:** RITMUL SE PRINDE
- **Text:**
  > Salut!
  >
  > Prima săptămână e gata. Dacă ai făcut check-in-ul S1, ești pe drumul bun. Dacă nu, nu-i nimic: ai nevoie de 4 din 5, deci mai ai loc de o săptămână ratată.
  >
  > **Săptămâna 2:**
  > - toate seriile din plan, cu 2 repetări în rezervă;
  > - pași: media ta + 2.000;
  > - alternezi B – A – B.
  >
  > **Proteina la micul dejun e cea mai des sărită.** Variante rapide: omletă din 3 ouă, iaurt grecesc cu fructe, brânză de vaci, sau cremă de orez făcută cu lapte și un iaurt alături.
  >
  > **Check-in S2: până luni, 18 ianuarie.**
- **Card opțional (un singur produs):** Prime Whey 1 kg – 215 LEI · 6,52 LEI/PORȚIE. Text: „Când nu ajungi la proteină din mâncare. Proteinele contribuie la creșterea masei musculare și la menținerea masei musculare.”
- **Buton:** DESCHIDE PLANUL → PDF (butonul rămâne unul; cardul nu are buton propriu, doar link pe nume)

## S3 – Săptămâna 3 (campanie, marți 19 ianuarie 2027, 07:30)
- **Subiect:** „Săptămâna 3: crești puțin”
- **Preheader:** „Cum adaugi greutate fără să strici tehnica.”
- **Imagine:** `sedinta-foto-sala-genuflexiune-instant-oats-2.jpg` (Ana Savici)
- **Etichetă:** SĂPTĂMÂNA 3 DIN 4
- **Titlu:** ACUM ADAUGI
- **Text:**
  > Salut!
  >
  > Ai trecut de jumătate. Săptămâna asta crești puțin: **la primele două exerciții din fiecare zi pui greutate mică în plus sau faci 2 repetări în plus.** Restul rămâne la fel. 1–2 repetări în rezervă.
  >
  > **Somnul e obiceiul pe care îl sar cei mai mulți.** Trei lucruri care ajută: oră fixă de culcare, telefonul departe cu 30 de minute înainte, cafeaua cel târziu după-amiaza.
  >
  > **Check-in S3: până luni, 25 ianuarie.**
  >
  > **Sfatul lui Marius Chera:** „Când crești greutatea, prima repetare trebuie să arate la fel ca ultima de săptămâna trecută. Dacă nu arată, mai stai o săptămână la aceeași greutate.”
- **Card opțional:** Creatină monohidrată micronizată 300 g – 69 LEI · 0,69 LEI PENTRU 3 G PE ZI. Text: „Creatina crește performanța fizică în eforturi succesive din timpul exercițiilor fizice de scurtă durată și de mare intensitate. Efectul benefic se obține la un consum zilnic de 3 g de creatină.”
- **Buton:** DESCHIDE PLANUL → PDF

## S4 – Săptămâna 4 (campanie, marți 26 ianuarie 2027, 07:30)
- **Subiect:** „Ultima săptămână. Și testul de pe 3 februarie”
- **Preheader:** „Ce compari cu ziua 1 și cum faci check-in-ul final.”
- **Imagine:** `sedinta-foto-sala-crema-de-orez-3.jpg` (Mihai Diaconu)
- **Etichetă:** SĂPTĂMÂNA 4 DIN 4
- **Titlu:** LINIA DE FINAL
- **Text:**
  > Salut!
  >
  > Ultima săptămână. Păstrezi greutățile din săptămâna 3 și lucrezi curat.
  >
  > **Pe 2 sau 3 februarie** repeți Ziua A și compari cu ce ai notat pe 5 ianuarie: greutate × repetări. Asta e rezultatul tău, nu cântarul.
  >
  > **Check-in S4: până duminică, 1 februarie. Check-in Final: 2–3 februarie.** La final, pune în story tabelul bifat sau comparația cu ziua 1.
  >
  > **Nu ne-ai trimis încă numele contului de Instagram sau Facebook?** Răspunde la acest e-mail până pe 6 februarie, ca să-ți putem da punctele.
- **Card opțional:** Cremă de orez Prime Creamy Rice 1 kg – 65 LEI · 2,95 LEI/PORȚIE. Text: „Mic dejun sau masă înainte de sală, gata în două minute, fără fierbere.” (fără mențiuni de sănătate)
- **Buton:** DESCHIDE PLANUL → PDF

## F – Finalul, cu punctele (campanie, între 8 și 10 februarie 2027, după acordarea punctelor)
Două variante, pe două segmente:
- **F-A: cei care au primit punctele** – tag `provocare-2027-terminat`, pus de Claude în theMarketer când acordă punctele în Prime Puncte.
- **F-B: ceilalți înscriși** – tag `provocare-2027` fără `provocare-2027-terminat`.

### F-A
- **Subiect:** „Ai terminat provocarea. 500 de Prime Puncte sunt în cont”
- **Preheader:** „Cum îți vezi punctele și cum le folosești.”
- **Imagine:** `sedinta-foto-sala-shaker-prime-prosop-4.jpg` (Ana Savici)
- **Etichetă:** PROVOCAREA PRIME SUPPLEMENTS · FINAL
- **Titlu:** AI DUS-O LA CAPĂT
- **Text:**
  > Salut!
  >
  > 30 de zile, cel puțin 4 check-in-uri. Felicitări: **500 de Prime Puncte** sunt acum în contul tău de pe primesupplements.ro.
  >
  > **Cum le vezi:**
  > 1. Intri în contul tău pe primesupplements.ro, cu adresa pe care ai primit acest e-mail. Dacă nu ai cont, îl faci cu aceeași adresă.
  > 2. Apeși „Punctele mele” (în meniul contului sau în subsolul site-ului).
  > 3. Bifezi acordul cu regulamentul programului, iar dacă intri prima dată primești încă 100 de puncte.
  >
  > **Cum le folosești:** 500 de puncte = 15 lei reducere la o comandă de minimum 75 de lei (punctele acoperă cel mult 20 % din comandă). Sunt valabile 24 de luni. Ca să generezi un cod din puncte, ai nevoie de o recenzie publicată la un produs cumpărat în ultimele 30 de zile, după regulamentul Prime Puncte.
  >
  > Planul rămâne al tău: îl poți relua de la săptămâna 2, cu greutățile noi.
- **Buton:** VEZI PUNCTELE MELE → `https://primesupplements.ro/apps/puncte` (`utm_campaign=provocare30-final`)
- **Rând mic:** „Regulamentul Prime Puncte: primesupplements.ro/apps/puncte/regulament”

### F-B
- **Subiect:** „Provocarea s-a încheiat. Planul rămâne al tău”
- **Preheader:** „O poți relua oricând, în ritmul tău.”
- **Etichetă:** PROVOCAREA PRIME SUPPLEMENTS · FINAL
- **Titlu:** PLANUL RĂMÂNE AL TĂU
- **Text:**
  > Salut!
  >
  > Provocarea de 30 de zile s-a încheiat pe 3 februarie. Dacă n-ai ajuns la 4 check-in-uri, nu-i nicio problemă: obiceiurile contează mai mult decât bifele.
  >
  > Planul îl ai deja. Îl poți relua oricând, de la săptămâna 1, cu tabelul de la pagina 8.
- **Buton:** DESCHIDE PLANUL → PDF
