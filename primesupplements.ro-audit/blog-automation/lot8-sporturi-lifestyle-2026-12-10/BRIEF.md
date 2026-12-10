# Brief – lotul 8 (10.12.2026): 20 de articole despre CrossFit, HYROX, padel, munte și sporturile de zi cu zi

Cerut de Marius pe 10.12.2026: „scrie încă 20 de articole, tot cu 100/100, despre CrossFit și alte sporturi, inclusiv padel sau altele mai moderne, pe care le practică oamenii de zi cu zi pentru lifestyle, mers pe munte, hiking și altele; caută idei”. Ideile vin din sugestiile Google România (căutate pe 10.12.2026, coloana „Căutări”).

Regulile de scriere sunt EXACT cele din `../lot5-radar-ai-2026-12-07/BRIEF.md` și `../lot7-goluri-panel-2026-12-10/BRIEF.md` (inclusiv toate extinderile și regulile pe teme sensibile). Citește-le întregi înainte de orice. Diferențe pentru lotul 8:

- Lucrezi în ACEST folder (`lot8-sporturi-lifestyle-2026-12-10/`). `_sablon.mjs` e copiat aici. Exemple recente de build: `../lot7-goluri-panel-2026-12-10/build-suplimente-pentru-crossfit.mjs`, `build-suplimente-pentru-tenis-si-padel.mjs`, `build-suplimente-pentru-drumetii-si-munte.mjs`.
- **Rulezi DOAR build-urile tale** (`node build-<handle>.mjs`); în folder lucrează în paralel alți agenți.
- **SCOR 100/100 OBLIGATORIU:** după build rulezi `node ../scor-articol.mjs <handle>.html <handle>.meta.json` și repari până ies SEO 100 și AI 100 (citește `../scor-articol.mjs` și `../GHID-REDACTIONAL.md` §6b ca să știi ce verifică). META trebuie să aibă `keyword` (titlul începe cu el, literă cu literă) și `imageAlt` completat cu textul alternativ propus pentru poza aleasă. Un articol sub 100/100 nu e livrat.
- **Fără dubluri.** Lotul 7 are deja: suplimente pentru CrossFit, tenis și padel, drumeții și munte, schi și snowboard, triatlon, calisthenics, yoga și pilates, powerlifting, alergători/maraton, ciclism, cardio, febră musculară, electroliți (mai multe), înotători. Articolele de mai jos iau DOAR unghiul din titlu (de obicei alimentație, hidratare, organizarea zilei, cum începi) și trimit cu link spre cele mari, fără să le repete lista de suplimente. Verifică și blogul: `articles(first:10, query:"title:*<cuvânt>*") { handle title isPublished }`. Leagă doar spre articole publicate SAU din loturile 5, 6, 7 (toate apar până pe 6.01.2027).
- **Sporturi noi (HYROX, pickleball, rucking, bouldering etc.):** descrii sportul neutru, fără cluburi, săli, competiții cu nume de organizatori, federații, mărci de echipament sau sportivi reali. Fără reguli inventate: dacă un detaliu (probe, distanțe) nu poate fi verificat, nu îl dai sau spui „variază de la eveniment la eveniment”.
- **Calorii și pași:** cifre doar ca estimări cu sursa (PubMed sau compendiul de activități), fără promisiuni de slăbire, fără „arzi grăsime”.
- **Munte, frig, altitudine:** siguranța înaintea suplimentelor (apă, mâncare, echipament, Salvamont 0SALVAMONT / 112); fără sfaturi medicale despre răul de altitudine în afară de „cobori și ceri ajutor”.
- **Poza principală:** propui în raport un fișier din `../POZE-SEDINTE-FOTO.md` (nume `sedinta-foto-…`) potrivit temei și scrii textul alternativ în `imageAlt`; niciodată ambalajul produsului ca poză principală. Dacă nicio poză nu se potrivește, scrie „fără poză potrivită” și propune o descriere pentru o poză generată.
- NU publici, NU chemi nicio mutație, NU modifici alt fișier din repo, NU faci commit. Nu adăuga câmpul `id`.

## Cele 20 de articole

