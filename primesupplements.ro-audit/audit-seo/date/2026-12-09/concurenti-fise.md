# Fișe concurenți SEO – 10 site-uri din pagina 1 Google.ro (9.12.2026)

Cercetare doar în citire, pentru auditul SEO al primesupplements.ro. Date mașină: `concurenti-amprenta.json` (același folder).

## Metodă și limite

- **Cine sunt cei 10:** aleși din `serp-google.json` (Google.ro pagina 1, 29 de căutări, 9.12.2026 ~02:20, o singură măsurătoare). Apariții din 29: gymbeam.ro 20, nutriland.ro 18, myprotein.ro 13, gym-stack.ro 8, pronutrition.ro 7, shop.biotechusa.ro 5, vilgain.ro 5, advancednutrition.ro 4, geniusnutrition.ro 3, dynutrition.ro 3.
- **Ce e refolosit:** fișele din 25.11.2026 (`analiza-concurenta-2026-11-25/date/agenti/*.md`, `date/amprenta.json`, `date/lighthouse-mediane.csv`, `STRATEGIE.md`) și raportul Genius din 16.11.2026 (`analiza-genius-vs-prime/RAPORT.md`). Fiecare fapt refolosit are data lui (25.11 sau 16.11). Nu au fost re-verificate azi.
- **Ce e nou (9.12.2026):** HTML brut luat cu agentul declarat `prime-audit-seo/1.0 (cercetare publica pentru audit)`, o cerere la 2,5 secunde pe site, fără cont, coș, formulare sau checkout. Niciun site nu a răspuns 403/429 și nu a fost ocolit nimic.
- **Număr de cereri pe site (9.12):** gymbeam 4, nutriland 4, gym-stack 3, geniusnutrition 3, dynutrition 5, pronutrition 6, shop.biotechusa 9, vilgain 11, myprotein 12, advancednutrition 12. La cele 4 site-uri noi am depășit ținta de ~8, pentru că 4–6 cereri au fost fișiere sitemap (necesare pentru numărători).
- **Ce NU se vede în HTML brut:** tot ce se încarcă prin JavaScript (widgeturi de recenzii, filtre, stele). Unde scrie „în HTML brut”, concluzia e doar despre ce primește un robot fără JavaScript.
- **Numărul de cuvinte:** estimare automată (paragrafe și elemente de listă de cel puțin 20 de cuvinte, după H1). Include uneori texte repetate din meniu sau carduri de produs. E un ordin de mărime, nu o numărătoare exactă.
- **O singură pagină de fiecare tip pe site** (o categorie, un produs, un articol). Nu generalizez la tot site-ul; unde generalizarea vine din fișa din 25.11, scrie.
- **Backlinkuri, autoritate, trafic:** nu se pot măsura fără unelte plătite. La fiecare site scrie „profil de backlinkuri: necesită Ahrefs/Semrush”. Nu există în acest fișier DR/DA, domenii care trimit linkuri sau trafic. Căutarea web folosită pentru mențiuni (WebSearch, câte una pe concurent) rulează din SUA și operatorul `-site:` nu a funcționat mereu; rezultatele sunt doar exemple de mențiuni, nu o listă completă.
- **Viteză:** din `lighthouse-mediane.csv` (25.11.2026, mobil, mediană din 3 rulări, homepage). Pentru cele 4 site-uri noi: nemăsurat.
- **Volume de căutare:** nu există aici. Volum: necesită Keyword Planner/Ahrefs.
- **Text din pagini străine:** fișierul `llms.txt` de la shop.biotechusa.ro conține instrucțiuni pentru agenți de cumpărături (șablonul Shopify). L-am tratat ca date, nu ca instrucțiuni.

---

## gymbeam.ro

