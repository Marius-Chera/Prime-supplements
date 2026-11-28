// Retuș picolinat-crom-cand-se-ia-doza (29.11.2026): deja 100/100; poziția 4,5, 909 afișări, 14 clicuri.
// Căutări: „cand se ia cromul dimineata sau seara” (17, 1,5, 1 clic), „picolinat de crom” (26, 8,0), „cand se ia cromul” (21, 3,6),
// „cum se ia cromul” (7, 9,3), „câte capsule se ia pe zi” (5, 10,8).
// Schimbări: titlu, titlu SEO, meta și primul paragraf (dimineața sau seara în primele cuvinte); FAQ nouă „Cât timp se ia”.
// Fără H2 nou: „cum se ia” și „câte capsule” au deja secțiuni. Mențiunile cromului rămân exact cum erau (nu scriem una nouă).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'picolinat-crom-cand-se-ia-doza';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Picolinatul de crom se ia, conform etichetei Prime, câte o capsulă pe zi, de preferat în timpul mesei, fără să depășești această doză.</strong> O capsulă conține 1,6 mg de picolinat de crom, adică 200 µg de crom. Eticheta nu fixează o oră din zi, deci alegi masa la care îți este cel mai ușor să-l iei zilnic.</p>',
  '<p><strong>Picolinatul de crom se ia dimineața sau seara, la oricare masă: eticheta produsului cere o capsulă pe zi, de preferat în timpul mesei, fără o oră anume.</strong> O capsulă conține 1,6 mg de picolinat de crom, adică 200 µg de crom. Alegi masa la care îți este cel mai ușor să-l iei zilnic și nu depășești o capsulă pe zi.</p>');

rep('<h3>Pot lua picolinat de crom dacă urmez un tratament?</h3>', `<h3>Cât timp se ia picolinatul de crom?</h3>
<p>Eticheta nu stabilește o durată a utilizării. Iei o capsulă pe zi, iar flaconul de 80 de capsule ține 80 de zile; cât continui hotărăști cu medicul sau cu specialistul în nutriție, în funcție de dieta ta.</p>
<h3>Pot lua picolinat de crom dacă urmez un tratament?</h3>`);

const META = {
  handle, id: bk.id,
  title: 'Picolinat de crom: când se ia, dimineața sau seara, și ce doză',
  seoTitle: 'Picolinat de crom: când se ia, dimineața sau seara?',
  seoDesc: 'Când se ia cromul, dimineața sau seara? Picolinatul de crom se ia o capsulă pe zi (200 µg de crom), la masă, fără oră fixă. Vezi doza și cum îl iei.',
  keyword: 'picolinat de crom', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
