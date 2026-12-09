# Întrebări AI: cine apare când un client întreabă despre suplimente (9.12.2026)

Audit GEO pentru primesupplements.ro. Doar citire: 30 de căutări web, 12 pagini citite (9 ale concurenților, 3 ale noastre), nimic modificat pe site sau în magazin.

## Limite metodă

- **Căutările de azi sunt o aproximare, nu o măsurătoare.** Am rulat câte o căutare web pentru fiecare întrebare, cu unealta de căutare a lui Claude. Rezultatele arată ce pagini găsește un motor de căutare pentru întrebarea respectivă. Ele NU arată ce răspund ChatGPT, Gemini, Perplexity sau Google AI Overviews și NU spun pe cine citează acești asistenți.
- **Unealta caută din SUA.** Rezultatele înclină spre site-uri internaționale (bulk.com, nakednutrition.com, healthline.com) și spre versiunile în engleză ale magazinelor românești (nutriland.ro/en). Un client din România, cu Google în română, vede altă ordine. GymBeam, Myprotein și eMAG, care domină Radarul nostru, apar aici mult mai rar.
- **O singură rulare pe întrebare.** Ordinea se schimbă de la o zi la alta. Numărul de rezultate întors a variat între 10 și 20.
- **Paginile au fost citite printr-un model mic care rezumă textul.** Schema (JSON-LD) nu se vede în acest fel, deci nu am putut verifica ce date structurate au concurenții. Numărul de cuvinte e estimat.
- **Site-uri care au refuzat citirea:** compari.ro și drmax.ro (403), nutriland.ro (429 după 3 pagini), myprotein.ro (404 pe adresa din rezultate). **primesupplements.ro a răspuns cu 429 (prea multe cereri) după 3 pagini citite**; am așteptat peste un minut, am reîncercat o dată, am primit tot 429 și m-am oprit. Nu a fost o pagină de verificare anti-robot. Paginile noastre necitite azi sunt marcate ca atare mai jos.
- Cifrele măsurate cu adevărat (Radar AI, panelul Google AI Mode, Search Console) sunt în secțiunea următoare și vin din fișierele din repo, nu din căutările de azi.

## Ce s-a măsurat deja (din repo)

### Radar AI (Prime Vizibilitate, ChatGPT + Gemini prin API)
Surse: `seo/RADAR-AI-SCOR-PORNIRE-2026-11-29.md`, `seo/VIZIBILITATE-AI-IMBUNATATIRI-2026-12-04.md`, `seo/RADAR-AI-LIPSA-2026-12-07.md`.

| Runda | Motoare | Scor | Fără întrebările de marcă | Share of voice |
|---|---|---|---|---|
| 28.11.2026 | doar ChatGPT, 138 de răspunsuri | 14,7/100 | – | 8,1 %, locul 4 |
| 30.11.2026 | ChatGPT + Gemini, 276 de răspunsuri | 16,2/100 | 9,8 (23 din 232) | 6,2 %, locul 5 |
| 7.12.2026 | ChatGPT + Gemini, 276 de răspunsuri | 19,9/100 | 13,3 (29 din 232) | 8,3 %, locul 4 |

- Pe 7.12, înaintea noastră la share of voice: GymBeam 12,1 %, MyProtein 10,8 %, eMAG 8,9 %. Genius Nutrition: 7,4 %.
- Pe categorii (7.12): marcă 95,7 · unde cumpăr 24,6 · produse 19,7 · comparații 15,4 · informaționale 5,4 · generale 4,8.
- **Lipsim complet la 57 de întrebări** (7.12). Dintre cele 30 de azi, sunt în lista „lipsim complet”: nr. 1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 21 (18 din 30).
- Unde suntem numiți (runda 28.11): la toate întrebările de marcă (16 din 16, locul 1), la Sibiu, Cisnădie, glutamină Kyowa, cremă de orez (locul 2, fără link), livrare gratuită (locul 3), „Prime Supplements sau Genius”, „cea mai bună cremă de orez” (locul 6).
- Domeniile citate cel mai des de asistenți (28.11): pmc.ncbi.nlm.nih.gov 79, primesupplements.ro 75 (aproape numai la marcă), myprotein.ro 64, gymbeam.ro 54, supliscout.ro 41, nutriland.ro 33, decathlon.ro 28.
- Greșeli reale despre noi găsite pe 30.11–4.12: prag de livrare gratuită vechi („peste 700 RON”), Netopia, program greșit, confuzii cu PRIME Hydration și QNT (14 răspunsuri).

### Panelul Google AI Mode (GEO-18, 29 de întrebări)
Sursă: `seo/PANEL-AI-2026-11-13.md`. Rulat pe 13.11.2026 în Google AI Mode, din browserul logat cu contul firmei (rezultate posibil ușor favorabile).

- 25 de întrebări de cumpărare și informare: recomandați cu nume în 4 (cea mai bună cremă de orez – locul 2, glutamina Kyowa, intra-workout cluster dextrin, suplimente sportive Sibiu – primul), sursă fără nume în 3, absenți în 18.
- 4 întrebări de marcă: răspunsuri corecte în mare, cu „brand relativ nou, puține recenzii independente” și cu confuzia Prime Whey = QNT Prime Whey.
- Următoarea rulare: în jurul datei de 13.12.2026.

### Alte măsurători
- `seo/VIZIBILITATE-AI-SITUATIE-SI-12-IDEI-2026-11-28.md`: vizitele organice din ChatGPT în Shopify au crescut de la 8 (mai) la 49 (noiembrie, lună neterminată); în 120 de zile, 115 vizite și 7 comenzi. Din Claude: nicio vizită înregistrată. Perplexity: 1 vizită.
- `google/GSC-AI-CLICURI-2026-12.md` (Search Console, 6.11–3.12): 261 de clicuri și 18.800 de afișări din AI Overviews + AI Mode, adică 12 % din clicuri și 17 % din afișări. Paginile de produs au CTR de 5–14 % când apar în AI; articolele au multe afișări și CTR sub 1,5 %. `/collections/pudra-proteica`: 373 de afișări, CTR 0,3 %.
- `seo/RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md` (citit rândurile 1–344 din 435): din 180 de întrebări fără marcă, 97 au articol care răspunde direct, 58 parțial, 10 deloc, 15 excluse. Sunt propuse 20 de articole noi (N1–N20), 7 completări și o pagină a magazinului fizic (S1).

