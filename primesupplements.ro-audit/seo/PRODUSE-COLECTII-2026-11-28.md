# Produse, FAQ, colecții noi și Shopping – pașii 6–10, 12, 13, 19 (28.11.2026, seara)

Cerut: planul de creștere organică aprobat de Marius pe 28.11 („cât mai repede și eficient”), pașii 6–10, 12–14 și 19 din `PLAN-DUPA-BLACK-FRIDAY-2026.md`. Articolele de blog nu au fost atinse (le lucrează alte două sesiuni).

## Pe scurt
- **Nimic din conținutul existent nu a fost suprascris.** Am scris doar **câmpuri noi** pe produse, două **colecții noi** și o **copie de temă**. Stocul, statusurile, prețurile, codurile de reducere și tema activă au rămas neschimbate.
- **Ce e deja live:** cele 2 colecții noi și câmpurile noi de pe produse (salvate, dar încă nevăzute).
- **Ce așteaptă publicarea temei de către Marius:** tema „**Prime – Citește și + Pentru cine (28.11)**” (`194499117431`). Ea face vizibile pe produse blocul „Citește și”, „Pentru cine este”, FAQ-urile noi și tabelul comun al proteinelor.

## 1. Ce am scris pe produse (Admin API, câmpuri noi)
| Câmp nou | Tip | Pe câte produse | Ce rezolvă din Scorul Prime |
|---|---|---|---|
| `custom.ghiduri` | listă de articole (article_reference) | 80 (toate suplimentele și alimentele) | „Link spre un ghid de pe blog” (184 de pagini pierdeau punctul) |
| `custom.pentru_cine` | text | 41 | „Produs: pentru cine e” și, la scorțișoară și fibre, „avertismente” |
| `custom.faq_produs` | rich text, format `<h3>Întrebări frecvente</h3>` + întrebare îngroșată + răspuns | 27 (19 Frutilu, taurină, Instant Oat Cream, Whey Go, 2 batoane, Cardio Calm, scorțișoară, unt de caju) | „Produs: întrebări frecvente” + FAQPage |

- Harta produs → ghiduri: `seo/produse-colectii-2026-11-28/ghiduri-produse.json`. Am ales doar articole din sitemap (167), cu ID-urile verificate.
- Textele: `pentru-cine.json` și `faq-produse.json`, în același folder. Am folosit doar date de pe etichetă (`custom.detalii_produs`, descriere). Mențiunile de sănătate sunt doar cele din `pagina-produs-vizuala/mentiuni-autorizate.json` (proteine, creatină, vitamina C/D, zinc, magneziu, EPA/DHA). La EAA, BCAA, glutamină, taurină și colagen nu apare nicio mențiune.
- **Frutilu:** scrie „fără zahăr adăugat” (nu „fără zahăr”) și „cel puțin 1,5 l de apă”, cum apare în datele produselor. La Energy apare și avertismentul despre cafeină.

## 2. Copia de temă (pasul 13) – o publică Marius
Tema „Prime – Citește și + Pentru cine (28.11)” (`194499117431`) e duplicată din tema activă „Despre noi ISO 22000” (`194498101623`). Are 4 modificări:
1. `snippets/prime-ghid-produs.liquid` (nou): o secțiune sub textul SEO al produsului. Pe cele 4 proteine afișează tabelul comun, apoi „Pentru cine este”, FAQ-ul din `faq_produs` și „Citește și” (titlul articolului, cu link). Pe produsele fără aceste câmpuri nu afișează nimic și nu lasă spațiu gol.
2. `snippets/prime-tabel-proteine.liquid` (nou, **pasul 8**): tabelul „Care proteină Prime ți se potrivește” pentru Prime Whey 1 kg, Prime Whey 2 kg, Pure Isolate 2 kg și Whey Go. Coloanele: tip, porție, proteine pe porție, proteine la 100 g, porții, **preț pe porție calculat din prețul live** (azi 6,51 / 5,90 / 6,89 / 10,00 lei) și pentru cine. Pe telefon tabelul se derulează pe orizontală în propria casetă.
3. `snippets/schema-pagina-extra.liquid`: FAQPage pe produs se ia din `seo_produs` dacă acolo există „Întrebări frecvente”, altfel din `faq_produs`.
4. `templates/product.json`: secțiunea `prime_ghid_produs` (Custom Liquid, fără spațiere proprie), pusă imediat după textul SEO. Restul șablonului e identic.

