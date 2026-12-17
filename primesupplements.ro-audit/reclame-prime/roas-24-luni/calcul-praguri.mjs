// Pragurile de ROAS rentabil pentru Prime Supplements (17.12.2026).
// Toate intrările sunt agregate (fără date personale); sursele sunt în ANALIZA-ROAS-RENTABIL-24-LUNI-2026-12-17.md.
const MARJA = 0.17;                 // strictă, Reclame Prime (MARJA-MEDIE-2026-11-19.md)
const MARJA_CONT = 0.282 * (1 - 0.155); // contabilă (SAGA, 15.12), pe vânzarea cu TVA ≈ 0,238

// Cohorte Shopify (clienți creați în lună, cu ≥1 comandă; suma totală plafonată la 3.000 lei/client ca să scoatem revânzătorii)
const coh = {
  iul25: { clienti: 190, luni: 17, ltv: 729, ltvBrut: 908, prima: 339, revin: 0.332 },
  ian26: { clienti: 126, luni: 11, ltv: 557, ltvBrut: 605, prima: 325, revin: 0.286 },
};
const M12 = coh.ian26.ltv / coh.ian26.prima;          // ≈ 1,71 (11 luni)
const M17 = coh.iul25.ltv / coh.iul25.prima;          // ≈ 2,15
const M24 = M17 + (M17 - M12) / (17 - 11) * 7 * 0.5;  // extrapolare prudentă (jumătate din ritm) ≈ 2,4
const H = 0.6;                                         // clienții din reclame revin cu 40 % mai rar (prudent)
const ad = (M) => 1 + H * (M - 1);
const INCR_RET = 0.5;                                  // jumătate din comenzile clienților vechi ar fi venit oricum

const F = (s, M) => s * ad(M) + (1 - s) * INCR_RET;   // valoare reală la 1 leu de vânzare atribuită
const prag = (m, s, M) => 1 / (m * F(s, M));

const tipuri = [
  { tip: 'Campanii pe clienți noi (Meta rece, Search generic, cremă de orez)', s: 0.85 },
  { tip: 'Mix actual (55 % clienți noi, Shopping/Search Whey)', s: 0.55 },
  { tip: 'Brand Protect / public cald (30 % clienți noi)', s: 0.30 },
];
const out = { M12, M17, M24, M12ad: ad(M12), M24ad: ad(M24), tabel: [] };
for (const t of tipuri) out.tabel.push({
  ...t,
  primaComanda: prag(MARJA, t.s, 1),
  luni12: prag(MARJA, t.s, M12), luni24: prag(MARJA, t.s, M24),
  luni12Cont: prag(MARJA_CONT, t.s, M12), luni24Cont: prag(MARJA_CONT, t.s, M24),
});
// Rezultatul lunar la 4.000 lei, pe ROAS
const B = 4000;
out.bani = [3, 3.5, 4, 4.5, 5, 5.88, 7].map((r) => ({
  roas: r,
  primaComanda: B * (r * MARJA - 1),
  in24luni_mix70: B * (r * MARJA * F(0.7, M24) - 1),
}));
// Pragul strict în funcție de marjă
out.marja = [0.17, 0.18, 0.19, 0.20, 0.22].map((m) => ({ marja: m, prag: 1 / m }));
console.log(JSON.stringify(out, (k, v) => typeof v === 'number' ? Math.round(v * 100) / 100 : v, 2));
