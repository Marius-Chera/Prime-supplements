# MuscleGain / KiwiGym: audit înainte de întâlnire (17.12.2026)

Cererea lui Marius (17.12): „fă un audit pentru musclegain și kiwigym, site-urile, și vezi puțin ce infrastructură au, pentru că vreau să merg zilele astea să mă văd cu ei să le încarc eu produsele noastre la ei pe site și dacă ne putem ajuta de Claude să facem asta. Fă o inspecție foarte bună, și dacă cumva poți vedea realistic ei cât vând pe an, mai mult sau mai puțin ca noi?”

**Ce exista deja:** analiza din 29.11 (`MUSCLEGAIN-KIWIGYM-2026-11-29.md`: un magazin pe mai multe domenii, prețuri sub ale noastre, texte vechi, ratingul 0/5, ce să le cerem). Nu s-a trimis nimic atunci. Aici e partea nouă: tehnologia lor, cifrele firmei și cum încărcăm produsele.

**Cum am verificat:** paginile publice ale site-urilor (curl și browserul aplicației), fișierele JavaScript publice ale site-ului, bilanțurile ANAF (`webservicesp.anaf.ro/bilant`), registrul TVA ANAF și compari.ro. N-am intrat în panoul lor de administrare, n-am apelat nimic din administrare și n-am scris nimănui. Datele brute sunt în `date-musclegain-2026-12-17/`.

---

## 1. Cine sunt

- **Firma: VIRTUAL HOST SRL**, CUI RO27959303, J24/57/2011, Str. Victoriei 47, Baia Mare. E înființată în 2011. În registrul ANAF are codul CAEN 6210 (programare), iar în bilanț 4791 (comerț online). Firma apare în subsolul și pe pagina de contact a tuturor domeniilor. Confirmat de Marius pe 17.12.
- **Trei domenii, un singur magazin:** musclegain.ro, kiwigym.ro și **evogym.ro**, toate pe același server (IP 89.41.38.94, Hostico). Au același catalog, aceleași prețuri și același cod.
- **Legătura cu Sibiu:** pe compari.ro, MuscleGain apare la firma **„Foxline SRL”**, fondată în 2016, cu punct de colectare în Sibiu, Str. Ștefan cel Mare 154. Are nota **5/5 din 948 de păreri**. Vezi punctul 3 despre Foxline.
- Avem deja relații comerciale cu ei: Virtual Host e în Oblio ca client (confirmarea de sold din 31.10) și în SAGA ca furnizor (factura MG7439 din 3.02.2026, 1.903,04 lei).

## 2. Infrastructura: ce platformă au

**O platformă scrisă de ei**, nu Shopify sau WooCommerce. Probabil e făcută chiar de Virtual Host, care e firmă de programare.

| Ce | Detaliu |
|---|---|
| Server | Windows, IIS 10, ASP.NET MVC 5.2 / .NET Framework 4 (tehnologie din jurul anului 2013) |
| Pagini | AngularJS 1.x (fără suport din ianuarie 2022), jQuery, Bootstrap, Font Awesome 4.3 |
| Găzduire | Hostico (DNS și server), mail pe domeniul propriu |
| Viteză | serverul răspunde în 0,2–0,35 s; pagina principală are ~180 KB de HTML, iar pagina de produs ~295 KB |
| Conținutul pentru Google | **e în HTML** (descrierea și tabelul nutrițional se văd fără JavaScript), deci Google îl citește |
| Plăți | ramburs + card prin **PlatiOnline** |
| Curieri | **FAN Courier** (inclusiv punctele FANbox / Collect Point), **DPD, Cargus, UPS**; AWB-urile și urmărirea se fac din platformă |
| Marketing | Google Tag Manager, pixel Facebook, chat Zendesk (Zopim), e-mail și SMS către abonați, notificări WhatsApp; kiwigym are încă Google Analytics vechi (UA-…, oprit de Google din 2023) |
| Comparatoare | feeduri generate din platformă pentru **compari.ro, price.ro, ShopMania** |
| **eMAG** | integrare completă: adăugare produs, prețuri, stoc, feed, „familii” de produse |
| Fidelizare | puncte cadou (1 leu = 1 punct), „Gold Card”, mostre și produse gratuite, prețuri en gros pe 3 niveluri pentru clienții cu cont |
| Stoc | loturi și **termene de expirare**, paleți, preț de achiziție, profit pe comandă |
| Altele | mai multe țări și monede (alegi țara de livrare), traducerea automată a produselor, modul de **sală** („EvoGym”: abonamente, carduri de membru, depozit) |