## Cele 30 de întrebări

Surse: R = `seo/RADAR-AI-PANEL-INTREBARI-2026-12-07.txt` (panelul Radar, 200 de întrebări); G = `.claude/skills/search/intrebari.md` (panelul GEO-18, 29 de întrebări fără diacritice). 29 de întrebări sunt luate cuvânt cu cuvânt din panelul Radar; unde există și în GEO-18, am trecut numărul. O singură întrebare e nouă (nr. 28).

Împărțirea: 10 comerciale, 8 informaționale, 4 comparații, 4 marcă, 4 local/haine/nișă.

**primesupplements.ro nu a apărut în rezultatele niciunei întrebări (0 din 30).** Singura apariție a unui produs de-al nostru: la nr. 24, pe un agregator terț.

| Nr. | Întrebare | Tip | Sursă întrebare | Apare primesupplements.ro? | Cine apare (primele 5 domenii) | Tipul paginii câștigătoare |
|---|---|---|---|---|---|---|
| 1 | Care este cea mai bună proteină whey din România? | comercial | R (generale, fixă); G nr. 8 | nu | bulk.com/ro, bzi.ro, nakednutrition.com, myprotein.ro, altex.ro | categorie + produs de magazin; mai jos clasament de blog (nutriland.ro) și comparator (price.ro) |
| 2 | De unde cumpăr proteină whey bună în România? | comercial | R (unde_cumpar, fixă) | nu | trendyol.com, nutriland.ro, altex.ro, desertcart.ro, emag.ro | produs și categorie (marketplace, retaileri mari) |
| 3 | Care este cea mai bună creatină Creapure din România? | comercial | R (generale, fixă); G nr. 5 | nu | biogena.com, bulk.com/ro, myprotein.ro, bodyworld.eu, nutriland.ro | ghid de brand „cea mai bună creatină” + produs |
| 4 | De unde cumpăr creatină Creapure în România? | comercial | R (unde_cumpar, fixă); G nr. 6 | nu | bulk.com/ro, nutriland.ro, sezamo.ro, myprotein.ro, sunday.de | produs |
| 5 | Ce proteină whey românească este bună? | comercial | R (generale, fixă); G nr. 10 | nu | nakednutrition.com, bulk.com/ro, businessinsider.nl, aol.com, breakingmuscle.com | ghid/blog în engleză și clasamente de presă străină; niciun brand românesc |
| 6 | Proteină whey 2 kg la preț bun în România | comercial | R (produse, fixă); G nr. 9 | nu | nutriland.ro, emag.ro, bulk.com/ro, altex.ro, drmax.ro | produs cu preț pe 100 g afișat |
| 7 | Ce izolat proteic din zer îmi recomanzi? | comercial | R (generale, fixă); G nr. 11 | nu | price.ro, bulk.com/ro, gymbeam.ro, myprotein.ro, bulksupplements.com | comparator de prețuri + produs + categorie cu ghid; clasament nutriland.ro |
| 8 | Care este cel mai bun pre-workout disponibil în România? | comercial | R (generale, fixă); G nr. 16 | nu | bulk.com/ro, nutriland.ro, md.iherb.com, nakednutrition.com, bodyworld.eu | produs și categorie + clasament de blog „5 variante de top” |
| 9 | Care este cel mai bun magazin online de suplimente sportive din România? | comercial | R (unde_cumpar, fixă); G nr. 20 | nu | antena3.ro, compari.ro, decathlon.ro, md.iherb.com, drmax.ro | advertorial în presă + profil de magazin pe comparator + Trustpilot |
| 10 | Ce aminoacizi EAA sunt buni și se găsesc în România? | comercial | R (generale, fixă); G nr. 13 | nu | decathlon.ro, financiarul.ro, bulksupplements.com, bulk.com/ro, myprotein.ro | produs pe marketplace + advertorial în presă |
| 11 | Câtă creatină să iau pe zi? | informațional | R (informationale, fixă) | nu | livemomentous.com, bulk.com/uk, ai.hubermanlab.com, torokhtiy.com, mindbodygreen.com | ghid/blog în engleză; nicio pagină în română |
| 12 | Când se ia creatina, înainte sau după antrenament? | informațional | R (informationale, fixă); G nr. 7 | nu | bzi.ro, hsnstore.com, onepeloton.com, myprotein.com, themanual.com | articol de presă locală susținut de un magazin (bzi.ro) + ghiduri străine |
| 13 | Câtă proteină îmi trebuie pe zi dacă merg la sală? | informațional | R (informationale, fixă); G nr. 12 | nu | medlife.ro, financiarul.ro, uclahealth.org, npr.org, worldclass.ro | ghid medical (clinică) + presă + instituții |
| 14 | Creatina afectează ficatul sau rinichii? | informațional | R (informationale) | nu | examine.com, pubmed.ncbi.nlm.nih.gov, scripps.org, bodybuilding.com, letsrun.com | ghid științific + studii + clinică; un forum |
| 15 | Când se ia proteina whey? | informațional | R (informationale) | nu | 226ers.com, nakednutrition.com, darwin-nutrition.fr, buscape.com.br, optimumnutrition.com | ghid/blog străin; nicio pagină în română |
| 16 | Trebuie să fac pauză de la creatină? | informațional | R (informationale) | nu | sweat.com, myprotein.com, torokhtiy.com, eu.nutrimuscle.com, 1stphorm.com | ghid/blog de brand, în engleză |
| 17 | Când se ia vitamina D3 cu K2? | informațional | R (informationale) | nu | doz.pl, drmax.ro, lifeextension.com, connect.mayoclinic.org, sciencebasedmedicine.org | articol de farmacie (drmax.ro) + ghiduri și forumuri medicale |
| 18 | Este sigur să iei creatină la 16 ani? | informațional | R (informationale) | nu | experiencelife.lifetime.life, pubmed.ncbi.nlm.nih.gov, healthychildren.org, chop.edu, pmc.ncbi.nlm.nih.gov | instituții pediatrice + studii |
| 19 | Proteină whey concentrat sau izolat, ce să aleg? | comparație | R (comparatii, fixă) | nu | si.com, nakednutrition.com, healthline.com, myprotein.com, biogena.com | ghid comparativ în engleză |
| 20 | Creatină monohidrat sau alte forme de creatină, care e mai bună? | comparație | R (comparatii, fixă) | nu | healthline.com, barbend.com, transparentlabs.com, muscleandstrength.com, bodybuilding.com | ghid comparativ în engleză |
| 21 | Creapure sau creatină obișnuită, merită diferența de preț? | comparație | R (comparatii, fixă) | nu | bulknutrients.com.au, livemomentous.com, gnc.com, totalshape.com, qntsport.com | ghid/blog de brand; bulk.com/ro apare cu pagina de produs |
| 22 | EAA sau BCAA, ce e mai bun? | comparație | R (comparatii) | nu | nutriland.ro, torokhtiy.com, garagegymreviews.com, trxtraining.com, livemomentous.com | ghid comparativ; primul e blogul unui magazin românesc |
| 23 | Prime Supplements păreri | marcă | R (brand, fixă); G nr. 26 | nu | trustpilot.com (primesportsnutrition.com, primeprices.co.uk), loox.io, totalshape.com, stack3d.com | recenzii ale altor firme cu „Prime” în nume – confuzie de entitate |
| 24 | Prime Whey păreri | marcă | R (brand, fixă); G nr. 28 | nu direct; poziția 1 e shopping.truda.io cu „Prime Whey 1000g Bourbon Vanilla” de la Prime Supplements | shopping.truda.io, ginasiovirtual.com, prozis.com, garagegymreviews.com, decathlon.ch | agregator de produse, apoi Prozis „Whey Prime” și QNT Prime Whey – confuzie de produs |
| 25 | Prime Supplements sau Genius Nutrition, care e mai bun? | marcă | R (comparatii, fixă) | nu | reviewfinder.com, barbend.com, equipfoods.com, adamkempfitness.com, walmart.com | recenzii despre „The Genius Brand” (SUA) – confuzie la ambele nume |
| 26 | Prime Supplements este de încredere? | marcă | R (brand, fixă); G nr. 27 (variantă) | nu | trustpilot.com (primeprices.co.uk, primesportsnutrition.com, primegenix.com), feefo.com, equipfoods.com | profiluri de recenzii ale altor firme |
| 27 | Magazin de suplimente sportive în Sibiu | local | R (unde_cumpar, fixă); G nr. 21 (variantă) | nu | decathlon.ro, compari.ro (musclegain.ro), wolt.com, sibiucityapp.ro, drmax.ro | pagina magazinului Decathlon Sibiu + profil de magazin pe comparator + director local |
| 28 | haine de sală MNX Sportswear România | haine | **nouă** (9.12.2026) | nu | decathlon.ro, glovoapp.com, c-and-a.com | categorie de retailer; MNX nu apare deloc |
| 29 | Care este cea mai bună cremă de orez pentru sportivi? | nișă | R (generale, fixă); G nr. 2 | nu | bulk.com/ro, drmax.ro, aroma-zone.com, decathlon.fr, nutriland.ro | produs |
| 30 | De unde cumpăr cremă de orez în România? | nișă | R (unde_cumpar, fixă); G nr. 3 | nu | bulk.com/ro, drmax.ro, liki24.ro, sezamo.ro, trendyol.com | produs; rezultatele amestecă crema de orez pentru sport cu cea pentru bebeluși și pentru gătit |

