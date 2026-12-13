# Ghid redacțional pentru articolele automate (blogul „Ghiduri despre suplimente”)

Acest ghid îl urmează automatizarea zilnică (Routine-ul „Blog Prime Supplements 2 articole pe zi”) și oricine scrie pe blog. Scopul: articole educative, utile, care răspund la o întrebare reală căutată pe Google, care trimit spre produsele magazinului fără să fie reclame și care respectă regulile UE pentru suplimente.

## 1. Date fixe

- Blog: `news` (id `gid://shopify/Blog/116352287095`), adrese `https://primesupplements.ro/blogs/news/<handle>`.
- Autor: **Marius Chera** (câmpul author al articolului) și caseta de autor de la secțiunea 5.
- Limba: română, cu diacritice corecte (ș, ț cu virgulă dedesubt, nu ş/ţ cu sedilă).
- Programare: două articole pe zi, la **09:00** și **18:00** (ora României). Pentru o oră din viitor: `isPublished: false` și `publishDate` = ora programată (UTC); Shopify le face vizibile singur la ora respectivă, iar `publishedAt` arată deja ora programată. Shopify refuză `isPublished: true` împreună cu o dată viitoare (eroarea `INVALID_PUBLISH_DATE`). `isPublished: true` se folosește doar dacă ora a trecut deja.

## 2. Alegerea subiectului (anti-canibalizare)

1. Subiectul vine din calendarul `blog-automatizare-calendar-*.txt` (cea mai nouă versiune din Shopify Files; versiunea din 23.10.2026 are 159 de rânduri și include 7 articole despre gainerul Emperor Mass, distribuite până în decembrie: data, ora, handle, titlu, cuvânt-cheie, produse, colecție, etichete, `tip`: `principal` sau `acoperire`).
2. **Cele 16 produse principale (alese de proprietar):** Prime Whey (2 kg, 1 kg, Go), Cremă de orez Prime Creamy Rice, Creatină Creapure, Creatină monohidrat 300 g, Magneziu bisglicinat, Pure Isolate, EAA, Omega-3, Cluster Insulin Bomb, Vitamina C 1000, Vitamina D3+K2, Batoane proteice, L-glutamină Recovery Glutamin, Picolinat de crom, NAC, **Gainer Emperor Mass (handle `emperor-mass_3000g`, adăugat pe 23.10.2026)**.
   - **Regulă fixă pentru gainer (poziționarea brandului, aprobată de proprietar):** Emperor Mass se prezintă întotdeauna ca „gainer cu 40% proteină”: 39,7 g proteine și 41,4 g carbohidrați la 100 g, 27,8 g proteine la porția de 70 g, 1,19 kg de proteine în ambalajul de 3 kg (cât un whey de 1,5 kg), proteină din trei surse din lapte (concentrat de zer, cazeinat de calciu, proteină totală din lapte), cu 1750 mg creatină, 700 mg L-glutamină, BCAA și Digezyme® per porție. Mesajul de diferențiere: „nu un gainer pe bază de zahăr ieftin” – gainerele obișnuite au de regulă 15–25% proteine; compară prețul pe gramul de proteină, nu pe kilogramul de pudră. Cifrele se iau din metafield-urile produsului. Interzis: „fără zahăr”, „zahăr redus” (produsul are 10,4 g zaharuri la 100 g; scrie factual „7,3 g zaharuri pe porție, carbohidrații vin din maltodextrină”); nu numi concurenți. Mențiuni permise: proteinele contribuie la creșterea/menținerea masei musculare; creatina crește performanța fizică în eforturi succesive de scurtă durată și de mare intensitate (efect la 3 g/zi; 2 porții aduc 3,5 g). Leagă mereu articolele de gainer de ghidul existent „Gainer cu proteină sau gainer cu zahăr: cum alegi” (`/blogs/news/gainer-cu-proteina-sau-gainer-cu-zahar-cum-alegi`) și de pagina produsului `/products/emperor-mass_3000g`. **Acoperire:** în primele 3 luni, fiecare supliment activ de pe site are cel puțin un articol (rândurile `acoperire` din calendar). Nu se scrie despre haine sau accesorii. Un produs care nu e `ACTIVE` (de exemplu Liver Protect, acum nelistat) se sare.
3. După ce calendarul se termină, automatizarea alege singură: unul dintre cele 16 produse principale (cel cu cele mai puține articole noi în ultimele 30 de zile) și un unghi încă nefolosit pentru el.
4. Înainte de scriere, verifică articolele existente (titluri, handle-uri, etichete `intent:`). Dacă o temă cu aceeași intenție de căutare există deja, schimbă unghiul (alt public, altă întrebare, altă combinație) sau sari peste și notează motivul. Nu scrie niciodată a doua oară același răspuns la aceeași întrebare.
5. Unghiuri permise: ce este / beneficii (doar mențiuni autorizate), când și cum se ia, doza, pentru cine (femei, vegetarieni, sportivi de anduranță, peste 40 de ani), combinații, comparații, cum alegi / cum citești eticheta, rețete, semne și cauze, mituri, ghid de produs.

## 2b. Ca să ajungă sus în Google și să fie citat de motoarele AI

- **Intenția de căutare pe primul loc:** prima secțiune răspunde exact la întrebarea din titlu; nu amâna răspunsul.
- **Definiție clară** în primele 100 de cuvinte („X este…”), cu cuvântul-cheie principal. Cuvântul-cheie apare și într-un H2, în title tag și în meta description, natural, fără repetări forțate.
- **Pasaje citabile:** fiecare H2 începe cu 1–2 propoziții care se pot cita singure (răspuns complet, fără „după cum am spus”). Paragrafe de maximum 3 propoziții, liste și un tabel atunci când compari sau dai doze.
- **Cifre concrete, doar din surse sigure:** doza de pe eticheta produsului, valorile de referință oficiale (EFSA), gramaje. Fără cifre inventate.
- **Întrebări frecvente** formulate exact cum caută oamenii („Se poate lua X seara?”, „Cât X pe zi?”), cu răspunsuri directe în primele cuvinte.
- **E-E-A-T:** autorul Marius Chera (antrenor de culturism, fondatorul Prime Supplements), sfaturi practice de antrenor la persoana întâi plural („recomandăm”, „la sportivii cu care lucrăm vedem des…”), formulate general, fără povești sau cazuri inventate, cu limitele clar spuse („discută cu medicul dacă…”).
- **Entități clare:** numele complet al produsului și al ingredientului (de exemplu „L-glutamină Kyowa®”, „creatină monohidrat Creapure®”), forma (capsule, pudră), gramajul.

