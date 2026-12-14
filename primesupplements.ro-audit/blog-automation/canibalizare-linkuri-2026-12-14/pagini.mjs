// 14.12.2026 – ghidurile (/pages/ghid-*) primesc articolele-cheie publicate după 28.11, care lipseau din liste.
// pagini-original/<handle>.html = body-ul din pagina publică (verificat apoi live); ieșire: pagini-nou/<handle>.html
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const dir = path.dirname(fileURLToPath(import.meta.url));
const li = (h, t) => `<li><a href="/blogs/news/${h}">${t}</a></li>\n`;
const P = {
  'ghid-creatina': [['</ul>\n<h2>Toate articolele despre creatină</h2>', li('creatina-monohidrat-sau-alte-forme', 'Creatină monohidrat sau alte forme (HCl, malat, tamponată)?'), 'înainte'],
    ['</ul>\n<h2>Creatina Prime Supplements</h2>', li('creatina-cafeaua-poti-lua-impreuna', 'Creatina și cafeaua: le poți lua împreună?') + li('creatina-fara-aroma-amesteci-fara-cocoloase', 'Creatina fără aromă: cum o amesteci fără cocoloașe'), 'înainte']],
  'ghid-proteine': [['</ul>\n<h2>Toate articolele despre proteine</h2>', li('cea-mai-buna-proteina-whey', 'Cea mai bună proteină whey: criterii și cost pe porție'), 'înainte'],
    ['</ul>\n<h2>Proteinele Prime Supplements</h2>', li('izolat-proteic-din-zer-cum-alegi', 'Izolat proteic din zer: cum alegi unul bun, în 5 verificări') + li('proteina-whey-1-kg-sau-2-kg-cum-alegi', 'Proteină whey de 1 kg sau de 2 kg: câte porții are și cum alegi') + li('proteina-whey-gust-arome-cum-alegi', 'Proteină whey cu gust bun: arome, îndulcitori și zahăr') + li('cat-costa-proteina-din-zer-romania', 'Cât costă proteina din zer în România? Am comparat 50 de produse'), 'înainte']],
  'ghid-aminoacizi': [['</ul>\n<h2>Aminoacizii Prime Supplements</h2>', li('eaa-zilele-pauza-iei-nu', 'EAA în zilele de pauză: le iei sau nu?'), 'înainte']],
  'ghid-pre-workout': [['</ul>\n<h2>Intra-workout și carbohidrați</h2>', li('pre-workout-ce-contine-cum-alegi', 'Pre-workout: ce conține și cum alegi unul bun') + li('pre-workout-lichid-fiole-cand-are-sens', 'Pre-workout lichid în fiole: când are sens'), 'înainte']],
  'ghid-gainer': [['</ul>\n<h2>Gainerul Prime Supplements</h2>', li('retete-cu-gainer-shake-uri-si-bol-de-ovaz-masa-musculara', 'Rețete cu gainer: 5 shake-uri și un bol de ovăz'), 'înainte']],
};
fs.mkdirSync(path.join(dir, 'pagini-nou'), { recursive: true });
for (const [h, reps] of Object.entries(P)) {
  let s = fs.readFileSync(path.join(dir, 'pagini-original', h + '.html'), 'utf8');
  for (const [a, add] of reps) { const n = s.split(a).length - 1; if (n !== 1) throw new Error(`${h}: ${a} apare de ${n} ori`); s = s.replace(a, () => add + a); }
  fs.writeFileSync(path.join(dir, 'pagini-nou', h + '.html'), s);
  console.log(h, 'linkuri spre articole:', (s.match(/href="\/blogs\/news\//g) || []).length);
}