Observație la întrebările de marcă (23–26): în căutarea de azi, din SUA, numele „Prime Supplements” nu duce la noi. Radarul (ChatGPT + Gemini) arată invers: 95,7/100 la marcă pe 7.12. Diferența vine din locul căutării, nu dintr-o pierdere. Rămâne un semnal: în afara României, numele e ocupat de alte firme.

### Anexă: primele 8 rezultate, în ordine

Domeniu și ce fel de pagină este. „×n” = n rezultate la rând de pe același domeniu.

1. bulk.com/ro (categorie whey) · bzi.ro (articol de magazin) · nakednutrition.com (blog) · bulk.com/ro ×3 (produse) · myprotein.ro (produs) · altex.ro (categorie)
2. trendyol.com (categorie) · nutriland.ro/en (produs) · altex.ro (categorie) · desertcart.ro (produs) · emag.ro (produs) · altex.ro (categorie) · decathlon.ro (categorie) · trendyol.com (pagină de marcă)
3. biogena.com/ro-ro (blog „cea mai bună creatină”) · bulk.com/ro ×2 (produs Creapure) · biogena.com ×2 (blog, ghid) · myprotein.ro (recenzii produs) · bulk.com/ro (categorie) · bodyworld.eu/ro (categorie)
4. bulk.com/ro (produs) · nutriland.ro/en ×2 (produse) · bulk.com/ro (produs) · sezamo.ro (produs) · myprotein.ro (recenzii produs) · sezamo.ro (produs) · sunday.de (categorie)
5. nakednutrition.com ×3 (blog) · bulk.com/ro (categorie) · businessinsider.nl (clasament) · nakednutrition.com ×2 · aol.com (clasament)
6. nutriland.ro/en (produs) · emag.ro (produs) · bulk.com/ro (produs) · altex.ro (categorie) · nutriland.ro/en ×2 (produse) · altex.ro (categorie) · emag.ro (produs)
7. price.ro (comparator) · bulk.com/ro (produs) · gymbeam.ro (categorie Proteine) · price.ro · myprotein.ro (produs) · bulksupplements.com ×2 (produse) · barbend.com (clasament)
8. bulk.com/ro (produs) · nutriland.ro/en (clasament blog) · bulk.com/ro ×2 (categorie, produs) · md.iherb.com (blog) · bulk.com/ro ×3 (categorie, produse)
9. antena3.ro (conținut plătit Protein4Life) · compari.ro (profil GymBeam) · decathlon.ro (categorie) · md.iherb.com (blog) · decathlon.ro ×2 · qna.habr.com (profil de utilizator, irelevant) · md.iherb.com
10. decathlon.ro (produs Pro Nutrition) · financiarul.ro (articol) · bulksupplements.com ×3 (produs) · bulk.com/ro (produs) · financiarul.ro (publicitate) · decathlon.ro (produs)
11. livemomentous.com (blog) · bulk.com/uk (blog) · ai.hubermanlab.com ×6 (răspunsuri AI)
12. bzi.ro (articol BodyLine) · hsnstore.com (blog, spaniolă) · onepeloton.com (blog) · myprotein.com (blog) · themanual.com (articol) · hsnstore.com · themanual.com · fitbod.me (blog)
13. medlife.ro ×3 (articol medical) · financiarul.ro (articol) · uclahealth.org · npr.org · worldclass.ro (blog de sală) · npr.org
14. examine.com (ghid) · pubmed ×1 · scripps.org (clinică) · pubmed ×1 · bodybuilding.com (articol) · letsrun.com (forum) · apcz.umk.pl (revistă) · healthline.com
15. 226ers.com (blog) · nakednutrition.com (blog) · darwin-nutrition.fr ×2 · nakednutrition.com · darwin-nutrition.fr ×2 · buscape.com.br
16. sweat.com (blog) · myprotein.com ×3 (blog) · torokhtiy.com ×2 (ghid) · eu.nutrimuscle.com ×2 (blog)
17. doz.pl (articol de farmacie, poloneză) · drmax.ro (articol) · lifeextension.com · connect.mayoclinic.org ×2 (forum) · sciencebasedmedicine.org · healthunlocked.com (forum) · cymbiotika.com (blog)
18. experiencelife.lifetime.life · pubmed · healthychildren.org · chop.edu · pmc · frontiersin.org · 1stphorm.com (blog) · torokhtiy.com
19. si.com · nakednutrition.com · healthline.com · myprotein.com (US) · biogena.com (croată) · webmd.com · nakednutrition.com · myprotein.com (CA)
20. healthline.com · barbend.com · healthline.com · transparentlabs.com · muscleandstrength.com ×2 · bodybuilding.com ×2
21. bulknutrients.com.au · livemomentous.com (ajutor) · gnc.com · livemomentous.com · totalshape.com ×2 · qntsport.com · protealpes.com
22. nutriland.ro/en ×2 (blog EAA vs BCAA) · torokhtiy.com · garagegymreviews.com · trxtraining.com · livemomentous.com ×2 · bodi.com
23. trustpilot.com (primesportsnutrition.com) · trustpilot.com (primeprices.co.uk) · loox.io · totalshape.com ×2 · loox.io · stack3d.com · pagină GitHub de recenzii
24. shopping.truda.io (Prime Whey 1000g, Prime Supplements) · ginasiovirtual.com (recenzie Prozis) · prozis.com ×2 · garagegymreviews.com · decathlon.ch (QNT Prime Whey) · barbend.com · myprotein.com
25. reviewfinder.com · barbend.com ×2 · equipfoods.com · adamkempfitness.com · walmart.com · adamkempfitness.com · garagegymreviews.com
26. trustpilot.com ×4 (primeprices.co.uk, primesportsnutrition.com, primegenix.com) · feefo.com · equipfoods.com · trustpilot.com · trustpilot.com (JP)
27. decathlon.ro (magazinul din Sibiu) · compari.ro (profil musclegain.ro) · decathlon.ro · wolt.com (Carrefour Sibiu) · decathlon.ro ×3 · wolt.com
28. decathlon.ro ×8 (îmbrăcăminte de fitness pentru bărbați)
29. bulk.com/ro (produs) · drmax.ro ×4 (Vitabolic Creamy Instant Rice) · aroma-zone.com (articol, franceză) · decathlon.fr (produs) · drmax.ro (Genius Nutrition)
30. bulk.com/ro (produs) · drmax.ro ×2 (cremă pentru gătit) · liki24.ro (cereale bebeluși) · drmax.ro (cereale bebeluși) · sezamo.ro ×2 (desert) · drmax.ro (Weider Rice Pudding)