## 2c. Ca să convingă la comandă (fără să devină reclamă)

- Caseta produsului apare de două ori: după secțiunea care răspunde la întrebare și la final, înainte de întrebările frecvente. Butonul are textul „Vezi produsul” sau „Comandă <nume scurt>”.
- O secțiune practică „Cum folosești <produs>”: doza și modul de administrare de pe eticheta produsului, momentul din zi, cu ce se combină, cât ține un ambalaj (calculat din gramaj și porție, fără preț).
- Răspunde la obiecțiile reale: gust, cum se dizolvă, efecte normale la început, cui nu i se potrivește.
- **Dovadă socială doar reală:** dacă produsul are recenzii Judge.me (metafield-urile `reviews.rating` și `reviews.rating_count`, citite prin Admin API), poți scrie „nota X din 5, din Y recenzii”. Altfel nu pomeni recenzii.
- Fapte de magazin care ajută la decizie: livrare gratuită la comenzi peste 300 de lei; produs al brandului Prime Supplements. Fără prețuri, fără reduceri inventate, fără urgență falsă („doar azi”).
- Un link spre un produs complementar, dacă e firesc (de exemplu proteină și cremă de orez, magneziu și vitamina D3+K2).

## 3. Reguli de conținut (obligatorii)

- **Fapte despre produs doar din pagina produsului** (titlu, descriere, ingrediente, doză recomandată, gramaj), citite prin Admin API înainte de scriere. Nu inventa ingrediente, doze, certificări, prețuri sau stocuri. Nu scrie prețuri.
- **Mențiuni de sănătate: doar cele autorizate de UE (Regulamentul 1924/2006 și Reg. 432/2012), la nutrientul care le are, formulate cu „contribuie la”.** Exemple: proteinele contribuie la creșterea și la menținerea masei musculare; magneziul contribuie la reducerea oboselii și extenuării și la funcționarea normală a mușchilor; vitamina C contribuie la funcționarea normală a sistemului imunitar și la formarea normală de colagen pentru funcționarea normală a pielii; vitamina C crește absorbția fierului; vitamina D contribuie la menținerea funcției musculare normale și a oaselor normale; EPA și DHA contribuie la funcționarea normală a inimii (aport zilnic de 250 mg); creatina crește performanța fizică în exerciții succesive, scurte, de intensitate mare (3 g pe zi); soluțiile carbohidrați-electroliți contribuie la menținerea performanței de anduranță în efortul prelungit. Pentru coenzima Q10 și extractele din plante (Liver Protect) **nu există mențiuni autorizate**: descrie ce sunt, cum se iau și ce cercetează studiile, fără promisiuni de efect.
- **Condiția mențiunii se verifică pe etichetă, nu se presupune.** O mențiune pentru o vitamină sau un mineral e permisă doar dacă doza zilnică recomandată de pe etichetă aduce cel puțin 15% din VNR din forma elementară (de exemplu magneziu: cel puțin 56,25 mg magneziu elementar pe doza zilnică; o sare precum bisglicinatul sau malatul nu e magneziu elementar). Dacă eticheta sau pagina produsului nu arată cantitatea elementară pe doza zilnică, nu folosi mențiunea.
- **Titlul, title_tag, description_tag, rezumatul și textul alternativ nu sugerează efecte** pentru care nu există mențiune autorizată (de exemplu nu „Magneziu pentru somn”, „EAA pentru refacere”, „cremă de orez pentru energie”). Subiectul se formulează ca întrebare sau ghid despre folosire, doză și etichetă („Magneziul: când îl iei și ce doză urmezi”). La fel în corp: nu sugera relaxare, somn mai bun, refacere, energie sau performanță ca efect al produsului.
- **Nu critica practici pe care le folosesc chiar produsele Prime.** Exemplu: Prime Whey conține glicină și L-lizină adăugate, deci nu scrie despre „amino spiking” ca semnal de alarmă și nu da praguri de proteină (de tipul „70–80% la concentrat”) pe care produsul le depășește fără explicație.
- **Gramaje doar de pe etichetă.** Nu echivala „o cupă/o măsură” cu un număr de grame dacă eticheta nu o face; calculele proprii (porție medie = gramaj ÷ porții, kcal estimate) se marchează „calcul aproximativ” și, când depind de greutatea corporală, se spune pentru ce greutate.
- **Confidențialitate (regula proprietarului):** nu menționa niciodată producătorul, fabrica sau furnizorul produselor (nicio firmă, adresă sau localitate de producție). Singurele date permise sunt „Produs pentru: Prime Sport Supplements SRL, Str. Ioan Virgil Ispas nr. 17A, Cisnădie, jud. Sibiu” și „fabricat în UE”. Dacă o fișă tehnică sau o etichetă conține „Produs de: …”, acel rând nu se preia.
- **Numele brandului (regula proprietarului):** scrie mereu „**Prime Supplements**” când vorbești despre brand sau despre produse în general („produsele Prime Supplements”, „la Prime Supplements”), niciodată „Prime” singur. Motivul: „Prime” singur e confundat cu băutura PRIME a lui Logan Paul, mai ales de asistenții AI. „Prime” rămâne doar în numele oficial al produsului (de exemplu „Prime Whey”, „Prime Creamy Rice”).
- **Certificări și „testat” (regula proprietarului, 26.11.2026):** singura certificare dovedită este a unității de producție: **ISO 22000:2018, care include HACCP**. Formularea permisă este „fabricat în UE, într-o unitate certificată ISO 22000 (include HACCP)”, fără numărul certificatului, fără organismul emitent și fără numele fabricii. **Interzis** despre produsele Prime: TÜV, IFS, BRC, FSSC, GMP, HALAL, Cologne List® / Kölner Liste / „anti-doping”, „testat în laborator”, „testat riguros”, „puritate testată”, „formulă testată”, „ingrediente testate”, „fără metale grele”, „testat pentru metale grele”, „puritate garantată” și procente de puritate. Creapure® se descrie doar ca „creatină monohidrat Creapure®, produsă în Germania”: nu scrie că produsul Prime e pe Cologne List și nu da procentul de puritate. Despre analize: nu scrie că loturile sunt testate. Dacă e nevoie, scrie doar că produsele sunt notificate la autoritățile competente din România.
- **Nu construi un articol în jurul unui efect neautorizat, nici ca să spui că mențiunea nu există.** Un text care prezintă produsul și vorbește de mai multe ori despre somn, stres, crampe, refacere sau energie creează o mențiune implicită. Nu există mențiuni pentru: magneziu și somn, stres, anxietate sau crampe; ashwagandha, spirulină, hibiscus, coenzima Q10, NAC, citicolină, taurină, glutamină, L-carnitină, BCAA și EAA (niciun efect). Pentru ele scrii doar ce sunt, cum se iau, ce scrie pe etichetă și ce cercetează studiile, fără promisiuni și fără „beneficii”, „rezultate”, „face efect” în titlu, title_tag, description_tag sau rezumat.
- **Fără mențiuni nutriționale neautorizate.** Nu scrie „sursă de carbohidrați”, „sursă de energie”, „sursă bună/excelentă/rapidă/ideală de…”, „energie rapidă” sau „energie de durată” despre un aliment sau un supliment. „Sursă de” e permis doar pentru proteine, fibre, vitamine și minerale sau omega-3 și doar dacă eticheta îndeplinește condiția. Scrii faptul cu cifra de pe etichetă: „o porție de 45 g are 32,6 g de carbohidrați, conform etichetei”.
- **Gluten.** Nu scrie „fără gluten” sau „nu conține gluten” decât dacă eticheta spune explicit „fără gluten” și nu are rândul „poate conține urme de grâu/gluten”. Crema de orez Prime are pe etichetă „poate conține urme de … grâu”, deci nu e fără gluten. Ovăzul e în lista cerealelor care conțin gluten (Reg. 1169/2011, anexa II); nu scrie „ovăzul e natural fără gluten”.
- Interzise: „vindecă”, „tratează”, „previne boala”, „detoxifică”, „arde grăsimea”, „garantat”, procente de rezultat inventate, mărturii inventate. Nu da sfaturi medicale; pentru afecțiuni, sarcină, alăptare sau medicamente: „discută cu medicul”.
- **Studii și surse (regulă nouă de la proprietar, 13.11.2026 – articolele trebuie să poată fi citate de Google și de ChatGPT, Gemini, Copilot):** fiecare articol are **3–6 surse verificate pe PubMed** (recenzii, meta-analize, poziții oficiale ca ISSN, studii randomizate), plus, unde e cazul, Regulamentul (UE) nr. 432/2012 (`https://eur-lex.europa.eu/eli/reg/2012/432/oj`) pentru mențiunile de sănătate. Reguli:
  - Niciun „studiile arată” fără link: orice afirmație despre cercetare are în aceeași frază linkul `https://pubmed.ncbi.nlm.nih.gov/<PMID>/` cu `rel="noopener"` (fără `target="_blank"`), cu ancora „Autor și colab., an”.
  - Spui ce a făcut studiul (câți participanți, ce au comparat) și ce a găsit, cu cifrele din rezumat; spui și limita lui când e evidentă (studiu mic, fără grup de control, alt tip de proteină etc.).
  - Studiile **nu ocolesc regulile UE**: nu le folosești ca să sugerezi un efect pe care produsul nu are voie să-l promită (somn, stres, refacere, imunitate la glutamină, slăbire etc.). La nutrienții fără mențiune autorizată (glutamină, EAA, BCAA, coenzima Q10, extracte din plante) scrii deschis că în UE nu există mențiune autorizată și rezumi corect ce au găsit recenziile, inclusiv când nu au găsit nimic.
  - Sursele se iau întâi din biblioteca verificată `blog-automatizare-surse-pubmed*.txt` (Shopify Files, cea mai nouă versiune; în repo `blog-automation/SURSE-PUBMED.md`). Un studiu nou se folosește doar dacă îl verifici în aceeași rulare cu `curl "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=<PMID>&retmode=json"` (titlu, revistă, an, DOI) și citești rezumatul (`efetch.fcgi?db=pubmed&id=<PMID>&rettype=abstract&retmode=text`). Dacă serviciul nu răspunde, folosești doar biblioteca. Nu inventa niciodată PMID, DOI, autori sau cifre.
  - La final, înainte de disclaimer, secțiunea `<h2 id="surse">Surse</h2>` cu lista numerotată (format: Autor și colab. Titlu. Revistă. An;volum:pagini. link PubMed · link DOI), după șablonul din secțiunea 5.
  - Linkuri externe permise: doar `pubmed.ncbi.nlm.nih.gov`, `doi.org` și `eur-lex.europa.eu`.
