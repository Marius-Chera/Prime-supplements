// Retuș cand-se-ia-creatina-inainte-sau-dupa-antrenament (28.11.2026): deja 100/100; poziția 6,8, 1.406 afișări, doar 4 clicuri.
// Căutări: „cand se ia creatina dimineata sau seara” (12, 3,3, 2 clicuri), „cand se ia creatina inainte sau dupa antrenament” (42, 12,0),
// „creatina inainte sau dupa antrenament” (39, 8,6), „creatina seara” (5, 9,0).
// Doar momentul: pentru doză, link spre /blogs/news/cum-se-ia-creatina (exista deja; H2-ul nou îl mai pune o dată, fără conținut nou despre doză).
// Schimbări: titlu SEO, meta, primul paragraf (bold) și H2 nou „Creatina dimineața sau seara”. Titlul H1 rămâne (începe deja cu căutarea).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const handle = 'cand-se-ia-creatina-inainte-sau-dupa-antrenament';
const bk = JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-lot2-2026-11-28/${handle}.json`), 'utf8'));
let html = bk.body;
const rep = (old, nou) => { if (html.split(old).length !== 2) throw new Error('nu e unic: ' + old.slice(0, 60)); html = html.replace(old, nou); };

rep('<p><strong>Când se ia creatina: se poate lua și înainte, și după antrenament, pentru că eticheta nu fixează un moment al zilei.</strong>',
  '<p><strong>Când se ia creatina: oricând îți este comod, înainte sau după antrenament, dimineața sau seara, pentru că eticheta nu fixează un moment al zilei.</strong>');

rep('<li><a href="#comparatie">Înainte, după sau cu masa: comparația</a></li>\n',
  '<li><a href="#comparatie">Înainte, după sau cu masa: comparația</a></li>\n<li><a href="#dimineata-sau-seara">Creatina dimineața sau seara</a></li>\n');

rep('<h2 id="fara-antrenament">', `<h2 id="dimineata-sau-seara">Creatina dimineața sau seara</h2>
<p>Creatina se poate lua și dimineața, și seara: eticheta nu leagă doza de o oră, iar mențiunea UE vorbește doar despre consumul zilnic. Comparația directă citată mai jos (<a href="https://pubmed.ncbi.nlm.nih.gov/23919405/" rel="noopener">Antonio și Ciccone, 2013</a>) a pus față în față înainte și după antrenament, nu dimineața și seara.</p>
<ul>
<li>
<strong>Dimineața:</strong> o iei cu micul dejun sau lângă cafea; momentul rămâne același și în zilele libere.</li>
<li>
<strong>Seara:</strong> o iei cu cina sau în shake-ul de după un antrenament de seară, dacă dimineața ești grăbit.</li>
<li>
<strong>Ce nu se schimbă:</strong> doza zilnică. Câte grame iei, vezi în ghidul <a href="/blogs/news/cum-se-ia-creatina">cum se ia creatina</a>.</li>
</ul>
<p>Dacă te antrenezi seara și iei creatina la micul dejun, e în regulă: contează să nu sari zilele. Alege momentul pe care îl ții 7 zile din 7.</p>
<h2 id="fara-antrenament">`);

const META = {
  handle, id: bk.id,
  title: bk.title,
  seoTitle: 'Creatina înainte sau după antrenament? Dimineața sau seara',
  seoDesc: 'Când se ia creatina: înainte sau după antrenament, dimineața sau seara? Eticheta nu fixează ora; contează doza zilnică. Vezi rutina potrivită ție.',
  keyword: 'când se ia creatina', imageAlt: bk.image.altText,
};
fs.writeFileSync(path.join(dir, `${handle}.html`), html);
fs.writeFileSync(path.join(dir, `${handle}.meta.json`), JSON.stringify(META, null, 1));
console.log('title', META.title.length, 'seoTitle', META.seoTitle.length, 'seoDesc', META.seoDesc.length);