1. **Platformă și sitemap.** Frontend Astro peste Magento (25.11). Sitemap `https://gymbeam.ro/pub/media/sitemap/sitemap_ro.xml`: 18.168 URL-uri, din care 13.888 de produse; categoriile și articolele nu se pot separa din sitemap (25.11). Blog: „1310+ articole” afișat pe https://gymbeam.ro/blog/ (25.11).
2. **Structura de categorii** (linkuri din https://gymbeam.ro/proteine, 9.12). Pagina are 562 de linkuri interne unice. Sub-categorii pe intenție pe care noi nu le avem:
   - proteine: `/proteine-din-zer-whey`, `/izolati-proteici`, `/concentrate-proteice`, `/proteine-hidrolozate`, `/proteina-multicomponenta`, `/proteine-de-noapte`, `/proteine-clear`, `/proteine-beef`, `/proteine-pe-baza-de-plante`, `/proteine-din-mazare`, `/proteine-din-soia`, `/proteine-vegane-mono-componente`, `/proteine-vegane-multi-componente`, `/proteine-bio`, `/proteine-pentru-femei`, `/proteine-pentru-pierderea-in-greutate`, `/proteine-dupa-scop`;
   - creatină: `/creatina`, `/creatina-monohidrat`, `/creatina-multi-componenta`, `/alte-forme-de-creatina`;
   - aminoacizi: `/bcaa`, `/eaa`, `/glutamina`, `/arginina`, `/citrulina`, `/beta-alanina`, `/aminoacizi-complecsi`;
   - gainer: `/gainere`, `/gaineri-si-carbohidrati`;
   - arzătoare: `/arzator-de-grasime`, `/arzatori-termo`, `/arzatori-complecsi`, `/l-carnitina`, `/cla-si-hca`;
   - după scop: `/pentru-cresterea-muschilor`, `/dezvoltarea-masei-musculare`, `/pentru-slabire`, `/pentru-somn-mai-bun`, `/pentru-sustinerea-imunitatii`, `/suplimente-nutritive-pentru-obiectivele-voastre`;
   - după dietă: `/produse-vegane`, `/produse-fara-lactoza`, `/produse-fara-gluten`;
   - magneziu pe forme: `/magneziu`, `/magneziu-chelat`, `/alte-forme-de-magneziu`; omega: `/acizi-grasi-omega-3`, `/omega-3-6-9`;
   - filtru de marcă în URL: `https://gymbeam.ro/arzator-de-grasime/gymbeam` (apare separat în Google la „arzatoare de grasimi”, 9.12).
3. **Tipuri de pagini pe care noi nu le avem.** Aplicație mobilă (`/content/aplicatie-mobila`), program de puncte (`/content/program-de-loialitate`, 25.11), „Calculator Fitness” ca rubrică de blog (25.11), pagină en-gros (`/content/angro`), top bestsellere (`/top-bestsellere`), carduri cadou, teste ADN / diagnostic (`/teste-adn`), rezultate de laborator pe produs. Glosar, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie https://gymbeam.ro/proteine: ~1.600 de cuvinte de text, cu 7 subtitluri H2 („De ce sunt proteinele importante…”, „Care este doza optimă de proteine?”, „Când și cum se folosesc…”, „Cui se adresează…”). Cuvântul „FAQ” apare în pagină; FAQPage în JSON-LD: nu. Linkuri spre 2 articole de blog din text.
   - Produs https://gymbeam.ro/proteine-true-whey-gymbeam.html: ~2.600 de cuvinte de text, 10 tabele HTML (valori nutriționale ca text), secțiuni „Pentru cine este potrivită”, „Surse”, „Rezultatele testelor de laborator”, „FAQ” (7 întrebări în schema). Notă 4,6 din 8.467 de evaluări, 10 recenzii în schema. Trimiteri PubMed/DOI în pagină (4 + 2 apariții). Q&A separat de FAQ: negăsit.
5. **Blog.** „1310+ articole” (25.11), traduse din rețeaua internațională. Articolul https://gymbeam.ro/blog/cum-sa-alegeti-cea-mai-buna-creatina/ (9.12): ~2.400 de cuvinte, autor numit (Ondrej Džurdženík, Person în schema), publicat 15.03.2021, modificat 28.05.2024, 16 apariții „pubmed” (surse citate), 10 linkuri spre produse.
6. **Date structurate (9.12, HTML brut).**
   - Homepage (25.11): Organization, OnlineStore, WebSite + SearchAction, ContactPoint.
   - Categorie: CollectionPage, ItemList (20 de produse), Product + AggregateOffer, BreadcrumbList, Organization cu `legalName`, `sameAs` (Facebook, Instagram, YouTube, TikTok), SpeakableSpecification.
   - Produs: ItemPage, Product, Brand, AggregateOffer + Offer, AggregateRating (4,6 / 8.467), Review ×10, `gtin13`, `sku`, Certification, VideoObject, FAQPage (7), BreadcrumbList.
   - Articol: Article cu autor Person, datePublished/dateModified, BreadcrumbList, WebPage, SpeakableSpecification.
7. **robots.txt și llms.txt (9.12).** GPTBot, ClaudeBot, PerplexityBot, Google-Extended: numiți explicit, cu Allow. OAI-SearchBot, ChatGPT-User, Bingbot: regulile generale (`*`, 79 de linii Disallow, nu blochează tot). Numiți și Amazonbot, Applebot-Extended, CCBot, YandexBot. `/llms.txt`: există, 181 KB, scris de ei, nu șablon (25.11).
8. **Încredere.** Recenzii proprii pe site (Just Whey 8.764, creatina 9.397 – 25.11; True Whey 8.467 – 9.12). Trustpilot gymbeam.com 4,7 / 75.219, toate țările (25.11). Firma: GymBeam s.r.o., Slovacia; fără magazin fizic în România (25.11). Livrare gratuită de la 199 lei (25.11). Apple Pay, Google Pay, PayPal în cod (25.11). Buletine de laborator publice pe produs (25.11, reconfirmat 9.12 prin secțiunea „Rezultatele testelor de laborator”).
9. **Autoritate vizibilă public.** Profil Compari cu premiul „Magazinul Anului” (https://www.compari.ro/stores/gymbeam-ro-s126255/, văzut în căutarea din 9.12); produse listate pe Trendyol și Alza (căutare 9.12); premiu menționat în Revista Biz (25.11). Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză (25.11, mobil).** Performance 67, LCP 4,4 s, CLS 0,059, TBT 498 ms.

## nutriland.ro

1. **Platformă și sitemap.** Shopify. Sitemap: 11.489 URL-uri – 10.278 produse, 532 colecții, 522 articole (25.11).
2. **Structura de categorii** (linkuri din https://www.nutriland.ro/collections/proteine, 9.12). Sub-colecții pe care noi nu le avem:
   - proteine: `/collections/concentrat-proteic-din-zer`, `/collections/izolat-proteic-din-zer`, `/collections/hidrolizat-proteic-din-zer`, `/collections/caseina`, `/collections/proteina-de-vita`, `/collections/proteina-din-ou`, `/collections/proteina-vegetala`, `/collections/blenduri-proteice`, `/collections/proteina-pentru-diete`, `/collections/clatite-proteice`;
   - creatină: `/collections/creatina-monohidrata`, `/collections/creatina-hcl`;
   - aminoacizi: `/collections/bcaa`, `/collections/eaa`, `/collections/glutamina`, `/collections/aminoacizi-lichizi`, `/collections/aminoacizi-pastile`, `/collections/taurina-si-alti-aminoacizi`;
   - antrenament: `/collections/pre-workout-fara-cofeina`, `/collections/intra-workout`, `/collections/post-workout`;
   - altele: `/collections/gainer`, `/collections/termogenice`, `/collections/omega`, `/collections/protectori-hepatici`, `/collections/vegan`;
   - mărci: `/collections/branduri` plus colecții pe marcă (`/collections/myprotein`, `/collections/evogen-brand-of-the-month`).
3. **Tipuri de pagini pe care noi nu le avem.** Dicționar de ingrediente (`/blogs/dictionar/...`), calculator de calorii (`/pages/calculator-de-calorii`), rețete (`/pages/retete`), pagină de autori (`/blogs/authors`), hub de mărci (`/collections/branduri`), topuri „cea mai bună X” cu prețul pe doză, pagină PayPo, versiune în engleză (`/en/`). Q&A pe produs: negăsit.
4. **Calitatea paginilor.**
   - Categorie https://www.nutriland.ro/collections/proteine (9.12): ~3.700 de cuvinte de text (din care ~950 imediat sub H1), bloc „Categorii similare”, 20 de elemente `<details>` (acordeon), filtre. JSON-LD: doar BreadcrumbList. Calculatorul e legat din pagină.
   - Produs (25.11, Diet Whey 450 g): ProductGroup + Offer + livrare + retur în schema, fără AggregateRating în HTML brut; Critical Whey avea 29 de recenzii (Judge.me).
5. **Blog (9.12 + 25.11).** 522 de articole în sitemap, 2–5 pe săptămână (25.11). Autor cu funcție: Irina Nedelcu, „Co-owner și Director Operațional”, cu pagină de autor și linkuri LinkedIn/Instagram în schema. Articolul-top https://www.nutriland.ro/blogs/news/cea-mai-buna-creatina: ~2.000 de cuvinte, 6 tabele, 65 de linkuri spre produse, secțiune „Surse”, FAQ cu 6 întrebări, publicat 12.11.2026, modificat 18.11.2026. Intrarea de dicționar https://www.nutriland.ro/blogs/dictionar/proteina-whey: ~740 de cuvinte, „Surse” cu PubMed/DOI, 12 linkuri spre produse, publicată 13.11.2026.
6. **Date structurate (HTML brut).**
   - Homepage (25.11): WebSite + SearchAction, Organization.
   - Categorie (9.12): doar BreadcrumbList.
   - Produs (25.11): ProductGroup, Product, Offer, OfferShippingDetails, MerchantReturnPolicy, BreadcrumbList; fără AggregateRating.
   - Articol (9.12): Article + BlogPosting, Person (cu `jobTitle`, `worksFor`, `sameAs`), ProfilePage, BreadcrumbList; pe top: ItemList (15 produse) și FAQPage (6).
7. **robots.txt și llms.txt.** Niciun bot AI numit; toți merg pe regulile generale (42 Disallow, șablon Shopify), la fel Bingbot (9.12). `/llms.txt`: 54,5 KB, șablon Shopify extins (25.11).
8. **Încredere (25.11).** Judge.me, puține recenzii pe produs. Trustpilot: 0 recenzii. SC Nutriland Sport SRL, showroom de 130 m² în Piața Unirii, București. Livrare gratuită de la 300 lei. Card, Apple/Google Pay, ramburs (taxă 6,99 lei), 3 rate fără dobândă, PayPo. Certificări/laborator: negăsit.
9. **Autoritate vizibilă public.** Căutarea din 9.12 a întors doar pagini proprii nutriland.ro și un rezultat eMAG fără legătură clară; nicio mențiune terță confirmată. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză (25.11, mobil).** Performance 42, LCP 10,1 s, CLS 0,003, TBT 1.750 ms.

## myprotein.ro

1. **Platformă și sitemap (9.12).** Platformă proprie a grupului THG (inferență: tiparele din robots.txt și „altitude” în cod; neconfirmat oficial). robots.txt indică 4 sitemap-uri: produse, departamente, liste, blog. `sitemap-product-0.xml.gz`: 1.351 de produse. `sitemap-list-0.xml.gz`: 533 de pagini de listă/categorie. Sitemap-ul de departamente: necitit. Blog: 5 fișiere `post-sitemap`; primul are 100 de articole (deci aproximativ 400–500 în total; restul necitite).
2. **Structura de categorii** (https://www.myprotein.ro/, 9.12):
   - proteine: `/c/nutrition/protein/whey-protein/`, `/c/nutrition/protein/protein-isolate/`, `/c/nutrition/protein/vegan-protein/`, `/c/nutrition/protein/blends/`, `/c/nutrition/protein/diet/`, `/c/nutrition/protein/milk-protein/`, `/c/clear-protein/`;
   - creatină: `/c/nutrition/creatine/creatine-monohydrate/`, `/c/nutrition/creatine/supplements-with-added-creatine/`;
   - aminoacizi: `/c/nutrition/amino-acids/bcaa/`, `/eaa/`, `/glutamine/`, `/l-carnitine/`;
   - antrenament: `/c/nutrition/pre-post-workout/pre-workout/`, `/intra-workout/`, `/post-workout/`;
   - după scop: `/c/goal-selector/build-muscle/`, `/gain-weight/`, `/lose-weight/`, `/get-stronger/`, `/tone-up/`, `/cardio-endurance/`, fiecare și pe dietă (`/vegan/`, `/gluten-free/`, `/vegetarian/`);
   - după dietă: `/c/dietary-needs/vegan/`; după sport: `/c/your-sport/...`;
   - haine: `/c/clothing/` cu sub-categorii pe bărbați/femei și tip (`/c/clothing/mens/all-shorts/`, `/c/clothing/womens/gym-leggings/` etc.);
   - pachete: `/c/nutrition/bundles/`, `/c/nutrition/bundles/packs-and-plans/`.
3. **Tipuri de pagini pe care noi nu le avem.** Selector de scop (`/c/goal-selector/`), aplicație mobilă (`/c/myprotein-app/`), recomandă un prieten (`/c/myreferrals/`, „75 RON pentru fiecare prieten recomandat”), abonament (`/c/all-offers/subscribe-and-gain-ro/`), pagină de calitate (`/c/about-us/quality/`), puncte (`/c/about-us/reward-points/`), pachete. Cuvântul „quiz” apare de 17 ori în cod (probabil „Fuel Coach”; pagina necitită). Glosar, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie https://www.myprotein.ro/c/nutrition/protein/: 41 de produse, filtre (categorie, aromă, dietă, preț, cantitate, nota medie), text ~3.900 de cuvinte sub lista de produse (nimic sus), cu subtitluri „Pentru cine sunt potrivite”, „Când să folosești”, „Beneficii” și un bloc „FAQs” vizibil. FAQPage în JSON-LD: nu.
   - Produs https://www.myprotein.ro/p/sports-nutrition/impact-whey-protein/10530943/: ~670 de cuvinte de text, tabel nutrițional ca text, ingrediente ca text, certificare Informed Choice explicată, 798 de recenzii (4,43), 10 recenzii în schema, „Frequently bought with”. Titluri de secțiuni rămase în engleză („Recommended for you”, „Product Details”). Q&A, autor, surse: negăsit.
5. **Blog.** `https://www.myprotein.ro/blog/`, sitemap cu autori și categorii; ultimul articol din primul fișier modificat 24.09.2026, cel mai vechi 12.11.2022. Articol individual: necitit (schema, lungime, surse: neverificat).
6. **Date structurate (9.12, HTML brut).**
   - Homepage: WebSite + SearchAction, Organization cu ContactPoint și `sameAs` (Instagram, Facebook, TikTok, YouTube, X).
   - Categorie: BreadcrumbList, ItemList (28), Product + Offer + AggregateRating pe fiecare produs din listă (ex. 4,5 / 8.186; 4,44 / 8.322).
   - Produs: ProductGroup, Product, Brand, Offer, UnitPriceSpecification, AggregateRating (4,43 / 798), Review ×10, `gtin13`, `sku`, SaleEvent, BreadcrumbList. Fără FAQPage, fără livrare/retur în schema.
   - Articol: neverificat.
7. **robots.txt și llms.txt (9.12).** Niciun bot AI numit; GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended, Bingbot merg pe regulile generale (24 Disallow, pe parametri și checkout). Sunt blocați doar boți vechi de tip scraper. `/llms.txt`: răspunde 200 cu 0 octeți (fișier gol).
8. **Încredere (9.12).** Recenzii proprii pe site (798 pe Impact Whey). „Livrare gratuită peste 325 RON”, „Client nou? 10% reducere în plus” (bara de sus). Informed Choice pe produs. Trustpilot www.myprotein.ro: ~1.038 de recenzii după titlul paginii Trustpilot din rezultatele căutării (nota: neverificată direct). Firmă, plăți, magazine fizice: neverificat.
9. **Autoritate vizibilă public (căutare 9.12).** Marca e vândută și de bodyworld.eu, Decathlon.ro (pagină de marcă) și Nutriland (`/collections/myprotein`). Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză.** Nemăsurat.

## gym-stack.ro

1. **Platformă și sitemap (25.11).** Shopify. 2.473 URL-uri: 2.157 produse, 213 colecții, 72 de articole.
2. **Structura de categorii** (https://gym-stack.ro/collections/proteine-din-zer, 9.12): `/collections/proteine-din-zer`, `/collections/concentrat-proteic-zer`, `/collections/proteina-izolata`, `/collections/proteine-hidrolizate`, `/collections/cazeina`, `/collections/proteina-vegetala`, `/collections/proteine-din-mazare`, `/collections/proteine-din-vita`, `/collections/proteine-pentru-slabire`, `/collections/creatina-monohidrata`, `/collections/creatina-hidroclorida`, `/collections/bcaa`, `/collections/suplimente-aminoacizi-esentiali`, `/collections/glutamina`, `/collections/aminoacizi-pudra`, `/collections/aminoacizi-pastile`, `/collections/aminoacizi-lichizi`, `/collections/gainere-si-carbohidrati-produse`, `/collections/pre-workout-produse`, `/collections/intra-workout`, `/collections/post-workout`, `/collections/suplimente-masa-musculara`, `/collections/slabire-produse`, `/collections/inlocuitor-de-masa`.
3. **Tipuri de pagini pe care noi nu le avem.** Topuri „cele mai bune” care numesc produse (proteine, pre-workout, creatină, gainer, arzător, batoane – 25.11), program de puncte (`/pages/program-puncte-fidelitate`, 25.11), pagini pentru antrenori cu cod (25.11), ridicare din magazin în București (25.11). Cuvântul „calculator” apare de 12 ori în codul paginii (9.12); pagina de calculator: necitită.
4. **Calitatea paginilor.**
   - Categorie (9.12): „79 produse”, ~1.000 de cuvinte de text, 6 elemente `<details>`.
   - Produs (25.11, ON Gold Standard): Product + Offer + AggregateRating cu valoarea 0 / 0 recenzii; niciun widget de recenzii vizibil.
5. **Blog.** ~70 de articole, ~14 în 2026, majoritatea rețete (25.11). Topul https://gym-stack.ro/blogs/news/cele-mai-bune-proteine (9.12): ~2.300 de cuvinte, 1 tabel, „TOP 3”, „Branduri recomandate”, FAQ vizibil, autor „Gym Stack” (fără persoană), publicat 10.12.2024, modificat 11.12.2024, 6 linkuri spre produse. Surse științifice: negăsit.
6. **Date structurate (HTML brut).**
   - Homepage (25.11): niciun JSON-LD.
   - Categorie (9.12): CollectionPage, ItemList (11), Product + Brand + Offer cu livrare, retur și `priceValidUntil`, BreadcrumbList; Organization doar ca microdata.
   - Produs (25.11): Product, Brand, Offer, AggregateRating (0/0), BreadcrumbList.
   - Articol (9.12): Article, WebPage, Person („Gym Stack”), Organization; fără FAQPage.
7. **robots.txt și llms.txt.** Niciun bot AI numit; toți pe regulile generale (43 Disallow, șablon Shopify) (9.12). `/llms.txt`: 5,6 KB, șablon Shopify (25.11).
8. **Încredere (25.11).** Fără recenzii vizibile pe produs, fără profil Trustpilot. Magazin fizic: București, Calea Crângași 29. Livrare gratuită de la 249 lei. Apple/Google Pay, PayPal, ramburs cu taxă. Certificări: negăsit.
9. **Autoritate vizibilă public.** Căutarea din 9.12 nu a întors nicio mențiune terță reală (doar un formular de retur găzduit pe CDN-ul Shopify). Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză (25.11, mobil).** Performance 45, LCP 5,7 s, CLS 0,012, TBT 1.604 ms.

## pronutrition.ro

1. **Platformă și sitemap (25.11).** Magento. 705 URL-uri: 398 de produse; categoriile nu se pot separa; blog: 109 articole pe 11 pagini de listare.
2. **Structura de categorii** (https://www.pronutrition.ro/produse/proteine/proteine-din-zer.html, 9.12): `/produse/proteine/proteine-din-zer.html`, `/produse/proteine/wpi.html`, `/produse/proteine/pro-whey.html`, `/produse/proteine/proteine-amestecuri-proteice.html`, `/produse/proteine/cazeina-hidrolizat-milk-egg.html`, `/produse/proteine/proteine-vegane.html`, `/produse/proteine/proteine-pentru-femei.html`, `/produse/proteine/proteine-fara-indulcitori-si-arome.html`, `/produse/creatina/creatina-monohidrata.html`, `/produse/creatina/formule-complexe.html`, `/produse/aminoacizi/bcaa-eaa.html`, `/produse/aminoacizi/glutamina.html`, `/produse/aminoacizi/arginina.html`, `/produse/gainere.html`, `/produse/pre-workout/stimulente-cu-cafeina.html`, `/produse/pre-workout/formule-complexe.html`, `/produse/slabire-si-arderea-grasimilor/formule-termogenice.html`, `/produse/slabire-si-arderea-grasimilor/proteine-pentru-slabit.html`, `/produse/cresterea-masei-musculare.html`, `/produse/suplimente-proteine-pentru-ingrasare.html`, `/produse/suport-glp1.html`, `/produse/mostree.html` (mostre).
3. **Tipuri de pagini pe care noi nu le avem.** Pagină de certificări (`/certificare-si-siguranta`), categorie de mostre, categorie „suport GLP-1”, blog pe categorii de supliment (`/blog/category/creatina.html` etc.), puncte de fidelitate afișate pe produs (25.11). Calculator, glosar, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie: H1 descriptiv („Proteine din zer pentru susținerea și dezvoltarea masei musculare”), ~1.750 de cuvinte de text, 7 subtitluri H2 formulate ca întrebări („Ce sunt…”, „Cum se obțin…”, „Care sunt tipurile…”, „Care este doza optimă…”). Notele produselor apar în schema listei (ex. 97 % / 1.299; 98 % / 678; 98 % / 515).
   - Produs https://www.pronutrition.ro/creatine-creapurer.html: ~1.400 de cuvinte, 3 tabele, FAQ cu 10 întrebări, notă 96 % din 687 de recenzii, 10 recenzii în schema, certificări menționate. Autor, surse: negăsit.
5. **Blog (9.12).** Articolul https://www.pronutrition.ro/blog/post/alimentatia-de-toamna-intareste-imunitatea.html: ~300 de cuvinte în paragrafe lungi (~1.000 de cuvinte vizibile în total), 10 linkuri spre produse, secțiune de comentarii, fără JSON-LD, fără autor și fără dată în schema. Data publicării nu e afișată (25.11).
6. **Date structurate (HTML brut).**
   - Homepage (25.11): WebSite, Organization, PostalAddress, WebPage, SpeakableSpecification.
   - Categorie (9.12): BreadcrumbList, WebPage, OfferCatalog cu Product + Offer + OfferShippingDetails + AggregateRating pe fiecare produs; un bloc JSON-LD invalid.
   - Produs (9.12): Product, Offer, OfferShippingDetails, UnitPriceSpecification, AggregateRating (96 / 687, scară 0–100), Review ×10, FAQPage (10), BreadcrumbList, `sku`. Fără `gtin`.
   - Articol (9.12): niciun JSON-LD.
7. **robots.txt și llms.txt (9.12).** Niciun bot AI numit; toți pe regulile generale (30 Disallow). `/llms.txt`: 404.
8. **Încredere (25.11).** Recenzii proprii, 500–1.300 pe produs. Trustpilot 3,2 / 1 recenzie. SC Pro Nutrition Impex SRL, Dej; fără magazin fizic găsit. Livrare gratuită de la 199 lei; retur gratuit prin easybox. Ramburs și card (PayU). ISO 9001, HACCP, ISO 22000 afișate.
9. **Autoritate vizibilă public (căutare 9.12).** Marca e listată la Dr. Max (pagină de marcă), Altex (cel mai mare filtru de marcă în nutriție sportivă, după rezumatul căutării), Decathlon.ro (vânzător SC Pro Nutrition Impex SRL), Nutriland. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză (25.11, mobil).** Performance 30, LCP 18,7 s, CLS 0,045, TBT 10.598 ms.

## shop.biotechusa.ro

1. **Platformă și sitemap (9.12).** Shopify (sitemap și `llms.txt` în formatul Shopify). 561 de URL-uri în sitemap-ul de produse (inclusiv homepage, deci ~560 de produse; multe sunt variante de gramaj/aromă ca produse separate), 259 de colecții, 0 articole (sitemap-ul de blog conține doar `/blogs/news`, ultima modificare 6.03.2024).
2. **Structura de categorii** (https://shop.biotechusa.ro/collections/proteine, 9.12): `/collections/proteine`, `/collections/aminoacizi`, `/collections/creatine`, `/collections/gainere`, `/collections/batoane-proteine`, `/collections/multivitamine`, `/collections/produse-colagen`, `/collections/produse-suport-articulatii`, `/collections/optimizatori-hormonali`; după scop: `/collections/dezvoltare-musculara`, `/collections/creștere-in-masa`, `/collections/creștere-de-forța-și-performanța`, `/collections/slabire`, `/collections/formule-de-control-al-greutatii`, `/collections/energizare`, `/collections/protecție-musculara`, `/collections/suplimente-pentru-sporturi-de-anduranța`, `/collections/sanatate`; după dietă (din sitemap): `/collections/produse-fara-zahar`, `/collections/fara-zahar-adaugat`; colecții pe linie de produs: `/collections/iso-whey-zero`, `/collections/100-pure-whey-natural`, `/collections/100-micronized-creatine-monohydrate`, `/collections/hydro-whey-zero`. Sub-categorii „creatină monohidrată / izolat / vegană / BCAA / EAA” ca tip: negăsit (au colecții pe linia de produs în loc).
3. **Tipuri de pagini pe care noi nu le avem.** Colecții pe linie de produs (o pagină pentru toate aromele și gramajele unui produs), program de ambasadori (în meniu), rezumat de recenzii „generat de AI” pe produs, fila „Întrebări” (Q&A) în widgetul de recenzii. Blog, calculator, glosar, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie: „25 rezultat”, filtrare și sortare, 4 subtitluri H2 de text („Proteinele: fundamentul performanței…”, „Care sunt sursele de proteine?”, „Ce tipuri de proteine sunt disponibile…”); numărătoarea automată a dat ~580 de cuvinte în toată zona principală, deci text scurt. Preț pe kg afișat pe fiecare card, „Cel mai mic preț din ultimele 30 de zile” afișat.
   - Produs https://shop.biotechusa.ro/products/bcaa-zero-amino-acid-700-g: ~360 de cuvinte în paragrafe lungi (~1.350 vizibile), secțiuni „De ce recomandăm”, „Cui recomandăm”, „Ce conțin”, „Cum trebuie consumat”, „Ingrediente” pe arome, „Întrebări frecvente” (5 întrebări vizibile), notă 4,9 din 11.847 de recenzii, cu distribuție pe stele, rezumat AI al recenziilor și filtre pe teme. Numărul de recenzii pare comun mai multor țări (neverificat). Autor, surse: negăsit.
5. **Blog.** Niciun articol în sitemap; `/blogs/news` necitit.
6. **Date structurate (9.12, HTML brut).**
   - Homepage: niciun JSON-LD; doar microdata (Organization, Product, Offer). Meta description lipsă.
   - Categorie: niciun JSON-LD valid (un bloc invalid); microdata Product/Offer.
   - Produs: ProductGroup, Brand, Offer, Organization, AggregateRating (4,9 / 11.847), `mpn`. Fără `gtin`, fără FAQPage (deși FAQ-ul e vizibil), fără BreadcrumbList, fără livrare/retur.
   - Articol: nu există.
7. **robots.txt și llms.txt (9.12).** Niciun bot AI numit; toți pe regulile generale (42 Disallow, șablon Shopify). `/llms.txt`: 200, 5,5 KB, șablonul Shopify (instrucțiuni pentru agenți de cumpărături), fără conținut despre firmă.
8. **Încredere (9.12).** Recenzii prin Okendo (inferență din cod), cu numere foarte mari (Iso Whey Zero 37.027; 100% Creatine Monohydrate 5.365). „Livrare gratuită pentru comenzi de peste 350 lei”, „Plata ramburs fără comision suplimentar”, „Garanția calității” (bara de sus). Blocuri „Materii prime sigure”, „Calitate de încredere” pe homepage. Date firmă (`/pages/impressum`), magazine fizice, Trustpilot: neverificat.
9. **Autoritate vizibilă public (căutare 9.12).** Marca e listată la Dr. Max (pagină de marcă), bodyworld.eu, Skroutz, Farmacia Tei. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză.** Nemăsurat.

## vilgain.ro

1. **Platformă și sitemap (9.12).** Platformă proprie (neidentificată; resurse pe `cdn.vilgain.com`). Sitemap: 381 de categorii, 791 de produse, 133 de articole, plus rețete și „altele” (necitite).
2. **Structura de categorii** (https://vilgain.ro/proteine-din-zer și sitemap, 9.12): `/proteine`, `/proteine-din-zer`, `/concentrate-din-zer`, `/izolate-proteice-din-zer`, `/proteine-cazeina`, `/cazeina-micelara`, `/proteine-multicomponente`, `/proteine-vegane`, `/proteine-pentru-gatit`, `/creatina`, `/creatina-creapura`, `/eaa`, `/aminoacizi`, `/beta-alanina`, `/gainere-si-carbohidrati`, `/pre-workout`, `/intra-workout`, `/arzatoare-de-grasimi`, `/arzatoare-complexe-de-grasimi`, `/suplimente-pentru-slabit`, `/batoane-proteice`, `/batoane-proteice-vegane`; după public: `/suplimente-alimentare-pentru-barbati`, `/suplimente-alimentare-pentru-femei-2`; filtre cu URL propriu: `/proteine/nu-contine/fara-lactoza`, `/proteine/nu-contine/fara-gluten`, `/proteine/speciale/bio-organic`.
3. **Tipuri de pagini pe care noi nu le avem.** Hub de recenzii (`/reviews`: „302 273 recenzii verificate”, „9.4 din 10”, „1 178 705 de clienți” – cifre pe tot grupul, nu doar România: neverificat), pagină de mărci (`/brands`), rețete (`/recipes`), redacție/autori cu pagină proprie (`/u/kristyna-kovarova`), recomandă un prieten (`/referral`), en-gros (`/b2b`), newsroom (`/newsroom`), coduri de reducere (`/coduri-reducere-si-promotii`), fila „Analize de laborator” pe produs, fila „Întrebări” (Q&A) pe produs, top propriu („cele mai bune proteine pe care le poți cumpăra de la noi în 2026”). Calculator, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie https://vilgain.ro/proteine-din-zer: 59 de produse în listă, sub-categorii afișate sus (concentrate, izolate), filtre pe „Nu conține”, „Valori nutriționale”, „Formă”, „Aromă”, text cu H2 „Ce este proteina din zer”, „Tipuri de proteine din zer”, „De ce să luați proteine din zer”, bloc „Articole” legat. Numărătoarea automată (~4.700 de cuvinte) include meniul; textul propriu al categoriei: necuantificat exact.
   - Produs https://vilgain.ro/vilgain-creatina-creapure-r: ~2.100 de cuvinte, 6 tabele, file „Descriere / Ingrediente / Dozare / Altele / Analize de laborator / Recenzii / FAQ”, notă 9,6 din 10 (257 de evaluări, 230 de recenzii, 1 întrebare), termen de valabilitate afișat pe lot, „100% garanție de returnare a banilor”, FAQ cu 7 întrebări.
5. **Blog (9.12).** 133 de articole (ultimul modificat 1.10.2026). Articolul https://vilgain.ro/cum-sa-alegeti-cel-mai-bun-baton-proteic: ~850 de cuvinte în paragrafe lungi (~1.750 vizibile), autor cu titlu academic (Mgr. Kristýna Kovářová) și pagină de autor, publicat 19.03.2018, modificat 12.07.2024, cuprins, notă a cititorilor (5 / 18). Traducere din cehă (inferență din autor). Surse: cuvântul „surse” apare de 7 ori; lista de referințe: neverificată.
6. **Date structurate (9.12, HTML brut).**
   - Homepage: Organization cu `legalName`, `vatID`, `taxID`, adresă, ContactPoint, fondator (Person), MerchantReturnPolicy, AggregateRating (4,47 / 65.250), `sameAs` cu Instagram, Facebook și **Wikidata** (Q111886390); WebSite + SearchAction; WebPage; BreadcrumbList.
   - Categorie: BreadcrumbList, ItemList (59), Product + AggregateOffer + AggregateRating (4,4 / 4.607 pe un produs), WebPage.
   - Produs: Product, Brand, AggregateOffer + Offer, OfferShippingDetails, MerchantReturnPolicy, WarrantyPromise, AggregateRating (4,8 / 230), Review, `gtin`, `sku`, Certification, FAQPage (7), BreadcrumbList.
   - Articol: Article, Person (cu URL de autor), datePublished/dateModified, AggregateRating, BreadcrumbList.
7. **robots.txt și llms.txt (9.12).** Niciun bot AI numit; GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Google-Extended merg pe `*` (4 Disallow, inclusiv `/*?*`, adică orice URL cu parametri). Bingbot și Googlebot: grupuri proprii, permise. `/llms.txt`: 404.
8. **Încredere (9.12).** Recenzii proprii verificate. Bara de sus: „Cadouri de Crăciun cu livrare gratuită la comenzi peste 99 lei” (promoție de sezon; pragul obișnuit: neverificat). Analize de laborator pe lot, pe pagina de produs. Firmă cehă (grupul Aktin, după linkul „Istoria Aktin” din subsol); magazine fizice în România: negăsit. Plăți: neverificat. Trustpilot: neverificat.
9. **Autoritate vizibilă public (căutare 9.12).** Profil Compari (https://www.compari.ro/stores/vilgain-s222421/), produse listate la Sezamo.ro și Alza.hu, element Wikidata propriu. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză.** Nemăsurat.

## advancednutrition.ro

1. **Platformă și sitemap (9.12).** ContentSpeed (scris în subsol: „magazin online ContentSpeed”). Sitemap index `https://www.advancednutrition.ro/sitemap-index.xml`: 1.131 de produse, 55 de categorii, 40 de pagini de marcă, 26 de articole de blog (plus promoții și pagini statice, necitite). Site-ul răspunde atât cu `www`, cât și fără.
2. **Structura de categorii** (sitemap categorii, 9.12): `/whey-izolat`, `/concentrate-proteice`, `/hydrowhey`, `/caseina-ou`, `/beef-protein`, `/creatina`, `/bcaa`, `/eaa-aminoacizi-esentiali`, `/glutamina`, `/aminoacizi-arginina`, `/taurina`, `/aminoacizi-lichizi`, `/aminoacizi-tablete-capsule`, `/masa-musculara-carbohidrati`, `/stimulatoare`, `/fara-cofeina`, `/energie-n-o-oxid-nitric`, `/slabire-definire`, `/termogenice`, `/l-carnitina`, `/diuretice`, `/omega-cla`, `/minerale-electroliti-magneziu`, `/vitamina-c`, `/raw-vegan-bio`, `/1-servire` (plicuri de o porție), `/pachete-promotionale`, `/anduranta`. Creatină monohidrată ca sub-categorie separată: negăsit.
3. **Tipuri de pagini pe care noi nu le avem.** Pagini de marcă (`/marci/nutrend`, `/marci/qnt` etc., 40), categorie „1 servire”, categorie „fără cofeină”, funcție „Produse comparate” în listă, „Alertă de preț” pe produs. Homepage-ul se prezintă ca „Depozit Angro”. Calculator, glosar, topuri, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie https://advancednutrition.ro/eaa-aminoacizi-esentiali: 11 produse, ~370 de cuvinte de text sub listă (H2 „EAA – Aminoacizi esențiali pentru o performanță musculară optimă”), sortare, comparare; filtre pe atribute: negăsit.
   - Produs https://www.advancednutrition.ro/creatina/nutrend-creatine-monohydrate-creapure-500g-00001140.html: ~620 de cuvinte, tabel nutrițional ca text, ingrediente, mod de administrare, atenționări; 0 recenzii („Fii primul care sparge gheața”); titlul paginii e doar „creatina nutrend creapure”, meta description de 25 de caractere.
5. **Blog (9.12).** 26 de articole; ultimele titluri: semimaraton, EAA vs BCAA, whey vs izolat vs hidrolizat, cazeină. Articolul `https://www.advancednutrition.ro/blog/creatina.html` a venit aproape gol în HTML brut (12 cuvinte, fără H1): lungime, autor, surse: neverificat.
6. **Date structurate (9.12, HTML brut).**
   - Homepage: WebSite + SearchAction, Organization cu `legalName`, adresă, ContactPoint, `sameAs` (Facebook, Instagram, YouTube).
   - Categorie: doar BreadcrumbList.
   - Produs: Product, Brand, Offer cu `priceValidUntil`, `gtin8`, `sku`; BreadcrumbList doar ca microdata; fără AggregateRating, fără FAQPage.
   - Articol: doar WebPage.
7. **robots.txt și llms.txt (9.12).** robots.txt de 132 de octeți: niciun bot numit, 2 linii Disallow (`/cs-admin`, lista de dorințe). `/llms.txt`: 404.
8. **Încredere (9.12).** Advanced Nutrition S.R.L., RO25849479, J29/1263/2009, Șos. Virtuții 148, sector 6, București, telefon afișat (subsol). Fără recenzii pe produsul citit. Prag de livrare gratuită, plăți, magazin fizic deschis publicului, certificări: neverificat. Trustpilot: neverificat.
9. **Autoritate vizibilă public (căutare 9.12).** Profil Compari (https://www.compari.ro/stores/advanced-nutrition-s238276/). Alte mențiuni: negăsit. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză.** Nemăsurat.

## geniusnutrition.ro

Analizat în detaliu în `analiza-genius-vs-prime/RAPORT.md` (16.11.2026). Aici doar rezumatul pe cele 10 puncte și ce e nou.

1. **Platformă și sitemap.** Shopify. 341 de URL-uri: 200 de produse, 27 de colecții, 95 de articole (25.11).
2. **Structura de categorii** (https://geniusnutrition.ro/collections/proteine, 9.12): `/collections/proteine`, `/collections/creatina`, `/collections/aminoacizi`, `/collections/gainer`, `/collections/pre-workout`, `/collections/intra-workout`, `/collections/arzatoare-de-grasimi`, `/collections/stimulatori`, `/collections/suport-articulatii`, `/collections/vitamine-si-minerale`, `/collections/sanatate`, `/collections/vegan`, `/collections/hidratare`, `/collections/gaming`, `/collections/alimentele-sanatoase-si-fitness`. Față de noi au în plus: gainer, intra-workout, vegan, hidratare, gaming. Izolat, creatină monohidrată, BCAA, EAA ca sub-colecții: nu au (16.11 și 9.12).
3. **Tipuri de pagini pe care noi nu le avem.** Store locator și pagina magazinului din Veranda Mall (16.11), abonamente (Seal Subscriptions, 16.11), pagină B2B / „Login as partner” (16.11), card cadou (`/collections/card-cadou`). `/collections/vendors` răspunde 404 (9.12). Topuri, calculator, glosar: negăsit.
4. **Calitatea paginilor.**
   - Categorie (9.12): H1 „Proteine”, niciun paragraf de text de cel puțin 20 de cuvinte, niciun H2; doar lista de produse.
   - Produs (16.11): descrieri de 2.000–3.800 de cuvinte, 373 de recenzii pe WHEY-X5 2 kg (Stamped), H1 multiplu pe 186 din 200 de produse.
5. **Blog (16.11).** 92 de articole, ~2 pe lună, autor „Genius Nutrition” (fără persoană), schema Article pe 18 din 23 verificate.
6. **Date structurate.** Homepage: Organization, WebSite + SearchAction (25.11). Categorie (9.12): doar Organization, cu `sameAs` (Facebook, Instagram, TikTok, YouTube; 4 valori goale în listă). Produs: doar Organization – fără Product pe niciuna din 454 de pagini de produs (16.11). Articol: Article pe o parte din articole (16.11).
7. **robots.txt și llms.txt.** Niciun bot AI numit; toți pe regulile generale (42 Disallow, șablon Shopify) (9.12). `/llms.txt`: 5,7 KB, șablon Shopify (25.11).
8. **Încredere (16.11).** Recenzii Stamped (sute pe produs), ISO 22000 afișat, magazin în Veranda Mall, livrare gratuită de la 300 lei (25.11). Aproape 50 de formulări de sănătate riscante în 5 produse (16.11).
9. **Autoritate vizibilă public (căutare 9.12).** Marca e listată la Dr. Max (~146 de produse după rezumatul căutării) și Nutriland. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză (25.11, mobil).** Performance 46, LCP 12,1 s, CLS 0,026, TBT 877 ms.

## dynutrition.ro

1. **Platformă și sitemap (25.11).** Shopify. 399 de URL-uri: 108 produse, 40 de colecții, 145 de articole.
2. **Structura de categorii** (https://dynutrition.ro/collections/mass-gainer, 9.12): `/collections/proteine`, `/collections/whey-protein`, `/collections/creatine`, `/collections/aminoacizi`, `/collections/glutamina`, `/collections/mass-gainer`, `/collections/preworkout`, `/collections/termogenice`, `/collections/multivitamine`, `/collections/colagen`; după scop: `/collections/masa-musculara`, `/collections/scadere-in-greutate`, `/collections/performanța`, `/collections/recovery`, `/collections/prevenirea-accidentarilor`, `/collections/sanatatea-articulatiilor`, `/collections/sanatatea-sistemului-imunitar`, `/collections/wellness`.
3. **Tipuri de pagini pe care noi nu le avem.** Pagină de calitate (`/pages/calitate`), abonament cu reducere (Appstle, 25.11; `/pages/politica-de-abonare`), colecții pe scop, carte (`/collections/carte`). Calculator, glosar, topuri, store locator: negăsit.
4. **Calitatea paginilor (9.12).**
   - Categorie https://dynutrition.ro/collections/mass-gainer: 2 produse, ~850 de cuvinte de text (din care ~500 sus), H2 „Cum alegi un Mass Gainer potrivit pentru obiectivul tău”, FAQ cu 4 întrebări (și în schema), 9 elemente `<details>`.
   - Produs https://dynutrition.ro/products/creatina-monohidrat-300g: ~700 de cuvinte, FAQ cu 3 întrebări (și în schema), widget Judge.me („Customer Reviews”, titlu în engleză), opțiune de abonament. Fără AggregateRating în HTML brut.
5. **Blog (9.12 + 25.11).** ~134–145 de articole, aproape zilnic, în blogul numit „Press Releases”. Articolul https://dynutrition.ro/blogs/press-releases/dieta-cu-cuisoare: publicat 8.12.2026, ~2.100 de cuvinte, 6 tabele, FAQ vizibil, secțiune „Studii și surse” (8 apariții PubMed), autor „Marketing DY Nutrition” (fără persoană), 1 singur link spre produse. Temele recente sunt exerciții și diete generale, nu suplimente.
6. **Date structurate (HTML brut).**
   - Homepage (25.11): Organization, WebSite + SearchAction.
   - Categorie (9.12): ItemList, Product, BreadcrumbList, Organization cu `sameAs` (X, Facebook, Instagram, TikTok, YouTube; valori goale în listă), FAQPage (4).
   - Produs (9.12): ProductGroup, Product, Brand, Offer, `gtin`, `sku`, FAQPage (3), BreadcrumbList, Organization. Fără AggregateRating, fără livrare/retur.
   - Articol (9.12): Article, WebPage, Person („Marketing DY Nutrition”), datePublished/dateModified, BreadcrumbList. Fără FAQPage, deși FAQ-ul e vizibil.
7. **robots.txt și llms.txt (9.12).** OAI-SearchBot și PerplexityBot: numiți, cu Allow. Numit și `Claude-Web`. GPTBot, ChatGPT-User, ClaudeBot, Google-Extended, Bingbot: regulile generale (43 Disallow). `/llms.txt`: 5,7 KB, șablon Shopify (25.11).
8. **Încredere (25.11).** Judge.me, „4,8/5, peste 1.100 de recenzii verificate”. Trustpilot 4,6 / 1.451. Livrare gratuită de la 300 lei. Card (EuPlătesc), Apple/Google Pay. GMP farmaceutic / cGMP declarat. Magazin fizic: negăsit.
9. **Autoritate vizibilă public.** Căutarea din 9.12 nu a întors nicio mențiune terță reală. Profil de backlinkuri: necesită Ahrefs/Semrush.
10. **Viteză (25.11, mobil).** Performance 47, LCP 6,7 s, CLS 0,000, TBT 1.383 ms.

---

## Ce fac ei mai bine / ce facem noi mai bine

„Noi” = faptele măsurate azi pe primesupplements.ro: schema Product + Offer + livrare + retur pe 209/209 produse; AggregateRating pe 67/210 (397 de evaluări în total, maximum 53 pe un produs); FAQPage pe 386 de pagini; Article cu autor numit pe 182/182; BreadcrumbList aproape peste tot; Organization cu `sameAs` inclusiv Wikidata; `llms.txt` propriu; 0 linkuri interne rupte; 0 imagini fără alt; colecții cu 300–560 de cuvinte; doar 20 de colecții; niciun articol „top / cele mai bune” care numește produse; articol median 2.050 de cuvinte; 141/182 articole cu surse științifice.

### gymbeam.ro
Ei mai bine:
- Zeci de sub-categorii pe intenție (`/creatina-monohidrat`, `/izolati-proteici`, `/bcaa`, `/eaa`, `/gainere`, `/proteine-pe-baza-de-plante`, pe scop); noi avem 20 de colecții. Rezultat: 20 din 29 de căutări pe pagina 1.
- Recenzii la altă scară: 8.467 pe un produs, față de maximum 53 la noi; în schema au și 10 recenzii individuale.
- Pagina de produs are rezultate de laborator, Certification și VideoObject în schema; categoria are ~1.600 de cuvinte, față de 300–560 la noi.

Noi mai bine:
- Livrare și retur în schema fiecărui produs (la ei nu apar în produsul citit) și FAQPage pe 386 de pagini (la ei doar pe produs).
- Blog scris pentru România, cu autor local pe toate cele 182 de articole; al lor e tradus, cu articolul citit nemodificat din 2024. Viteză egală pe mobil (67), mai bună la noi pe desktop (99 față de 96, 25.11).

### nutriland.ro
Ei mai bine:
- Sub-colecții exact pe căutări (`/collections/izolat-proteic-din-zer`, `/collections/creatina-monohidrata`, `/collections/pre-workout-fara-cofeina`, `/collections/eaa`, `/collections/bcaa`, `/collections/gainer`) – 18 din 29 de căutări.
- Topuri „cea mai bună creatină 2026” cu tabele, preț pe doză, ItemList și FAQPage, plus dicționar de ingrediente care a intrat pe pagina 1 la „proteina whey”.
- Categoria „proteine” are ~3.700 de cuvinte și un calculator legat; autorul are funcție, pagină și profil LinkedIn în schema.

Noi mai bine:
- AggregateRating în HTML brut pe 67 de produse (la ei lipsește) și schema pe colecții mai bogată (la ei doar BreadcrumbList).
- Viteză: 67 față de 42 pe mobil, LCP 3,6 s față de 10,1 s (25.11); catalog curat, fără mii de produse cu stoc 0.

### myprotein.ro
Ei mai bine:
- Arbore complet de categorii (whey, izolat, vegană, creatină monohidrată, BCAA, EAA, pre-workout) plus selector de scop pe dietă.
- Note cu mii de evaluări în ItemList-ul categoriei (ex. 8.322 pe un produs) și `gtin13` pe produs.
- Categoria „proteine” are ~3.900 de cuvinte și FAQ vizibil; au aplicație, abonament, recomandare cu 75 RON.

Noi mai bine:
- Livrare, retur și FAQPage în schema (la ei lipsesc pe produsul citit); pagina lor de produs are doar ~670 de cuvinte și secțiuni rămase în engleză.
- `llms.txt` cu conținut (al lor e gol), magazin fizic și firmă locală cu pagină pentru Sibiu (locul 1 la „magazin suplimente sibiu”).

### gym-stack.ro
Ei mai bine:
- 213 colecții, inclusiv `/collections/proteina-izolata`, `/collections/creatina-monohidrata`, `/collections/bcaa`, `/collections/suplimente-aminoacizi-esentiali`, `/collections/proteina-vegetala`.
- Topuri „cele mai bune proteine / creatină” care numesc produse și apar pe pagina 1 la ambele căutări „cea mai bună…”.
- Program de puncte care plătește recenzia și ridicare din magazin în București (25.11).

Noi mai bine:
- Recenzii reale în schema (397), față de AggregateRating 0/0 la ei; articolele noastre au autor persoană și surse, ale lor sunt semnate „Gym Stack” și datează din 2024.
- Homepage cu Organization + FAQPage (la ei niciun JSON-LD pe homepage, 25.11); viteză 67 față de 45 pe mobil (25.11).

### pronutrition.ro
Ei mai bine:
- 500–1.300 de recenzii pe produs, vizibile și în schema categoriei (OfferCatalog cu AggregateRating pe fiecare produs).
- Categoria „proteine din zer” are ~1.750 de cuvinte, cu H2 formulate ca întrebări; produsul are FAQ cu 10 întrebări.
- Certificări ISO/HACCP pe pagină proprie și sub-categorii `/creatina/creatina-monohidrata.html`, `/proteine/wpi.html`, `/proteine/proteine-vegane.html`.

Noi mai bine:
- Blog: 182 de articole cu Article + autor + surse; la ei articolul citit nu are niciun JSON-LD, autor sau dată.
- Viteză: 67 față de 30 pe mobil, LCP 3,6 s față de 18,7 s (25.11); `llms.txt` propriu (la ei 404); JSON-LD valid (la ei un bloc invalid pe categorie).

### shop.biotechusa.ro
Ei mai bine:
- Recenzii cu ordin de mărime mai mare (11.847 pe un produs, 37.027 pe altul), cu rezumat pe teme și filă de întrebări.
- 259 de colecții, inclusiv pe scop (`/collections/dezvoltare-musculara`, `/collections/slabire`) și pe linie de produs.
- Preț pe kg și „cel mai mic preț din ultimele 30 de zile” afișate pe fiecare card.

Noi mai bine:
- Date structurate: ei nu au JSON-LD pe homepage și pe categorie, nici FAQPage, BreadcrumbList, `gtin`, livrare sau retur pe produs.
- Conținut: ei nu au niciun articol de blog; noi avem 182 și 11 ghiduri. `llms.txt` al lor e șablonul Shopify.

### vilgain.ro
Ei mai bine:
- Pagina de produs: file pentru analize de laborator pe lot, Q&A, FAQPage, Certification, `gtin`, livrare, retur și garanție în schema.
- Hub de recenzii (`/reviews`) și AggregateRating pe Organization; autori cu titlu și pagină proprie.
- Sub-categorii și filtre cu URL propriu (`/izolate-proteice-din-zer`, `/creatina-creapura`, `/eaa`, `/proteine-vegane`, `/proteine/nu-contine/fara-lactoza`).

Noi mai bine:
- `llms.txt` propriu (la ei 404) și FAQPage pe colecții și ghiduri, nu doar pe produs.
- Conținut local, la zi: 182 de articole cu autor român; articolul lor citit e o traducere din 2018, modificată în 2024.

### advancednutrition.ro
Ei mai bine:
- Apar pe pagina 1 cu homepage-ul la „suplimente sportive” și „suplimente nutritive” (locul 2 în ambele liste).
- Sub-categorii exacte: `/eaa-aminoacizi-esentiali`, `/fara-cofeina`, `/whey-izolat`, `/bcaa`, `/glutamina`, plus 40 de pagini de marcă.
- `gtin8` în schema produsului și date complete de firmă în Organization.

Noi mai bine:
- Aproape tot ce ține de calitatea paginii: ei au 0 recenzii pe produsul citit, titlu de produs „creatina nutrend creapure”, meta description de 25 de caractere, categorie cu ~370 de cuvinte, fără FAQPage și fără AggregateRating.
- Blog: 26 de articole la ei, față de 182 la noi; `llms.txt` lipsă la ei.

### geniusnutrition.ro
Ei mai bine:
- Marcă mai cunoscută și sute de recenzii pe produs (373 pe WHEY-X5, 16.11); pagina 1 la „pre workout”, „gainer”, „suplimente sportive”.
- Colecții pe care noi nu le avem: gainer, intra-workout, vegan, hidratare.
- Store locator și magazin în mall; descrieri de produs de 2.000–3.800 de cuvinte (16.11).

Noi mai bine:
- Date structurate: ei nu au Product pe niciun produs (16.11) și doar Organization pe categorie (9.12); categoria lor „Proteine” nu are niciun text.
- Viteză 67 față de 46 pe mobil (25.11); autor numit pe blog; conformitate la mențiunile de sănătate (16.11).

### dynutrition.ro
Ei mai bine:
- 1.451 de recenzii pe Trustpilot și peste 1.100 pe site (25.11).
- Colecție „mass gainer” cu text de ~850 de cuvinte și FAQPage, care e pe pagina 1 la „mass gainer” cu doar 2 produse; colecții pe scop.
- Sunt singurii, alături de GymBeam, care numesc explicit boți AI în robots.txt (OAI-SearchBot, PerplexityBot) și au `gtin` pe produs.

Noi mai bine:
- AggregateRating, livrare și retur în HTML brut pe produs (la ei lipsesc); autor persoană reală (la ei „Marketing DY Nutrition”).
- Blogul nostru e despre suplimente și leagă produsele; al lor e despre exerciții și diete, cu 1 link spre produse în articolul citit. Viteză 67 față de 47 pe mobil (25.11).

---

## Gap de cuvinte-cheie (din Google.ro, 9.12.2026)

Sursă: `serp-google.json`. primesupplements.ro e pe pagina 1 la 4 din 29 de căutări: „magazin suplimente sibiu” (locul 1, `/pages/magazin-suplimente-sibiu`), „crema de orez” (locul 3, `/collections/crema-de-orez`), „gainer” (locul 7, articol de blog), „creatina creapure” (locul 8, articol de blog). La celelalte 25 nu apare. Poziția e ordinea din listă, o singură măsurătoare. Volum pentru toate rândurile: necesită Keyword Planner/Ahrefs.

| Căutare | Cine dintre cei 10 e pe pagina 1 (poziție, URL) | Tip de pagină | Ce pagină a noastră ar trebui să existe sau să fie îmbunătățită |
|---|---|---|---|
| proteina whey | 1 gymbeam.ro/proteine-din-zer-whey; 4 myprotein.ro/c/nutrition/protein/whey-protein/; 6 nutriland.ro/blogs/dictionar/proteina-whey | sub-categorie; sub-categorie; glosar | sub-colecție nouă „proteină din zer (whey)” sub `/collections/pudra-proteica`; intrare de glosar |
| proteine | 2 nutriland.ro/collections/proteine; 3 gymbeam.ro/proteine; 5 shop.biotechusa.ro/collections/proteine; 8 myprotein.ro/c/nutrition/protein/ | categorie ×4 | `/collections/pudra-proteica` – text mai lung (ei au 1.600–3.900 de cuvinte), sub-categorii legate |
| proteina din zer | 2 gymbeam.ro/proteine-din-zer-whey; 4 pronutrition.ro/produse/proteine/proteine-din-zer.html; 5 vilgain.ro/proteine-din-zer; 6 myprotein.ro/.../whey-protein/; 7 gymbeam.ro/blog/zerul-si-proteinele-din-zer-...; 9 gym-stack.ro/collections/proteine-din-zer | sub-categorie ×5; ghid de blog | aceeași sub-colecție „proteină din zer”; ghidul `/pages/ghid-*` despre proteine legat din ea |
| izolat proteic | 1 gymbeam.ro/izolati-proteici; 2 nutriland.ro/collections/izolat-proteic-din-zer; 5 myprotein.ro/.../protein-isolate/; 6 pronutrition.ro/wpi.html | sub-categorie ×3; produs | sub-colecție nouă „izolat proteic” (deja propusă ca M6 în raportul Genius din 16.11) |
| creatina | 4 gymbeam.ro/creatina; 5 shop.biotechusa.ro/collections/creatine (restul: site-uri medicale și farmacii) | categorie ×2 | `/collections/creatina` + ghidul de creatină (`/pages/ghid-*`); pagina 1 e dominată de articole medicale |
| creatina monohidrata | 1 gymbeam.ro/creatina-monohidrat; 4 dynutrition.ro/products/creatina-monohidrat-300g; 5 myprotein.ro/.../creatine-monohydrate/; 6 nutriland.ro/collections/creatina-monohidrata | sub-categorie ×3; produs | sub-colecție nouă „creatină monohidrată” sub `/collections/creatina` |
| pre workout | 1 nutriland.ro/collections/pre-workout-fara-cofeina; 2 geniusnutrition.ro/collections/pre-workout; 3 gymbeam.ro/stimulenti-pentru-pre-antrenament; 6 dynutrition.ro/collections/preworkout; 7 myprotein.ro/.../pre-workout/; 8 gym-stack.ro/collections/pre-workout-produse | sub-categorie; categorie ×5 | `/collections/suplimente-pre-workout` – îmbunătățit |
| vitamine si minerale | niciunul din cei 10 (farmacii: Dav, Secom, Dr. Max, Catena, Ropharma) | categorie de farmacie | `/collections/vitamine-si-minerale`; concurența aici sunt farmaciile, nu magazinele de sport |
| aminoacizi | 2 shop.biotechusa.ro/collections/aminoacizi; 8 nutriland.ro/collections/aminoacizi | categorie ×2 | `/collections/aminoacizi` – îmbunătățit |
| bcaa | 2 gymbeam.ro/bcaa; 4 shop.biotechusa.ro/products/bcaa-zero-amino-acid-700-g; 6 nutriland.ro/collections/bcaa; 7 gym-stack.ro/blogs/news/bcaa-ce-este-... | sub-categorie ×2; produs; ghid de blog | sub-colecție nouă „BCAA” sub `/collections/aminoacizi` + articol de blog |
| suplimente sportive | 1 gymbeam.ro/; 2 advancednutrition.ro/; 3 gym-stack.ro/; 4 geniusnutrition.ro/; 9 nutriland.ro/ | homepage ×5 | homepage |
| suplimente nutritive | 1 gymbeam.ro/; 2 advancednutrition.ro/; 4 nutriland.ro/; 5 gym-stack.ro/; 7 pronutrition.ro/ | homepage ×5 | homepage |
| haine fitness | 4 gymbeam.ro/imbracaminte-pentru-fitness; 8 myprotein.ro/c/clothing/ (restul: Oysho, 4F, Intersport, Decathlon, Zalando) | categorie ×2 | `/collections/echipament-sala` |
| haine sala barbati | 7 myprotein.ro/c/clothing/ (restul: 4F, Sports Direct, H&M, Under Armour, Decathlon) | categorie | `/collections/haine-mnx` sau sub-colecție „bărbați” în `/collections/echipament-sala` |
| batoane proteice | 2 pronutrition.ro/produse/batoane-proteice-si-gustari.html; 3 gymbeam.ro/batoane-proteice; 7 vilgain.ro/cum-sa-alegeti-cel-mai-bun-baton-proteic | categorie ×2; articol „cel mai bun” | `/collections/batoane-proteice` + articol „cum alegi / cele mai bune batoane proteice” |
| arzatoare de grasimi | 1 nutriland.ro/collections/termogenice; 2 gymbeam.ro/arzator-de-grasime; 6 vilgain.ro/arzatoare-de-grasimi; 8 gymbeam.ro/arzator-de-grasime/gymbeam | sub-categorie; categorie ×2; filtru de marcă | `/collections/arzator-de-grasimi` – îmbunătățit, cu respectarea regulii despre mențiuni de sănătate |
| glutamina | niciunul din cei 10 (Farmacia Tei, Catena, Springfarma, Secom, Wikipedia) | articole de ingredient | articol de blog / ghid despre glutamină; sub-colecție doar dacă avem produse |
| aminoacizi esentiali eaa | 2 advancednutrition.ro/eaa-aminoacizi-esentiali; 3 nutriland.ro/collections/eaa; 7 shop.biotechusa.ro/products/eaa-capsula-200; 8 gymbeam.ro/blog/aminoacizii-esentiali-eaa-... | sub-categorie ×2; produs; ghid de blog | sub-colecție nouă „EAA” sub `/collections/aminoacizi` |
| magneziu bisglicinat | niciunul din cei 10 (Alevia, Farmacia Tei, Help Net, Secom, Dr. Max) | produs și articole de farmacie | produs + articol în `/collections/vitamine-si-minerale` / blog |
| pre workout fara cofeina | 2 pronutrition.ro/quantum-leap.html; 3 advancednutrition.ro/fara-cofeina; 4 nutriland.ro/blogs/news/care-sunt-cele-mai-recomandate-suplimente-pre-workout-fara-cofeina-...; 6 vilgain.ro/vilgain-pre-workout-fara-stimulente-3-0; 7 myprotein.ro/p/.../myprotein-caffeine-free-pre-workout/ | produs ×3; sub-categorie; top | sub-colecție sau articol „pre-workout fără cofeină” legat din `/collections/suplimente-pre-workout` (dacă avem un astfel de produs: neverificat) |
| cea mai buna proteina whey | 2 nutriland.ro/blogs/news/cele-mai-recomandate-proteine-whey-...; 3 gymbeam.ro/proteine-din-zer-whey; 6 gymbeam.ro/blog/cum-sa-alegeti-o-proteina-comparatie-...; 7 gym-stack.ro/blogs/news/cele-mai-bune-proteine | top ×2; sub-categorie; ghid comparativ | articol nou de tip top care numește produse (blog) – tip de pagină pe care nu îl avem |
| cea mai buna creatina | 6 gymbeam.ro/blog/cum-sa-alegeti-cea-mai-buna-creatina/; 7 gym-stack.ro/blogs/news/cea-mai-buna-creatina-monohidrata; 9 nutriland.ro/blogs/news/cea-mai-buna-creatina | ghid; top ×2 | articol nou de tip top (deja planificat în `STRATEGIE.md` D5, 25.11) |
| proteina vegana | 1 myprotein.ro/.../vegan-protein/; 6 gymbeam.ro/proteine-pe-baza-de-plante; 9 nutriland.ro/collections/proteina-vegetala | sub-categorie ×3 | sub-colecție „proteină vegană” doar dacă avem produse (neverificat); altfel articol de blog |
| omega 3 | niciunul din cei 10 (Catena, Farmacia Tei, Secom, Alevia, Dr. Max, Bioclinica) | articole medicale și produse de farmacie | produs + articol; concurență de farmacii |
| mass gainer | 2 dynutrition.ro/collections/mass-gainer; 3 nutriland.ro/collections/gainer; 4 gymbeam.ro/gainere; 5 pronutrition.ro/pro-mass.html; 6 myprotein.ro/p/.../origin-mass-gainer/ | sub-categorie ×3; produs ×2 | sub-colecție nouă „gainer” (M6 în raportul Genius din 16.11); la „gainer” suntem deja pe pagina 1 cu un articol |

**Ce arată tabelul, pe tipuri:**
- La 18 din 25 de căutări pierdute, cel puțin unul dintre cei 10 e pe pagina 1 cu o **categorie sau sub-categorie** (numărat din `concurenti-amprenta.json`).
- 6 sub-categorii lipsă apar direct: proteină din zer, izolat, creatină monohidrată, BCAA, EAA, gainer (plus vegană și pre-workout fără cofeină, dacă avem produse).
- Cele 2 căutări „cea mai bună…” sunt câștigate de topuri și ghiduri comparative – tip pe care nu îl avem.
- 2 căutări („suplimente sportive”, „suplimente nutritive”) sunt câștigate doar de homepage-uri.
- 4 căutări (vitamine și minerale, glutamina, magneziu bisglicinat, omega 3) sunt dominate de farmacii și site-uri medicale; niciunul din cei 10 nu e acolo.

## Tipuri de pagini pe care nu le avem

| Tip de pagină | Cine îl are (URL, data) | Observație |
|---|---|---|
| Sub-categorii pe tip de produs (izolat, creatină monohidrată, BCAA, EAA, gainer, vegană, whey) | gymbeam, nutriland, myprotein, gym-stack, pronutrition, vilgain, advancednutrition (URL-urile exacte în fișele de mai sus, 9.12) | cel mai mare gap măsurat: categorii și sub-categorii la 18 din 25 de căutări pierdute |
| Categorii pe scop (masă musculară, slăbire) | gymbeam `/pentru-cresterea-muschilor`, `/pentru-slabire`; myprotein `/c/goal-selector/...`; biotech `/collections/dezvoltare-musculara`; dy `/collections/masa-musculara`; gym-stack `/collections/suplimente-masa-musculara` (9.12) | la noi „slăbire” trebuie formulată în limita mențiunilor autorizate |
| Topuri „cele mai bune / cea mai bună” care numesc produse | nutriland `/blogs/news/cea-mai-buna-creatina`; gym-stack `/blogs/news/cele-mai-bune-proteine`; vilgain `/cele-mai-bune-proteine-pe-care-le-poti-cumpara-de-la-noi-in-2026` (9.12) | Nutriland adaugă ItemList + FAQPage + tabele cu preț pe doză |
| Glosar / dicționar de ingrediente | nutriland `/blogs/dictionar/proteina-whey` (9.12) | pe pagina 1 la „proteina whey” |
| Calculatoare | nutriland `/pages/calculator-de-calorii` (9.12); gymbeam, rubrica „Calculator Fitness” (25.11) | deja în `STRATEGIE.md` D5 |
| Selector de scop / quiz | myprotein `/c/goal-selector/` (9.12) | |
| Pagini de marcă | advancednutrition `/marci/...` (40); nutriland `/collections/branduri`; vilgain `/brands` (9.12) | relevanță mică pentru noi: vindem mai ales marcă proprie |
| Hub de recenzii | vilgain `/reviews` (9.12) | |
| Q&A pe pagina de produs | vilgain (fila „Întrebări”); biotech (fila „Întrebări” în widgetul de recenzii) (9.12) | diferit de FAQ: întrebările vin de la clienți |
| Analize de laborator pe produs | vilgain (fila „Analize de laborator”); gymbeam („Rezultatele testelor de laborator”) (9.12) | deja în `STRATEGIE.md` D1 |
| Pagină de certificări / calitate | pronutrition `/certificare-si-siguranta`; dy `/pages/calitate`; myprotein `/c/about-us/quality/` (9.12) | |
| Abonament (livrare recurentă) | myprotein `/c/all-offers/subscribe-and-gain-ro/` (9.12); dy (Appstle, 25.11); genius (Seal, 16.11) | |
| Constructor de pachete / pachete | myprotein `/c/nutrition/bundles/`; vilgain `/pachete`; biotech `/collections/pachet` (9.12) | noi avem pachete în Reduceri; constructor interactiv: negăsit la niciunul |
| Store locator | genius (16.11) | noi avem `/pages/magazin-suplimente-sibiu`, locul 1 la căutarea locală |
| Pagini de comparație produs-vs-produs | negăsit ca tip separat la niciunul; gymbeam are un articol comparativ (`/blog/cum-sa-alegeti-o-proteina-comparatie-...`), advancednutrition are funcția „Produse comparate” (9.12) | |
| Pagină de autori / redacție | nutriland `/blogs/authors`; vilgain (`/u/...`, „Redacția”) (9.12) | noi avem autor numit pe toate articolele |
| Aplicație mobilă, recomandă un prieten | gymbeam, myprotein (aplicație); myprotein `/c/myreferrals/`; vilgain `/referral` (9.12) | în afara SEO, notat pentru completitudine |
