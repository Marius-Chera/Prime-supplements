// la-ce-ajuta-creatina-mentiunea-autorizata are 301 spre ce-este-creatina (28.11): cardul din „Articole Similare” trimite direct la ținta redirectului.
import fs from 'node:fs';
const f = 'cand-se-ia-creatina-inainte-sau-dupa-antrenament.html';
let h = fs.readFileSync(f, 'utf8');
const rep = [
  ['href="/blogs/news/la-ce-ajuta-creatina-mentiunea-autorizata"', 'href="/blogs/news/ce-este-creatina"'],
  ['articles/blog-la-ce-ajuta-creatina-mentiunea-autorizata.jpg?v=1792210169&amp;width=800" alt="La ce ajută creatina: mențiunea autorizată în UE, explicată"', 'articles/blog-ce-este-creatina.jpg?v=1794568247&amp;width=800" alt="Ce este creatina: la ce ajută, beneficii, doză și mituri"'],
  ['line-height: 1.4;">La ce ajută creatina: mențiunea autorizată în UE, explicată</h4>', 'line-height: 1.4;">Ce este creatina: la ce ajută, beneficii, doză și mituri</h4>'],
  ['Mențiunea autorizată în UE, la un consum zilnic de 3 g, pentru adulți care fac exerciții intense.', 'Ce este creatina, la ce ajută după mențiunea UE (3 g pe zi), doza și miturile.'],
];
for (const [a, b] of rep) { if (h.split(a).length !== 2) throw new Error('nu e unic: ' + a.slice(0, 60)); h = h.replace(a, b); }
fs.writeFileSync(f, h); console.log('ok');
