# Corecturi batoane proteice + Instant Oat Cream – 29.11.2026

Aprobat de Marius („Da, corectează-le”). Scris prin Admin API (metafieldsSet cu tipul existent + productUpdate). Nu am atins stocul, statusul, prețurile, variantele, handle-ul sau pozele.
Backup cu valorile vechi, salvat înainte de scriere: `backup-<handle>.json` în acest folder.

## Ce poze de etichetă există
- **Batoane:** în media Shopify sunt doar fața batonului și fața cutiei (`01_BATONPROTEIC_*_front.jpg`, `01_box_BATONPROTEIC_*_front.jpg`). Local (`D:\Prime Supplements\Randari Produse\Batoane arome noi\poze`, `Poze jpg silviu popa…`) sunt tot randări și poze din față. **Nicio poză cu spatele/tabelul nutrițional** → nu am schimbat nicio cifră.
- **Instant Oat Cream:** în media sunt doar fețele tuburilor (`01_INSTANTOATS_CookieCream_800g_front.jpg`, `01_INSTANTOATS_CreamChocolate_800g_front.jpg`). Pe față scrie clar **„20 SERVINGS”, „800g NET WEIGHT”**. Tabelul nutrițional nu apare în nicio poză.

## Ce am schimbat

### 1. Baton proteic ciocolată și fructe de pădure (`baton-proteic-ciocolata-fructe-de-padure`)
| Câmp | Vechi | Nou | Sursa |
|---|---|---|---|
| `custom.aroma` | Alune & Caramel | Ciocolată & Fructe de pădure | titlul produsului + fața ambalajului („BERRIES with berry layer”) + glazura neagră din ingrediente |
| `custom.short_description` | „…gust delicios… 36 % proteine. Este o sursă excelentă de fibre și vitamine. Raportul… 1:1… cantitatea necesară de energie.” | „Baton proteic ciocolată și fructe de pădure Prime Delicious Bar, 55 g: 20 g proteine și 246 kcal per baton, strat de fructe de pădure și glazură de ciocolată neagră. Cu zahăr și îndulcitor (sirop de maltitol). La bucată sau în cutie cu 12 batoane (660 g).” | cifre deja existente în pagină (20 g, 246 kcal) |
| `custom.ingrediente` (rândul de alergeni) | Alergeni: poate conține urme de nuci, arahide. | Alergeni: conține lapte (inclusiv zer), soia, grâu și orz. Poate conține urme de nuci, arahide. | substanțele marcate îngroșat în lista de ingrediente din magazin; „poate conține urme” păstrat cuvânt cu cuvânt |
| descrierea produsului (body HTML) | același rând de alergeni | același rând nou, cu alergenii îngroșați | idem |

### 2. Baton proteic caramel sărat (`baton-proteic-caramel-sarat`)
| Câmp | Vechi | Nou |
|---|---|---|
| `custom.short_description` | „…gust delicios… sursă excelentă de fibre și vitamine… cantitatea necesară de energie. Pentru a primi o cutie comandati 12 bucati” | „Baton proteic caramel sărat Prime Delicious Bar, 55 g: 20 g proteine și 209 kcal per baton, strat de caramel cu sare, cacao și glazură de ciocolată neagră. Cu zahăr și îndulcitor (sirop de maltitol). La bucată sau în cutie cu 12 batoane (660 g).” |

