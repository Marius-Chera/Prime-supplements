// Generează JSONL pentru bulkOperationRunMutation (productUpdate) pe cele 108 produse de haine (29.11.2026).
// Citește toate.json (export Admin) + rescrieri.mjs; scrie bulk.jsonl, rezumat.json.
import fs from 'node:fs';
import { R } from './rescrieri.mjs';
const P = JSON.parse(fs.readFileSync('toate.json', 'utf8'));
const t = (v, o = {}) => ({ type: 'text', value: v, ...o });
const para = (...c) => ({ type: 'paragraph', children: c.map(x => typeof x === 'string' ? t(x) : x) });
const link = (url, txt) => ({ type: 'link', url, title: null, target: null, children: [t(txt)] });
const root = (...c) => JSON.stringify({ type: 'root', children: c });
const dec = s => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const fara = s => s.replace(/\.$/, '');

function detaliiDin(html) {
  const m = html.match(/<h2>Detalii produs<\/h2>\s*<ul>([\s\S]*?)<\/ul>/);
  const d = {};
  if (m) for (const li of m[1].matchAll(/<li>([\s\S]*?)<\/li>/g)) { const x = dec(li[1].replace(/<[^>]+>/g, '')).trim(); const i = x.indexOf(':'); if (i > 0) d[x.slice(0, i).trim()] = x.slice(i + 1).trim(); }
  return d;
}
const ingrijire = s => { if (!s) return null; let x = s.replace(/^spălare la/i, 'Se spală la').replace(/, fără uscător/, ' și fără uscător'); return cap(fara(x)) + '.'; };
const fel = (tip, h) => /tricou/i.test(tip) ? 'tricou' : /maiou/i.test(tip) ? 'maiou' : /scurți/i.test(tip) ? 'scurti' : /hanorac/i.test(tip) ? 'hanorac' : /pantaloni/i.test(tip) ? 'pantaloni' : /tricou|t-shirt/.test(h) ? 'tricou' : 'altul';
const UTIL = {
  tricou: 'Pentru bărbații care se antrenează la sală și vor un tricou comod, care merge și în ținutele de zi cu zi',
  maiou: 'Pentru antrenamentele intense și zilele calde, când vrei libertate de mișcare la umeri și la brațe și vrei să vezi cum lucrează mușchii',
  scurti: 'Pentru antrenamentul de picioare, cardio, încălzire și zilele calde, când vrei libertate de mișcare',
  pantaloni: 'Pentru încălzire, drumul spre sală și zilele mai răcoroase, când vrei pantaloni lungi comozi',
  hanorac: 'Pentru încălzirea dinaintea antrenamentului, drumul spre sală și zilele reci',
  altul: 'Pentru antrenament și pentru purtat zilnic',
};