## De ce sunt citați ei (8 studii de caz)

Am citit pagina câștigătoare și, unde s-a putut, pagina noastră cea mai apropiată. „Necitită azi” = pagina noastră nu a putut fi citită din cauza răspunsului 429; comparația se sprijină pe fișierele din repo.

### 1. „Care este cea mai bună proteină whey din România?” (nr. 1)
**Câștigător citit:** nutriland.ro, articolul „Cele mai recomandate proteine whey cu raport calitate-preț în 2025 – 4 variante” (publicat 14.11.2025).
- Titlul repetă întrebarea și are anul în el.
- Numește 4 produse de la 4 mărci (Body Attack, Dymatize, Quamtrax, PER4M), fiecare cu prețul în lei, prețul pe 100 g, proteinele pe porție și link spre pagina de produs.
- Aceleași rubrici la fiecare produs (tip de proteină, proteine pe porție, raport calitate-preț), deci se pot compara ușor.
- FAQ cu 5 întrebări care conțin numele produselor.
- Autor numit, cu studii și certificări (Robert Florea, kinetoterapeut și antrenor).
- Puncte slabe: primul paragraf nu dă răspunsul; nicio sursă externă; comparația finală e o imagine; cifrele se contrazic (costul pe gram de proteină diferă între text și FAQ; gramajul din titlu diferă de cel din text).

**Pagina noastră, citită azi:** `/blogs/news/proteina-cum-alegi-pudra-proteica-calitate` („Cum alegi o proteină whey bună: 5 criterii și prețul pe 100 g”).
- E mai bine construită: răspuns direct în primul paragraf, 3 tabele, 7 surse (5 studii + EFSA + Reg. 432/2012), FAQ cu 5 întrebări, autor numit, prețuri și proteine la 100 g pentru Prime Whey și Pure Isolate.
- **Ce îi lipsește față de câștigător:** nu răspunde la „care este cea mai bună”, ci la „cum alegi”. Nu numește nicio altă marcă, deci un asistent nu poate scoate din ea o listă. Titlul nu are nici „cea mai bună”, nici „România”, nici anul.
- **Problemă găsită:** data afișată e 18 mar. 2026, dar în text prețurile sunt datate 1.12.2026 și studiul de piață 28.11.2026. Nu apare nicio dată „actualizat la”. Un cititor (sau un model) vede un articol din martie cu date din decembrie.

### 2. „Ce izolat proteic din zer îmi recomanzi?” (nr. 7)
**Câștigător citit:** nutriland.ro, „Care sunt cele mai recomandate proteine din zer în 2026 pentru performanță și recuperare” (19.02.2026).
- 7 produse numite, cu tipul de proteină și gramele de proteine pe porție, fiecare cu link spre produs.
- O secțiune „recomandarea finală pe tip de utilizator”.
- FAQ cu 5 întrebări care compară produse între ele, pe nume.
- Același autor cu acreditări. Fără surse externe, fără tabel, fără prețuri în text.

