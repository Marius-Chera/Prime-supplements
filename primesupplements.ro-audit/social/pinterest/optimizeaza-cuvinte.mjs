// Optimizare Pinterest (28.11.2026): panourile au fost redenumite după expresiile căutate pe Pinterest în română,
// iar pinurile din coadă primesc cuvinte-cheie din căutările reale (sugestiile de căutare Pinterest, 28.11).
// Rulare: node optimizeaza-cuvinte.mjs  (idempotent; schimbă doar numele panourilor și cuvintele-cheie din lista.json)
import fs from 'fs';

export const PANOURI = {
  'Rețete cu proteine': 'Rețete sănătoase cu proteine',
  'Creatină – ghid complet': 'Creatină monohidrat – ghid complet',
  'Proteine din zer – ghid': 'Proteină whey – ghid pentru sală',
  'Nutriție sportivă și suplimente': 'Suplimente alimentare pentru sală',
  'Antrenament la sală': 'Antrenament sală – ce mănânci înainte și după',
  'Cremă de orez și ovăz – mic dejun': 'Mic dejun sănătos – cremă de orez și ovăz',
  'Vitamine și minerale': 'Vitamine și minerale – suplimente alimentare',
  'Haine de sală Prime': 'Haine de sală Prime Supplements',
};

// Expresii căutate pe Pinterest în română (sugestii reale), pe panou.
const PE_PANOU = {
  'Rețete sănătoase cu proteine': ['rețete sănătoase', 'rețete sănătoase pentru slăbit', 'mic dejun sănătos', 'gustări sănătoase dulci', 'rețete masă musculară'],
  'Creatină monohidrat – ghid complet': ['creatină monohidrat', 'creatină creapure', 'masă musculară', 'antrenamente pentru forță', 'suplimente sală'],
  'Proteină whey – ghid pentru sală': ['proteină whey', 'masă musculară', 'alimente pentru masa musculară', 'slăbit sănătos', 'suplimente sală'],
  'Suplimente alimentare pentru sală': ['suplimente alimentare', 'suplimente sală', 'masă musculară', 'slăbit sănătos'],
  'Antrenament sală – ce mănânci înainte și după': ['antrenament sală', 'pre workout meal', 'pre workout food', 'antrenamente pentru forță', 'masă musculară'],
  'Mic dejun sănătos – cremă de orez și ovăz': ['mic dejun sănătos', 'mic dejun rapid', 'mic dejun idei', 'cremă de orez', 'porridge'],
  'Vitamine și minerale – suplimente alimentare': ['suplimente alimentare', 'suplimente naturale', 'vitamine', 'magneziu tipuri'],
  'Produse Prime Supplements': ['suplimente alimentare', 'suplimente sală', 'masă musculară', 'prime supplements'],
  'Haine de sală Prime Supplements': ['haine de sală', 'haine pentru sală', 'haine de sala sport', 'prime supplements'],
};

// Pe etichetă (tag): expresia principală, pusă prima.
const PE_TAG = {
  'PRE-WORKOUT': ['pre workout'], 'PRE-WORKOUT & INTRA-WORKOUT': ['pre workout'],
  'AMINOACIZI': ['aminoacizi esențiali', 'recuperare după antrenament'],
  'VITAMINE ȘI MINERALE': ['vitamine și minerale'], 'VITAMINE': ['vitamine'], 'MINERALE': ['magneziu', 'minerale'],
  'ARZĂTOARE DE GRĂSIMI': ['slăbit sănătos', 'slăbit burta'], 'SĂNĂTATE': ['sănătate', 'suplimente naturale'],
  'PROTEINE': ['proteină whey', 'proteine sală'], 'ALIMENTE': ['alimente pentru masa musculară'],
  'CREATINĂ': ['creatină monohidrat', 'creatina cum se ia'], 'BATOANE PROTEICE': ['gustări sănătoase', 'batoane proteice'],
  'CREMĂ DE OREZ ȘI OVĂZ': ['cremă de orez', 'mic dejun sănătos', 'mic dejun rapid'], 'PACHET': ['pachet suplimente'],
  'SUPLIMENTE DIN PLANTE': ['suplimente naturale'], 'BĂUTURI INSTANT': ['băuturi sănătoase'], 'ACCESORII SALĂ': ['accesorii sală'],
  'COLAGEN': ['colagen'], 'SUPLIMENTE PENTRU SĂNĂTATE': ['suplimente naturale'], 'FIBRE ȘI DIGESTIE': ['fibre', 'digestie'],
  'GAINER': ['gainer', 'masă musculară'], 'OMEGA-3': ['omega 3'], 'SHAKERE': ['shaker proteine', 'accesorii sală'],
  'MAIOURI': ['maiou sală', 'maiou bărbați'], 'PANTALONI DE TRENING': ['pantaloni de trening bărbați'], 'PANTALONI': ['pantaloni sală'],
  'PANTALONI SCURȚI': ['pantaloni scurți sală'], 'HAINE DE SALĂ': ['haine de sală'], 'TRICOURI': ['tricou sală', 'tricou oversized'],
  'HANORACE': ['hanorac bărbați', 'hanorac negru'], 'ÎMBRĂCĂMINTE': ['îmbrăcăminte fitness'],
};

const SRC = [['pinuri-articole', a => a.board], ['pinuri-produse', () => 'Produse Prime Supplements'], ['pinuri-haine', () => 'Haine de sală Prime Supplements']];
for (const [dir, boardOf] of SRC) {
  const f = dir + '/lista.json'; const l = JSON.parse(fs.readFileSync(f, 'utf8')); let n = 0;
  for (const a of l) {
    if (a.board && PANOURI[a.board]) a.board = PANOURI[a.board];
    if (a.programat_pinterest || a.postat_acum) continue; // deja pe Pinterest: nu se schimbă
    const kw = [...(PE_TAG[a.tag] || []), ...(PE_PANOU[boardOf(a)] || [])];
    a.keywords = [...new Set(kw)].slice(0, 7).join(', '); n++;
  }
  fs.writeFileSync(f, JSON.stringify(l, null, 1)); console.log(dir, 'cuvinte-cheie noi:', n);
}
