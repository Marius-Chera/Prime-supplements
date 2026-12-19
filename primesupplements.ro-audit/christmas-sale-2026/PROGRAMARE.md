# Christmas Sale 2026 – ce e construit și unde (13.12.2026)

## theMarketer – PROGRAMATE pe 13.12 (Marius: maximum 4 e-mailuri: 3 clienți + 1 sportivi, și 2 SMS-uri)
| Campanie | ID | Trimitere | Public | Stare |
|---|---|---|---|---|
| E-mail sportivi „începe luni” | ~~6b1ee1d22e4dd580340f6e4e~~ anulată | 19.12 10:00 | **mutat în Prime Afiliați**: toți afiliații activi (84 pe 13.12), vezi mai jos | PROGRAMAT în Prime Afiliați |
| 1 Teaser | 6b1ee22e99b2c164c50398ef | 20.12 18:00 | toți abonații (2.414) | ciornă, nu pleacă |
| 2 Lansare | 6b1ee28ab061533efe051a3d | 21.12 09:00 | toți abonații | PROGRAMAT |
| E-mail sportivi „live” | 6b1ee200a7f912da570cb58e | 21.12 11:00 | Sportivi BF 2026 1–4 din 4 | ciornă, nu pleacă |
| 3 Reamintire | 6b1ee2ce646615b90a055449 | 23.12 10:00 | toți abonații | PROGRAMAT |
| 4 Ultimele 48 de ore | 6b1ee30374c5fee2830ddfff | 26.12 10:00 | toți abonații | PROGRAMAT |
| 5 Mulțumire | 6b1ee3224797b8c02d0b3a1e | 30.12 10:00 | toți abonații | ciornă, nu pleacă |
| SMS lansare | 6b1ee34b31f0a64fe90671bd | 21.12 10:00 | SMS BF 2026 (510), 17,85 € | PROGRAMAT |
| SMS ultima zi | 6b1ee3551ecccc99f80a2138 | 27.12 10:00 | SMS BF 2026 (510), 17,85 € | PROGRAMAT |

Publicul confirmat de Marius pe 13.12. Fără test A/B, fără retrimitere. Credit SMS la creare: 42,11 € (ajunge pentru ambele, 35,70 €).
Teste trimise pe 13.12 la marius.chera@yahoo.com și adelina.chera@gmail.com (toate cele 7 e-mailuri). SMS-urile nu au test (testul costă).
HTML: `emailuri/*.html`, generat cu `emailuri/build.mjs`.

## E-mailul către sportivi: din Prime Afiliați, nu din theMarketer (13.12)
Segmentele „Sportivi BF 2026” prindeau doar 64 din cei 84 de sportivi activi (12 intrați după Black Friday nu erau în reguli, ~9 nu sunt abonați în theMarketer). La cererea lui Marius („Da, la toți 84”), campania theMarketer a fost ștearsă, iar e-mailul pleacă din aplicația Prime Afiliați: tabelul `email_afiliati` (id 2, 19.12 08:00 UTC = 10:00 RO), cron `0 * * * *`, e-mail tranzacțional theMarketer pe adresa fiecărui afiliat activ, citit la momentul trimiterii, câte o dată fiecare. Testul (id 1) pleacă la Marius și Adelina la prima oră fixă. Linkul de dezabonare a fost înlocuit cu „răspunde la acest mesaj”.

## Zernio – 13 postări PROGRAMATE
| Când (ora RO) | Ce | ID |
|---|---|---|
| 19.12 12:00 | FB teaser | 6b1ee39362a3233606df3148 |
| 19.12 12:00 | IG teaser | 6b1ee39ca428b4910908792e |
| 19.12 12:05 | IG story „Începe luni” | 6b1ee39f62a3233606df3174 |
| 20.12 18:10 | IG story „Începe luni” | 6b1ee3a0c943ab53ca084b0e |
| 21.12 08:00 | FB lansare (mutat de la 09:30: la 10:00 e articolul FB zilnic) | 6b1ee3a9a428b4910908795c |
| 21.12 08:00 | IG lansare | 6b1ee3ad62a3233606df31a3 |
| 21.12 08:05 | IG story „A început” | 6b1ee3aecbf2a1cc1a028c28 |
| 23.12 12:00 | FB reamintire | 6b1ee3b8cbf2a1cc1a028c67 |
| 23.12 12:00 | IG reamintire | 6b1ee3bb8082212abf4803c4 |
| 26.12 12:00 | IG story „Ultimele zile” | 6b1ee3bd62a3233606df31ec |
| 27.12 12:00 | FB ultima zi (mutat de la 10:00, din același motiv) | 6b1ee3c162a3233606df31f7 |
| 27.12 12:00 | IG ultima zi | 6b1ee3c48082212abf4803e7 |
| 27.12 12:05 | IG story „Azi e ultima zi” | 6b1ee3c662a3233606df3202 |

FB are linkul cu UTM `christmas-sale-2026`; IG are „Linkul e în bio” și hashtaguri.

## Shopify
- Colecția `/collections/christmas-sale` (700539699575), 40 de produse, publicată.
- Pagina `/pages/kit-sportivi-craciun` (705167262071), se publică singură pe 19.12 la 09:00.
- Prețurile: sarcinile locale `prime-christmas-sale-preturi-start-21-12` și `prime-christmas-sale-preturi-final-28-12` (aplicația trebuie să fie deschisă).

## 19.12 – Creapure® 500 g → 300 g în e-mailurile 2, 3 și 4
Creapure® 500 g e fără stoc din 29.11. În Lansare, Reamintire și Ultimele 48 de ore apare acum Creapure® 300 g (92 lei, tăiat 115), cu link direct pe variantă. Campaniile au rămas programate la aceleași ore; testele au plecat din nou la Marius și Adelina.