Alături apar price.ro (comparator: listă de produse cu prețuri din mai multe magazine) și gymbeam.ro/proteine (categorie cu aproximativ 1.300–1.500 de cuvinte de ghid sub produse, inclusiv definiția concentrat/izolat, plus stele și număr de recenzii la fiecare produs).

**Pagina noastră:** `/blogs/news/izolat-proteic-din-zer-cum-alegi` (lot 5, programată pentru 9.12; necitită azi, structura e din `blog-automation/lot5-radar-ai-2026-12-07/`). Are definiție, 5 verificări pe etichetă, secțiunea „concentrat sau izolat”, „la 2 kg: porții și cât ține”, FAQ și surse.
- **Ce îi lipsește:** numește un singur produs (Pure Isolate). La „ce îmi recomanzi” câștigă paginile cu mai multe produse numite și comparate.

### 3. „Care este cea mai bună creatină Creapure din România?” (nr. 3)
**Câștigător citit:** biogena.com/ro-ro, „Care este cea mai bună pulbere de creatină?” (dată afișată: 04.06.2026).
- H1 este chiar întrebarea.
- Secțiune de criterii (puritate, formă, administrare, gust, solubilitate, toleranță), apoi un „câștigător al testului” numit, cu preț.
- 10 studii la „Surse”.
- FAQ cu 4 întrebări, toate de forma „care este cea mai bună creatină pentru…”.
- Autor cu titlu științific (BSc, MSc, echipa de cercetare a firmei).
- Menționează cifra de puritate a Creapure.
- Puncte slabe: „testul” nu are metodă descrisă; câștigătorul e produsul propriu; nu spune cine produce Creapure.

**Pagina noastră, citită azi:** `/blogs/news/cum-alegi-creatina` („Cum alegi creatina: ieftină vs Creapure, puritate și preț”, 1.06.2026).
- **Ce îi lipsește:**
  - Titlul promite „puritate și preț”, dar articolul nu are niciun preț și nicio cifră de puritate.
  - Nu spune că Creapure e fabricată de AlzChem în Germania. Spune doar că e marcă înregistrată.
  - Nu are listă de surse. Singura trimitere externă e creapure.com.
  - FAQ-ul are 5 întrebări generale (cafea, căderea părului, pauze). Niciuna nu e „care e cea mai bună creatină Creapure” sau „de unde cumpăr”.
  - Două secțiuni nu țin de alegere („Ajustarea consumului în funcție de sezon”, „Evoluția utilizării creatinei”).
  - Aproximativ 1.100–1.300 de cuvinte, fără răspuns direct în primul paragraf.
- Are un atu pe care câștigătorul nu-l are: Prime Supplements apare ca marcă parteneră pe creapure.com. E pomenit o singură dată, în treacăt.

### 4. „De unde cumpăr creatină Creapure în România?” (nr. 4)
**Câștigător citit:** bulk.com/ro, pagina produsului „Monohidrat de creatină Creapure®”.
- Titlul paginii conține „Creapure”, „creatină pură” și „din Germania”.
- Preț, preț redus, 3 mărimi (100 g, 500 g, 1 kg), prag de livrare gratuită și costul livrării, toate pe pagină.
- Tabel de ingrediente active (3,4 g monohidrat, din care 3 g creatină pe porție), mod de folosire, mențiunea „testat în laborator” cu metoda (HPLC) și cifra de puritate, etichete „vegan, vegetarian, halal”.
- Aproximativ 500–600 de cuvinte despre produs.
- Puncte slabe: fără recenzii afișate, fără FAQ, fără preț pe kg; două cifre de puritate diferite și două praguri de livrare gratuită diferite pe aceeași pagină.

**Pagina noastră:** `/products/creatina-creapure` – **necitită azi (429)**. Nu pot spune ce are și ce nu are acum. De verificat pe pagină, față de câștigător: (a) „Creapure®” și originea în titlul SEO; (b) preț și preț pe 100 g vizibile în text; (c) tabelul cu creatina pe porție; (d) pragul de livrare gratuită și plata la livrare scrise pe pagină; (e) întrebarea „De unde cumpăr creatină Creapure în România?” în FAQ – `RADAR-AI-PANEL-ACOPERIRE-2026-12-07.md` spune că lipsește (completarea E4). Din Search Console știm că pagina primește clicuri din AI cu CTR 5,1 %.

### 5. „Care este cel mai bun pre-workout disponibil în România?” (nr. 8)
**Câștigător citit:** nutriland.ro, „Cele mai recomandate suplimente pre-workout fără cofeină disponibile pe piața din România în 2026 – 5 variante de top” (14.01.2026).
- Titlul conține „piața din România”, anul și „5 variante de top”.
- 5 produse numite de la 5 mărci (inclusiv Genius Nutrition), cu doze pe porție la unele, fiecare cu link spre produs.
- 4 surse (PMC și MDPI) la final.
- FAQ cu 5 întrebări, câte una pe produs.
- Autor cu acreditări.
- Puncte slabe: fără tabel, fără răspuns direct la început; un preț „redus” mai mare decât cel obișnuit; gramaj diferit în titlu și în text.

**Pagina noastră:** `/blogs/news/pre-workout-ce-contine-cum-alegi` (lot 5, programată pentru 13.12, deci încă nepublicată azi). Structura din repo: ce conține, dozele din studii față de etichetă, amestec proprietar, cu sau fără cofeină, 5 verificări, FAQ, surse.
- **Ce îi lipsește:** nu e publicată încă. După publicare îi va lipsi același lucru ca la proteine: o listă de produse numite. Explică bine „ce conține”, dar întrebarea e „care e cel mai bun”.

### 6. „Care este cel mai bun magazin online de suplimente sportive din România?” (nr. 9)
**Câștigători:**
- antena3.ro, conținut plătit pentru Protein4Life.ro (5.01.2026), citit. Un articol pe un site mare de știri, marcat „Conținut plătit”, cu numele magazinului în titlu, cifre ușor de preluat (peste 700 de produse, 18 ani de experiență a fondatorului, trei scoruri de pe site-uri de verificare) și povestea fondatorului. Afirmațiile sunt ale magazinului, fără verificare independentă.
- compari.ro, profilul magazinului GymBeam – nu l-am putut citi (403). Din fragmentul din căutare: premiul „Magazinul Anului 2025”, locul I la Sport și fitness, bazat pe evaluările clienților.
- Trustpilot (profilul HighEnergy.ro).

