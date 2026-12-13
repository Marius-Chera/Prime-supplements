// Reparații GEO pentru articolele din 17.12 (agent D). Folosire: node rep-17dec-D.mjs <folder>
import fs from 'node:fs'; import path from 'node:path';
const dir = process.argv[2];
const DATA = '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>';
const SURSE_STD = 'sau la textul oficial al legislației UE.</p>';
const R = {
  'ashwagandha-cand-se-ia-dimineata-sau-seara': [
    ['<h2 id="surse">Surse</h2>', DATA],
    ['<li><a href="#masa">Înainte sau după masă și cu ce se bea</a></li>', '<li><a href="#masa">Înainte sau după masă și cu ce se bea?</a></li>'],
    ['<h2 id="masa">Înainte sau după masă și cu ce se bea</h2>', '<h2 id="masa">Înainte sau după masă și cu ce se bea?</h2>'],
  ],
  'suplimente-romanesti-fabricate-in-ue-ce-scrie-pe-eticheta': [
    [SURSE_STD, SURSE_STD + '\n<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: legislația spune ce trebuie să apară pe etichetă, nu garantează calitatea unui produs anume, iar ISO 22000 certifică sistemul unității, nu fiecare lot. Pozițiile ISSN și meta-analiza despre proteine adună date mai ales de la adulți care se antrenează; niciuna nu a testat produsele noastre.</p>'],
  ],
  'batoane-proteice-cum-alegi': [
    [SURSE_STD, SURSE_STD + '\n<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: lucrarea cu batoane este mică (23 de femei), scurtă și făcută cu alte batoane decât ale noastre; analiza despre polioli adună lucrări cu doze și persoane foarte diferite, iar toleranța variază de la om la om. Niciuna nu a testat batoanele Prime Supplements.</p>'],
    ['<h2 id="surse">Surse</h2>', DATA],
    // la upload s-a tastat „puși” în loc de „puse” (acord corect și așa); local aliniat la Shopify, fără a doua mutație
    ['zaharuri și polioli, puse alături la 100 g', 'zaharuri și polioli, puși alături la 100 g'],
  ],
  'ashwagandha-sau-magneziu-bisglicinat': [
    ['<h2 id="surse">Surse</h2>', DATA],
  ],
};
for (const [h, reps] of Object.entries(R)) {
  const f = path.join(dir, `${h}.original.html`);
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of reps) {
    const n = s.split(a).length - 1;
    if (n !== 1) { console.error(`${h}: fragment găsit de ${n} ori: ${a.slice(0, 60)}`); process.exit(1); }
    s = s.replace(a, () => b);
  }
  fs.writeFileSync(path.join(dir, `${h}.html`), s);
  console.log('ok', h, s.length);
}
