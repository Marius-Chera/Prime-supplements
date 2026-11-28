// Linkuri interne spre articolele rescrise pe 28.11.2026: câte o propoziție nouă în 6 articole înrudite.
// Sursa fiecărui corp: backup-ul din backups/blog-pozitii-5-10-2026-11-28/linkuri-<handle>.json (citit din Shopify pe 28.11).
// Ieșire: linkuri/<handle>.html + .meta.json (seoTitle = titlul SEO existent, pentru verifica-live.mjs). Nimic altceva nu se schimbă.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const bk = h => JSON.parse(fs.readFileSync(path.join(dir, `../../backups/blog-pozitii-5-10-2026-11-28/linkuri-${h}.json`), 'utf8'));
const D3 = '<a href="/blogs/news/cand-se-ia-vitamina-d3-k2">când se ia vitamina D3 cu K2</a>';
const MG = '<a href="/blogs/news/magneziu-seara-somn-il-iei-doza">magneziu seara sau dimineața</a>';
const SC = '<a href="/blogs/news/scortisoara-ceylon-scortisoara-ieftina-vs-ceylon-diferenta">scorțișoară Ceylon vs Cassia</a>';
const EDIT = [
  ['cata-vitamina-d-zi-doze-analize-greseli', 'Eticheta Prime D3 + K2 scrie ambele', `<p>Când și la ce masă iei capsula am explicat pas cu pas în ghidul ${D3}.</p>`],
  ['vitamina-d-iarna-scade-mentii', 'De aceea eticheta recomandă să iei capsula de preferat la o masă care conține grăsimi.', `<p>Dacă te întrebi dacă e mai bine dimineața sau seara, vezi ghidul ${D3}.</p>`],
  ['zinc-magneziu-seara-combinatia-zma-explicata', 'Zincul și magneziul sunt două minerale diferite', `<p>Doar pentru magneziu, fără zinc, găsești momentul și doza în ghidul ${MG}.</p>`],
  ['semne-deficit-magneziu-sa-urmaresti', 'Conform etichetei, doza este de 3 capsule pe zi', `<p>Dacă te întrebi când e mai bine să-l iei, am răspuns separat în ghidul ${MG}.</p>`],
  ['retete-crema-orez-6-idei-dulci-proteice', 'Prepari baza cu aroma caramel sărat', `<p>Pentru un gust mai cald, presară deasupra un vârf de cuțit de scorțișoară. Dacă o folosești des, alege-o pe cea de Ceylon, cu mult mai puțină cumarină: ${SC}.</p>`],
  ['retete-rapide-proteina-whey-micul-dejun', 'Timp: 2 minute seara.', `<p>Dacă presari scorțișoară peste ovăz în fiecare dimineață, alege-o pe cea de Ceylon, cu mult mai puțină cumarină: ${SC}.</p>`],
];
for (const [h, marker, add] of EDIT) {
  const a = bk(h);
  const ps = [...a.body.matchAll(/<p[^>]*>[\s\S]*?<\/p>/g)].filter(m => m[0].includes(marker));
  if (ps.length !== 1) throw new Error(`${h}: markerul apare în ${ps.length} paragrafe`);
  const end = ps[0].index + ps[0][0].length;
  const body = a.body.slice(0, end) + '\n' + add + a.body.slice(end);
  fs.writeFileSync(path.join(dir, 'linkuri', `${h}.html`), body);
  fs.writeFileSync(path.join(dir, 'linkuri', `${h}.meta.json`), JSON.stringify({ handle: h, id: a.id, seoTitle: a.t ? a.t.value : a.title, publishedAt: a.publishedAt, adaugat: add }, null, 1));
  console.log(h, 'ok', body.length - a.body.length, 'caractere în plus');
}
