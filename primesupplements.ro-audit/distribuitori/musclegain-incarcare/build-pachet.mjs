// Pachetul de produse Prime Supplements pentru încărcare pe MuscleGain / KiwiGym (Virtual HOST SRL).
// Cerut de Marius pe 17.12.2026: „Da, pregătește-l” (după auditul din MUSCLEGAIN-KIWIGYM-AUDIT-2026-12-17.md).
// Sursa: catalogul public primesupplements.ro/products.json (descrierile conforme, EAN = SKU, pozele) + fișele lor actuale.
// Rulare:  node build-pachet.mjs [--fara-poze]
// Scrie:   date/pachet-musclegain.json (tot pachetul, pentru import sau pentru Claude în Chrome)
//          D:/Prime Supplements/MuscleGain-incarcare-2026-12/<NN-handle>/ (fisa.txt + poze JPEG)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const AICI = path.dirname(fileURLToPath(import.meta.url));
const DATE = path.join(AICI, 'date');
const POZE = process.env.POZE_DIR || 'D:/Prime Supplements/MuscleGain-incarcare-2026-12';
const FARA_POZE = process.argv.includes('--fara-poze');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

// Fișele Prime de pe musclegain.ro la 17.12.2026 (id intern, nume, link, stoc, preț).
const MG = {
  5316: ['PURE ISOLATE 2 KG', 'Prime-Supplements-Pure-Isolate-2kg', 'in stoc', 410.4],
  5309: ['DAILY VITAMIN FORMULA 30 PACKS', 'Prime-Supplements-Daily-Vitamin-Formula-30packs', 'in stoc', 140.4],
  5310: ['EAA 500 G', 'Prime-Supplements-Eaa-500g', 'in stoc', 133.92],
  5307: ['COMBAT PRO 500 G', 'Prime-Supplements-Combat-Pro-500g', 'in stoc', 183.6],
  5311: ['RECOVERY 500 G', 'Prime-Supplements-Recovery-500g', 'in stoc', 162],
  5312: ['RECOVERY GLUTAMIN KYOWA 500 G', 'Prime-Supplements-Recovery-Glutamin-Kyowa-500g', 'stoc redus', 172.8],
  5313: ['EMPEROR MASS 3 KG', 'Prime-Supplements-Emperor-Mass-3kg', 'stoc redus', 259.2],
  5411: ['ENERGY PUMP SHOT 20ML', 'Prime-Supplements-Energy-Pump-Shot-20ml', 'in stoc', 9.72],
  5412: ['FAT BURNING BOOSTER SHOT 25ML', 'Prime-Supplements-Fat-Burning-Booster-Shot-25ml', 'in stoc', 10.8],
  5541: ['TAURINE 80 CAPSULE', 'Prime-Supplements-Taurine-80caps', 'in stoc', 48.6],
  5543: ['L-CARNITINE 1000 80 CAPSULE', 'Prime-Supplements-L-carnitine-1000-80caps', 'in stoc', 97.2],
  5544: ['THERMO CORE 120 CAPSULE', 'Prime-Supplements-Thermo-Core-120caps', 'in stoc', 108],
  5545: ['WATER OUT 40 SERVIRI', 'Prime-Supplements-Water-Out-40servings', 'in stoc', 108],
  5570: ['PRIME WHEY GO 30G', 'Prime-Supplements-Prime-Whey-Go-30g', 'in stoc', 10],
  5573: ['CHROMIUM PICOLINATE 80 CAPSULE', 'Prime-Supplements-Chromium-Picolinate-80caps', 'in stoc', 60],
  5574: ['CHROMIUM PICOLINATE 80 CAPSULE (dublură, epuizată)', 'Prime-Supplements-Chromium-Picolinate-80caps', 'stoc epuizat', 60],
  5578: ['FIBER 500 G', 'Prime-Supplements-Fiber-500g', 'in stoc', 130],
  5577: ['FIBER 500 G (dublură, epuizată)', 'Prime-Supplements-Fiber-500g', 'stoc epuizat', 130],
  5580: ['MAGNESIUM CITRATE 80 CAPSULE', 'Prime-Supplements-Magnesium-Citrate-80caps', 'in stoc', 70],
  5575: ['COMBAT PRO 20 660G', 'Prime-Supplements-Combat-Pro-20-660g', 'in stoc', 205],
  5587: ['ZINC CITRATE 80 CAPSULE', 'Prime-Supplements-Zinc-Citrate-80caps', 'in stoc', 55],
  5588: ['GLYCEROL MAX PUMP 500 G', 'Prime-Supplements-Glycerol-Max-Pump-500g', 'in stoc', 110],
  5308: ['CREATINE CREAPURE 500 G', 'Prime-Supplements-Creatine-Creapure-500g', 'stoc epuizat', 142.56],
  5410: ['PRIME DELICIOUS BAR 55G', 'Prime-Supplements-Prime-Delicious-Bar-55g', 'stoc epuizat', 11.88],
  5314: ['NITROX 3D 500 G', 'Prime-Supplements-Nitrox-3d-500g', 'stoc epuizat', 178.2],
  5315: ['OMEGA-3 80 CAPSULE', 'Prime-Supplements-Omega-3-80caps', 'stoc epuizat', 61.56],
  5583: ['NAC N ACETILCISTEINA 80 CAPSULE', 'Prime-Supplements-Nac-N-Acetilcisteina-80caps', 'stoc epuizat', 85],
  5585: ['TURMERIC EXTRACT 80 CAPSULE', 'Prime-Supplements-Turmeric-Extract-80caps', 'stoc epuizat', 95],
  5586: ['VITAMIN C 1000 80 CAPSULE', 'Prime-Supplements-Vitamin-C-1000-80caps', 'stoc epuizat', 55],
};