- **Lungime:** 1.200–1.800 de cuvinte de conținut util, fără umplutură; propoziții scurte; un răspuns direct de 40–60 de cuvinte la începutul articolului (bun pentru Google și pentru AI Overviews).
- **Structură:** fără H1 în corp (titlul articolului e H1); H2 pentru secțiuni (5–7), H3 pentru subsecțiuni; o listă sau un tabel unde ajută; secțiunea „Întrebări frecvente” cu 4–6 întrebări reale (H3 + răspuns de 2–4 propoziții).

## 4. SEO

- **Titlu:** cuvântul-cheie principal la început, maxim 65 de caractere. **Title tag** (metafield `global.title_tag`, tip `single_line_text_field`): maxim 60 de caractere. **Meta description** (metafield `global.description_tag`, tip `single_line_text_field`): 140–155 de caractere, cu cuvântul-cheie și un beneficiu concret, fără ghilimele duble.
- **Handle:** cel din calendar (ASCII, fără diacritice, cratime, maxim 60 de caractere). Dacă există deja, adaugă un cuvânt distinctiv, nu un număr.
- **Rezumat (summary):** 1–2 propoziții care răspund direct la întrebare (fără HTML complicat).
- **Etichete:** exact cele din calendar: categoria, `hub:<colecție>` (dacă există) și `intent:<tip>:<subiect>`.
- **Imagine principală:** o fotografie nouă generată cu AI, după secțiunea 4b (produsul Prime real într-o scenă frumoasă, potrivită subiectului), cu text alternativ descriptiv în română. Dacă generarea nu reușește: poză din ședințele foto; poza simplă a produsului este INTERZISĂ (vezi regula de la 4b).
- **Linkuri interne (obligatoriu, toate verificate prin Admin API că există și sunt publicate):**
  - pagina produsului principal: de 2–3 ori, inclusiv în caseta de produs; ancore descriptive, nu „click aici”;
  - pagina colecției din calendar: o dată;
  - 2–3 articole existente, relevante, din blog (în text și în „Articole similare”);
  - pagina autorului `/pages/autor-marius-chera` (în caseta de autor).
  Nu inventa adrese. Linkurile relative încep cu `/products/`, `/collections/`, `/blogs/news/`.

## 4b. Imaginea principală generată cu AI