Lista completă a funcțiilor (din JavaScript-ul public): `date-musclegain-2026-12-17/platforma-endpointuri-publice.txt`, 300 de funcții.

**Concluzie:** e un ERP complet și bine gândit pentru un magazin mic: comenzi, facturi, AWB, eMAG, feeduri, loturi, sală. Partea vizibilă e însă veche și are scăpări de SEO (punctul 4).

### Cum se adaugă un produs la ei
Din fișierele publice reiese că un produs se creează **din formulare, câmp cu câmp, în panoul lor de administrare**. Nu am găsit un import din Excel sau din feed. Câmpurile sunt:
- nume, marcă, categorie → tip → subtip, gramaj, arome (fiecare aromă are stoc propriu);
- preț normal, preț redus, **prețurile en gros nivel 1 / 2 / 3**, preț de achiziție;
- **cod EAN** (pe aromă sau gramaj), greutate;
- până la **5 poze** și un clip video;
- **tabelul nutrițional** pe porție și la 100 g (rânduri separate), lista de ingrediente, 3–5 puncte scurte, descriere;
- SEO (alt pentru poze, cuvinte cheie), adresă personalizată;
- bife: apare pe eMAG, apare în compari/price.ro, eligibil pentru cadouri, „Made in USA”, etichete.

## 3. Cât vând: bilanțurile oficiale

**VIRTUAL HOST SRL** (din bilanțurile depuse la ANAF, în lei):

| An | Cifra de afaceri | Variație | Profit net | Angajați | Stocuri la 31.12 |
|---|---:|---:|---:|---:|---:|
| 2019 | 1.293.866 | – | 29.546 | 1 | 400.267 |
| 2020 | 1.743.668 | +35 % | 59.255 | 1 | 547.998 |
| 2021 | 2.509.554 | +44 % | 183.539 | 1 | 627.592 |
| 2022 | 2.880.809 | +15 % | 190.660 | 2 | 511.705 |
| **2023** | **3.318.689** | +15 % | **439.246** | 2 | 292.101 |
| 2024 | 2.074.017 | **−37 %** | 382.025 | 0 | 1.690.563 |
| **2025** | **1.549.429** | **−25 %** | **307.513** | 0 | 1.827.385 |

**Comparat cu Prime Supplements** (cifrele noastre din `analiza-piata-2026-12-13/`):

| | Virtual Host (MuscleGain) | Prime Supplements |
|---|---:|---:|
| Cifra de afaceri 2024 | 2,07 mil. | 1,54 mil. |
| Cifra de afaceri 2025 | **1,55 mil.** | **2,22 mil.** |
| Creștere 2025 | −25 % | +44 % |
| 2026 | necunoscut (dacă scade la fel: ~1,2 mil.) | ~2,46 mil. estimat |
| Profit net 2025 | **+307.513 (≈ 20 % din vânzări)** | −153.597 |

**Pe scurt:**
- **Noi vindem mai mult**: în 2025 cu ~43 % peste ei. În 2023 ei vindeau de peste 7 ori cât noi (3,3 mil. față de 0,46 mil.), iar din 2025 îi depășim.
- **Ei câștigă mai mult**: ~20 % profit net, fără angajați și, din ce se vede, fără cheltuieli mari cu reclama. Noi suntem pe pierdere.
- **Au stoc mare**: 1,83 mil. lei la sfârșitul lui 2025, mai mult decât vânzările dintr-un an la preț de achiziție. Asta explică reducerile mari și produsele cu „stoc redus”. Platforma lor urmărește termenele de expirare, deci probabil lichidează loturi.
- Cifra include tot ce vinde firma: cele trei site-uri, comenzile telefonice, eMAG (dacă vând acolo) și sala.

