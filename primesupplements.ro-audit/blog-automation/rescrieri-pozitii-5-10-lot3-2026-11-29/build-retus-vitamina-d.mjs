// Retuș cata-vitamina-d-zi-doze-analize-greseli (29.11.2026): deja 100/100 (metafield); poziția 5,8, 896 afișări, 17 clicuri.
// Căutări: „ce doza de vitamina d se ia pe zi” (3, 6,3, 1 clic), „dozare vitamina d” (9), „cata vitamina d se ia pe zi” (7, 14,4), „doza recomandata de vitamina d” (5).
// Schimbări: titlu, titlu SEO, meta și primul paragraf (bold, răspuns direct cu reperele EFSA deja din articol).
// Fără H2 nou și fără întrebare nouă (FAQ are deja 6 întrebări, maximul din brief). Linkul spre cand-se-ia-vitamina-d3-k2 (28.11) rămâne.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'cata-vitamina-d-zi-doze-analize-greseli';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot3-2026-11-29/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Doza de vitamina D pe zi nu e o cifră unică pentru toată lumea: depinde de cât aduce alimentația, de cât timp stai la soare, de vârstă și de analize.</strong> Ca reper oficial, EFSA indică un aport adecvat de 15 µg (600 UI) pe zi pentru adulți și un maxim tolerabil de 100 µg (4000 UI) pe zi. Pentru un supliment, singura doză care contează este cea de pe etichetă.</p>',
  '<p><strong>Câtă vitamina D se ia pe zi: pentru adulți, reperul oficial EFSA este un aport adecvat de 15 µg (600 UI) pe zi, iar nivelul maxim tolerabil este 100 µg (4000 UI) pe zi, din toate sursele.</strong> Doza potrivită ție depinde de cât aduce alimentația, de cât timp stai la soare, de vârstă și de analize. Pentru un supliment, singura doză care contează este cea de pe etichetă: la Prime D3 + K2, o capsulă o dată la 2 zile.</p>');

if (!html.includes('href="/blogs/news/cand-se-ia-vitamina-d3-k2"')) throw new Error('lipsește linkul spre cand-se-ia-vitamina-d3-k2');

const META = {
  handle, id: bk.id,
  title: 'Câtă vitamina D se ia pe zi: doza recomandată și analize',
  seoTitle: 'Câtă vitamina D pe zi? Doza recomandată în µg și UI',
  seoDesc: 'Câtă vitamina D se ia pe zi? Reperul EFSA pentru adulți: 15 µg (600 UI), maximum 100 µg (4000 UI). Vezi cum citești eticheta și când faci analiza.',
  keyword: 'câtă vitamina D se ia pe zi', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