// handle → [nume la ei, mărime, categorie, tip, id-uri existente, notă]. Categoriile și tipurile sunt cele din platforma lor.
const HARTA = {
  'prime-whey-2000g': ['Prime Whey 2 kg', '2 KG', 'PROTEIN', 'WHEY PROTEIN CONCENTRATE', [], 'cel mai vândut produs al nostru'],
  'prime-whey-1000g': ['Prime Whey 1 kg', '1 KG', 'PROTEIN', 'WHEY PROTEIN CONCENTRATE', [], ''],
  'pure-isolate-2000g': ['Pure Isolate 2 kg', '2 KG', 'PROTEIN', 'WHEY PROTEIN ISOLATE', [5316], 'de înlocuit punctele vechi („100% pur”, „fără lactoză”, „cea mai pură de pe planetă”)'],
  'prime-whey-go': ['Prime Whey Go 30 g', '30G', 'PROTEIN', 'WHEY PROTEIN CONCENTRATE', [5570], ''],
  'emperor-mass_3000g': ['Emperor Mass 3 kg', '3 KG', 'PROTEIN', 'WEIGHT GAINERS', [5313], ''],
  'baton-proteic-caramel-sarat': ['Prime Delicious Bar 55 g', '55G', 'PROTEIN', 'BARS', [5410], 'la ei există deja o fișă „PRIME DELICIOUS BAR 55G” (id 5410): aromele noastre se pun ca arome pe ea'],
  'baton-proteic-cocos-si-caramel': ['Prime Delicious Bar 55 g', '55G', 'PROTEIN', 'BARS', [5410], 'grup: batoane'],
  'baton-proteic-ciocolata-fructe-de-padure': ['Prime Delicious Bar 55 g', '55G', 'PROTEIN', 'BARS', [5410], 'grup: batoane'],
  'baton-proteic-capsuni': ['Prime Delicious Bar 55 g', '55G', 'PROTEIN', 'BARS', [5410], 'grup: batoane'],
  'eaa-aminoacizi-esentiali': ['EAA 500 g', '500 G', 'AMINO ACIDS', 'ESSENTIAL AMINO ACIDS', [5310], ''],
  'recovery-bcaa-500g': ['Recovery BCAA 4:1:1 500 g', '500 G', 'AMINO ACIDS', 'POST WORKOUT', [5311], 'la ei se numește „RECOVERY 500 G”'],
  'recovery-glutamin': ['Recovery Glutamin Kyowa® 500 g', '500 G', 'AMINO ACIDS', 'GLUTAMINE', [5312], ''],
  'taurine-80-caps': ['Taurină 1000 mg 80 capsule', '80 CAPS', 'AMINO ACIDS', 'TAURINE', [5541], ''],
  'combat-pro': ['Combat Pro 500 g', '500 G', 'PRE WORKOUT', 'NITRIC OXIDE', [5307], ''],
  'combat-pro-2-0-660g-30-serv': ['Combat Pro 2.0 660 g', '660G', 'PRE WORKOUT', 'NITRIC OXIDE', [5575], 'la ei scrie „COMBAT PRO 20 660G” (lipsește punctul din 2.0)'],
  'nitrox': ['Nitrox 3D 500 g', '500 G', 'PRE WORKOUT', 'NITRIC OXIDE', [5314], ''],
  'nitrox-no-stim': ['Nitrox No-Stim 660 g', '660G', 'PRE WORKOUT', 'NITRIC OXIDE', [], 'fără stimulente'],
  'energy-pump': ['Energy Pump Shot 25 ml', '25ML', 'PRE WORKOUT', 'READY TO GO', [5411], 'la ei scrie „20ML”, fiola are 25 ml'],
  'cluster-bomb-1000g': ['Cluster Bomb 1 kg', '1 KG', 'INTRA WORKOUT', 'NON', [], ''],
  'glycerol-max-pump-500g-125-serv': ['Glycerol Max Pump 500 g', '500 G', 'INTRA WORKOUT', 'NON', [5588], ''],
  'creatina-creapure': ['Creatine Creapure®', '300 G / 500 G', 'CREATINE', 'CREATINE MONOHYDRATE', [5308], 'la noi are două gramaje'],
  'creatina-monohidrat-micronized-300g-fara-aroma': ['Creatină monohidrată micronizată 300 g', '300 G', 'CREATINE', 'CREATINE MONOHYDRATE', [], ''],
  'creatine-ready-to-go-plicuri-prime-supplements': ['Creatine Ready To Go plicuri 10 g', '10 G', 'CREATINE', 'CREATINE MONOHYDRATE', [], 'plicuri efervescente'],
  'fat-burning-booster': ['Fat Burning Booster Shot 25 ml', '25ML', 'FAT BURNERS', 'READY TO GO', [5412], ''],
  'l-carnitine-1000-80-caps': ['L-Carnitine 1000 80 capsule', '80 CAPS', 'FAT BURNERS', 'NON', [5543], ''],
  'thermo-core-120-caps': ['Thermo Core 120 capsule', '120 CAPS', 'FAT BURNERS', 'NON', [5544], ''],
  'water-out-120-caps': ['Water Out 120 capsule', '120 CAPS', 'FAT BURNERS', 'NON', [5545], 'la ei scrie „40 SERVIRI”'],
  'daily-vitamin-formula': ['Daily Vitamin Formula 30 plicuri', '30 PACKS', 'VITAMINS', 'VITAMINS', [5309], ''],
  'vitamina-d3-k2': ['Vitamina D3 + K2 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [], ''],
  'vitamin-c-1000-80-caps': ['Vitamina C 1000 mg 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [5586], ''],
  'magneziu-bisglicinat-80-caps': ['Magneziu bisglicinat 300 mg 80 capsule', '80 CAPS', 'VITAMINS', 'MAGNESIUM', [], ''],
  'magnesium-citrate-80-caps': ['Citrat de magneziu 80 capsule', '80 CAPS', 'VITAMINS', 'MAGNESIUM', [5580], ''],
  'zinc-citrate-80-caps': ['Citrat de zinc 40 mg 80 capsule', '80 CAPS', 'VITAMINS', 'ZINC', [5587], ''],
  'supliment-alimentar-chromium-picolinate-80-caps': ['Picolinat de crom 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [5573, 5574], 'fișa 5574 e dublură epuizată: de șters'],
  'potassium-complex-80-caps': ['Potassium Complex 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [], ''],
  'nac-80-caps': ['NAC 500 mg 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [5583], ''],
  'turmeric-extract-80-caps': ['Extract de turmeric cu piperină 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [5585], ''],
  'coenzima-q10-80-caps': ['Coenzima Q10 200 mg 80 capsule', '80 CAPS', 'VITAMINS', 'VITAMINS', [], ''],
  'omega-3': ['Omega-3 80 capsule', '80 CAPS', 'HEALTH', 'FISH OIL', [5315], ''],
  'fiber-blood-orange': ['Fiber 500 g', '500 G', 'HEALTH', 'FIBER', [5578, 5577], 'fișa 5577 e dublură epuizată: de șters'],
  'complete-collagen': ['Complete Collagen lichid 500 ml', '500ML', 'HEALTH', 'NON', [], ''],
  'enzima-nattokinaza-60-caps': ['Nattokinază 60 capsule', '60 CAPS', 'HEALTH', 'NON', [], ''],
  'ashwagandha-ksm-66': ['Ashwagandha KSM-66® 80 capsule', '80 CAPS', 'HEALTH', 'NON', [], 'Prime Health'],
  'citrus-bergamot': ['Citrus Bergamot Bergamonte® 80 capsule', '80 CAPS', 'HEALTH', 'NON', [], 'Prime Health'],
  'silimarina-80-caps': ['Silimarină 80 capsule', '80 CAPS', 'HEALTH', 'NON', [], 'Prime Health'],
  'spirulina-80-caps': ['Spirulină 80 capsule', '80 CAPS', 'HEALTH', 'NON', [], 'Prime Health'],
  'scortisoara-ceylon-bio-200g': ['Scorțișoară de Ceylon bio 200 g', '200 G', 'HEALTH', 'NON', [], 'Prime Health'],
  'water-out-500-ml': ['Water Out tinctură 500 ml', '500ML', 'HEALTH', 'NON', [], 'tinctură cu aviz IBA: doar mențiunile din macheta avizată; NU în „FAT BURNERS”'],
  'cardio-calm-500-ml': ['Cardio Calm tinctură 500 ml', '500ML', 'HEALTH', 'NON', [], 'tinctură cu aviz IBA'],
  'testo-revive-500-ml': ['Testo Revive tinctură 500 ml', '500ML', 'HEALTH', 'NON', [], 'tinctură cu aviz IBA'],
  'crema-de-orez-caramel-sarat': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'câte o fișă pe aromă, ca la noi (mai bine în căutări); dacă preferă, o singură fișă cu aromele ca variante'],
  'crema-de-orez-tort-de-ciocolata': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'grup: cremă de orez'],
  'crema-de-orez-biscuiti-cu-crema': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'grup: cremă de orez'],
  'crema-de-orez-sirop-de-artar': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'grup: cremă de orez'],
  'crema-de-orez-blueberry-muffin': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'grup: cremă de orez'],
  'crema-de-orez-plactina-cu-cocos': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'grup: cremă de orez'],
  'crema-de-orez-fara-aroma': ['Prime Creamy Rice 1 kg', '1 KG', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], 'grup: cremă de orez'],
  'instant-oat-cream-800g-25-serv': ['Instant Oat Cream 800 g', '800 G', 'HEALTH (sau categorie nouă „CREMĂ DE OREZ”)', 'NON', [], ''],
  'unt-de-arahide': ['Unt de arahide Prime Health 600 g', '600 G', 'HEALTH', 'NON', [], 'aliment'],
  'unt-de-migdale': ['Unt de migdale Prime Health 600 g', '600 G', 'HEALTH', 'NON', [], 'aliment'],
  'unt-de-caju': ['Unt de caju Prime Health 600 g', '600 G', 'HEALTH', 'NON', [], 'aliment'],
};