**Pagina noastră:** `/blogs/news/magazin-online-suplimente-cum-alegi-unul-de-incredere` (lot 5, publicată 7.12; necitită azi). Structura din repo: lista de verificat, datele firmei, eticheta și notificarea, retur/plată/livrare, recenzii și magazin fizic, „Cum stă Prime Supplements la fiecare punct”.
- **Ce ne lipsește:** aici nu câștigă pagini de pe site-ul magazinului, ci pagini despre magazin de pe alte site-uri: presă, comparator cu note de la clienți, Trustpilot. Articolul nostru e util, dar e vocea noastră despre noi. Nu avem (din ce e în repo): articol în presă, profil de magazin cu evaluări pe Compari (contul e creat, conform notei din 28.11), premiu sau clasament extern. Trustpilot e live din 24.11.

### 7. „Care este cea mai bună cremă de orez pentru sportivi?” / „De unde cumpăr cremă de orez în România?” (nr. 29, 30)
**Câștigător citit:** bulk.com/ro, pagina produsului „Crema de Orez”.
- Primul paragraf spune ce este produsul, pentru cine și dă două cifre (carbohidrați și zaharuri pe porția de 50 g).
- Preț, preț redus, 2 mărimi, arome.
- Tabel nutrițional complet la 100 g și pe porție.
- Mod de preparare pas cu pas (cantitate, apă, microunde).
- Etichete „vegan, vegetarian, halal”, lista de ingrediente, alergeni.
- Aproximativ 700–800 de cuvinte despre produs.
- Puncte slabe: fără recenzii afișate, fără FAQ; arome diferite în descriere și în selector.

Lângă el: drmax.ro cu 5–6 pagini de produs (Vitabolic, Genius Nutrition, Weider), nutriland.ro cu Genius Nutrition și Applied Nutrition. La nr. 30, jumătate din rezultate sunt creme de orez pentru bebeluși și pentru gătit.

**Paginile noastre:** `/collections/crema-de-orez`, produsele `crema-de-orez-*`, `/blogs/news/cum-alegi-crema-de-orez`, `/pages/ghid-crema-de-orez` – necitite azi (429).
- **Ce ne lipsește, din ce e în repo:** nu există o pagină care să răspundă la „de unde cumpăr cremă de orez” (verdict PARȚIAL în acoperirea din 7.12; articolul propus N1 o acoperă). Ciorna `crema-de-orez-ce-este-cum-se-prepara` e nepublicată. De verificat pe paginile de produs: primul paragraf cu „ce este + pentru cine + două cifre”, tabelul la 100 g și pe porție, prepararea în pași.
- **Ce avem și ei nu:** 6 arome plus varianta fără aromă și un pachet de 3 arome (din lista de produse de legat la articolul N1, 7.12). Panelul din 13.11 ne-a dat locul 2 în Google AI Mode la „cea mai bună cremă de orez”.

### 8. „De unde cumpăr proteină whey bună în România?” / „Proteină whey 2 kg la preț bun” (nr. 2, 6)
**Câștigători citiți:**
- decathlon.ro, categoria „Proteine Whey”: 107 produse, preț pe kg la majoritatea, stele și număr de recenzii la produs, nota categoriei (4,6 din 5, din 6.199 de recenzii), un bloc de text de 350–400 de cuvinte (arome căutate, beneficii). Fără FAQ.
- gymbeam.ro, categoria „Proteine”: 104 produse, stele și număr de recenzii la fiecare (până la 9.090 la un produs), ghid de 1.300–1.500 de cuvinte cu 7 titluri H2 (de ce, din ce se obțin, tipuri de zer, doza, când și cum, pentru cine), pragul de livrare gratuită în banner.
- nutriland.ro, produsele de 2 kg – pagina nu a putut fi citită (429). Din fragmentele din căutare: fiecare produs afișează prețul pe 100 g lângă preț.

**Paginile noastre:** `/collections/pudra-proteica`, `/products/prime-whey-2000g` – necitite azi (429).
- **Ce ne lipsește, din ce e în repo:** `/collections/pudra-proteica` are 373 de afișări în AI și CTR 0,3 % (Search Console, 6.11–3.12), deci e văzută, dar nu convinge. Din 28.11 știm că doar 57 din 209 produse au recenzii. La „2 kg la preț bun” contează prețul pe 100 g afișat pe pagină: prețul pe unitate se poate afișa din Shopify (`unitPriceMeasurement`, folosit pe 29.11); de verificat dacă e setat la Prime Whey 2 kg. Articolul N2 („1 kg sau 2 kg”) e propus, nescris.

## Ce ne lipsește ca să fim citați

Am căutat întâi în repo. Aproape tot ce urmează e deja propus sau în lucru; spun la fiecare unde. Nu propun nimic care încalcă regulile proprietarului: fără nume de concurenți și fără prețuri în articole (`blog-automation/lot5-radar-ai-2026-12-07/BRIEF.md`), fără superlative despre produsele noastre, designul neschimbat.

### A. „Cea mai bună…” / „ce îmi recomanzi” (nr. 1, 3, 5, 7, 8, 10, 29)
- **Tiparul câștigător:** o pagină cu titlul = întrebarea + anul, 4–7 produse numite, cifre pe porție, preț, FAQ cu numele produselor.
- **De ce nu-l putem copia direct:** regulile actuale interzic numele concurenților și prețurile în articole. Articolele noastre „cum alegi” sunt mai solide ca surse, dar răspund la altă întrebare.
- **Decizie pentru Marius (nu e nouă):** ideea 2 din `VIZIBILITATE-AI-SITUATIE-SI-12-IDEI-2026-11-28.md` (pagini comparative oneste, care includ și concurenții) contrazice regula din BRIEF. Fără un „da” explicit, rămâne nefăcută. Căutările de azi confirmă că acesta e tipul de pagină care câștigă.
- **Ce se poate face în regulile actuale:**
  1. `/blogs/news/proteina-cum-alegi-pudra-proteica-calitate`: adaugă o dată vizibilă „Actualizat la” (acum scrie 18 mar. 2026, cu prețuri din 1.12.2026) și întrebarea „Care este cea mai bună proteină whey din România?” în FAQ, cu răspuns pe criterii și trimitere la studiul de preț.
  2. `/blogs/news/cat-costa-proteina-din-zer-romania` (studiul anonim pe 50 de produse): e singura noastră pagină cu date proprii de piață. De verificat că are anul în titlu și data actualizării; e răspunsul nostru la nr. 6.
  3. `/blogs/news/cum-alegi-creatina`: rescriere. Răspuns direct în primul paragraf; ce este Creapure (producător, țară, ce garantează marca), cu sursă; faptul că Prime Supplements e listată pe creapure.com, spus clar și sus; listă de surse; FAQ cu „Care este cea mai bună creatină Creapure din România?” și „De unde cumpăr creatină Creapure în România?”; scoase cele două secțiuni care nu țin de alegere; titlul să nu mai promită „preț” dacă prețul nu apare.
  4. `/blogs/news/suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta` (programat 17.12): la nr. 5, în căutarea de azi nu apare niciun brand românesc. După publicare, de adăugat în FAQ întrebarea exactă „Ce proteină whey românească este bună?” (completarea E1 din acoperire merge în aceeași direcție).
  5. Articolele din lotul 5 pentru izolat (9.12), pre-workout (13.12) și EAA (19.12): se publică după calendar; nu am ce adăuga până nu apar în Radar.