**Necunoscuta: Foxline SRL.** Compari.ro trece MuscleGain la „Foxline SRL” (fondată în 2016, punct în Sibiu). Singura Foxline SRL găsită în registru are CUI 36978681, e înregistrată pe 3.02.2017 și are sediul mutat la București (Sector 2) pe 15.02.2024. Are CAEN 2899 (mașini și utilaje), **68 mil. lei cifră de afaceri în 2025** și 6,8 mil. profit, cu un singur angajat. **Nu pot confirma că e aceeași firmă.** Codul CAEN și mărimea nu se potrivesc cu un magazin de suplimente. Dacă totuși e a lor (de exemplu un importator sau distribuitor de mărci americane), grupul e de mărimea lui Pro Nutrition. **De întrebat direct la întâlnire.** Bilanțul ei e în `date-musclegain-2026-12-17/anaf-bilant-foxline-36978681.json`.

**Despre trafic:** platforma lor ține un contor de „clicuri” pe produs (de exemplu Pure Isolate: 37.787 din 07.2023). Numerele sunt aproape egale la toate produsele vechi, deci probabil numără și roboți. Nu le folosesc ca dovadă de vânzări.

## 4. Produsele Prime la ei azi (17.12)

Pagina de brand `musclegain.ro/magazin/prime-supplements` are **29 de fișe: 19 în stoc și 10 epuizate**. Picolinatul de crom și Fiber apar de două ori, o dată în stoc și o dată epuizat.

| Produs | Ei | Noi | Diferență |
|---|---:|---:|---:|
| Pure Isolate 2 kg | 410,40 | 510 | **−20 %** |
| Emperor Mass 3 kg | 259,20 | 390 | **−34 %** |
| EAA 500 g | 133,92 | 175 | **−23 %** |
| Daily Vitamin Formula | 140,40 | 160 | −12 % |
| Thermo Core / Water Out capsule | 108 | 115 | −6 % |
| Taurină / L-carnitină | 48,60 / 97,20 | 50 / 100 | −3 % |
| Glutamină Kyowa | 172,80 | 165 | +5 % |
| Combat Pro 500 g | 183,60 | 140 | +31 % |
| Recovery BCAA | 162 | 120 | +35 % |
| Citrat de magneziu | 70 | 54 | +30 % |
| Glycerol Max Pump | 110 | 85 | +29 % |
| Prime Whey Go, Crom, Zinc, Fiber, Combat Pro 2.0 | egal | egal | 0 |

- **Epuizate la ei:** Creapure, baton, Nitrox 3D, Omega-3, NAC, Turmeric, Vitamina C.
- **Prețurile lor en gros sunt publice în codul paginii** (de exemplu Pure Isolate: nivel 1 343,20 / nivel 3 330 lei). E o scăpare a lor, bine de știut.
- **Lipsesc de la ei, deși noi le avem în stoc** (~25 de produse): **Prime Whey 1 kg și 2 kg**, **Creamy Rice (6 arome)**, creatina micronizată 300 g, Creatine Ready To Go, Cluster Bomb, Nitrox No-Stim, Vitamina D3 + K2, magneziu bisglicinat, Ashwagandha KSM-66®, Citrus Bergamot, silimarină, spirulină, Potassium Complex, Instant Oat Cream, Complete Collagen, nattokinază, tincturile (Water Out, Cardio Calm, Testo Revive) și untul de arahide.
- **Textele lor sunt vechi și nu sunt conforme**: pe Pure Isolate scrie încă „100% pur izolata”, „printre cele mai pure forme de proteina de pe planeta”, „Fara gluten si fara lactoza”. Tabelul nutrițional e în schimb cel nou și corect.
- **Datele structurate arată 0/5** (`ratingValue "0,00"`, 4 recenzii), iar pe pagină scrie „Nota per total 0/5”. În Google și în AI pare că produsul are nota zero.
- **SEO:** nu au sitemap (404), nu au canonical, iar **trei domenii au conținut identic** (musclegain, kiwigym, evogym). Titlurile sunt de forma „Proteine Prime-Supplements Pure Isolate - Musclegain.Ro”, iar descrierea meta e un șablon („…la Musclegain, pret avantajos, transport rapid…”).