// Ordinea de încărcare: întâi ce lipsește și se vinde cel mai bine la noi, apoi corecturile.
const PRIORITATE = ['prime-whey-2000g', 'prime-whey-1000g', 'crema-de-orez-caramel-sarat', 'crema-de-orez-tort-de-ciocolata', 'crema-de-orez-biscuiti-cu-crema',
  'crema-de-orez-sirop-de-artar', 'crema-de-orez-blueberry-muffin', 'crema-de-orez-plactina-cu-cocos', 'crema-de-orez-fara-aroma', 'creatina-monohidrat-micronized-300g-fara-aroma',
  'vitamina-d3-k2', 'magneziu-bisglicinat-80-caps', 'cluster-bomb-1000g', 'nitrox-no-stim', 'creatine-ready-to-go-plicuri-prime-supplements'];

const decode = s => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const txt = h => decode((h || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ')).replace(/[ \t]+/g, ' ').replace(/ *\n */g, '\n').replace(/ ([,.;:)])/g, '$1').trim();
const items = h => [...(h || '').matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map(m => txt(m[1])).filter(Boolean);
export function eanValid(s) {
  s = (s || '').trim();
  if (!/^\d{13}$/.test(s)) return false;
  const d = s.split('').map(Number);
  return (10 - (d.slice(0, 12).reduce((a, x, i) => a + x * (i % 2 ? 3 : 1), 0) % 10)) % 10 === d[12];
}

// Scoate propozițiile care trimit la site-ul nostru (aveau link) sau care pomenesc prețul nostru în lei.
function curataParagraf(html) {
  const propozitii = html.split(/(?<=[.!?])\s+(?=[A-ZĂÂÎȘȚ<])/);
  const pastrate = propozitii.filter(p => !/<a\s/i.test(p) && !/\blei\b/i.test(txt(p)));
  return pastrate.join(' ').replace(/<a[^>]*>([\s\S]*?)<\/a>/gi, '$1').trim();
}

function sectiuni(body) {
  const parti = body.split(/(?=<h2[^>]*>)/i);
  const intro = parti[0];
  const s = parti.slice(1).map(p => {
    const m = p.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
    return { titlu: txt(m ? m[1] : ''), html: p.replace(/<h2[^>]*>[\s\S]*?<\/h2>/i, '') };
  });
  return { intro, s };
}

function tabelNutritional(body) {
  // 1) tabel HTML (Valori nutriționale)
  const t = [...body.matchAll(/<table[\s\S]*?<\/table>/gi)].find(x => /energetic|kcal|grăsimi|proteine/i.test(txt(x[0])));
  if (t) {
    const randuri = [...t[0].matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map(r => [...r[1].matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c => txt(c[1])));
    const cap = randuri.find(r => /porți|100|capsul|fiol|plic/i.test(r.join(' '))) || randuri[0];
    const date = randuri.filter(r => r !== cap && r.length >= 2);
    return { sursa: 'tabel', antet: cap, randuri: date.map(r => ({ nume: r[0], portie: r[1] || '', la100: r[2] || '' })) };
  }
  // 2) lista „Cantități declarate …”
  const m = body.match(/<h3[^>]*>\s*(?:Cantit[ăa]ți declarate|Valori nutri[țt]ionale|Proteine [șs]i valori nutri[țt]ionale)([^<]*)<\/h3>([\s\S]*?)(?=<h[23]|$)/i);
  if (m) {
    const nota = (m[2].match(/<p[^>]*>([\s\S]*?)<\/p>/i) || [])[1];
    const li = items(m[2]).map(x => {
      const i = x.indexOf(':');
      const nume = i > 0 ? x.slice(0, i).trim() : x;
      const val = i > 0 ? x.slice(i + 1).trim() : '';
      const [portie, la100] = val.split(/;\s*/);
      return { nume, portie: (portie || '').trim(), la100: (la100 || '').trim() };
    });
    const dupa = txt((m[2].split(/<\/ul>/i)[1] || '').replace(/<p[^>]*>/gi, '\n'));
    return { sursa: 'lista', antet: ['', 'per porție' + (m[1] ? ' (' + txt(m[1]).replace(/^per\s*/i, '') + ')' : ''), 'la 100 g / 100 ml'], nota: nota ? txt(nota) : '', randuri: li, nota_dupa: dupa };
  }
  return null;
}

function construiesteProdus(p) {
  let [nume, marime, cat, tip, existente, nota] = HARTA[p.handle];
  // la grupuri (cremă de orez, batoane) numele primește aroma din titlul nostru
  if (Object.values(HARTA).filter(v => v[0] === nume).length > 1) { const a = (p.title.split(/\s+[–-]\s+/)[1] || p.title.replace(/^Baton proteic\s*/i, '')).replace(/,\s*1 kg$/i, '').trim(); nume = `${nume} – ${a}`; }
  const { intro, s } = sectiuni(p.body_html || '');
  const pe = s.find(x => /^(pe scurt|beneficii cheie)/i.test(x.titlu));
  const ingr = s.find(x => /^(ingrediente|ce scrie pe etichet)/i.test(x.titlu));
  const det = s.find(x => /^detalii produs/i.test(x.titlu));
  const extra = s.filter(x => x !== pe && x !== ingr && x !== det && !/întrebări frecvente|ce primești pentru preț|valori nutri|cantit[ăa]ți declarate/i.test(x.titlu));
  const ingrHtml = ingr ? ingr.html.split(/<h3/i)[0] : '';
  const introPar = [...intro.matchAll(/<p[^>]*>([\s\S]*?)<\/p>/gi)].map(m => curataParagraf(m[1])).filter(x => txt(x));
  const extraHtml = extra.map(x => `<h2>${x.titlu}</h2>` + x.html.replace(/<p[^>]*>([\s\S]*?)<\/p>/gi, (_, c) => { const k = curataParagraf(c); return txt(k) ? `<p>${k}</p>` : ''; })
    .replace(/<a[^>]*>([\s\S]*?)<\/a>/gi, '$1').replace(/<table[\s\S]*?<\/table>/gi, '')).join('\n');
  const descriereHtml = introPar.map(x => `<p>${x}</p>`).join('\n') + (extraHtml ? '\n' + extraHtml : '');
  const varOpt = p.options.filter(o => o.name !== 'Title');
  const variante = p.variants.map(v => ({
    varianta: [v.option1, v.option2, v.option3].filter(x => x && x !== 'Default Title').join(' / ') || '(unică)',
    ean: v.barcode || v.sku || '', ean_valid: eanValid(v.barcode || v.sku), pret_recomandat: Number(v.price), grame: v.grams || null,
    poza: v.featured_image ? v.featured_image.src : null, disponibil_la_noi: v.available,
  }));
  const altDupaId = Object.fromEntries(p.variants.filter(v => v.featured_image).map(v => [v.featured_image.id, v.featured_image.alt]));
  const poze = (p.images || []).sort((a, b) => a.position - b.position).map(i => ({ url: i.src, alt: i.alt || altDupaId[i.id] || p.title }));
  return {
    handle: p.handle, titlu_la_noi: p.title, link_la_noi: `https://primesupplements.ro/products/${p.handle}`,
    nume, marca: 'Prime Supplements', marime, categorie: cat, tip, tip_produs_la_noi: p.product_type,
    status: existente.length ? 'EXISTĂ – de corectat' : 'NOU – de adăugat',
    fise_la_ei: existente.map(id => ({ id, nume: MG[id][0], link: `https://www.musclegain.ro/product/${MG[id][1]}/`, stoc: MG[id][2], pret: MG[id][3] })),
    nota, optiuni: varOpt.map(o => ({ nume: o.name, valori: o.values })), variante,
    pret_recomandat: Math.min(...variante.map(v => v.pret_recomandat)),
    puncte_scurte: pe ? items(pe.html).slice(0, 5) : [],
    ingrediente: txt(ingrHtml.replace(/<tr[^>]*>([\s\S]*?)<\/tr>/gi, (_, r) => [...r.matchAll(/<t[hd][^>]*>([\s\S]*?)<\/t[hd]>/gi)].map(c => txt(c[1])).join(' | ') + '\n').replace(/<\/p>/gi, '\n')).replace(/\n{2,}/g, '\n'),
    tabel_nutritional: tabelNutritional(p.body_html || '') || (items(ingr ? ingr.html : '').length ? { sursa: 'ingrediente', antet: ['', 'per porție', ''], nota: 'cantitățile din lista de ingrediente', randuri: items(ingr.html).map(x => { const i = x.lastIndexOf(':'); return { nume: i > 0 ? x.slice(0, i).trim() : x, portie: i > 0 ? x.slice(i + 1).trim() : '', la100: '' }; }) } : null),
    detalii: det ? items(det.html) : [],
    descriere_html: descriereHtml, descriere_text: txt(descriereHtml.replace(/<\/(p|h2|h3|li)>/gi, '\n')).replace(/\n{2,}/g, '\n'),
    seo: { alt_poze: poze.slice(0, 5).map(x => x.alt), cuvinte_cheie: [nume, 'Prime Supplements', p.product_type].join(', ') },
    poze: poze.slice(0, 5),
    disponibil_la_noi: p.variants.some(v => v.available),
  };
}

function fisaText(x, nr, fisiere) {
  const L = [];
  L.push(`#${nr}  ${x.nume}   [${x.status}]`);
  if (x.fise_la_ei.length) L.push('La ei acum: ' + x.fise_la_ei.map(f => `${f.nume} (id ${f.id}, ${f.stoc}, ${f.pret} lei) ${f.link}`).join(' | '));
  if (x.nota) L.push('NOTĂ: ' + x.nota);
  if (!x.disponibil_la_noi) L.push('ATENȚIE: momentan fără stoc la noi.');
  L.push('', 'NUME: ' + x.nume, 'MARCĂ: Prime Supplements', 'CATEGORIE → TIP: ' + x.categorie + ' → ' + x.tip, 'MĂRIME: ' + x.marime,
    'PREȚ RECOMANDAT (cel de pe primesupplements.ro): ' + x.pret_recomandat + ' lei');
  L.push('', 'VARIANTE (aromă / gramaj → EAN):');
  for (const v of x.variante) L.push(`  - ${v.varianta}: ${v.ean}${v.ean_valid ? '' : '  (EAN de verificat)'}  · ${v.pret_recomandat} lei${v.grame ? ' · ' + v.grame + ' g' : ''}${v.disponibil_la_noi ? '' : ' · fără stoc la noi'}`);
  L.push('', 'PUNCTE SCURTE (lângă preț):');
  for (const p of x.puncte_scurte) L.push('  • ' + p);
  L.push('', 'INGREDIENTE („Alte ingrediente”):', x.ingrediente || '(vezi detaliile)');
  if (x.tabel_nutritional) {
    const t = x.tabel_nutritional;
    L.push('', 'TABEL NUTRIȚIONAL' + (t.nota ? ' – ' + t.nota.replace(/:\s*$/, '') : '') + ':', `  ${t.antet.slice(1).join('  |  ')}`);
    for (const r of t.randuri) L.push(`  ${r.nume}: ${r.portie}${r.la100 ? '  |  ' + r.la100 : ''}`);
    if (t.nota_dupa) L.push('  ' + t.nota_dupa.replace(/\n/g, ' '));
  }
  L.push('', 'DESCRIERE:', x.descriere_text);
  L.push('', 'DETALII (mod de administrare, atenționări, păstrare, notificare):');
  for (const d of x.detalii) L.push('  - ' + d);
  L.push('', 'SEO: cuvinte cheie: ' + x.seo.cuvinte_cheie);
  L.push('POZE (în folder, în ordine): ' + (fisiere.length ? fisiere.join(', ') : '(rulat fără poze)'));
  for (let i = 0; i < x.seo.alt_poze.length; i++) L.push(`  alt ${i + 1}: ${x.seo.alt_poze[i]}`);
  return L.join('\n') + '\n';
}

async function descarca(url, dest) {
  const u = url + (url.includes('?') ? '&' : '?') + 'format=pjpg&width=1600';
  for (let i = 0; i < 3; i++) {
    const r = await fetch(u, { headers: { 'user-agent': UA } });
    if (r.ok) { const b = Buffer.from(await r.arrayBuffer()); if (b[0] === 0xff && b[1] === 0xd8) { fs.writeFileSync(dest, b); return b.length; } }
    await new Promise(z => setTimeout(z, 1500));
  }
  throw new Error('nu am putut descărca ' + url);
}

const sursa = JSON.parse(fs.readFileSync(path.join(DATE, 'primesupplements-products-2026-12-17.json'), 'utf8')).products;
const lipsa = Object.keys(HARTA).filter(h => !sursa.find(p => p.handle === h));
if (lipsa.length) console.warn('Lipsesc din catalog:', lipsa.join(', '));
const neacoperite = sursa.filter(p => p.vendor === 'Prime Supplements' && !HARTA[p.handle] && !/pachet|card cadou|tricou|maiou|hanorac|pantalon|șapc|prosop|centur|shaker/i.test(p.product_type + ' ' + p.handle));
if (neacoperite.length) console.warn('Produse fără hartă:', neacoperite.map(p => p.handle).join(', '));

let produse = sursa.filter(p => HARTA[p.handle]).map(construiesteProdus);
const PRIORITATE_CORECTURI = ['pure-isolate-2000g', 'emperor-mass_3000g', 'eaa-aminoacizi-esentiali', 'energy-pump', 'combat-pro-2-0-660g-30-serv', 'water-out-120-caps'];
const rang = x => { const i = PRIORITATE.indexOf(x.handle); if (i >= 0) return i; const k = PRIORITATE_CORECTURI.indexOf(x.handle); if (k >= 0) return 150 + k; return x.status.startsWith('NOU') ? 100 : 200; };
produse.sort((a, b) => rang(a) - rang(b) || a.categorie.localeCompare(b.categorie) || a.nume.localeCompare(b.nume));

fs.mkdirSync(POZE, { recursive: true });
let total = 0;
for (let i = 0; i < produse.length; i++) {
  const x = produse[i];
  x.nr = i + 1;
  x.folder = `${String(x.nr).padStart(2, '0')}-${x.handle}`;
  const dir = path.join(POZE, x.folder);
  fs.mkdirSync(dir, { recursive: true });
  const fisiere = [];
  if (!FARA_POZE) {
    for (let k = 0; k < x.poze.length; k++) {
      const f = `${k + 1}.jpg`;
      const dest = path.join(dir, f);
      if (!fs.existsSync(dest)) total += await descarca(x.poze[k].url, dest);
      fisiere.push(f);
    }
    x.poze_locale = fisiere.map(f => path.join(dir, f).replace(/\\/g, '/'));
  }
  fs.writeFileSync(path.join(dir, 'fisa.txt'), fisaText(x, x.nr, fisiere), 'utf8');
  process.stdout.write(`${x.nr} `);
}
fs.writeFileSync(path.join(DATE, 'pachet-musclegain.json'), JSON.stringify({ generat: new Date().toISOString(), sursa: 'primesupplements.ro/products.json', folder_poze: POZE, produse }, null, 1));
const nou = produse.filter(x => x.status.startsWith('NOU')).length;
console.log(`\n${produse.length} produse (${nou} noi, ${produse.length - nou} de corectat); poze descărcate acum: ${(total / 1e6).toFixed(1)} MB`);
const eanRau = produse.flatMap(x => x.variante.filter(v => !v.ean_valid).map(v => x.handle + ' / ' + v.varianta + ' / ' + v.ean));
if (eanRau.length) console.log('EAN de verificat:', eanRau.join('; '));
