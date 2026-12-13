// usage: node fetch.mjs cui1 cui2 ... -> prints JSON lines per cui with 2022-2025
const cuis = process.argv.slice(2);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const out = [];
for (const cui of cuis) {
  const rec = { cui, ani: {} };
  for (const an of [2022, 2023, 2024, 2025]) {
    try {
      const r = await fetch(`https://webservicesp.anaf.ro/bilant?an=${an}&cui=${cui}`);
      const d = await r.json();
      if (d.deni) { rec.deni = d.deni; rec.caen = d.caen; rec.den_caen = d.den_caen; }
      const g = k => (d.i || []).find(x => x.indicator === k)?.val_indicator ?? null;
      if (d.i && d.i.length) rec.ani[an] = { ca: g('I13'), profit: (g('I18') || 0) - (g('I19') || 0), ang: g('I20') };
    } catch (e) { rec.ani[an] = { err: String(e) }; }
    await sleep(250);
  }
  out.push(rec);
  console.error(cui, rec.deni, JSON.stringify(rec.ani[2025] || {}));
}
const fs = await import('fs');
const prev = fs.existsSync('rez.json') ? JSON.parse(fs.readFileSync('rez.json')) : [];
const map = Object.fromEntries(prev.map(x => [x.cui, x]));
for (const r of out) map[r.cui] = r;
fs.writeFileSync('rez.json', JSON.stringify(Object.values(map), null, 1));