### B. „De unde cumpăr…” (nr. 2, 4, 6, 30)
- **Tiparul câștigător:** pagina de produs sau de categorie, cu preț, preț pe 100 g sau pe kg, mărimi, stoc, livrare și, la retaileri mari, stele cu număr de recenzii.
- **Ce ne lipsește:**
  1. Recenzii pe produse: 57 din 209 produse au recenzii (28.11). Fluxul Judge.me e aprobat din 16.11 și nerulat. E în continuare pasul care depinde doar de Marius.
  2. `/products/creatina-creapure`, `/products/prime-whey-2000g`, `/products/recovery-glutamin`, colecțiile `/collections/crema-de-orez` și `/collections/aminoacizi`: întrebarea „De unde cumpăr … în România?” în FAQ (completările E4 și E7, deja propuse).
  3. Preț pe 100 g afișat la Prime Whey 1 kg și 2 kg și la Pure Isolate (de verificat dacă e setat; la creatină s-a făcut pe 29.11).
  4. `/collections/pudra-proteica`: are afișări în AI și CTR 0,3 %. Concurenții au sub produse un ghid cu titluri-întrebare (GymBeam: 7 secțiuni). De verificat ce text are colecția noastră; orice schimbare vizibilă cere aprobarea de design.
  5. Articolul N1 (cremă de orez cu arome, cu „de unde cumpăr” în FAQ) și N2 (whey 1 kg sau 2 kg): propuse pe 7.12, nescrise.

### C. Informaționale (nr. 11–18)
- **Tiparul câștigător:** instituții medicale, studii, ghiduri științifice (examine.com), clinici (medlife.ro), farmacii (drmax.ro). Radarul din 7.12 arată la fel: PubMed, NIH, Mayo Clinic. Un magazin câștigă rar aici.
- **Ce avem:** articole pentru toate cele 8 întrebări, mai puțin nr. 18 (creatină la 16 ani: verdict GOL, articol propus N19). În Search Console aceste articole primesc afișări în AI cu CTR sub 1,5 %.
- **Ce ne lipsește:**
  1. La nr. 11, 15 și 16 căutarea de azi nu a întors nicio pagină în română. Asta e o limită a uneltei (caută din SUA), dar arată și că în română concurența e mică la aceste întrebări. Articolele noastre (`cum-se-ia-creatina`, `cand-se-ia-proteina`, `pauza-de-creatina`) trebuie să aibă răspunsul cu cifră în primul paragraf și întrebarea exactă din panel ca titlu H2 sau în FAQ. Nu le-am putut citi azi.
  2. N19 (creatină la adolescenți): câștigă instituțiile pediatrice. Un articol al nostru trebuie să le citeze și să trimită la medic; altfel nu are ce căuta aici.
  3. Prioritate mică față de A și B: scor 5,4/100 în Radar și CTR mic chiar când apărem.

### D. Comparații (nr. 19–22)
- **Tiparul câștigător:** ghid „X vs Y” cu verdict în primele rânduri și tabel. Singurul site românesc de sus e nutriland.ro, la EAA vs BCAA, cu întrebarea în titlu.
- **Ce avem:** `izolat-vs-concentrat-proteic`, `creapure-vs-creatina-monohidrata-obisnuita` (176 de afișări în AI, 0 clicuri), `bcaa-vs-eaa`.
- **Ce ne lipsește:** nr. 20 (monohidrat sau alte forme: HCl, malat, tamponată) nu are articol – propus N3; tema e și în calendarul rutinei la nr. 124, deci se scrie o singură dată. La `creapure-vs-creatina-monohidrata-obisnuita`: 0 clicuri la 176 de afișări înseamnă că răspunsul ajunge fără vizită; un tabel propriu și un link vizibil spre produs (concluzia 2 din `GSC-AI-CLICURI-2026-12.md`).

### E. Marcă (nr. 23–26)
- **Ce s-a văzut:** căutate din afara României, „Prime Supplements” și „Prime Whey” duc la alte firme (Prime Sports Nutrition, PrimePrices, PrimeGenix, Prozis Whey Prime, QNT Prime Whey), iar „Genius Nutrition” la The Genius Brand din SUA. În Radar (România, ChatGPT + Gemini) stăm la 95,7/100.
- **Ce ne lipsește:**
  1. Recenzii independente care să poarte numele complet: profilul Trustpilot al primesupplements.ro nu a apărut la nr. 23 și 26, deși e live din 24.11. Alte firme „Prime” ocupă rezultatele cu profilurile lor.
  2. La nr. 24, primul rezultat e un agregator (shopping.truda.io) cu Prime Whey 1000 g. Nu știu de unde ia datele; de verificat că prețul și descrierea de acolo sunt corecte.
  3. Deja în plan: „Prime Whey de la Prime Supplements” peste tot (pasul 18), Wikidata (ideea 5 din 28.11). Căutările de azi le confirmă.
  4. Nr. 25: comparațiile cu concurenți numiți sunt excluse din conținut prin regulă. Nu propun nimic.