**Verificat în previzualizare** (`?preview_theme_id=194499117431`) pe Frutilu Cola, Taurină, Thermo Core, Scorțișoară, Prime Whey 2 kg și Whey Go: un singur H1, FAQPage cu 4–5 întrebări, „Pentru cine este” vizibil, 1–3 linkuri spre ghiduri, tabelul cu prețurile corecte.

**Excepție:** creatina micronizată folosește șablonul propriu `product.creatina2`, unde blocul nu apare. Câmpurile ei sunt scrise; dacă vrei, adaug secțiunea și acolo, în aceeași copie de temă.

**Efect așteptat după publicare** (după auditul local, pe aceleași reguli ca Scorul Prime): linkul spre ghid pe toate cele 80 de produse care îl aveau lipsă; FAQ pe 27 de produse care nu îl aveau; „pentru cine” pe 41.

## 3. Pașii 6–9 (produsele care vând) – ce era deja făcut
- Prime Whey 2 kg, Creapure, cremele de orez, EAA și glutamina aveau deja pe pagina vizuală (PILOT, live): „Pe scurt”, valorile pe porție și la 100 g, mod de folosire, FAQ cu FAQPage și mențiunile UE. Ce le lipsea în Scorul Prime era doar linkul spre ghid, iar la EAA, Pure Isolate și Whey Go și „pentru cine”. Acum le acoperă câmpurile noi plus tabelul comun.
- Creapure: ghidurile sunt `creatina-creapure-ghid`, `creapure-vs-creatina-monohidrata-obisnuita` și `cum-se-ia-creatina`.
- **Ce nu am făcut:** nu am rescris textele SEO existente ale produselor (`seo_produs`). Nu era nevoie pentru scor, iar fiecare rescriere ar fi cerut retranscrierea manuală a textului întreg, cu risc de greșeli de tastare (s-a mai întâmplat la batoane).