## 5. Cum îi ajutăm să încarce produsele (și unde intervine Claude)

Avem trei variante, de la cea mai bună la cea mai simplă:

**A. Import automat din fișierul nostru (recomandat).** Virtual Host e firmă de programare și are deja feeduri, integrarea cu eMAG și un API extern pentru stocuri. Le dăm **un fișier JSON/Excel făcut pe câmpurile lor**: nume, marcă, categorie, gramaj, arome, EAN pe aromă, prețul recomandat, 5 poze JPEG pe produs (linkuri din Shopify cu `?format=pjpg`), tabelul nutrițional pe porție și la 100 g, ingrediente, 3–5 puncte și descrierea **conformă** (aceeași de pe site-ul nostru). Programatorul lor scrie importul o singură dată, iar fișierul îl putem regenera oricând (produse noi, prețuri, texte). **Claude face fișierul în ~1–2 ore**, din Shopify.

**B. Încărcarea la întâlnire, cu Claude în Chrome.** Ei se loghează în panoul lor pe laptopul tău, în Chrome (parola o scriu ei, nu noi). Claude completează formularele produs cu produs, din același fișier, iar tu sau ei verificați și apăsați „Salvează”. Întâi **un singur produs de test**, verificat pe site, apoi restul. Estimare: 3–5 minute pe produs cu Claude, față de 15–20 de minute de mână. Pentru ~25 de produse noi plus corectarea celor 29 vechi: **3–4 ore cu Claude**, sau o zi și ceva de mână. Riscuri: panoul lor e vechi (AngularJS), unele liste derulante pot cere clic manual, iar lucrăm în sistemul altcuiva, deci doar cu acordul și în fața lor.

**C. Pachetul pe stick.** Un folder cu câte un subfolder pe produs (poze JPEG + un fișier text cu toate câmpurile în ordinea formularului lor), pe care îl încarcă singuri.

Oricare variantă alegem, **pregătirea e aceeași** (fișierul pe câmpurile lor) și o pot face înainte de întâlnire.

**Gata pe 17.12.2026 („Da, pregătește-l”):** pachetul pentru toate cele trei variante (61 de fișe: 31 noi, 30 de corectat; Excel + JSON + 271 de poze JPEG + câte o fișă text pe produs). Ghidul pentru întâlnire este în `musclegain-incarcare/CUM-INCARCAM.md`, iar pozele și Excelul sunt în `D:\Prime Supplements\MuscleGain-incarcare-2026-12\`.

## 6. Ce să discuți la întâlnire

1. **Prețul**: la Pure Isolate, Emperor Mass și EAA sunt cu 20–34 % sub noi. Le putem da doar un **preț de vânzare recomandat** (un preț minim impus e interzis: art. 5 din Legea 21/1996, art. 101 TFUE). Întrebă-i deschis de ce au prețul ăsta (discount mai mare? loturi aproape de expirare?).
2. **eMAG**: platforma lor poate lista produsele pe eMAG. Dacă pun Prime pe eMAG sub prețul nostru, pe aceeași fișă (același EAN) ne iau Buy Box-ul. Întreabă dacă vând pe eMAG și înțelegeți-vă pe preț și canal.
3. **Produsele lipsă**: Prime Whey 1 kg / 2 kg, Creamy Rice, creatina micronizată, D3 + K2 și celelalte de mai sus.
4. **Textele**: le înlocuim cu ale noastre, conforme (fără „100% pur”, „fără lactoză”, „cea mai pură de pe planetă”). Reparăm nota 0/5 și ștergem fișele dublate (Crom, Fiber).
5. **Un link „Site oficial: primesupplements.ro”** pe pagina de brand.
6. **Foxline SRL**: e firma lor? Ce face (import, distribuție, export)? Asta schimbă complet cât de mari sunt.
7. (Favor pentru ei) Sitemap, canonical între cele trei domenii, ratingul din schemă și prețurile en gros vizibile în cod. Le putem arăta exact ce să repare.

Nimic trimis. Fișierul pentru import se face după „da” de la Marius.
