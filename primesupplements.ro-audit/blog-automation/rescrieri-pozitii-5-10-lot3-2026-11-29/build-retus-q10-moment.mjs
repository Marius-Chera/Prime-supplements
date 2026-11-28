// Retuș cand-se-ia-coenzima-q10-dimineata-masa-grasimi (29.11.2026): deja 100/100; poziția 7,0, 508 afișări, 4 clicuri.
// Căutări: „cand se ia coenzima q10 dimineata sau seara” (42, 7,0), „cand se ia coenzima q10” (5, 4,0).
// Schimbări: titlu, titlu SEO, meta și primul paragraf pe forma căutării principale; FAQ nouă „seara, înainte de culcare”.
// Fără H2 nou: „dimineața sau seara” are deja secțiunea ei. Q10 nu are mențiune UE.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'cand-se-ia-coenzima-q10-dimineata-masa-grasimi';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Când se ia coenzima Q10: conform etichetei Prime Health, se ia câte o capsulă de 200 mg pe zi, după masă, cu un pahar de apă.</strong> Eticheta nu precizează ora din zi, deci poți alege dimineața sau seara, atât timp cât capsula vine după o masă. Nu depăși doza recomandată pentru consumul zilnic.</p>',
  '<p><strong>Când se ia coenzima Q10: dimineața sau seara, cum îți este comod, pentru că eticheta Prime Health nu fixează ora, ci masa.</strong> Iei o capsulă de 200 mg pe zi, după masă, cu un pahar de apă; fiind liposolubilă, o masă cu puține grăsimi este momentul practic. Nu depăși doza recomandată pentru consumul zilnic.</p>');

rep('<h3>Câte capsule de coenzima Q10 iei pe zi?</h3>', `<h3>Pot lua coenzima Q10 seara, înainte de culcare?</h3>
<p>Da, dacă o iei după cină, cu un pahar de apă: eticheta nu are o restricție de oră. Nu o lua însă singură, fără masă, pentru că eticheta cere „după masă”.</p>
<h3>Câte capsule de coenzima Q10 iei pe zi?</h3>`);

const META = {
  handle, id: bk.id,
  title: 'Când se ia coenzima Q10: dimineața sau seara, după masă',
  seoTitle: 'Când se ia coenzima Q10: dimineața sau seara?',
  seoDesc: 'Când se ia coenzima Q10, dimineața sau seara? Eticheta nu fixează ora: o capsulă de 200 mg pe zi, după masă, cu apă. Vezi cum alegi masa potrivită ție.',
  keyword: 'când se ia coenzima Q10', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