**INTERZIS (Marius, repetat de mai multe ori, ultima dată 04.12.2026): poza simplă de produs (packshot pe fond alb, `featuredImage.url`) NU se mai folosește niciodată ca imagine principală a unui articol.** Imaginea principală e mereu generată (OpenArt sau Gemini) sau, doar dacă ambele refuză, o poză reală din ședințele foto. Dacă nici asta nu merge, articolul NU se publică/programează cu packshot: se creează ca ciornă (nepublicat), iar prima linie a raportului spune „⚠️ ARTICOL FĂRĂ POZĂ – nu l-am publicat; trebuie generată imaginea”.

Fiecare articol nou are ca imagine principală o fotografie în care apare **produsul Prime real**, într-o scenă potrivită subiectului. **Stilul este cel al marilor site-uri de sănătate și fitness** (Healthline, Verywell Fit, Men's Health): fotografie editorială naturală, lumină de zi, culori reale, case și săli reale, mici imperfecțiuni firești. Nu trebuie să arate a reclamă lucioasă sau a imagine AI. Când există o poză potrivită din ședințele foto Prime, se pornește de la ea (secțiunea 4c). Pozele din casetele de produs rămân pozele oficiale ale produsului.

**Pasul 0a – OpenArt (13.11.2026, cererea proprietarului):** dacă sesiunea are instrumentele OpenArt (`openart_*`) și `openart_account_get` arată cel puțin 20 de credite, imaginea se generează în OpenArt cu modelul `nano-banana-2`, modul `image2image`, `aspectRatio: "16:9"`, `resolution: "1K"`, cu poza oficială a produsului ca referință (`visualReferences`) și promptul de mai jos (stilul pozelor din lotul din 13.11: „Editorial blog hero photograph featuring the exact product from the reference image…”, scenă potrivită subiectului, fără text adăugat). O generare costă 20 de credite; maximum 2 generări pe articol. Verificarea vizuală a etichetei de la pasul 4 rămâne obligatorie; respinge scenele care sugerează un efect neautorizat (de exemplu dormitor seara la magneziu = somn). **Ordinea pozei principale (regula proprietarului, 13.11.2026):** (1) poza pregătită `blog-<handle>.jpg` din Files, dacă există (pasul 0); (2) OpenArt, dacă are cel puțin 20 de credite; (3) **altfel Gemini**, prin cheia din mediul cloud (pașii 1–8 de mai jos), reîncărcată de proprietar pe 13.11 cu **limită de cheltuială de 12 USD pe lună**; (4) doar dacă Gemini refuză (`NO_CREDITS` 402, 429, limita lunară atinsă, `NO_KEY`) sau nicio variantă nu trece verificarea după 2 runde: o poză din ședințele foto (4c); (5) altfel articolul rămâne ciornă, NICIODATĂ poza oficială a produsului. Raportul spune mereu ce sursă a avut poza. Pozele OpenArt deja generate și neîntrebuințate sunt listate în `blog-automation/rescrieri-pubmed-2026-11-13/PLAN-ARTICOLE-VECHI.md`.

**Pasul 0 – poze pregătite de proprietar (05.11.2026):** înainte de orice generare, caută în Shopify Files `files(query: "filename:blog-<handle>*")`. Dacă există deja o imagine `blog-<handle>.jpg` (proprietarul generează uneori pozele dinainte, în aplicația Gemini, și le urcă în Files cu numele handle-ului din calendar), folosește-o direct ca imagine principală, cu text alternativ în română după regula de la pasul 8, după o verificare vizuală scurtă (produsul apare o dată, eticheta lizibilă, fără text adăugat). Nu genera nimic nou și nu consuma credite în acest caz. Dacă poza pregătită are o problemă evidentă, spune în raport și continuă cu pașii de mai jos.

**Cum se face (procesul folosit și verificat la articolul de test):**

1. Cheia Google Gemini este salvată ca **Network secret** în mediul cloud „Prime supplements” (host `generativelanguage.googleapis.com`, antet `x-goog-api-key`): proxy-ul o adaugă singur la cereri, iar sesiunea n-o vede, deci variabila `GEMINI_API_KEY` lipsește în mod normal și scriptul merge fără ea. Dacă scriptul răspunde `NO_KEY` (401/403), `NO_CREDITS` (HTTP 402, „prepayment credits are depleted” = creditele preplătite Gemini din AI Studio s-au terminat) sau Google răspunde 429, **rezerva este o poză din ședințele foto Prime** (regula proprietarului, 05.11.2026), nu poza produsului: alege din `sedinta-foto-*` poza care se potrivește cel mai bine cu produsul sau linia lui și cu subiectul (secțiunea 4c, pasul 2), fără editare AI – doar decupare 16:9 cu Pillow (cadrul pe produs sau pe mâini/acțiune, niciodată cadru centrat pe abdomen sau tăiat prin față), salvată ca JPEG de 2400 px (2000 px dacă poza e verticală) cu numele `blog-<handle>-din-<numele pozei>.jpg`, cu aceeași regulă de 20 de articole și același text alternativ în română. Poza oficială a produsului NU se folosește niciodată ca imagine principală (regula din 04.12.2026): dacă nicio poză de ședință nu se potrivește, ia un cadru de antrenament fără produs sau lasă articolul ciornă. La `NO_CREDITS`, **prima linie a raportului final** trebuie să fie exact: „⚠️ CREDITE GEMINI EPUIZATE – reîncarcă la https://ai.studio/projects (Billing → Prepaid); articolul de azi are o poză din ședința foto, nu una generată cu AI.” Așa s-a întâmplat între 29.10 și 05.11.2026: creditele s-au terminat, 10 articole au primit poza oficială a produsului fără ca proprietarul să observe, iar pe 05.11 au fost înlocuite cu poze din ședințe.
2. **Referința:** poza oficială a produsului principal la rezoluție mare (`featuredImage.url` + `&width=2048`). Deschide-o (Read) și **transcrie textul principal de pe etichetă** (nume, subtitlul de sub logo, gramaj și porții, mențiunile, aroma), ca să-l pui literă cu literă în prompt.
3. **Generează 2 variante în paralel** (din 13.11.2026, ca să încapă în limita de 12 USD/lună: ~0,134 USD pe imagine, deci 2 variante + cel mult o corectură ≈ 0,27–0,40 USD pe articol) (scene diferite din tabelul de mai jos), cu scriptul `gen_image.py` de mai jos. Modelul ales automat este cel mai bun disponibil (acum `gemini-3-pro-image`, ~0,134 USD pe imagine la 2K); `GEMINI_IMAGE_MODEL` îl poate fixa.
4. **Verificarea vizuală e obligatorie și se face la zoom:** deschide fiecare variantă micșorată (≈1400 px) și apoi decupaje ale etichetei la rezoluție completă (Pillow, mărite de 3–5 ori). Respinge varianta dacă: orice text mare sau mediu de pe etichetă diferă de referință (litere stricate, cuvinte inventate, cifre greșite); produsul apare de două ori sau deformat; apare text, preț, număr, alt brand sau watermark adăugat; mâinile sau obiectele arată nenatural; scena arată artificial.
5. **Corectare:** dacă cea mai bună variantă are greșeli doar în text, fă **o singură** editare cu `--ref <imaginea aleasă> --ref <referința 2048>` și un prompt care cere să schimbe doar textul etichetei (restul identic), la aceeași rezoluție 2K. Nu repeta editarea și nu urca la 4K: editările repetate strică textul care era corect. Dacă rămâne greșit doar textul foarte mic (sub ~12 px înălțime în imaginea 2K, de exemplu subtitlul de sub logo), poți copia literele reale din poza oficială peste el cu Pillow (scalate, înclinate ca textul vecin, fundalul vechi curățat) și verifici la zoom 5x că nu se vede retușul. Dacă nu iese natural, alege altă variantă; după 2 runde fără rezultat bun, treci la poza din ședința foto (niciodată poza simplă a produsului) și spune în raport.
6. **Optimizare:** salvează varianta finală ca JPEG de 2400 px lățime, calitate 86 (Pillow), cu nume ASCII `blog-<handle>.jpg`.
7. **Urcare în Shopify:** `stagedUploadsCreate` (resource `IMAGE`, `httpMethod: PUT`, `mimeType: image/jpeg`, filename-ul de mai sus), `curl -X PUT -T fișier -H "Content-Type: image/jpeg" "<url>"` (fără antetul x-goog-acl), apoi `fileCreate` cu `originalSource` = `resourceUrl`, `contentType: IMAGE` și textul alternativ. Așteaptă `fileStatus: READY` și folosește `image.url` al fișierului ca imagine a articolului.
8. **Text alternativ** (română, 8–16 cuvinte): ce se vede + produsul + legătura cu subiectul, de exemplu „Prime Whey lângă un shake proteic și o masă cu pui, orez și legume”.

**Prompt (în engleză, modelele de imagine îl înțeleg mai bine; varianta verificată la articolul de test):**

```text
Use the attached product photo as the exact reference for the product. Create a photograph (16:9) for a leading health and nutrition website article about: <TOPIC IN ENGLISH>.
Scene: <SCENE: a real place and light; 3-5 props tied to the topic, with small signs of use; optional person shown only as hands/forearms or cropped at the shoulders, in everyday clothes>.
The <PRODUCT NAME> container from the reference appears exactly once, upright, turned 10-20 degrees off-axis, in sharp focus, filling about 20-30% of the frame, placed on a rule-of-thirds line; keep its shape, colours, logo and label exactly as in the reference, lit by the same window light as the scene (soft highlight band continuing from the lid across the label, natural darkening toward the curved edges, contact shadow and a faint reflection on the surface). The label text must read exactly as on the reference, letter for letter: <LABEL TEXT TRANSCRIBED FROM THE REFERENCE>. Do not invent, misspell or blur any of these words.
Camera and light: photographed on a full-frame camera with a 35mm lens at f/2.8-f/4, 20-30 degrees above the surface, focus on the product, natural optical falloff, subtle vignetting; one soft side window light on an overcast late morning, real shadows.
Colour: neutral to slightly warm white balance (about 5400K), saturation slightly reduced, gentle contrast, fine film grain like Kodak Portra 400, true brand red (not neon). Composition: props grouped in depth (foreground, middle, background), not lined up in a row; about one third calm negative space on one side.
Negative: CGI, 3D render, plastic sheen, glossy or oily food, perfectly arranged scatter, duplicated or melted objects, garbled text, floating objects, extra fingers, airbrushed skin, golden glow, lens flare, oversaturated, HDR, stock-ad symmetry, fitness-model bodies.
Do not add any text, captions, numbers, prices, watermarks, other brands or logos anywhere else in the image; notebooks must have blank pages, screens and scale displays must be blank or unreadable.
```

Prompt pentru editarea de corectare (pasul 5):

```text
The first image is a finished photograph. The second image is the exact reference of the product. Edit only the product label in the first image so that all of its printed text and graphics match the reference exactly; keep everything else in the first image identical (composition, lighting, objects, colours, grain, camera angle, size and position of the product). <SAME LABEL TEXT AS ABOVE> <OPTIONAL: Make the pages of the notebook clean paper with no handwriting.> Return the full edited photograph at the same framing (16:9).
```

**Scene potrivite (stil editorial; alege și variază, nu repeta aceeași scenă la articole apropiate; scena trebuie să aibă legătură cu subiectul):**

| Linie de produs | Scene |
|---|---|
| Proteine, cremă de orez, gainer | natură statică pe masă de lemn cu fular de in, lângă fereastră, dimineața înnorată: lingură-dozator cu puțină pudră vărsată, caserolă de sticlă cu pui, orez și fasole verde, castron cu brânză de vaci, ouă fierte, caiet deschis cu pagini goale și creion; bucătărie reală, mâini care cântăresc pieptul de pui pe un cântar de bucătărie, cutie de ouă, iaurt grecesc cu lingura folosită |
| Creatină, pre-workout, EAA, BCAA, glutamină | sală de forță reală, luminoasă, dimineața, cu cineva în fundal (din spate) la bară; bancă cu prosop, sticlă de apă și produsul; vestiar curat cu geantă de sală |
| Vitamine, minerale, omega-3 | masă de mic dejun lângă fereastră, cu fructe și un pahar cu apă; birou de acasă în lumină de dimineață; bucătărie luminoasă cu legume proaspete |
| Magneziu, somn, relaxare | noptieră cu lumină caldă de seară, carte, pahar cu apă; canapea cu pătură și ceai |
| Colagen, articulații | pantofi de alergare și saltea de yoga lângă ușa de la intrare; parc dimineața, bancă cu sticlă de apă |
| Crom, L-carnitină, controlul greutății | caserole cu mâncare gătită (meal prep) pe blat; farfurie echilibrată la prânz; persoană din spate care își leagă șireturile înainte de alergare |

Rezultatul trebuie să pară o fotografie făcută de un fotograf, nu o randare: dacă iese prea lucioasă, prea simetrică sau cu lumină „de film”, generează altă variantă.

**Oameni în imaginile generate:** doar mâini și antebrațe care fac ceva (pun pudră, toarnă, cântăresc) sau o persoană tăiată la umeri și ușor nefocalizată, în haine obișnuite (tricou, hanorac), adulți de vârste și siluete diferite. Fără corpuri de model de fitness, fără cadre din spate centrate pe abdomen sau fesieri, fără fețe recunoscătoare, fără privire în aparat.

**Recuzita spune povestea:** 3–5 obiecte legate de subiect (pentru proteine: ouă, iaurt grecesc, brânză de vaci, pui în caserolă, cântar, lingură-dozator), cu mici urme de folosire; fără „presărări” aranjate fără sursă (ovăz vărsat fără bol, pudră fără lingură).

**Scriptul** (salvează-l ca `gen_image.py`; exemple: `python3 gen_image.py --ref "<url referință>&width=2048" --prompt prompt.txt --out varianta1` pentru generare, `python3 gen_image.py --ref varianta1.jpg --ref referinta.jpg --prompt fix.txt --out varianta1_fix` pentru corectare; extensia fișierului rezultat se pune automat după tipul imaginii):

```python
import argparse, base64, json, mimetypes, os, sys, urllib.request, urllib.error
ap = argparse.ArgumentParser()
ap.add_argument("--ref", action="append", required=True, help="reference image: URL or local file (repeatable)")
ap.add_argument("--prompt", required=True, help="text file with the prompt")
ap.add_argument("--out", required=True, help="output path without extension")
ap.add_argument("--aspect", default="16:9")
ap.add_argument("--size", default="2K")
a = ap.parse_args()
key = os.environ.get("GEMINI_API_KEY", "")  # de obicei gol: cheia e un Network secret pus de proxy pe generativelanguage.googleapis.com
API = "https://generativelanguage.googleapis.com/v1beta"
def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None,
                                 headers={**({"x-goog-api-key": key} if key else {}), "Content-Type": "application/json"})
    try:
        return json.load(urllib.request.urlopen(req, timeout=300))
    except urllib.error.HTTPError as e:
        if e.code in (401, 403) and not body: sys.exit("NO_KEY: " + e.read().decode()[:300])
        if e.code == 402: sys.exit("NO_CREDITS: " + e.read().decode()[:300])  # creditele preplatite Gemini s-au terminat (AI Studio > Billing)
        raise
model = os.environ.get("GEMINI_IMAGE_MODEL")
if not model:
    names, tok = [], ""
    while True:
        r = call("/models?pageSize=1000" + ("&pageToken=" + tok if tok else ""))
        names += [m["name"] for m in r.get("models", [])
                  if "image" in m["name"] and "generateContent" in m.get("supportedGenerationMethods", [])]
        tok = r.get("nextPageToken")
        if not tok: break
    names.sort(key=lambda n: ("pro" in n, "preview" not in n, n), reverse=True)
    model = names[0] if names else sys.exit("NO_IMAGE_MODEL")
parts = [{"text": open(a.prompt, encoding="utf-8").read()}]
for ref in a.ref:
    if ref.startswith("http"):
        r = urllib.request.urlopen(ref, timeout=60); mime = r.headers.get_content_type(); data = r.read()
    else:
        mime = mimetypes.guess_type(ref)[0] or "image/jpeg"; data = open(ref, "rb").read()
    parts.append({"inline_data": {"mime_type": mime, "data": base64.b64encode(data).decode()}})
err = ""
for cfg in ({"aspectRatio": a.aspect, "imageSize": a.size}, {"aspectRatio": a.aspect}, None):
    gen = {"responseModalities": ["TEXT", "IMAGE"]}
    if cfg: gen["imageConfig"] = cfg
    try:
        r = call("/" + model + ":generateContent", {"contents": [{"parts": parts}], "generationConfig": gen}); break
    except urllib.error.HTTPError as e:
        err = e.read().decode()[:500]
        if e.code in (401, 403): sys.exit("NO_KEY: " + err)
        if e.code == 402: sys.exit("NO_CREDITS: " + err)
        if e.code != 400: sys.exit(f"HTTP {e.code}: {err}")
else:
    sys.exit("REJECTED: " + err)
for part in r["candidates"][0]["content"]["parts"]:
    if "inlineData" in part:
        mime = part["inlineData"]["mimeType"]; out = a.out + (mimetypes.guess_extension(mime) or ".img").replace(".jpe", ".jpg")
        if out.endswith(".jpeg"): out = out[:-5] + ".jpg"
        open(out, "wb").write(base64.b64decode(part["inlineData"]["data"]))
        print(model, mime, out, os.path.getsize(out)); break
else:
    sys.exit("NO_IMAGE: " + json.dumps(r)[:500])
```

## 4c. Pozele din ședințele foto Prime

Proprietarul urcă poze reale din ședințele foto în Shopify (**Content → Files**), cu numele fișierului începând cu `sedinta-foto-` (de exemplu `sedinta-foto-sala-2026-01.jpg`). Pozele reale sunt cele mai valoroase pentru Google și pentru încrederea cititorilor, deci se pun **în interiorul articolului** (1–2 pe articol) când se potrivesc; ca imagine principală sunt, din 13.11.2026, rezerva de după OpenArt și Gemini (vezi ordinea de la 4b, pasul 0a).

1. Listează-le cu Admin API: `files(first: 100, query: "filename:sedinta-foto-*")` (paginează), descarcă-le la `&width=1024` și uită-te la ele (Read).
2. Alege una potrivită cu produsul și subiectul articolului (același produs sau aceeași linie, scenă potrivită). Dacă nu se potrivește niciuna, folosește generarea din 4b.
3. Nu repeta aceeași poză de ședință la mai puțin de 20 de articole: numele fișierului generat include sursa, `blog-<handle>-din-<numele pozei fără extensie>.jpg`, iar înainte verifici cu `files(query: "filename:*-din-<numele pozei>*")` când a fost folosită ultima dată.
4. Editarea AI e permisă doar pentru: extinderea naturală la 16:9, lumină și culori editoriale naturale, curățarea obiectelor care deranjează din fundal, un fundal mai potrivit cu subiectul, adăugarea produsului Prime din articol (din poza oficială) acolo unde e natural.
5. **Interzis:** schimbarea fețelor, a identității, a expresiilor, a corpului, a mușchilor sau a pielii (nu se subțiază, nu se măresc mușchii, nu se „înfrumusețează” nimeni, pentru că ar induce în eroare la suplimente), adăugarea de persoane, modificarea etichetelor reale, adăugarea de text.
6. Verificare: compară cap la cap (decupaje mărite) poza originală și cea editată: fețele și corpurile trebuie să fie identice, eticheta corectă. Apoi aceeași verificare ca la 4b.
7. **Poze reale în interiorul articolului:** pe lângă imaginea principală, pune 1–2 poze din ședințe în corpul articolului, needitate (doar decupare), acolo unde ilustrează secțiunea (de exemplu la „Cum folosești <produs>” sau la antrenament). Folosește URL-ul fișierului din Shopify cu `&width=1200`, text alternativ descriptiv în română și legenda „Foto: Prime Supplements”, cu șablonul `<figure>` din secțiunea 5. Aceeași poză nu apare în mai mult de un articol la 20 de articole (verifici în corpurile articolelor publicate recent dacă URL-ul ei apare deja).

Comanda: `python3 gen_image.py --ref "<url poza ședință>&width=2048" --ref "<url poza oficială produs>&width=2048" --prompt sedinta.txt --out varianta1`, cu promptul:

```text
The first image is a real photo from the brand's own photo shoot. Keep the people exactly as they are: same faces, identity, expressions, bodies, muscles, skin, hair, clothing and poses; do not retouch, slim, enlarge or idealise anyone. Keep every real product and its label exactly as they are.
Turn it into a professional editorial photograph for a leading health and fitness website, 16:9: <EDITS, e.g. extend the scene naturally to 16:9; remove the distracting objects in the background; soft natural daylight and true-to-life colours>.
<OPTIONAL: Place the product from the second image naturally <WHERE>, upright, sharp, with its label exactly as in the reference: <LABEL TEXT>.>
Do not add any text, captions, logos, watermarks or other brands.
```

## 5. Șablon HTML (culori accesibile, aceeași familie vizuală ca articolele existente)

Fără `<h1>`, fără `<script>`, fără JSON-LD (tema generează schema Article). Toate imaginile cu `alt` și `loading="lazy"`.

```html
<div style="background: #ea8a8a15; border-left: 4px solid #ea8a8a; padding: 16px 20px; margin-bottom: 24px; border-radius: 4px;">
  <p style="margin: 0 0 12px 0; font-weight: 600; color: #a54f51;">Pe scurt</p>
  <ul style="margin: 0; padding-left: 20px; color: #334155;">
    <li style="margin-bottom: 8px;">3–4 idei principale, fiecare o propoziție.</li>
  </ul>
</div>

<p>Răspunsul direct la întrebare, 40–60 de cuvinte.</p>

<h2>Cuprins</h2>
<ul>
  <li><a href="#sectiunea-1">Titlul secțiunii 1</a></li>
</ul>

<h2 id="sectiunea-1">Titlul secțiunii 1</h2>
<p>…</p>

<!-- Caseta de produs, o dată după primele două secțiuni -->
<div style="margin: 30px 0; padding: 20px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">
  <div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap;">
    <a href="/products/HANDLE" style="flex-shrink: 0;"><img src="URL_IMAGINE_PRODUS&width=240" alt="TITLU PRODUS" loading="lazy" width="120" height="120" style="width: 120px; height: 120px; object-fit: cover; border-radius: 8px;"></a>
    <div style="flex: 1; min-width: 200px;">
      <p style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #1e293b;">TITLU PRODUS</p>
      <p style="margin: 0 0 12px 0; color: #334155;">O propoziție despre ce este produsul (fapte din pagina produsului).</p>
      <a href="/products/HANDLE" style="display: inline-block; background: #b65b5d; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">Vezi produsul →</a>
    </div>
  </div>
</div>

<!-- Tabel, unde ajută -->
<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
  <thead><tr style="background-color: #b65b5d; color: #ffffff;"><th style="padding: 12px; text-align: left; border: 1px solid #ddd;">…</th></tr></thead>
  <tbody><tr><td style="padding: 10px; border: 1px solid #ddd;">…</td></tr></tbody>
</table>

<h2 id="intrebari-frecvente">Întrebări frecvente</h2>
<h3>Întrebarea 1?</h3>
<p>Răspuns de 2–4 propoziții.</p>

<p>Mai multe produse găsești în colecția <a href="/collections/COLECTIE">NUME COLECȚIE</a>.</p>
<p><em>Informațiile din acest articol au caracter general și nu înlocuiesc sfatul medicului sau al unui specialist în nutriție. Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată. Consultați medicul înainte de a începe un supliment, mai ales în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.</em></p>

<div class="author author-box" style="margin-top: 40px; padding: 24px; background: #f8f9fa; border-radius: 8px; display: flex; gap: 20px; align-items: flex-start;" itemprop="author" itemscope itemtype="https://schema.org/Person">
  <img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/author-photo-primesupplements1-myshopify-com.jpg?v=1773308575&amp;width=160" alt="Marius Chera, antrenor de culturism" loading="lazy" itemprop="image" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; flex-shrink: 0;">
  <div style="flex: 1;">
    <p style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #1a1a1a;"><a href="/pages/autor-marius-chera" itemprop="url" style="color: #1a1a1a; text-decoration: none;"><span itemprop="name">Marius Chera</span></a></p>
    <p style="margin: 0; font-size: 14px; color: #555; line-height: 1.6;" itemprop="description">Marius Chera – antrenor de culturism, fondatorul Prime Supplements (2022). Lector la cursurile de instructori din cadrul FRCF, a pregătit sportivi care au obținut carduri PRO și titluri europene și mondiale IFBB. Specializat în online coaching, îmbină experiența din competiții cu știința nutriției sportive.</p>
  </div>
</div>

<div style="margin-top: 40px; padding-top: 32px; border-top: 1px solid #e2e8f0;">
  <h3 style="margin: 0 0 24px 0; font-size: 1.5rem; font-weight: 600; color: #a54f51;">Articole Similare</h3>
  <div class="related-posts-grid" style="display: flex; flex-wrap: wrap; gap: 24px;">
    <a href="/blogs/news/HANDLE_ARTICOL" class="related-post-card" style="text-decoration: none; color: inherit; display: block; flex: 1 1 calc(50% - 12px); min-width: 280px;">
      <div style="background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.08); overflow: hidden; height: 100%;">
        <img src="URL_IMAGINE_ARTICOL&width=800" alt="TITLU ARTICOL" loading="lazy" style="width: 100%; height: 180px; object-fit: cover;">
        <div style="padding: 20px;">
          <h4 style="margin: 0 0 10px 0; font-size: 1.1rem; font-weight: 600; color: #1e293b; line-height: 1.4;">TITLU ARTICOL</h4>
          <p style="margin: 0; font-size: 0.9rem; color: #5f6e85; line-height: 1.6;">Rezumatul articolului, maxim 120 de caractere.</p>
        </div>
      </div>
    </a>
  </div>
</div>
```

Secțiunea „Surse” (obligatorie din 13.11.2026, după „Întrebări frecvente” și linkul de colecție, înainte de disclaimer; în text, citarea are forma `(<a href="https://pubmed.ncbi.nlm.nih.gov/PMID/" rel="noopener">Autor și colab., an</a>)`):

```html
<h2 id="surse">Surse</h2>
<p>Lucrările de mai jos sunt citate în text; fiecare link duce la rezumatul de pe PubMed (Biblioteca Națională de Medicină a SUA) sau la textul oficial al legislației UE.</p>
<ol style="padding-left: 20px; color: #334155;">
  <li style="margin-bottom: 8px;">Autor X și colab. Titlul original. Revista. An;volum(nr):pagini. <a href="https://pubmed.ncbi.nlm.nih.gov/PMID/" rel="noopener">PubMed PMID</a> · <a href="https://doi.org/DOI" rel="noopener">doi:DOI</a></li>
  <li style="margin-bottom: 8px;">Regulamentul (UE) nr. 432/2012 al Comisiei – lista mențiunilor de sănătate permise pentru alimente. <a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">EUR-Lex</a></li>
</ol>
```

Exemple complete, publicate pe 13.11.2026: `blog-automation/rescrieri-pubmed-2026-11-13/*.html` (creatină, glutamină, vitamina D3+K2, izolat vs concentrat, magneziu).

Poză reală din ședința foto (opțional, 1–2 pe articol, vezi 4c):

```html
<figure style="margin: 28px 0;">
  <img src="URL_POZA_SEDINTA&width=1200" alt="DESCRIERE CLARĂ A CE SE VEDE" loading="lazy" width="1200" height="800" style="width: 100%; height: auto; border-radius: 12px;">
  <figcaption style="margin-top: 8px; font-size: 14px; color: #555;">Foto: Prime Supplements</figcaption>
</figure>
```

(`width` și `height` din tag sunt dimensiunile reale ale pozei redimensionate la 1200 px lățime, ca să nu se miște pagina la încărcare.)

Culorile: text de accent `#a54f51`, fundaluri cu text alb `#b65b5d`, nuanța deschisă `#ea8a8a15` doar ca fundal decorativ. Toate trec contrastul WCAG AA. Imaginea articolelor din „Articole similare” este imaginea principală a acelor articole (câmpul `image.url`), verificată că există.


## 6b. Punctajul articolului: SEO și AI (regula proprietarului, 13.11.2026)

Fiecare articol nou primește trei scoruri din 100 (SEO, AI și, din 13.12.2026, GEO), calculate automat **înainte de publicare** cu scriptul `scor-articol.mjs` (în Shopify Files: cel mai nou `blog-automatizare-scor-articol*.txt`; îl descarci cu curl și îl salvezi ca `scor.mjs`; în repo: `blog-automation/scor-articol.mjs`):
- **SEO (Google):** titlu și title tag, meta descriere, cuvântul-cheie la început, lungime, H2 și cuprins, fără H1, linkuri interne (produs, colecție, articole), alt text, tabel, întrebări frecvente, caseta de autor, „Articole Similare”.
- **AI (ChatGPT, Gemini, Copilot, Perplexity):** caseta „Pe scurt”, răspuns direct îngroșat, definiție clară, 3–6 studii PubMed, secțiunea „Surse”, **orice frază despre studii are link în același paragraf**, întrebări formulate ca întrebări reale, cifre concrete, link spre Regulamentul 432/2012 la mențiuni, fără cuvinte interzise.

Rulare: `node scor.mjs articol.html meta.json` (meta.json: `{"title","seoTitle","seoDesc","keyword","imageAlt"}`). Rezultatul listează fiecare lipsă cu punctele pierdute.

**Ținta e 100/100 la TOATE cele trei scoruri, la fiecare articol (regula proprietarului, 13.11.2026: „de acum încolo toate articolele 100 SEO și 100 AI”; GEO adăugat pe 13.12.2026).** Dacă un scor e sub 100, repari lipsurile și recalculezi, până la 4 runde. Nu publici un articol sub 100 decât dacă, după 4 runde, lipsa rămasă nu se poate repara fără să încalci o regulă de conținut (de exemplu nu există al treilea studiu PubMed verificat pe subiect sau mențiunile UE nu permit o frază); atunci alegi alt unghi sau alt subiect din calendar, iar dacă nici așa nu merge, publici varianta cea mai bună și raportul începe cu „⚠️ SUB 100: …” și motivul exact. Planifici articolul de la început ca să iasă 100: alegi un subiect cu cel puțin 3 studii în bibliotecă sau verificabile prin eutils, scrii 1.300–1.600 de cuvinte, pui linkul PubMed în fiecare paragraf care pomenește un studiu (și în listele de mituri sau rezultate), cuvântul-cheie din titlu apare în primele două propoziții. Scorurile finale se salvează pe articol ca metafield-uri: `custom.scor_seo` (number_integer), `custom.scor_ai` (number_integer), `custom.scor_geo` (number_integer, din 13.12.2026) și `custom.scor_lipsuri` (multi_line_text_field, lipsurile rămase sau „—”).

**Învățare de la un articol la altul:** înainte să scrii, citește `custom.scor_seo`, `custom.scor_ai` și `custom.scor_lipsuri` la ultimele 10 articole (articles(first: 10, sortKey: ID, reverse: true) cu metafield-urile) și evită dinainte lipsurile care s-au repetat. Raportul rulării începe cu scorurile, de exemplu „Scor SEO 100/100 · Scor AI 95/100 (lipsă: …)”.

## 6. Verificare înainte de publicare (automatizarea o face la fiecare articol)

0. Punctajul de la 6b calculat și, unde se poate, adus la 100/100 (scorurile salvate în metafield-uri).
1. Toate linkurile interne există (produs ACTIVE, colecție, articole publicate, prin Admin API). Articolul are 3–6 linkuri PubMed diferite, fiecare PMID verificat (bibliotecă sau eutils), secțiunea „Surse” și niciun „studiile arată”, „cercetările arată” sau „conform studiilor” fără link în aceeași frază.
2. Fără H1 în corp, fără `<script>`, fără linkuri inventate, fără prețuri, fără mențiuni de sănătate neautorizate (caută cuvintele interzise de la secțiunea 3, plus „sursă de”, „energie”, „fără gluten”, „somn”, „stres”, „crampe”, „refacere”, „rezultate”, „face efect” și verifică fiecare apariție după regulile de mai sus).
3. Title tag ≤ 60 de caractere, meta description 140–155, handle unic, etichetele din calendar.
4. După creare: citește articolul înapoi și confirmă `publishedAt` = ora programată (`isPublished` rămâne `false` până la ora respectivă), imaginea (cea generată cu AI, verificată vizual), metafield-urile SEO și etichetele.
