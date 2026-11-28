// Inserează câte o propoziție cu link în 4 articole (lot 4, 28.11.2026). String replace pe backup-ul transcris din API.
import fs from 'node:fs';
const B = '../../../backups/blog-lot4-2026-11-28/';
const A_URL = '/blogs/news/colagen-hidrolizat-lichid-ce-este-cum-se-ia';
const B_URL = '/blogs/news/suplimente-pentru-sala-ce-iti-trebuie-la-inceput';
const pA = `<p>Despre colagenul hidrolizat lichid, ce este și cum îl alegi, am scris separat în <a href="${A_URL}">ghidul despre colagen hidrolizat</a>.</p>`;
const pB = `<p>Dacă abia începi la sală, ordinea în care alegi suplimentele e în <a href="${B_URL}">ghidul de suplimente pentru sală</a>.</p>`;
const jobs = [
  { h: 'vitamina-c-doza-pe-varste', ancora: '</ul>\n<p>Despre fier:', nou: `</ul>\n${pA}\n<p>Despre fier:` },
  { h: 'vitamina-c-naturala-sintetica-exista-diferente', ancora: 'Livrarea este gratuită la comenzile de peste 300 de lei.</p>\n', nou: `Livrarea este gratuită la comenzile de peste 300 de lei.</p>\n${pA}\n` },
  { h: 'cand-se-ia-proteina', ancora: '">cum să combini aminoacizii esențiali</a>.</p>\n', nou: `">cum să combini aminoacizii esențiali</a>.</p>\n\n${pB}\n` },
  { h: 'gainer-ce-este-cum-functioneaza-cine-are-nevoie', ancora: 'Gainer sau proteină whey: diferențe și ce alegi</a>.</p>\n', nou: `Gainer sau proteină whey: diferențe și ce alegi</a>.</p>\n${pB}\n` },
];
for (const j of jobs) {
  const src = fs.readFileSync(B + j.h + '.inainte.html', 'utf8');
  const n = src.split(j.ancora).length - 1;
  if (n !== 1) throw new Error(`${j.h}: ancora apare de ${n} ori`);
  const out = src.replace(j.ancora, j.nou);
  fs.writeFileSync(j.h + '.html', out);
  // diff: singura diferență trebuie să fie inserția
  let i = 0; while (src[i] === out[i]) i++;
  let a = src.length - 1, b = out.length - 1; while (a >= i && src[a] === out[b]) { a--; b--; }
  console.log(j.h, '| eliminat:', JSON.stringify(src.slice(i, a + 1)), '| adăugat:', JSON.stringify(out.slice(i, b + 1)));
}
