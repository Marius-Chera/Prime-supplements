// Construiește textele corectate din copiile de siguranță (19.12.2026). Rulare: node texte-noi.mjs
import fs from 'fs';
const B = f => JSON.parse(fs.readFileSync('backup/' + f, 'utf8'));
const rep = (s, a, b) => { if (!s.includes(a)) throw new Error('lipsește: ' + a.slice(0, 60)); return s.split(a).join(b); };
const out = {};

// 1. Pachet Duo Thermo Core + Water Out
const d = B('pachet-duo-capsule-thermo-core-water-out.json');
let h = d.descriptionHtml;
h = rep(h, 'Cele două formule în capsule Prime comandate cel mai des împreună: <strong>Thermo Core</strong>, cu L-carnitină, extract de ceai verde, cafeină și capsaicină, și <strong>Water Out</strong>, cu extracte din urzică, păpădie și sparanghel.',
  'Cele două formule în capsule Prime Supplements comandate cel mai des împreună: <strong>Thermo Core</strong>, cu L-carnitină, extract de ceai verde (cu cafeină) și sinefrină, și <strong>Water Out</strong>, cu extracte din 8 plante (păpădie, mesteacăn, sparanghel, ceai verde și altele), potasiu, magneziu și vitamina C.');
h = rep(h, '120 de capsule cu L-carnitină, extract de ceai verde, cafeină și capsaicină</li>', '120 de capsule cu L-carnitină, extract de ceai verde (cu cafeină) și sinefrină</li>');
h = rep(h, '120 de capsule cu extracte din plante (urzică, păpădie, sparanghel)</li>', '120 de capsule cu extracte din 8 plante, potasiu, magneziu și vitamina C</li>');
h = rep(h, '<li>Nu ești sensibil la cafeină (Thermo Core conține cafeină)</li>', '<li>Nu ești sensibil la stimulente (Thermo Core conține cafeină și sinefrină, Water Out conține sinefrină)</li>');
h = rep(h, '<h2>Mod de utilizare</h2><p>Fiecare produs se administrează separat, conform etichetei, fără a depăși doza zilnică recomandată.',
  '<h2>Mod de utilizare</h2><p>Fiecare produs se administrează separat, conform etichetei, fără a depăși doza zilnică recomandată. Ambele conțin extract de ceai verde și sinefrină, iar etichetele spun să nu fie luate în aceeași zi cu alte produse care conțin ceai verde, cafeină sau sinefrină: le folosești în zile diferite.');
h = rep(h, '<h3>Pot lua Thermo Core și Water Out în aceeași zi?</h3><p>Fiecare produs se ia separat, conform etichetei, fără a depăși doza zilnică recomandată.',
  '<h3>Pot lua Thermo Core și Water Out în aceeași zi?</h3><p>Nu. Ambele conțin extract de ceai verde și sinefrină, iar etichetele spun să nu le combini în aceeași zi cu alte produse care conțin ceai verde, cafeină sau sinefrină. Le folosești în zile diferite, fiecare conform etichetei, fără a depăși doza zilnică recomandată.');
h = rep(h, 'codurile partenerilor și sportivilor Prime.', 'codurile partenerilor și sportivilor Prime Supplements.');
out.duo = { id: d.id, descriptionHtml: h,
  seoTitle: d.seo_title,
  seoDescription: 'Thermo Core 120 capsule (L-carnitină, ceai verde, sinefrină) + Water Out 120 capsule (extracte din 8 plante) la 195 lei în loc de 230 lei.' };

// 2. Water Out 120 capsule: linkul spre colecția de arzătoare
const w = B('water-out-120-caps.json');
const vechi = 'Alte capsule și shoturi găsești în <a href="/collections/arzator-de-grasimi">colecția din care face parte</a>.';
const nou = 'Alte suplimente găsești în colecția <a href="/collections/suplimente-sala">Suplimente de sală</a>.';
const dp = JSON.parse(w.despre_produs);
let gasit = 0;
for (const par of dp.children) {
  const i = par.children.findIndex(c => c.type === 'link' && c.url === '/collections/arzator-de-grasimi');
  if (i < 0) continue;
  gasit++;
  par.children[i - 1].value = rep(par.children[i - 1].value, 'Alte capsule și shoturi găsești în ', 'Alte suplimente găsești în colecția ');
  par.children[i] = { type: 'link', url: '/collections/suplimente-sala', title: null, target: null, children: [{ type: 'text', value: 'Suplimente de sală' }] };
}
if (gasit !== 1) throw new Error('link despre_produs: ' + gasit);
out.waterOut = { id: w.id, descriptionHtml: rep(w.descriptionHtml, vechi, nou), despre_produs: JSON.stringify(dp) };

// 3. Colecția Arzătoare de grăsimi, fără Water Out
const c = B('colectie-arzator-de-grasimi.json');
const cd = rep(c.descriptionHtml, 'Fat Burning Booster Shot (25 ml, cu cafeină) și Water Out (120 de capsule cu extracte din 8 plante).',
  'și <a href="/products/fat-burning-booster">Fat Burning Booster Shot</a> (25 ml, cu cafeină).').replace('(120 de capsule cu L-carnitină, ceai verde și sinefrină), și', '(120 de capsule cu L-carnitină, ceai verde și sinefrină) și');
const st = JSON.parse(c.seo_text);
const lista = st.children.find(n => n.type === 'list');
const n0 = lista.children.length;
lista.children = lista.children.filter(li => !li.children.some(x => x.url === '/products/water-out-120-caps'));
if (lista.children.length !== n0 - 1) throw new Error('Water Out în seo_text');
let fix = 0;
(function walk(n) { if (n.url === '/blogs/news/arzatoarele-de-grasimi-functioneaza') { n.url = '/blogs/news/arzatoare-de-grasimi-efecte-secundare'; n.children = [{ type: 'text', value: 'efecte secundare și contraindicații' }]; fix++; } (n.children || []).forEach(walk); })(st);
if (fix !== 1) throw new Error('link 301 seo_text');
out.colectie = { id: c.id, descriptionHtml: cd, seo_text: JSON.stringify(st),
  seoTitle: 'L-carnitină, Thermo Core, Fat Burning Booster | Prime Supplements',
  seoDescription: 'Capsule cu L-carnitină 1000 mg, Thermo Core cu ceai verde și sinefrină și Fat Burning Booster, shot de 25 ml cu L-carnitină și cafeină. Vezi atenționările.',
  hub_articles: JSON.stringify(['arzatoare-de-grasimi-efecte-secundare', 'cum-se-ia-arzatorul-de-grasimi', 'thermo-core-ghid', 'l-carnitina-pentru-cine-este-potrivita', 'cum-se-ia-l-carnitina']) };

fs.writeFileSync('texte-noi.json', JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) if (v.seoTitle) console.log(k, 'title', v.seoTitle.length, 'desc', v.seoDescription.length);
console.log(cd);
