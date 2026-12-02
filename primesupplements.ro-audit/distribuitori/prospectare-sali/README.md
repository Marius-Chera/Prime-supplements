# Prospectarea sălilor prin e-mail (din 1.12.2026)

Cererea lui Marius (1.12): „o sa cautam o baza de date cu toate salile din tara si le dam mail de la mine de pe adresa de pe yahoo la fiecare sala in parte si le propunem colaboarea…”. Excludere: „firmele la care am facturat deja in ultimele 90 zile in oblio nu le mai contactam”. Ordinea (prin sesiunea Portal B2B): „acceseaza prima data judetele unde NU SUNTEM apoi cauta in toata tara unde NU SUNTEM”.

| Fișier | Ce e |
|---|---|
| `build-baza-sali.mjs` | Generează baza de date. Surse: OpenStreetMap + Nominatim + site-urile publice ale sălilor (e-mail, telefon, CUI). Exclude firmele facturate în ultimele 90 de zile (Prime B2B ← Oblio). Prioritatea 1 = județele fără parteneri pe harta portofoliului național. |
| `BAZA-SALI.csv` | Lista, de deschis în Excel (`;`). Coloana `de_trimis` = da/nu. Coloanele `stare_trimitere`, `data_trimiterii`, `raspuns` se completează la trimitere. |
| `STATISTICI.md` | Numerele de la ultima rulare. |
| `build-prezentare-sali.mjs` → `PREZENTARE-COLABORARE-SALI-2026-12-01.html/.pdf` | Prezentarea de 4 pagini, atașată la e-mail. Nu conține numele clienților. |
| `EMAIL-PROPUNERE-SALI-2026-12-01.md` | Textul e-mailului (varianta A pentru săli noi, varianta B pentru clienți mai vechi) și regulile de trimitere. |
| `onrc-sali.mjs` → `FIRME-FITNESS-ONRC.csv`, `STATISTICI-ONRC.md` | Baza totală (1.12): toate firmele active din România autorizate pe CAEN 9313, din datele publice ONRC (data.gov.ro) verificate la ANAF (activitate principală, stare, telefon). Fără PFA/II/IF și fără e-mail (registrul nu le are). Fișierele ONRC (~1,2 GB) se descarcă în `data/onrc/` (nu intră în repo); serverul nu reia descărcările întrerupte, deci se reîncearcă de la zero. |
| `tabel-100-sali.mjs` → `TABEL-100-SALI-NEFACTURATE.csv` | Tabelul de sunat/scris (3.12): 100 de săli cu telefon (81 și cu e-mail) la care nu am facturat niciodată (verificat după CUI și denumire în clienții Oblio). Întâi județele fără parteneri, apoi restul. Coloane libere `sunat` și `raspuns`. |
| `data/baza-sali.json` | Aceeași listă, în JSON. Cache-urile (OSM, Nominatim, site-uri, clienți) nu intră în repo (`.gitignore`). |

## Rulare
```powershell
node build-baza-sali.mjs
```
Cu `--offline` doar recalculează din cache. Clienții se citesc din D1 `prime-b2b` cu wrangler (`XDG_CONFIG_HOME=~/.wrangler-prime`, doar citire).

PDF-ul: `node build-prezentare-sali.mjs`, apoi Chrome headless `--print-to-pdf` (comanda e în JURNAL, la 1.12).

## Reguli
- Fiecare sală primește un e-mail separat, de pe marius.chera@yahoo.com, trimis din Chrome-ul real al lui Marius (Claude in Chrome).
- Loturi de 20–25 pe zi, fiecare trimis doar după „da”-ul lui Marius.
- Cine răspunde „NU” nu mai primește nimic.
- Excluse automat: studiourile de pilates, yoga, dans și EMS, sălile din hoteluri, adresele duplicate (aceeași firmă cu mai multe filiale primește un singur e-mail) și firmele facturate în ultimele 90 de zile.
- Rândurile marcate „de verificat” nu se trimit până nu le confirmă Marius.

## Limite cunoscute (1.12)
- OpenStreetMap are 639 de săli în România, dar doar o parte au site sau e-mail. Prima rulare a dat 356 de rânduri, din care 37 cu e-mail de trimis. În cele 11 județe fără parteneri au ieșit doar 2.
- Google Maps are mult mai multe săli. Citirea automată a datelor lui a fost refuzată de verificarea de permisiuni a lui Claude. Site-ul 7card blochează accesul automat. Variantele pentru a mări lista sunt în `DE-FACUT.md`.