const linii = [], rezumat = [];
for (const p of P) {
  const r = R[p.handle];
  const d = r ? Object.fromEntries(Object.entries(r.det)) : detaliiDin(p.descriptionHtml);
  const tip = r ? r.type : (p.productType || '');
  const f = fel(tip, p.handle);
  const mnx = ((r && r.vendor) || p.vendor) === 'MNX';
  const titlu = r ? r.title : p.title;
  const material = d['Material'] || null; const tes = !material ? (d['Țesătură'] || d['Textură'] || null) : null;
  const marimi = d['Mărimi'] || d['Mărime'] || p.variants.nodes.map(v => v.title.split(' / ')[0]).join(', ');
  const contractie = /contracție|micșorare/i.test(JSON.stringify(d)) || /contracție la spălare/i.test(p.descriptionHtml);
  // Pentru cine este
  let pc = `${UTIL[f]}.`;
  const bucati = [];
  if (material) bucati.push(`Material: ${fara(material.replace(/\s*\(contracție la spălare:? ?\d+ ?%\)/, ''))}`);
  if (tes) bucati.push(`Țesătură: ${fara(tes)}`);
  if (marimi) bucati.push(`mărimi: ${fara(marimi)}`);
  if (bucati.length) pc += ' ' + cap(bucati.join('; ')) + '.';
  // Întrebări frecvente
  const qa = [];
  let a1 = `Modelul se face în mărimile ${fara(marimi)}; pe pagină vezi ce mărimi sunt acum în stoc.`;
  if (d['Model']) a1 += ` Pentru orientare, modelul din fotografii: ${fara(d['Model'])}.`;
  if (/oversized|supradimensionat/i.test((d['Croială'] || '') + (d['Croi'] || '') + titlu)) a1 += ' Croiala este largă (oversized); pentru un croi mai aproape de corp, alege mărimea ta obișnuită sau una mai mică.';
  if (contractie) a1 += ' Materialul se strânge cu aproximativ 5% la spălare, așa că, dacă ești între două mărimi, alege-o pe cea mai mare.';
  qa.push([`Ce mărime aleg la ${titlu.replace(/ – .*$/, '')}?`, [a1]]);
  if (material) { let a = `${cap(fara(material))}.`; if (d['Greutate']) a += ` Greutatea este de ${fara(d['Greutate'].replace(/^aprox\.?\s*/, 'aproximativ '))}.`; qa.push(['Din ce material este?', [a]]); }
  if (tes) qa.push(['Din ce material este?', [`Țesătura este ${fara(tes)}.` + (d['Greutate'] ? ` Greutatea este de ${fara(d['Greutate'].replace(/^aprox.?s*/, 'aproximativ '))}.` : '')]]);
  const ing = ingrijire(d['Îngrijire']);
  if (ing) qa.push(['Cum se spală?', [ing]]);
  if (mnx) qa.push(['Este un produs MNX original?', ['Da. Prime Supplements este distribuitorul oficial MNX în România, iar produsul vine prin canalul oficial al mărcii, cu etichetele MNX. Toată colecția este în pagina ', link('/collections/haine-mnx', 'haine MNX'), '.']]);
  qa.push(['Pot returna produsul dacă nu îmi vine?', ['Da, ai 14 zile de la primire pentru retur, în condițiile din ', link('/pages/politica-de-retur', 'politica de retur'), '. Livrarea se face prin curier în toată România.']]);
  const faq = root({ type: 'heading', level: 3, children: [t('Întrebări frecvente')] }, ...qa.flatMap(([q, a]) => [para(t(q, { bold: true })), para(...a)]));

  const input = { id: p.id, metafields: [
    { namespace: 'custom', key: 'faq_produs', type: 'rich_text_field', value: faq },
    { namespace: 'custom', key: 'pentru_cine', type: 'multi_line_text_field', value: pc },
  ] };
  if (r) {
    const detLista = Object.entries(r.det).map(([k, v]) => `${k}: ${v}`);
    input.title = r.title; input.productType = r.type; if (r.vendor) input.vendor = r.vendor; input.seo = { title: r.seoT, description: r.seoD };
    input.descriptionHtml = r.paras.join(' ') + ' <h2>Beneficii cheie</h2> <ul>\n' + r.ben.map(b => `<li>${b}</li>`).join('\n') + '\n</ul> <h2>Material</h2> <p>' + r.material + '</p> <h2>Detalii produs</h2> <ul>\n' + detLista.map(b => `<li>${b}</li>`).join('\n') + '\n</ul>';
    const despre = r.paras.map(h => { const kids = []; let rest = h.replace(/^<p>|<\/p>$/g, ''); const re = /<strong>(.*?)<\/strong>|<a href="([^"]+)">(.*?)<\/a>/g; let i = 0, m; while ((m = re.exec(rest))) { if (m.index > i) kids.push(t(rest.slice(i, m.index))); kids.push(m[1] ? t(m[1], { bold: true }) : link(m[2], m[3])); i = re.lastIndex; } if (i < rest.length) kids.push(t(rest.slice(i))); return para(...kids); });
    input.metafields.push(
      { namespace: 'custom', key: 'despre_produs', type: 'rich_text_field', value: root(...despre) },
      { namespace: 'custom', key: 'beneficii_cheie', type: 'list.single_line_text_field', value: JSON.stringify(r.ben) },
      { namespace: 'custom', key: 'detalii_produs', type: 'list.single_line_text_field', value: JSON.stringify(detLista) },
      { namespace: 'custom', key: 'ingrediente', type: 'rich_text_field', value: root(para(r.material)) });
  } else if (p.descriptionHtml.includes('<h2>Ingrediente</h2>')) {
    input.descriptionHtml = p.descriptionHtml.replace('<h2>Ingrediente</h2>', '<h2>Material</h2>');
  }
  linii.push(JSON.stringify({ product: input }));
  rezumat.push({ h: p.handle, rescris: !!r, cuvinte: (input.descriptionHtml || p.descriptionHtml).replace(/<[^>]+>/g, ' ').split(/\s+/).filter(x => /[a-zăâîșțA-Z0-9]/.test(x)).length, q: qa.length, pc });
}
fs.writeFileSync('bulk.jsonl', linii.join('\n') + '\n');
fs.writeFileSync('rezumat.json', JSON.stringify(rezumat, null, 1));
console.log('linii', linii.length, 'rescrise', rezumat.filter(x => x.rescris).length, 'min cuvinte', Math.min(...rezumat.map(x => x.cuvinte)), 'faq<4', rezumat.filter(x => x.q < 4).map(x => x.h + ':' + x.q).join(' '));
