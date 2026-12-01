#!/usr/bin/env node
// Baza de date cu sălile de fitness din România, pentru prospectarea prin e-mail (cererea lui Marius, 1.12.2026).
//
// Surse (toate publice și gratuite):
//   1. OpenStreetMap (Overpass API): leisure=fitness_centre + sport=fitness/bodybuilding/crossfit.
//   2. Nominatim (OSM): orașul și județul pentru sălile fără adresă completă (1 cerere/secundă, cu cache).
//   3. Site-ul public al fiecărei săli (prima pagină + pagina de contact): e-mail, telefon, CUI.
// Excludere (regula lui Marius, 1.12): firmele facturate în Oblio în ultimele 90 de zile nu se contactează.
//   Sursa: Prime B2B (D1 prime-b2b, tabelul clienti, ultima_factura, sincronizat din Oblio), doar citire.
//   Potrivirea: CUI (de pe site), domeniul e-mailului, sau numele + orașul (marcate „de verificat”).
//
// Rulare (din acest folder):  node build-baza-sali.mjs            → descarcă/actualizează tot (cache în data/)
//                             node build-baza-sali.mjs --offline  → doar recalculează din cache
// Ieșire: BAZA-SALI.csv (de deschis în Excel), data/baza-sali.json, STATISTICI.md

import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const DATA = path.join(DIR, 'data');
fs.mkdirSync(DATA, { recursive: true });
const OFFLINE = process.argv.includes('--offline');
const UA = 'prime-prospectare-sali/1.0 (+https://primesupplements.ro)';
const AZI = new Date();
const PRAG_90 = new Date(AZI.getTime() - 90 * 864e5).toISOString().slice(0, 10);
const sleep = ms => new Promise(r => setTimeout(r, ms));
const readJson = (f, def) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : def);
const writeJson = (f, v) => fs.writeFileSync(f, JSON.stringify(v, null, 1));

const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/\b(s\.?c\.?|s\.?r\.?l\.?|s\.?a\.?|srl|pfa|ii|asociatia|clubul|club sportiv|cs|gym|fitness|sala|sport|center|centre|club|studio)\b/g, ' ')
  .replace(/[^a-z0-9]+/g, ' ').trim();
const domeniu = u => { try { return new URL(/^https?:/.test(u) ? u : 'http://' + u).hostname.replace(/^www\./, '').toLowerCase(); } catch { return ''; } };

const JUDETE = { 'Alba': 'AB', 'Arad': 'AR', 'Argeș': 'AG', 'Bacău': 'BC', 'Bihor': 'BH', 'Bistrița-Năsăud': 'BN', 'Botoșani': 'BT', 'Brăila': 'BR', 'Brașov': 'BV', 'București': 'B', 'Buzău': 'BZ', 'Călărași': 'CL', 'Caraș-Severin': 'CS', 'Cluj': 'CJ', 'Constanța': 'CT', 'Covasna': 'CV', 'Dâmbovița': 'DB', 'Dolj': 'DJ', 'Galați': 'GL', 'Giurgiu': 'GR', 'Gorj': 'GJ', 'Harghita': 'HR', 'Hunedoara': 'HD', 'Ialomița': 'IL', 'Iași': 'IS', 'Ilfov': 'IF', 'Maramureș': 'MM', 'Mehedinți': 'MH', 'Mureș': 'MS', 'Neamț': 'NT', 'Olt': 'OT', 'Prahova': 'PH', 'Sălaj': 'SJ', 'Satu Mare': 'SM', 'Sibiu': 'SB', 'Suceava': 'SV', 'Teleorman': 'TR', 'Timiș': 'TM', 'Tulcea': 'TL', 'Vâlcea': 'VL', 'Vaslui': 'VS', 'Vrancea': 'VN' };
const codJudet = s => {
  if (!s) return '';
  const n = norm(s.replace(/^jude[tț]ul\s+/i, '').replace(/^municipiul\s+/i, ''));
  for (const [k, v] of Object.entries(JUDETE)) if (norm(k) === n) return v;
  if (/bucure/.test(n)) return 'B';
  return '';
};

// ---------- 1. OpenStreetMap ----------
async function osm() {
  const f = path.join(DATA, 'osm.json');
  if (OFFLINE || (fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < 7 * 864e5)) return readJson(f).elements;
  const q = '[out:json][timeout:180];area["ISO3166-1"="RO"][admin_level=2]->.ro;(nwr["leisure"="fitness_centre"](area.ro);nwr["sport"~"fitness|bodybuilding|crossfit"]["leisure"!="pitch"](area.ro););out center tags;';
  const r = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', headers: { 'User-Agent': UA, 'Content-Type': 'application/x-www-form-urlencoded' }, body: 'data=' + encodeURIComponent(q) });
  if (!r.ok) throw new Error('Overpass ' + r.status);
  const j = await r.json(); writeJson(f, j); return j.elements;
}

