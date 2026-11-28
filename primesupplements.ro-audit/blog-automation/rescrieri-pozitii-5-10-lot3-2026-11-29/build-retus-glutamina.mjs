// Retuș cand-se-ia-glutamina (29.11.2026): poziția 6,3, 455 afișări, 4 clicuri; fără metafield de scor (corpul vechi: 90 SEO / 70 AI).
// Căutări: „cand se ia glutamina” (53, 16,3), „l glutamina pt stomac” (17, 11,5).
// Glutamina NU are mențiune UE: H2-ul nou despre stomac spune asta deschis + ce scrie o recenzie PubMed (Achamrah 2017, rezumat citit cu efetch).
// Schimbări: titlu SEO, meta, primul paragraf (începe cu „Când se ia glutamina”), link PubMed în punctul din „Pe scurt” care pomenea recenzia din 2008
// (scorul îl număra ca studiu fără link), H2 nou „Glutamina pentru stomac: ce se știe” (+ cuprins), o întrebare nouă, a treia sursă PubMed. Titlul H1 rămâne.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'cand-se-ia-glutamina';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('o recenzie din 2008 rezumă ce s-a studiat.</li>',
  'o <a href="https://pubmed.ncbi.nlm.nih.gov/18806122/" rel="noopener">recenzie din 2008</a> rezumă ce s-a studiat.</li>');

rep('<p><strong>Glutamina se poate lua dimineața, seara sau după antrenament: eticheta Recovery Glutamin nu fixează o oră, ci o singură porție pe zi.</strong>',
  '<p><strong>Când se ia glutamina: dimineața, seara sau după antrenament, oricând îți este comod, pentru că eticheta Recovery Glutamin nu fixează o oră, ci o singură porție pe zi.</strong>');

rep('  <li><a href="#ce-spun-studiile">Ce au studiat cercetătorii despre glutamină</a></li>\n',
  '  <li><a href="#ce-spun-studiile">Ce au studiat cercetătorii despre glutamină</a></li>\n  <li><a href="#stomac">Glutamina pentru stomac: ce se știe</a></li>\n');

rep('<h2 id="cui-nu">', `<h2 id="stomac">Glutamina pentru stomac: ce se știe</h2>
<p>Mulți întreabă dacă L-glutamina se ia „pentru stomac”. Răspunsul cinstit: <strong>în UE nu există nicio mențiune de sănătate autorizată pentru glutamină</strong>, nici pentru stomac, nici pentru intestin, deci Recovery Glutamin nu se folosește în acest scop.</p>
<p>Ce au studiat cercetătorii: o recenzie din 2017 descrie glutamina ca nutrient important pentru bariera intestinală, dar notează că datele promițătoare vin mai ales din modele experimentale și că sunt necesare studii suplimentare înainte de folosirea ei în practica clinică (<a href="https://pubmed.ncbi.nlm.nih.gov/27749689/" rel="noopener">Achamrah și colab., 2017</a>).</p>
<p>Dacă ai arsuri, dureri de stomac sau alte probleme digestive, mergi la medic: el află cauza și stabilește ce ai de făcut. Glutamina nu înlocuiește un consult.</p>

<h2 id="cui-nu">`);

rep('<h3>Câtă glutamină pe zi scrie pe etichetă?</h3>', `<h3>Se ia glutamina pe stomacul gol?</h3>
<p>Eticheta Recovery Glutamin nu spune dacă se ia pe stomacul gol sau la masă; cere doar o porție pe zi, o măsură în 200 ml de apă. Alege momentul pe care îl poți respecta zilnic, iar dacă ai o problemă digestivă, întreabă întâi medicul.</p>
<h3>Câtă glutamină pe zi scrie pe etichetă?</h3>`);

rep('  <li style="margin-bottom: 8px;">Regulamentul (UE) nr. 432/2012', `  <li style="margin-bottom: 8px;">Achamrah N, Déchelotte P, Coëffier M. Glutamine and the regulation of intestinal permeability: from bench to bedside. Curr Opin Clin Nutr Metab Care. 2017;20(1):86-91. <a href="https://pubmed.ncbi.nlm.nih.gov/27749689/" rel="noopener">PubMed 27749689</a> · <a href="https://doi.org/10.1097/MCO.0000000000000339" rel="noopener">doi:10.1097/MCO.0000000000000339</a>
</li>
  <li style="margin-bottom: 8px;">Regulamentul (UE) nr. 432/2012`);

const META = {
  handle, id: bk.id,
  title: bk.title,
  seoTitle: 'Când se ia glutamina? Ora, doza pe zi și stomacul',
  seoDesc: 'Când se ia glutamina: dimineața, seara sau după sală? Eticheta cere o porție pe zi, 4 g în 200 ml de apă. Plus ce se știe despre glutamină și stomac.',
  keyword: 'când se ia glutamina', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
