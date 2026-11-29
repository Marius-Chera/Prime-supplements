// 10 produse rescrise complet (29.11.2026). Doar date din descrierile vechi și din variante.
const MNX_DISTRIB = 'Prime Supplements este distribuitorul oficial MNX în România, așa că primești produsul original, cu etichetele MNX.';
const tee = (cul, culDet) => ({
  type: 'Tricouri',
  paras: [
    `<p><strong>Tricoul oversized Prime</strong> în nuanța ${cul} este un tricou de sală pentru bărbați, din bumbac moale, croit larg, cu umerii căzuți (drop shoulder) și mâneci lejere. Croiala supradimensionată nu stă lipită de corp, așa că lasă libertate de mișcare la exercițiile de împins și de tras și pune în evidență umerii și spatele.</p>`,
    `<p>Pe piept are logoul Prime, discret, iar culoarea ${culDet} îl face ușor de purtat și în afara sălii, cu blugi sau cu pantaloni de trening. Bumbacul lasă pielea să respire în timpul seriilor lungi, iar tricoul își păstrează forma dacă respecți instrucțiunile de îngrijire.</p>`,
    `<p>Tricoul se face în mărimi duble: S/M, L/XL, XXL/3XL și 4XL/5XL. Fiind croit oversized, dacă vrei un tricou mai aproape de corp, alege mărimea ta obișnuită sau una mai mică. Se asortează cu <a href="/products/pantaloni-scurti-waffle-barbati-hammer-3-0-prime-negri">pantalonii scurți waffle Prime Hammer 3.0</a>, iar alte modele găsești în colecția <a href="/collections/echipament-sala">haine de sală</a>.</p>`],
  ben: ['Croială oversized, cu umeri căzuți și mâneci lejere, pentru libertate de mișcare la antrenament.', 'Bumbac moale, care lasă pielea să respire.', `Culoare ${cul}, cu logo Prime discret pe piept.`, 'Merge la sală și în ținutele de zi cu zi.', 'Mărimi duble, de la S/M la 4XL/5XL.'],
  material: 'Bumbac.',
  det: { 'Material': 'bumbac', 'Croială': 'oversized, umeri căzuți (drop shoulder), mâneci lejere', 'Culoare': cul + ', logo Prime pe piept', 'Mărimi': 'S/M, L/XL, XXL/3XL, 4XL/5XL', 'Îngrijire': 'spălare la 30 °C, pe dos, fără călcat direct peste imprimeu', 'Brand': 'Prime Supplements' },
});
export const R = {
  'tricou-sala-oversized-barbați-prime-turcoaz-intense': { title: 'Tricou oversized bărbați Prime – turcoaz', seoT: 'Tricou oversized bărbați Prime turcoaz | Prime Supplements', seoD: 'Tricou de sală oversized Prime turcoaz pentru bărbați, din bumbac, cu umeri căzuți și logo pe piept. Mărimi de la S/M la 4XL/5XL. Comandă online.', ...tee('turcoaz', 'turcoaz intens') },
  'tricou-sala-oversized-barbați-prime-galben-pastel': { title: 'Tricou oversized bărbați Prime – galben pastel', seoT: 'Tricou oversized Prime galben pastel | Prime Supplements', seoD: 'Tricou de sală oversized Prime galben pastel pentru bărbați, din bumbac moale, croit larg, cu logo pe piept. Mărimi S/M – 4XL/5XL. Comandă online.', ...tee('galben pastel', 'galben pastel, deschisă și luminoasă,') },
  'tricou-gym-supradimensionat-lejer-roz-pastel-prime': { title: 'Tricou oversized bărbați Prime – roz pastel', seoT: 'Tricou oversized Prime roz pastel | Prime Supplements', seoD: 'Tricou de sală oversized Prime roz pastel pentru bărbați: bumbac moale, umeri căzuți, logo discret pe piept. Mărimi de la S/M la 4XL/5XL. Comandă online.', ...tee('roz pastel', 'roz pastel') },
  'tricou-gym-supradimensionat-lejer-burgundy-prime': { title: 'Tricou oversized bărbați Prime – burgundy', seoT: 'Tricou oversized bărbați Prime burgundy | Prime Supplements', seoD: 'Tricou de sală oversized Prime burgundy (bordo) pentru bărbați, din bumbac, croit larg, cu logo pe piept. Mărimi de la S/M la 4XL/5XL. Comandă online.', ...tee('burgundy', 'burgundy (bordo), sobră și elegantă,') },
};
const ham3 = (cul, art) => ({
  type: 'Pantaloni', vendor: 'MNX',
  paras: [
    `<p><strong>Pantalonii reiați MNX Hammer 3.0 Light</strong> în varianta ${cul} sunt pantaloni lungi pentru sală și pentru drumul spre antrenament, dintr-un material moale, reiat, cu striații, din 50% bumbac și 50% poliester. Varianta Light e mai subțire, potrivită pentru încălzire, cardio și zilele în care nu e nevoie de un trening gros.</p>`,
    `<p>Talia elastică are un șnur interior cu care ajustezi pantalonii pe corp, iar buzunarele laterale țin la îndemână telefonul sau cheile. Pe picior au logoul MNX din cauciuc, în relief (3D), semnul distinctiv al seriei Hammer.</p>`,
    `<p>Modelul se face în mărimile S, M, L, XL, 2XL și 3XL; pe pagină vezi ce mărimi sunt acum în stoc. Pentru orientare, modelul din fotografiile de studio are 178 cm și 84 kg și poartă mărimea M. Se asortează cu ${art} și cu pantalonii scurți Hammer 3.0 din colecția <a href="/collections/haine-mnx">haine MNX</a>. ${MNX_DISTRIB}</p>`],
  ben: ['Material moale, reiat, cu striații, din 50% bumbac și 50% poliester.', 'Varianta Light, mai subțire, pentru încălzire, cardio și zilele mai calde.', 'Talie elastică cu șnur interior de ajustare și buzunare laterale.', 'Logo MNX din cauciuc, în relief (3D), pe picior.', 'Mărimi de la S la 3XL.'],
  material: '50% bumbac, 50% poliester.',
  det: { 'Material': '50% bumbac, 50% poliester, reiat', 'Detalii': 'talie elastică cu șnur interior, buzunare laterale, logo MNX 3D din cauciuc', 'Culoare': cul === 'albă' ? 'alb' : 'negru', 'Mărimi': 'S, M, L, XL, 2XL, 3XL', 'Model': '178 cm, 84 kg, poartă mărimea M', 'Îngrijire': 'spălare la 30 °C, fără înălbitor, fără uscător', 'Brand': 'MNX' },
});
R['mnx-ribbed-pants-hammer-3-0-light-white'] = { title: 'Pantaloni reiați MNX Hammer 3.0 Light – albi', seoT: 'Pantaloni reiați MNX Hammer 3.0 Light albi | Prime Supplements', seoD: 'Pantaloni lungi reiați MNX Hammer 3.0 Light albi, 50% bumbac și 50% poliester, talie cu șnur, buzunare laterale și logo 3D. Mărimi S–3XL. Comandă online.', ...ham3('albă', 'un tricou negru sau alb') };
R['mnx-ribbed-pants-hammer-3-0-light-black'] = { title: 'Pantaloni reiați MNX Hammer 3.0 Light – negri', seoT: 'Pantaloni reiați MNX Hammer 3.0 Light negri | Prime Supplements', seoD: 'Pantaloni lungi reiați MNX Hammer 3.0 Light negri, din bumbac și poliester, cu talie elastică, buzunare laterale și logo MNX 3D. Mărimi S–3XL. Comandă online.', ...ham3('neagră', 'orice tricou de sală') };
const ham2 = (cul) => ({
  type: 'Pantaloni', vendor: 'MNX',
  paras: [
    `<p><strong>Pantalonii reiați MNX Hammer 2.0</strong> în varianta ${cul} sunt pantaloni lungi de sală cu croială oversized, din material moale, reiat, cu striații, în amestec de 65% bumbac și 35% poliester. Cântăresc aproximativ 550 de grame, așa că sunt mai groși decât varianta Light și țin de cald la încălzire și pe drumul spre sală.</p>`,
    `<p>Au detalii din plasă (mesh), buzunare laterale cu fermoar, în care lucrurile mici rămân la locul lor, un imprimeu din cauciuc în relief (embossed) și un ecuson textil Hammer 2.0. Croiala largă lasă libertate de mișcare la exercițiile pentru picioare și dă un aspect relaxat, de streetwear.</p>`,
    `<p>Modelul se face în mărimile S, M, L, XL, 2XL și 3XL; pe pagină vezi ce mărimi sunt acum în stoc. Fiind croiți oversized, dacă vrei un pantalon mai aproape de corp, alege mărimea ta obișnuită. Alte piese din seria Hammer găsești în colecția <a href="/collections/haine-mnx">haine MNX</a>. ${MNX_DISTRIB}</p>`],
  ben: ['Material moale, reiat, cu striații, din 65% bumbac și 35% poliester.', 'Croială oversized, cu greutate de aproximativ 550 de grame.', 'Buzunare laterale cu fermoar și detalii din plasă (mesh).', 'Imprimeu din cauciuc în relief și ecuson textil Hammer 2.0.', 'Mărimi de la S la 3XL.'],
  material: '65% bumbac, 35% poliester.',
  det: { 'Material': '65% bumbac, 35% poliester, reiat', 'Croială': 'oversized', 'Detalii': 'detalii mesh, buzunare laterale cu fermoar, imprimeu embossed, ecuson Hammer 2.0', 'Culoare': cul === 'albă' ? 'alb' : 'negru', 'Mărimi': 'S, M, L, XL, 2XL, 3XL', 'Greutate': 'aprox. 550 g', 'Îngrijire': 'spălare la 30 °C, fără înălbitor, fără uscător', 'Brand': 'MNX' },
});
R['mnx-ribbed-pants-hammer-2-0-white'] = { title: 'Pantaloni reiați MNX Hammer 2.0 – albi', seoT: 'Pantaloni reiați MNX Hammer 2.0 albi | Prime Supplements', seoD: 'Pantaloni lungi reiați MNX Hammer 2.0 albi, croială oversized, 65% bumbac, buzunare cu fermoar și imprimeu în relief. Aprox. 550 g, mărimi S–3XL.', ...ham2('albă') };
R['mnx-ribbed-pants-hammer-2-0-black'] = { title: 'Pantaloni reiați MNX Hammer 2.0 – negri', seoT: 'Pantaloni reiați MNX Hammer 2.0 negri | Prime Supplements', seoD: 'Pantaloni lungi reiați MNX Hammer 2.0 negri, oversized, din 65% bumbac și 35% poliester, cu buzunare cu fermoar și detalii mesh. Mărimi S–3XL. Comandă online.', ...ham2('neagră') };
const hoodie = (cul, cul2) => ({
  type: 'Hanorace', vendor: 'MNX',
  paras: [
    `<p><strong>Hanoracul MNX Original</strong> în varianta ${cul} este un hanorac clasic cu glugă, din bumbac moale, în amestec de 80% bumbac și 20% poliester. Îl porți la încălzirea dinaintea antrenamentului, pe drumul spre sală sau în timpul liber, iar croiala clasică merge cu pantaloni de trening sau cu blugi.</p>`,
    `<p>Gluga are șnur de ajustare, ca să o poți strânge după nevoie, iar buzunarele laterale îți țin mâinile la cald. Pe mâneca stângă are logoul MNX brodat, un detaliu discret care păstrează designul simplu.</p>`,
    `<p>Materialul se strânge cu aproximativ 5% la spălare, așa că, dacă ești între două mărimi, alege-o pe cea mai mare. Modelul se face în mărimile S, M, L, XL, 2XL și 3XL; pe pagină vezi ce mărimi sunt acum în stoc. Alte hanorace și pantaloni găsești în colecția <a href="/collections/haine-mnx">haine MNX</a>. ${MNX_DISTRIB}</p>`],
  ben: ['Bumbac moale, în amestec de 80% bumbac și 20% poliester.', 'Glugă cu șnur de ajustare și buzunare laterale.', 'Logo MNX brodat pe mâneca stângă.', 'Croială clasică, pentru sală și pentru purtat zilnic.', 'Mărimi de la S la 3XL.'],
  material: '80% bumbac, 20% poliester (contracție la spălare: 5%).',
  det: { 'Material': '80% bumbac, 20% poliester (contracție la spălare: 5%)', 'Detalii': 'glugă cu șnur, buzunare laterale, logo MNX brodat pe mâneca stângă', 'Croială': 'clasică', 'Culoare': cul2, 'Mărimi': 'S, M, L, XL, 2XL, 3XL', 'Îngrijire': 'spălare la 30 °C, fără înălbitor, fără uscător', 'Brand': 'MNX' },
});
R['mnx-hoodie-original-red'] = { title: 'Hanorac MNX Original cu glugă – roșu', seoT: 'Hanorac MNX Original roșu cu glugă | Prime Supplements', seoD: 'Hanorac MNX Original roșu cu glugă și șnur, buzunare laterale și logo brodat pe mânecă. 80% bumbac, 20% poliester. Pentru sală și zi de zi. Comandă online.', ...hoodie('roșie', 'roșu') };
R['mnx-hoodie-original-black'] = { title: 'Hanorac MNX Original cu glugă – negru', seoT: 'Hanorac MNX Original negru cu glugă | Prime Supplements', seoD: 'Hanorac MNX Original negru cu glugă reglabilă, buzunare laterale și logo MNX brodat pe mânecă, din 80% bumbac. Mărimi S–3XL. Comandă online.', ...hoodie('neagră', 'negru') };