## 4. Colecții noi (pasul 12) – LIVE
| Colecție | Produse | Verificat live |
|---|---|---|
| [Vitamine pentru iarnă](https://primesupplements.ro/collections/vitamine-pentru-iarna) | D3+K2, vitamina C, zinc, magneziu bisglicinat, magneziu citrat, omega-3, Daily Vitamin Formula | 200, H1 „Vitamine pentru iarnă”, titlu SEO de 57 de caractere, meta de 158, FAQPage cu 3 întrebări, 9 linkuri spre ghiduri |
| [Suplimente pentru începători](https://primesupplements.ro/collections/suplimente-pentru-incepatori) | Prime Whey 1 kg și 2 kg, Creapure, creatina micronizată, EAA, Daily Vitamin Formula, shaker | 200, H1 corect, titlu SEO de 56, meta de 162, FAQPage cu 3 întrebări, 9 linkuri spre ghiduri |

Fiecare are un ghid de ~330 de cuvinte (`custom.seo_text`), 5 articole în `custom.hub_articles`, șablonul de colecție existent (fără design nou) și e publicată pe Online Store și Google. **Meniul nu l-am atins.** Pozițiile din meniu le decide Marius.

**Nu am creat** „Creatină Creapure®”, „Creatină monohidrată”, „Izolat proteic din zer” și „Proteină whey 2 kg”. Fiecare ar avea un singur produs (plus pachete) și ar concura cu pagina produsului pe același cuvânt cheie. Exemple: „creatina creapure” e pe locul 12 cu pagina de produs, iar colecția `creatina` există deja. Propunerea mea: pentru aceste căutări întărim pagina de produs și colecția existentă (creatina → H1 „Creatină monohidrată”), nu facem pagini noi. **Decizia e a lui Marius.**

## 5. Google Shopping, listările gratuite (pasul 19) – citit în Merchant Center (5540809866)
- **Listările gratuite merg:** 2.330 de clicuri organice pe magazin în ultimele 28 de zile (+93,8 % față de perioada anterioară). Clicurile din reclame: 754.
- **Sursa:** un singur feed, „Simprosys Feed (Merchant API)”, cu 431 de articole (variante), România/română.
- **Respins:** 1 produs, **Citrat de magneziu – 80 capsule**, pentru „Acte de cruzime față de animale”. E clar o încadrare greșită a Google. Marius cere reverificarea din Produse → Necesită atenție → produsul → „Solicită o examinare”.
- **„Găsit de Google”:** 45 de produse de pe site care nu sunt în feed (probabil pachete și haine). Le poate adăuga Marius cu „Adaugă toate produsele găsite”; nu intră automat în reclame.
- **Banner:** Google cere o **cheie de acces (passkey)** pe cont, obligatorie pentru activitățile din Merchant Center. O creează Marius, din contul lui.
- Prețul sugerat de Google (de exemplu Pure Isolate 408 lei în loc de 510) e doar informativ. **Nu am schimbat prețuri.**
- Titlul din feed = titlul SEO (Simprosys) și GTIN-urile pentru pachete, shakere și tricouri rămân pașii lui Marius, ca în plan. Bing/Microsoft Merchant nu l-am verificat azi.

## 6. Pasul 14 (pagini-hub pe teme de blog) și pasul 10 (restul de ~80 de produse)
- Pasul 10 e acoperit pentru scor: FAQ pe toate cele 27 de suplimente și alimente care nu aveau și „pentru cine” pe 41. Hainele, accesoriile și pachetele nu au aceste verificări în Scorul Prime.
- Pasul 14 nu l-am început. Rămâne pentru o sesiune separată, pentru că atinge blogul, unde lucrează acum alte sesiuni.

## Backup și verificare
- Nu am suprascris nimic, deci nu s-a pierdut nimic. Un instantaneu HTML al paginilor de produs dinaintea schimbărilor e local, în `D:\Prime Supplements\backup-html-produse\2026-11-28` (o parte din pagini au prins ecranul anti-bot al Shopify).
- Auditul local are aceleași reguli ca Scorul Prime: `seo/produse-colectii-2026-11-28/audit-produse.mjs` (`node audit-produse.mjs [handle…]`). Atenție: Shopify limitează descărcările în masă (`local_rate_limited`); trebuie rulat rar, cu pauze.

## Ce are de făcut Marius
1. **Previzualizează și publică** tema „Prime – Citește și + Pentru cine (28.11)”: Online Store → Teme → … → Previzualizare, apoi Publicare. Exemple de verificat: `/products/prime-whey-go`, `/products/instant-drink-frutilu-cola-10g`, `/products/taurine-80-caps`.
2. **Merchant Center:** creează cheia de acces, cere reexaminarea pentru Citrat de magneziu și decide dacă adaugi cele 45 de produse „găsite de Google”.
3. **Decide** dacă cele 2 colecții noi intră în meniu (și unde) și dacă renunțăm la cele 4 colecții cu un singur produs.

## 7. Completări (28.11, după „da, adaugă-l”)
- Blocul e pus și pe șablonul `product.creatina2` (creatina micronizată), în aceeași copie de temă; verificat în previzualizare.
- Textul pentru extensia Chrome (Merchant Center, contul Adelinei) e cel din mesajul din sesiune: reexaminare pentru Citrat de magneziu, adăugarea produselor „găsite de Google” și un raport înapoi. Cheia de acces (passkey) o creează doar titularul contului.

## 8. Raportul extensiei Chrome din Merchant Center (contul Adelinei, 28–29.11)
1. **Citrat de magneziu – 80 capsule:** examinarea e cerută din „Nu sunt de acord cu această problemă” (doar pentru acest produs), cu motivul „Produsul meu îndeplinește cerințele politicii”. Formularul nu avea câmp de text. Starea: „Examinare solicitată… poate dura câteva zile”.
2. **Cele 45 de produse „găsite de Google”:** NU au fost adăugate. Lista nu se vede înainte de adăugare, iar adăugarea creează o a doua sursă automată lângă Simprosys, cu risc de produse dublate. Decizie (Claude, 29.11): nu adăugăm. Dacă lipsesc produse din feed, le rezolvăm în Simprosys, ca feed-ul să rămână singura sursă.
3. **Listările gratuite:** active („Înregistrările gratuite sunt activate”); pe produs apar ca metode listări gratuite + anunțuri Shopping, România.
4. **Cheia de acces (passkey):** banner-ul apare. Nu a fost creată; o face titularul contului.