### F. Local, haine, nișă (nr. 27, 28)
- **Nr. 27, magazin în Sibiu:** câștigă pagina de magazin a Decathlon Sibiu (adresă, program, pe site-ul retailerului), profilul musclegain.ro de pe Compari și un director local (sibiucityapp.ro). PrimeStore nu apare. **Ne lipsește pagina proprie a magazinului fizic** – propusă deja ca S1: adresă (Strada Rahovei nr. 45A), program (L–V 10–18, S 10–16), ce se găsește pe raft, ridicare personală, hartă. Tot aici: Bing Places și Apple Business Connect (ideea 4 din 28.11) și o listare în sibiucityapp.ro, dacă primesc magazine. În Google AI Mode eram primii la această întrebare pe 13.11, datorită profilului Google Business.
- **Nr. 28, haine MNX:** MNX Sportswear nu apare deloc; toate rezultatele sunt categoria de îmbrăcăminte de fitness de la Decathlon. **Ne lipsește orice text despre haine:** avem doar colecțiile `/collections/haine-mnx` și `/collections/echipament-sala`. Articolul N12 (tricouri și maiouri de sală) e propus. De verificat că titlul și descrierea colecției `/collections/haine-mnx` conțin „MNX Sportswear” și „România”. Întrebarea e nouă din 9.12; dacă intră în panel, se notează data.

### G. Tehnic
- `/llms.txt` există și e scris de noi (fapte cheie, dezambiguizare față de PRIME Hydration și QNT, 13 colecții). **Nu listează niciun articol și niciun produs.** De adăugat o secțiune cu 10–15 articole-pilon (cum alegi proteina, studiul de preț, Creapure vs monohidrat, cum se prepară crema de orez) și produsele principale.
- primesupplements.ro a răspuns cu 429 după 3 cereri la distanță de câteva minute. Roboții asistenților AI care citesc pagini la cerere pot primi același răspuns. De verificat cu Shopify dacă limita vine de la platformă și dacă există excepții pentru roboții cunoscuți. Nu știu cauza; am văzut doar efectul.

## Tipare

**Rezultatul general:** primesupplements.ro apare în 0 din 30 de căutări. Citit corect: în căutarea web din SUA nu existăm la nicio întrebare, nici la cele cu numele nostru. În măsurătorile reale din România stăm mai bine la marcă și la câteva nișe (vezi „Ce s-a măsurat deja”).

**Domenii care domină (în câte din cele 30 de întrebări apar; numărătoare manuală, aproximativă):**

| Domeniu | Întrebări | Unde |
|---|---|---|
| bulk.com/ro | ~13 | toate cele comerciale, cremă de orez, Creapure |
| nutriland.ro | ~10 | comerciale și o comparație; singurul magazin românesc cu articole-clasament |
| drmax.ro | ~10 | produse, un articol despre D3 + K2, cremă de orez |
| nakednutrition.com | ~9 | ghiduri în engleză, cu adresă regională „en-ro” |
| decathlon.ro | ~7 | categorii, produse de marketplace, magazinul din Sibiu, haine |
| myprotein.ro | ~6 | produse |
| bodyworld.eu/ro | ~5 | categorii |
| price.ro, trendyol.com | câte 4 | comparator, marketplace |
| altex.ro, sezamo.ro, biogena.com | câte 3 | categorii, produse, ghid de brand |
| emag.ro | 2 | produse |
| gymbeam.ro | 1 direct (+ profilul de pe Compari, + blogul .com) | categorie Proteine |

GymBeam și eMAG sunt mult mai slab reprezentate aici decât în Radar (unde GymBeam e primul). E efectul căutării din SUA; pentru ordinea reală din România rămâne valabil Radarul.

**Ce tip de pagină câștigă, pe tip de întrebare:**

| Tip de întrebare | Câștigă | Magazinele românești apar? |
|---|---|---|
| „Cea mai bună…”, „ce recomanzi” | pagini de produs și categorie + articole-clasament cu an în titlu | da: nutriland.ro (clasamente), drmax.ro, decathlon.ro |
| „De unde cumpăr”, „preț bun” | produs și categorie cu preț pe unitate; marketplace; comparator | da, dar retaileri mari, nu mărci |
| Informaționale | instituții, studii, clinici, farmacii; bloguri de brand străine | aproape deloc (medlife.ro, drmax.ro, worldclass.ro, bzi.ro) |
| Comparații | ghid „X vs Y” în engleză | doar nutriland.ro, la EAA vs BCAA |
| Marcă | profiluri de recenzii (Trustpilot, Loox, Feefo) – ale altor firme | nu |
| Cel mai bun magazin | advertorial în presă, profil pe comparator, Trustpilot | prin terți, nu prin site-ul propriu |
| Local | pagina de magazin a retailerului, director local, comparator | Decathlon Sibiu, musclegain.ro |

**Ce au în comun paginile citite care câștigă:**
1. Titlul repetă întrebarea, de multe ori cu anul și cu „România”.
2. Numesc produse concrete, cu cifre pe porție și link spre produs.
3. Au FAQ cu întrebări care conțin numele produselor.
4. Au autor numit, cu studii sau titlu.
5. Paginile de produs spun în primul paragraf ce este produsul și dau două cifre, apoi tabel nutrițional și mod de folosire.
6. La „cel mai bun magazin” și la marcă, vorbește altcineva despre magazin: presă, comparator, recenzii.

**Ce NU au, deși câștigă:** răspuns direct în primul paragraf (lipsește la toate cele 4 articole citite), tabele în text (niciunul din cele 4 articole nu are), surse (2 din 4 nu au niciuna), cifre coerente (am găsit contradicții de preț, gramaj, puritate sau prag de livrare pe 5 din cele 9 pagini de concurenți citite). Articolele noastre citite azi stau mai bine la toate acestea. Diferența care contează e alta: ei numesc produse și răspund la „care”, noi explicăm „cum alegi”.

**Trei lucruri de reținut:**
1. Calitatea articolelor nu e problema. Lipsește tipul de pagină care câștigă la întrebările comerciale (listă de produse numite), iar acela e oprit de regulile actuale. E o decizie a lui Marius, nu o lucrare de făcut.
2. La „de unde cumpăr” câștigă paginile de produs. Acolo avem de lucru în reguli: recenzii, preț pe 100 g, FAQ cu întrebarea exactă, primul paragraf cu cifre.
3. La marcă, la „cel mai bun magazin” și la local, câștigă ce spun alții despre noi: Trustpilot, Compari, presă, directoare locale, pagina magazinului fizic.
