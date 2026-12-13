# Sportivii cu voucher de contract: care se merită (13.12.2026)

Cererea lui Marius: „fa o analiza ce sportivi se merita sa ii mai tinem si care nu ?”, apoi „cei cu vouchere”.

## Metoda
- **Perioada:** iunie–noiembrie 2026 (6 luni pline). Toate cifrele sunt pe lună.
- **Vânzări:** comenzile atribuite sportivului prin cod și link, din Prime Afiliați (tabelul `referrals`: istoricul UpPromote importat plus comenzile proprii), fără cele anulate sau respinse.
- **Profit adus** = vânzări fără TVA × marjă brută, apoi scădem:
  - 1,5 % comisioane de plată;
  - 17,5 lei pe colet (curier și ambalaj);
  - comisionul sportivului la jumătate, pentru că persoanele fizice îl iau tot în voucher, care ne costă ~0,48 lei pe leu.
- **Marja brută:** se calculează din produsele vândute efectiv prin fiecare sportiv, cu costurile Oblio din Prime Afiliați. Media este 33 %, adică după reducerea de 10 % a clientului.
- **Costul voucherului:**
  1. cel real din `COST-REAL-VOUCHERE-CONTRACT-2026-12-13.md`, pe lunile în care l-a folosit;
  2. „de acum încolo”: voucherul lunar de azi × 0,485, dacă îl folosește în fiecare lună.
- **Pragul:** un voucher se plătește singur până la `profit pe lună / 0,485` lei.

## Ce nu prinde calculul
- O parte din cumpărători ar fi comandat și fără codul sportivului. Profitul real adus e, deci, mai mic decât cel de aici.
- Nu se măsoară valoarea de imagine: concursuri, poze, postări, prezența în sală.
- Sportivii fără cod de afiliat apar cu vânzări 0, chiar dacă aduc clienți altfel.

## Rezultat pe categorii
Numele sunt în varianta locală `D:\Prime Supplements\rapoarte-private\SPORTIVI-CU-VOUCHER-MERITA-2026-12-13.md` și în chat, nu în repo, din cauza regulii despre datele personale ale afiliaților.

| Categorie | Sportivi | Ce înseamnă |
|---|---:|---|
| Se merită clar | 14 | Profitul adus e de 1,5–4 ori costul voucherului. |
| Vând, dar voucherul e prea mare | 5 | Profitul acoperă un voucher de 500–1.300 lei, nu pe cel de 1.000–1.500. De renegociat. |
| Nu se merită pe vânzări | 3 (+2 prea noi sau în probă) | 0–200 lei vânzări pe lună sau niciun cod. Rămân doar dacă îi ținem pentru imagine. |

## Recalculare
`calcul-vouchere-contract/merita-sportivi.mjs`. Folosește aceleași exporturi ca `calc-vouchere.mjs`, plus `referrals` și `referral_items` din D1 `prime-afiliati`.

## Lămurit pe 13.12.2026
Voucherul „EDUARD400” e al sportivului cu codul `Edu10`. Marius: îl primește „doar dacă vinde de peste 3000 lei cu codul lui conform contractului”.

- **Vânzările cu codul (cu TVA):** septembrie 1.746 lei, octombrie 3.187, noiembrie 3.912, decembrie (până pe 13) 1.490.
- **Pragul de 3.000 lei:** a fost atins în octombrie și noiembrie. În septembrie nu a fost atins, dar voucherul s-a dat totuși.
- **TVA:** dacă pragul se socotește fără TVA, octombrie are 2.634 lei, deci sub prag.
- **Concluzie:** se merită. La vânzări peste 3.000 lei aduce ~490 lei profit, iar voucherul de 400 ne costă ~194.
- **Coduri lămurite de Marius:** trei sportivi cu voucher, trecuți inițial ca „fără cod”, au de fapt cod de afiliat (`Rammy10`, `Icce10`, `Bty`). Unul a trecut la „se merită”, unul la „voucher prea mare” și unul la „prea nou”. Numele sunt doar în varianta locală.
- **Fără voucher lunar:** potrivit lui Marius (13.12), unul dintre cei trecuți la „voucher prea mare” nu are voucher lunar. Cele două coduri de câte 1.000 lei din septembrie 2025 și septembrie 2026 au fost ocazionale, așa că a fost scos din categorii.