// ---------- 2. Nominatim: oraș + județ ----------
async function geocodare(sali) {
  const f = path.join(DATA, 'nominatim-cache.json');
  const cache = readJson(f, {});
  let noi = 0;
  for (const s of sali) {
    if (s.oras && s.judet) continue;
    const k = `${s.lat.toFixed(4)},${s.lon.toFixed(4)}`;
    if (!cache[k] && !OFFLINE) {
      try {
        const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=10&accept-language=ro&lat=${s.lat}&lon=${s.lon}`, { headers: { 'User-Agent': UA } });
        if (r.ok) { const a = (await r.json()).address || {}; cache[k] = { oras: a.city || a.town || a.village || a.municipality || '', judet: a.county || a.state || '' }; }
      } catch { /* rămâne gol */ }
      if (++noi % 25 === 0) { writeJson(f, cache); process.stdout.write(`  nominatim ${noi}\n`); }
      await sleep(1100);
    }
    const c = cache[k];
    if (c) { s.oras ||= c.oras; s.judet ||= codJudet(c.judet) || (/bucure/i.test(c.oras) ? 'B' : ''); }
  }
  writeJson(f, cache);
}

// ---------- 3. Site-urile sălilor ----------
const RE_EMAIL = /[a-z0-9][a-z0-9._%+-]{0,40}@[a-z0-9.-]+\.[a-z]{2,10}/gi;
const EMAIL_RAU = /\.(png|jpe?g|gif|webp|svg|css|js)$|sentry|wixpress|example\.|domain\.|yourdomain|@2x|godaddy|cloudflare|wordpress\.com$|schema\.org|placeholder/i;
const RE_TEL = /(?:\+?40|0)[\s.\-]?(?:7\d{2}|2\d{2}|3\d{2})[\s.\-]?\d{3}[\s.\-]?\d{3}/g;
const RE_CUI = /(?:C\.?U\.?I\.?|C\.?I\.?F\.?|cod (?:unic de inregistrare|fiscal|de identificare fiscal[aă]))\s*[:.\-]?\s*(?:RO\s?)?(\d{6,10})/i;
const cfDecode = hex => { const k = parseInt(hex.slice(0, 2), 16); let o = ''; for (let i = 2; i < hex.length; i += 2) o += String.fromCharCode(parseInt(hex.slice(i, i + 2), 16) ^ k); return o; };

async function ia(url) {
  const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 12000);
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; ' + UA + ')', 'Accept-Language': 'ro,en' }, redirect: 'follow', signal: ac.signal });
    if (!r.ok || !/html/.test(r.headers.get('content-type') || '')) return null;
    return { html: (await r.text()).slice(0, 800000), url: r.url };
  } catch { return null; } finally { clearTimeout(t); }
}

function extrage(html) {
  const text = html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ');
  const emails = new Set();
  for (const m of html.matchAll(/mailto:([^"'?>\s]+)/gi)) emails.add(decodeURIComponent(m[1]).toLowerCase());
  for (const m of html.matchAll(/data-cfemail="([0-9a-f]+)"/gi)) emails.add(cfDecode(m[1]).toLowerCase());
  for (const m of text.replace(/<[^>]+>/g, ' ').matchAll(RE_EMAIL)) emails.add(m[0].toLowerCase());
  const plain = text.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ');
  const tel = new Set([...plain.matchAll(RE_TEL)].map(m => m[0].replace(/[\s.\-]/g, '').replace(/^\+?40/, '0')));
  for (const m of html.matchAll(/tel:([+\d\s.\-]{9,16})/gi)) tel.add(m[1].replace(/[\s.\-]/g, '').replace(/^\+?40/, '0'));
  const cui = (plain.match(RE_CUI) || [])[1] || '';
  return { emails: [...emails].filter(e => !EMAIL_RAU.test(e)), tel: [...tel].filter(t => t.length === 10), cui };
}

async function crawl(sali) {
  const f = path.join(DATA, 'site-cache.json');
  const cache = readJson(f, {});
  const deFacut = [...new Set(sali.map(s => s.site).filter(u => u && !/facebook|instagram|tiktok|google\.|linktr/i.test(u)))].filter(u => !cache[u]);
  if (OFFLINE) return cache;
  let gata = 0;
  const lucru = async () => {
    while (deFacut.length) {
      const u = deFacut.shift();
      const start = /^https?:/.test(u) ? u : 'https://' + u;
      const acasa = await ia(start) || await ia(start.replace('https://', 'http://'));
      const rez = { emails: [], tel: [], cui: '', ok: !!acasa };
      if (acasa) {
        const pagini = [acasa.html];
        const linkuri = [...acasa.html.matchAll(/href="([^"#]+)"/gi)].map(m => m[1])
          .filter(h => /contact|despre|about|termeni|confidential|gdpr|anpc/i.test(h)).slice(0, 25);
        const vazute = new Set();
        for (const h of linkuri) {
          let abs; try { abs = new URL(h, acasa.url).href; } catch { continue; }
          if (domeniu(abs) !== domeniu(acasa.url) || vazute.has(abs) || vazute.size >= 3) continue;
          vazute.add(abs); const p = await ia(abs); if (p) pagini.push(p.html);
        }
        for (const p of pagini) { const e = extrage(p); rez.emails.push(...e.emails); rez.tel.push(...e.tel); rez.cui ||= e.cui; }
        rez.emails = [...new Set(rez.emails)]; rez.tel = [...new Set(rez.tel)];
      }
      cache[u] = rez;
      if (++gata % 20 === 0) { writeJson(f, cache); process.stdout.write(`  site-uri ${gata}\n`); }
    }
  };
  await Promise.all(Array.from({ length: 6 }, lucru));
  writeJson(f, cache);
  return cache;
}

// ---------- 4. Clienții facturați (Prime B2B ← Oblio) ----------
function clientiB2b() {
  const f = path.join(DATA, 'clienti-b2b.json');
  if (!OFFLINE) {
    const cwd = path.resolve(DIR, '../../../../prime-b2b');
    const sql = 'SELECT cui, denumire, oras, judet, email, ultima_factura FROM clienti';
    const out = execSync(`npx wrangler d1 execute prime-b2b --remote --json --command "${sql}"`, { cwd, env: { ...process.env, XDG_CONFIG_HOME: path.join(process.env.USERPROFILE || process.env.HOME, '.wrangler-prime') }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], shell: true });
    const rows = JSON.parse(out)[0].results.map(r => ({ ...r, email_domeniu: domeniu((r.email || '').split('@')[1] || '') }));
    rows.forEach(r => delete r.email);
    writeJson(f, { _sursa: 'Prime B2B (D1 prime-b2b, clienti, sincronizat din Oblio), citit ' + AZI.toISOString().slice(0, 10), clienti: rows });
  }
  return readJson(f).clienti;
}

// ---------- Clasificare ----------
const RE_STUDIO = /pilates|yoga|dans|dance|balet|ballet|zumba|ems\b|xbody|x-body|miha bodytec|aerobic|kangoo|pole|stretch|kids|copii|fizio|kineto|recuperare|masaj|spa\b|piscin|bazin|tenis|karate|judo|box(?!ing gym)|arte martiale|mma|aikido|taekwondo|escalad|climb|hotel|hostel|resort|pensiune/i;
const LANTURI = [[/stay ?fit/i, 'Stay Fit Gym'], [/18 ?gym/i, '18GYM'], [/world ?class/i, 'World Class'], [/^be ?fit\b/i, 'BeFIT'], [/smart ?fit/i, 'SmartFit'], [/downtown fitness/i, 'Downtown Fitness'], [/nr ?1 fitness|number one fitness/i, 'Nr1 Fitness'], [/fit ?tech/i, 'FitTech'], [/7 ?card/i, '7card'], [/gold'?s gym/i, "Gold's Gym"], [/sky ?gym/i, 'Sky Gym'], [/flex ?gym/i, 'Flex Gym'], [/iron ?gym/i, 'Iron Gym']];

async function main() {
  console.log('1. OpenStreetMap…');
  const el = await osm();
  let sali = el.filter(e => e.tags?.name).map(e => {
    const t = e.tags, g = k => t[k] || t['contact:' + k] || '';
    return {
      osm: `${e.type}/${e.id}`, nume: t.name.trim(), lat: e.lat ?? e.center?.lat, lon: e.lon ?? e.center?.lon,
      adresa: [t['addr:street'], t['addr:housenumber']].filter(Boolean).join(' '), oras: t['addr:city'] || '', judet: codJudet(t['addr:county'] || t['addr:state'] || ''),
      email: g('email').toLowerCase(), telefon: g('phone').replace(/[\s.\-]/g, '').replace(/^\+?40/, '0'), site: g('website'), facebook: g('facebook'), operator: t.operator || '',
    };
  });
  // dubluri OSM (același nume, <300 m)
  const unice = [];
  for (const s of sali) if (!unice.some(u => norm(u.nume) === norm(s.nume) && Math.hypot(u.lat - s.lat, u.lon - s.lon) < 0.003)) unice.push(s);
  sali = unice;
  console.log(`   ${sali.length} săli cu nume`);

  console.log('2. Oraș + județ (Nominatim)…'); await geocodare(sali);
  console.log('3. Site-uri…'); const site = await crawl(sali);
  console.log('4. Clienți facturați…'); const clienti = clientiB2b();
  const recenti = clienti.filter(c => c.ultima_factura && c.ultima_factura >= PRAG_90);
  const GRATUIT = /^(gmail|yahoo|ymail|hotmail|outlook|live|icloud|aol|mail|protonmail|gmx|zoho).[a-z.]+$/;
  const cuiRec = new Set(recenti.map(c => String(c.cui))), domRec = new Set(recenti.map(c => c.email_domeniu).filter(d => d && !GRATUIT.test(d)));
  const parteneri = readJson(path.resolve(DIR, '../../agenti/data/parteneri-pj-2026-11-26.json')).parteneri;

  for (const s of sali) {
    const w = site[s.site] || {};
    s.emailuri_site = (w.emails || []).filter(e => e !== s.email);
    if (!s.email && s.emailuri_site.length) {
      const d = domeniu(s.site);
      s.email = s.emailuri_site.find(e => e.endsWith('@' + d)) || s.emailuri_site.find(e => /^(office|contact|info|hello|receptie|salut)@/.test(e)) || s.emailuri_site[0];
    }
    if (!s.telefon && w.tel?.length) s.telefon = w.tel[0];
    s.cui = w.cui || '';
    s.sursa = ['OSM', w.ok ? 'site' : ''].filter(Boolean).join(' + ');
    const lant = LANTURI.find(([re]) => re.test(s.nume));
    s.tip = lant ? 'lanț' : RE_STUDIO.test(s.nume) ? 'studio (exclus)' : 'sală';
    s.lant = lant ? lant[1] : '';
    // excludere 90 de zile + semnalare clienți mai vechi
    const n = norm(s.nume), dom = [domeniu(s.site), s.email.split('@')[1] || ''].find(d => d && !GRATUIT.test(d) && !/facebook|instagram/.test(d)) || '';
    const potrivireNume = c => n.length >= 4 && norm(c.denumire).includes(n) && (!s.oras || norm(c.oras || '') === norm(s.oras));
    if ((s.cui && cuiRec.has(s.cui)) || (dom && domRec.has(dom))) s.relatie = 'facturat <90 zile (exclus)';
    else if (recenti.some(potrivireNume)) s.relatie = 'posibil facturat <90 zile – de verificat';
    else if (clienti.some(c => (s.cui && String(c.cui) === s.cui) || potrivireNume(c)) || parteneri.some(p => norm(p[0]) && norm(p[0]) === n)) s.relatie = 'client mai vechi (fără factură în 90 de zile)';
    else if (parteneri.some(p => { const q = norm(p[0]); return q.length >= 3 && (n.startsWith(q) || q.startsWith(n)) && n.length >= 3 && norm(p[1]).split(' ')[0] === norm(s.oras).split(' ')[0]; })) s.relatie = 'posibil partener (portofoliu) – de verificat';
    else s.relatie = 'nou';
  }

  // lanțurile: un singur rând (sediul central), cu numărul de săli din OSM
  const randuri = [];
  for (const [, numeL] of LANTURI) {
    const din = sali.filter(s => s.lant === numeL); if (!din.length) continue;
    const cuEmail = din.find(s => s.email) || din[0];
    randuri.push({ ...cuEmail, nume: numeL + ' (sediul central)', oras: [...new Set(din.map(s => s.oras).filter(Boolean))].slice(0, 6).join(', '), adresa: `${din.length} săli în OSM`, judet: '', relatie: din.some(s => /exclus/.test(s.relatie)) ? 'facturat <90 zile (exclus)' : din.map(s => s.relatie).sort().find(r => r !== 'nou') || 'nou' });
  }
  randuri.push(...sali.filter(s => !s.lant));
  // Ordinea lui Marius (1.12): „acceseaza prima data judetele unde NU SUNTEM apoi cauta in toata tara”.
  // Prioritatea 1 = județ fără niciun partener pe harta portofoliului național (parteneri-pj, firme_pe_judet).
  const cuParteneri = new Set(Object.keys(readJson(path.resolve(DIR, '../../agenti/data/parteneri-pj-2026-11-26.json')).firme_pe_judet));
  for (const r of randuri) r.prioritate = r.tip === 'lanț' ? 3 : r.judet && !cuParteneri.has(r.judet) ? 1 : 2;
  randuri.sort((a, b) => a.prioritate - b.prioritate || (a.judet || 'ZZ').localeCompare(b.judet || 'ZZ') || (a.oras || '').localeCompare(b.oras || '') || a.nume.localeCompare(b.nume));
  // firma care operează sala (firme-sali.mjs: site + ANAF), dacă a fost căutată
  const FIRME = readJson(path.join(DATA, 'firme-sali.json'), {});
  for (const r of randuri) {
    const f = Object.values(FIRME).find(x => x.sala === r.nume && (x.oras || '') === (r.oras || ''));
    if (!f) continue;
    const a = (f.anaf || []).find(x => x.denumire);
    r.firma = a ? a.denumire : (f.firme[0] || '').replace(/^.*?(SC |S.C. )/i, '$1');
    if (a) { r.cui = a.cui; r.sediu_firma = a.adresa; }
    if (r.cui && cuiRec.has(String(r.cui))) r.relatie = 'facturat <90 zile (exclus)';
  }
  const vazut = new Map();
  for (const r of randuri) { if (!r.email) continue; const v = vazut.get(r.email); if (v) { v.filiale = (v.filiale || 1) + 1; r.duplicat_email = v.nume; } else vazut.set(r.email, r); }
  randuri.forEach((r, i) => (r.id = i + 1));

  const deTrimis = r => r.email && !r.duplicat_email && r.tip !== 'studio (exclus)' && !/exclus|de verificat/.test(r.relatie);
  const COL = ['id', 'prioritate', 'nume', 'firma', 'filiale', 'duplicat_email', 'tip', 'relatie', 'oras', 'judet', 'adresa', 'email', 'telefon', 'site', 'facebook', 'cui', 'sediu_firma', 'operator', 'sursa', 'osm'];
  const esc = v => { const s = String(v ?? ''); return /[",;\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
  fs.writeFileSync(path.join(DIR, 'BAZA-SALI.csv'), '﻿' + [[...COL, 'de_trimis', 'stare_trimitere', 'data_trimiterii', 'raspuns'].join(';'), ...randuri.map(r => [...COL.map(c => esc(r[c])), deTrimis(r) ? 'da' : 'nu', '', '', ''].join(';'))].join('\n'));
  writeJson(path.join(DATA, 'baza-sali.json'), { _generat: AZI.toISOString(), _prag_excludere: PRAG_90, sali: randuri });

  const nr = p => randuri.filter(p).length;
  const peJudet = {}; randuri.filter(deTrimis).forEach(r => (peJudet[r.judet || '?'] = (peJudet[r.judet || '?'] || 0) + 1));
  const md = `# Baza de săli – statistici (${AZI.toISOString().slice(0, 10)})

Generat de \`build-baza-sali.mjs\`. Excludere: facturat în Oblio de la ${PRAG_90} (${recenti.length} firme în Prime B2B).

| | Număr |
|---|---|
| Rânduri (lanțurile comasate) | ${randuri.length} |
| Săli / lanțuri (fără studiouri de pilates, yoga, EMS etc.) | ${nr(r => r.tip !== 'studio (exclus)')} |
| Cu e-mail | ${nr(r => r.email)} |
| Cu telefon | ${nr(r => r.telefon)} |
| Cu CUI găsit pe site | ${nr(r => r.cui)} |
| Excluse: facturate în ultimele 90 de zile | ${nr(r => /<90 zile \(exclus\)/.test(r.relatie))} |
| De verificat (nume asemănător cu un client recent) | ${nr(r => /de verificat/.test(r.relatie))} |
| Clienți mai vechi (se pot contacta, cu text de reluare) | ${nr(r => /mai vechi/.test(r.relatie))} |
| **De trimis (au e-mail, nu sunt excluse)** | **${nr(deTrimis)}** |

Prioritatea 1 (județe fără parteneri: ${[...new Set(randuri.filter(r => r.prioritate === 1).map(r => r.judet))].join(', ')}): **${nr(r => r.prioritate === 1 && deTrimis(r))}** de trimis.

De trimis, pe județe: ${Object.entries(peJudet).sort((a, b) => b[1] - a[1]).map(([j, n]) => `${j} ${n}`).join(' · ')}
`;
  fs.writeFileSync(path.join(DIR, 'STATISTICI.md'), md);
  console.log(md);
}

main().catch(e => { console.error(e); process.exit(1); });