| Nr. | Handle | Căutări (Google RO) / întrebare | Unghi și produse de legat |
|---|---|---|---|
| 1 | `crossfit-ce-este-ce-mananci-la-inceput` | crossfit ce este · crossfit sport | ce este, cum arată o săptămână la început, ce mănânci; Prime Whey, cremă de orez; link spre suplimente-pentru-crossfit |
| 2 | `crossfit-sau-sala-diferenta` | crossfit sau sală · crossfit vs fitness | diferențe de antrenament și de alimentație; creatină, Prime Whey |
| 3 | `wod-crossfit-ce-mananci-inainte-si-dupa` | wod crossfit | masa înainte și după un WOD, pe ore; cremă de orez, Cluster Bomb, Prime Whey |
| 4 | `hyrox-ce-este-cum-te-pregatesti` | hyrox ce este · hyrox training · hyrox probe | ce este formatul (alergare + stații funcționale), cum te pregătești, ce mănânci în săptămânile de pregătire; creatină, Prime Whey, Cluster Bomb |
| 5 | `hyrox-ziua-cursei-ce-mananci-si-ce-bei` | hyrox race · hyrox competition | masa dinainte, hidratare, ce iei după; Cluster Bomb, Potassium Complex, Prime Whey |
| 6 | `padel-ce-mananci-si-ce-bei-la-meci` | padel · padel sport | hidratare vara, gustări între seturi, meciuri seara după birou; Potassium Complex, batoane proteice; link spre suplimente-pentru-tenis-si-padel |
| 7 | `pickleball-sau-padel-ce-alegi` | pickleball ce este · pickleball vs padel · pickleball reguli | diferențe generale între sporturi, efort, pentru cine e fiecare; hidratare, proteine (puțin, cinstit) |
| 8 | `hidratare-pe-munte-cata-apa-iei-la-drumetie` | hiking · drumeție ce iei | câtă apă, electroliți la căldură, iarna; Potassium Complex; link spre suplimente-pentru-drumetii-si-munte |
| 9 | `trail-running-alimentatie-si-hidratare` | trail running · alergare montană | ce mănânci și bei pe trasee lungi, vestă de hidratare (generic); Cluster Bomb, cremă de orez |
| 10 | `via-ferrata-cum-te-pregatesti-ce-iei-cu-tine` | via ferrata romania | pregătire fizică, mâncare și apă în rucsac, siguranță; batoane proteice, unt de arahide |
| 11 | `bouldering-sau-escalada-diferenta` | bouldering vs escalada · bouldering ce înseamnă | diferențe, forța degetelor, alimentație, magnezie (cretă – nu o vindem); Prime Whey, creatină; link spre magneziu-lichid-sau-creta-pentru-sala-diferenta |
| 12 | `10000-de-pasi-pe-zi-cati-km-si-cate-calorii` | 10000 pași în km · 10000 pași calorii · 10000 pași pe zi | estimări cu limite, ce arată studiile despre numărul de pași, ce mănânci în zilele active; fără promisiuni de slăbire |
| 13 | `mers-pe-jos-beneficii-ce-arata-studiile` | mers pe jos beneficii · mers pe jos calorii · mers pe jos km oră | studii cu limite, viteză, durată; fără promisiuni; proteine/alimentație generală |
| 14 | `hiit-ce-este-ce-mananci-inainte-si-dupa` | hiit ce înseamnă · hiit training · hiit cardio | ce este, cât de des, masa înainte/după; creatină (mențiunea pentru eforturi scurte repetate), Prime Whey |
| 15 | `functional-training-ce-inseamna` | functional training ce înseamnă · functional training class | ce înseamnă, exemple de exerciții, pentru cine; Prime Whey, creatină |
| 16 | `antrenament-cu-kettlebell-ce-greutate-alegi` | kettlebell 16 kg · 12 kg · 8 kg · kettlebell swing | ce greutate alegi la început (femei/bărbați, cu limite), antrenament acasă, proteine; nu vindem kettlebell-uri |
| 17 | `schi-de-tura-alimentatie-si-hidratare` | schi de tură · schi de tură echipament | efort lung la frig: mâncare, apă caldă, siguranță în zone de avalanșă (doar „informează-te, Salvamont”); batoane, Cluster Bomb; link spre suplimente-pentru-schi-si-snowboard |
| 18 | `cu-bicicleta-la-birou-ce-mananci-si-ce-bei` | ciclism urban · bicicleta la serviciu | micul dejun, hidratare, gustare la birou; cremă de orez, Prime Whey Go / plicuri; link spre suplimente-pentru-ciclism |
| 19 | `rucking-ce-este-cum-incepi` | rucking meaning · rucking workout | ce este (mers cu greutate în rucsac), cum începi în siguranță, ce mănânci; Prime Whey |
| 20 | `sport-seara-dupa-munca-ce-mananci` | antrenament seara · sport după serviciu | gustarea de la 16–17, cina după, somn (doar mențiunile autorizate la magneziu), pre-workout fără stimulente seara (Nitrox No-Stim) |
