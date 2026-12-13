import fs from 'node:fs';
export function aplica(file, reps) {
  let s = fs.readFileSync(file, 'utf8');
  for (const [a, b] of reps) {
    const n = s.split(a).length - 1;
    if (n !== 1) { console.error(`FRAGMENT găsit de ${n} ori: ${a.slice(0, 80)}`); process.exit(1); }
    s = s.replace(a, () => b);
  }
  fs.writeFileSync(file, s);
  console.log('ok', file.split('/').pop(), reps.length, 'înlocuiri');
}
