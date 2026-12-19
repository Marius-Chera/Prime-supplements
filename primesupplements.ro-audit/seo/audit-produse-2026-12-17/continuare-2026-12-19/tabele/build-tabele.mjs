// Refă tabelele de produs (sub 800 px) la rezoluție dublă, în același stil (19.12.2026).
// Rulare: node build-tabele.mjs  → out/*.jpg (Chrome headless, scale 2)
import fs from 'fs'; import { execFileSync } from 'child_process'; import path from 'path';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const css = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap');
*{box-sizing:border-box;margin:0;padding:0}html,body{background:#fff}
body{font-family:Inter,'Segoe UI',Arial,sans-serif;color:#222;font-size:13px;padding:0 0 10px}
table{width:100%;border-collapse:collapse}td,th{text-align:left;font-weight:400;vertical-align:middle}
th{font-weight:600}tr:nth-child(even) td{background:#ececec}`;
const tabele = {
 'water_out': { w: 487, rows: [['Valori nutriționale','Porție: 3 capsule'],
  ['Extract din rădăcină de păpădie (Taraxacum officinale)','400 mg'],['- din care inulină','8 mg'],
  ['Extract din frunze de mesteacăn (Betula pendula)','300 mg'],['- din care hiperozide','7,5 mg'],
  ['Extract din rădăcină de sparanghel (Asparagus officinalis)','300 mg'],
  ['Extract din frunze de ceai verde (Camellia sinensis)','300 mg'],['- din care polifenoli','285 mg'],['- din care catechine','210 mg'],
  ['Extract din frunze de coada-calului (Equisetum arvense)','200 mg'],
  ['Extract din frunze de frasin european (Fraxinus excelsior)','200 mg'],['- din care acid clorogenic','4 mg'],
  ['Extract din frunze de ortosifon (Orthosiphon stamineus)','200 mg'],['- din care sinensetină','0,4 mg'],
  ['Extract din fructe de citrice (Citrus aurantium)','100 mg'],['- din care sinefrine','6 mg'],
  ['Potasiu','375 mg (18,8% VNR*)'],['Magneziu','75 mg (20% VNR*)'],['Vitamina C','80 mg (100% VNR*)']],
  note: '*VNR – valori nutriționale de referință', pad: '15px 6px', col2: 142, size: 12 },
 'nitrox3D': { w: 733, rows: [['Valori nutritive','1 porție (25 g)','100 g'],
  ['L-citrulină','6000 mg','30000 mg'],['L-arginină AKG','4420 mg','22100 mg'],['Tri-creatină-citrat','2000 mg','10000 mg'],
  ['Beta-alanină','2000 mg','10000 mg'],['Taurină','1500 mg','7500 mg'],['L-tirozină','1000 mg','5000 mg'],
  ['L-teanină','400 mg','2000 mg'],['Cafeină','200 mg','1000 mg'],['Zinc (citrat de zinc)','40 mg','200 mg'],
  ['Extract de piper negru (Piper nigrum)','6 mg','30 mg'],['- din care piperină','5,7 mg','28,5 mg'],
  ['Acid nicotinic','0,30 mg (3%*)','1,5 mg (15%*)'],['Cianocobalamină (vitamina B12)','0,8 µg (32%*)','4 µg (160%*)']],
  note: '*DZR – doza zilnică recomandată', pad: '22px 16px', col2: 180, col3: 152, margin: '0 0 0 22px' },
 'maiou_fuel': { w: 1092, rows: [['Ghid mărimi','','','',''],['Dimensiune','S','M','L','XL'],
  ['Lățime piept (cm)','50','52','54','56'],['Lățime bazin (cm)','53','56','59','62'],['Lungime totală (cm)','79','80','81','82']],
  pad: '34px 24px', boldFirst: true, size: 15, cols: [530, 140, 140, 140, 142] },
};
fs.mkdirSync('out', { recursive: true });
for (const [nume, t] of Object.entries(tabele)) {
  const tr = t.rows.map((r, i) => '<tr>' + r.map((c, j) => {
    const tag = i === 0 ? 'th' : 'td';
    const b = t.boldFirst && j === 0 && i > 0 ? ` style="font-weight:600"` : '';
    return `<${tag}${b}>${c}</${tag}>`; }).join('') + '</tr>').join('');
  const cols = t.cols ? t.cols.map(w => `<col style="width:${w}px">`).join('') : `<col><col style="width:${t.col2}px">${t.col3 ? `<col style="width:${t.col3}px">` : ''}`;
  const html = `<!doctype html><meta charset="utf-8"><style>${css} td,th{padding:${t.pad}} body{font-size:${t.size || 13}px;width:${t.w}px}
   .w{margin:${t.margin || 0}} .n{padding:22px ${t.margin ? '0 0 0' : '6px'};font-size:${t.size || 13}px}</style>
   <div class="w"><table><colgroup>${cols}</colgroup>${tr}</table>${t.note ? `<p class="n">${t.note}</p>` : ''}</div>`;
  fs.writeFileSync(`${nume}.html`, html);
}
// înălțimea fiecărei pagini se măsoară întâi (dump-dom nu dă înălțimea), deci folosim o fereastră mare și tăiem cu PowerShell .NET după
for (const nume of Object.keys(tabele)) {
  const t = tabele[nume];
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2',
    `--window-size=${t.w},1400`, `--screenshot=${path.resolve('out', nume + '-brut.png')}`, `file:///${path.resolve(nume + '.html').replace(/\\/g, '/')}`], { stdio: 'ignore' });
  console.log('randat', nume);
}
