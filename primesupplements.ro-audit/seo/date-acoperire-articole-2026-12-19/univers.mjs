import fs from 'node:fs';
const [S, GAP] = process.argv.slice(2);
const rd = f => fs.readFileSync(`${S}/${f}`, 'utf8').split(/\r?\n/).filter(Boolean);
const pub = rd('publicate.txt'), prog = rd('programate.txt'), lot9 = rd('lot9.txt');
const src = fs.readFileSync(GAP, 'utf8');
const T0 = eval('[' + src.slice(src.indexOf('const T = [') + 11, src.indexOf('\n];')) + ']');
// subiectele de bază (cele pe care le vindem), lăsate deoparte în auditul din 14.12 fiindcă erau deja acoperite
const CORE = [
 ['baza','creatina','creatin'], ['baza','creapure','creapure'], ['baza','proteina whey','whey|proteina-din-zer'], ['baza','izolat proteic','izolat'],
 ['baza','gainer','gainer'], ['baza','bcaa','bcaa'], ['baza','eaa aminoacizi esentiali','eaa|aminoacizi-esentiali'], ['baza','glutamina','glutamin'],
 ['baza','pre workout','pre-workout'], ['baza','crema de orez','crema-de-orez|crema-orez'], ['baza','l carnitina','carnitin'],
 ['baza','arzatoare de grasimi','arzator|thermo|fat-burn'], ['baza','taurina','taurin'], ['baza','magneziu','magneziu'], ['baza','zinc','zinc'],
 ['baza','vitamina c','vitamina-c'], ['baza','vitamina d','vitamina-d'], ['baza','omega 3','omega-3'], ['baza','colagen','colagen'],
 ['baza','ashwagandha','ashwagandha'], ['baza','nac','(^|-)nac(-|$)'], ['baza','turmeric','turmeric'], ['baza','silimarina','silimarin'],
 ['baza','nattokinaza','nattokinaz'], ['baza','scortisoara ceylon','scortisoar'], ['baza','bergamota','bergamot'], ['baza','batoane proteice','baton|batoane'],
 ['baza','unt de arahide','arahide'], ['baza','unt de migdale','migdale'], ['baza','potasiu','potasiu'], ['baza','intra workout','intra-workout'],
 ['baza','retentie de apa','retenti|diuretic'], ['baza','hibiscus','hibiscus'], ['baza','suplimente pentru sala incepatori','pentru-sala|la-inceput|incepator'],
 ['baza','suplimente masa musculara','masa-muscular'], ['baza','suplimente recuperare','recuperare'], ['baza','suplimente articulatii','articulat'],
 ['baza','suplimente imunitate','imunitat'], ['baza','suplimente alergare','alergat|alergar|maraton'], ['baza','suplimente ciclism','ciclism'],
 ['baza','suplimente fotbal','fotbal'], ['baza','suplimente crossfit','crossfit'], ['baza','suplimente box sporturi de lupta','box|lupta'],
 ['baza','centura culturism','centur'], ['baza','suplimente adolescenti','adolescent'], ['baza','dieta keto suplimente','keto'],
 ['baza','shake proteic','shake'], ['baza','ce mananci inainte de antrenament','inainte-si-dupa|inainte-antrenament|inainte-de-antrenament'],
];
const T = [...CORE, ...T0];
const out = T.map(([grup, q, re]) => { const rx = new RegExp(re);
  const p = pub.filter(h => rx.test(h)), g = prog.filter(h => rx.test(h)), l = lot9.filter(h => rx.test(h));
  return { grup, q, pub: p.length, prog: g.length, lot9: l.length, ex: p[0] || g[0] || l[0] || '' }; });
fs.writeFileSync(`${S}/univers.json`, JSON.stringify(out, null, 1));
const G = {}; for (const r of out) { const g = G[r.grup] ||= { n: 0, pub: 0, prog: 0, scris: 0, gol: 0 }; g.n++; if (r.pub) g.pub++; else if (r.prog) g.prog++; else if (r.lot9) g.scris++; else g.gol++; }
const tot = { n: 0, pub: 0, prog: 0, scris: 0, gol: 0 }; for (const g of Object.values(G)) for (const k in tot) tot[k] += g[k];
console.log(JSON.stringify({ ...G, TOTAL: tot }, null, 0).replace(/},/g, '},\n'));
for (const g of Object.keys(G)) console.log(g, 'GOL:', out.filter(r => r.grup === g && !r.pub && !r.prog && !r.lot9).map(r => r.q).join(', '));
console.log('doar programate/scrise:', out.filter(r => !r.pub && (r.prog || r.lot9)).map(r => r.q + (r.prog ? '' : '*')).join(', '));