### 3. Instant Oat Cream (`instant-oat-cream-800g-25-serv`)
| Câmp | Vechi | Nou | Sursa |
|---|---|---|---|
| SEO descriere (trimisă împreună cu titlul SEO, neschimbat) | „…800 g, 25 de porții… Sursă de fibre și carbohidrați complecși pentru micul dejun. Vezi detalii.” | „Instant Oat Cream: cremă de ovăz instant, 800 g, 20 de porții, aromă ciocolată sau biscuiți. Se prepară cu apă fierbinte sau lapte în 1-3 minute.” | fața tubului: „20 SERVINGS” |
| `custom.short_description` | „…cu conținut redus de zaharuri… ideal pentru un mic dejun rapid sau o gustare sănătoasă… arome delicioase… aduce carbohidrați și proteine…” | gramaj 800 g (pe tub: 20 de porții); „Supliment alimentar pentru adulți, sub formă de pulbere.” (păstrat); descriere factuală: făină de ovăz, cacao, arome, îndulcitori, preparare 1-3 min, două arome | fața tubului + ingredientele existente |
| `custom.faq_produs` | „Cutia are 25 de porții. Cantitatea pe care o pui o alegi după necesarul tău…” | „Pe tub scrie 20 de porții (20 servings) la 800 g. Porția recomandată și valorile nutriționale sunt pe eticheta tubului.” | fața tubului |

### 4. Celelalte batoane active (căpșuni, cocos și caramel)
Verificate: nu au „sursă excelentă de fibre și vitamine”, „energie” sau alte mențiuni neautorizate în texte; alergenii sunt completi; cifrele per baton se potrivesc cu cele la 100 g (× 0,55). Nimic schimbat.

## Verificare pe site (curl, 29.11.2026)
Toate 5 paginile răspund **200**. Textele vechi („sursă excelentă”, „cantitatea necesară de energie”, „Alune & Caramel”, „Cutia are 25 de porții”, „carbohidrați complecși”, „gustare sănătoasă”, „redus de zaharuri”, vechiul rând de alergeni) nu mai apar. Textele noi apar.

## De confirmat de Marius (nu am schimbat, lipsește eticheta din spate)
1. **Fructe de pădure – carbohidrați per baton:** pe site 46,52 g/100 g și 20,96 g/baton. 46,52 × 0,55 = 25,59 g; și valoarea energetică (447 kcal/100 g) se potrivește cu 46,52, nu cu 20,96 (20,96 e copiat de la căpșuni/caramel sărat). Probabil corect: **25,59 g/baton** – de confirmat pe etichetă. Aceeași cifră 20,96 apare și în `prime.pagina_vizuala` (card „Batonul de 55 g”).
2. **Caramel sărat – fibre:** „100 mg (100 g); 400 mg (55 g)” e imposibil. Apare și „din care acid clorogenic: 0,84 g / 0,46 g” – neobișnuit pentru un baton (pare copiat de la alt produs). Ambele rânduri sunt în `custom.ingrediente` și în descriere. De citit de pe etichetă.
3. **Fructe de pădure – rândul de alergeni:** l-am completat din lista de ingrediente (substanțele îngroșate). De confirmat că pe ambalaj scrie la fel „poate conține urme de nuci, arahide”.
4. **Instant Oat Cream – tabel nutrițional și porție (g):** nu există poză cu tabelul; câmpurile rămân „valorile sunt pe etichetă”. Dacă trimiți o poză cu spatele tubului, se completează în `custom.ingrediente` (ca la crema de orez). 800 g / 20 porții = 40 g/porție, doar calcul, nescris pe site.
5. **Instant Oat Cream – handle `…-25-serv`** și **alt-text-ul pozelor („800g/25serv”)** spun tot 25; nu le-am atins (regula: fără handle/poze). Schimbarea handle-ului cere redirect.
6. **Instant Oat Cream – „Supliment alimentar pentru adulți”:** l-am păstrat, dar produsul (făină de ovăz) pare aliment obișnuit, nu supliment. Tema afișează și pe batoane „Supliment alimentar. Nu înlocuiește o dietă variată…” (bloc generic din temă). De lămurit încadrarea.
7. **Batoane în DRAFT** (alune și caramel, ciocolată și caramel, ciocolată și portocale, lămâie și fructe de pădure) au același `short_description` cu „sursă excelentă de fibre și vitamine… energie”, iar ciocolată-portocale și lămâie-fructe de pădure au tot aroma „Alune & Caramel”. Nu sunt publice; de corectat înainte de activare.
