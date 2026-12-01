# E-mailul de propunere a colaborării către săli (1.12.2026) – DE APROBAT de Marius

Cererea lui Marius (1.12): „le dam mail de la mine de pe adresa de pe yahoo la fiecare sala in parte si le propunem colaboarea le facem o mica prezentare a firmei cu punctele forte ca e marca inregistrata si notificari si precizam licentele si certificarile fabricilor etc”. Regula de excludere: „firmele la care am facturat deja in ultimele 90 zile in oblio nu le mai contactam”.

**De la:** marius.chera@yahoo.com (Yahoo, doar din Chrome-ul real al lui Marius, prin Claude in Chrome)
**Atașament:** `PREZENTARE-COLABORARE-SALI-2026-12-01.pdf` (4 pagini, ~1 MB, fără numele clienților noștri)
**Ritm:** câte un e-mail separat pentru fiecare sală (fără CC/BCC în masă), 20–25 pe zi, fiecare lot doar după „da”.

Reguli pentru text (verificate în repo):
- Brandul e „Prime Supplements”, niciodată „Prime” singur. Nu apar numele fabricilor și nici numerele certificatelor.
- Marius apare ca fondator, „în culturism din 2009”. Nu scriem că e IFBB Pro.
- Prețurile nu apar în e-mail: sala le vede în platforma B2B după invitație (aceeași regulă ca la retaileri, 29.11).

## Varianta A – sală nouă (cele mai multe)

**Subiect:** Propunere de colaborare: suplimentele Prime Supplements la {sala}

Bună ziua,

Mă numesc Marius Chera și sunt fondatorul Prime Supplements, brand românesc de nutriție sportivă din Sibiu. Vă scriu pentru că {sala} din {oras} ar fi un loc potrivit pentru produsele noastre și aș vrea să vă propun o colaborare.

Câteva lucruri despre noi:
- marca noastră este înregistrată la OSIM (PRIME HARDCORE SPORTS NUTRITION, nr. 212389);
- suplimentele sunt notificate la Ministerul Sănătății pe numele firmei noastre, iar extractele din plante au aviz IBA;
- produsele sunt fabricate în Uniunea Europeană, în unități certificate ISO 22000 / FSSC 22000, cu ingrediente de marcă precum Creapure® și KSM-66®;
- suntem deja în săli și magazine din 31 de județe și furnizăm suplimentele pentru echipele de baschet CSU Sibiu și Dinamo București și pentru Clubul Rapid București.

Cum ar arăta colaborarea: vă dăm acces la platforma noastră B2B, unde vedeți prețurile pentru firme și vă puneți singuri comenzile, oricând (minimum 500 lei cu TVA, plata ramburs, livrare prin Cargus în 1–2 zile). Prețul recomandat la raft este cel de pe primesupplements.ro, iar materialele de prezentare pentru recepție sunt gratuite.

V-am atașat o prezentare scurtă, de 4 pagini. Dacă vă interesează, răspundeți la acest e-mail sau sunați-ne la 0775 286 584 și vă trimitem invitația în platformă.

Cu stimă,
Marius Chera
Fondator Prime Supplements
PRIME SPORT SUPPLEMENTS S.R.L. · primesupplements.ro · 0775 286 584

P.S. Dacă nu doriți să mai primiți mesaje de la noi, răspundeți cu „NU” și nu vă mai scriem.

## Varianta B – client mai vechi, fără factură în ultimele 90 de zile

Aceeași structură. Se schimbă doar primul paragraf:

> Mă numesc Marius Chera, fondatorul Prime Supplements. Am mai colaborat cu {sala} și aș vrea să reluăm colaborarea: între timp am pus la dispoziția partenerilor o platformă online unde vă puneți singuri comenzile.

## După trimitere
- În `BAZA-SALI.csv` se completează coloanele `stare_trimitere` (trimis / eroare / răspuns / NU), `data_trimiterii` și `raspuns`.
- Cine răspunde „NU” nu mai primește nimic.
- Sălile interesate se adaugă ca client în Prime B2B (Clienți → firma → „Platforma B2B” → invitație). Invitația durează 7 zile.
- Adresele care nu există (mesaj de la mailer-daemon) se marchează `eroare`.
