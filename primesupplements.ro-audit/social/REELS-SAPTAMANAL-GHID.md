# Reel-uri săptămânale cu voice-over: cum lucrăm (13.12.2026)

Cerut de Marius pe 13.12: reel-uri săptămânale de la sală și de acasă, cu voice-over, montate și editate de Claude.

## Ce exista deja (verificat pe 13.12)
- Planul pe 30 de zile (24.11) și fișa de filmare `social/2026-11-24-instagram-concurenti-plan-30-zile/FILMARI.md`: 12 reel-uri cu text (R01–R12).
- Folderele `D:\Prime Supplements\REELS\decembrie-2026\R01…R12` sunt **toate goale**: nimic filmat sau încărcat.
- Publicarea prin Zernio merge (Kara 3.11, CSU 28.11), cu colaboratori pe Instagram.
- Direcția Instagram: oameni reali, nu AI (1.12). OpenMontage și Higgsfield rămân în stand-by (13.11).

## Ce face Claude pe PC
- ffmpeg 9 instalat: tăiere, format vertical 9:16 (1080×1920), subtitrări arse pe ecran în stilul brandului (Poppins, roșu #ec1e24, negru), textul de cârlig din prima secundă, culoare, cadru final cu produsul și logo, copertă.
- Voice-over: curățare de zgomot, volum egal (-14 LUFS), muzica de fundal coborâtă sub voce.
- Programare în Zernio (19:30), doar după „ok”-ul lui Marius pe varianta finală.
- Lipsește: transcrierea automată pentru subtitrări (Whisper). Se instalează gratuit, local, o singură dată.
- Muzica „trending” din Instagram nu se poate pune prin Zernio. Se pune din telefon, la postare, sau se folosește muzică fără drepturi.

## Voice-over: 3 variante
1. **Vocea lui Marius, înregistrată separat (recomandat).** Telefonul la 15–20 cm de gură, într-o cameră mică cu haine sau în mașină, cu aplicația de reportofon. Se citește textul scris de Claude, de 2 ori. Fișierul se numește `VO.m4a`.
2. **Vorbit direct în cadru**, la sală sau acasă: merge pentru sfaturi și „POV”.
3. **Voce AI** (ElevenLabs, ~5–22 $/lună, poate clona vocea lui Marius): doar dacă nu e timp de înregistrat. Nu e recomandată ca bază, pentru că direcția e cu oameni reali.

## Ritmul săptămânal
1. **Duminică:** Claude scrie 2 reel-uri (unul la sală, unul acasă): cadrele de filmat și textul de voice-over, verificat pe mențiunile UE (fără slăbit, fără promisiuni de sănătate).
2. **În timpul săptămânii:** Marius filmează 15–30 de minute și înregistrează vocea (5 minute).
3. Pune fișierele în `D:\Prime Supplements\REELS\<săptămâna>\` și scrie „am pus”.
4. Claude montează și trimite MP4-ul de probă și coperta. Marius răspunde „ok” sau cere schimbări.
5. Claude programează în Zernio, cu colaboratorii ceruți.

## Reguli de filmare (pe scurt; detalii în FILMARI.md)
- Telefon vertical, camera din spate, 1080p sau 4K, 30 fps. Ștergi lentila.
- Lumina vine din față. Filmezi fiecare cadru de 2–3 ori, cu o secundă de liniște la început și la sfârșit.
- Fără text, filtre sau muzică din telefon. Eticheta produsului stă spre cameră.
- Cadre de umplutură pentru voice-over: măsura de pudră, shakerul, eticheta de aproape, un set greu, pregătirea mesei.
- Alți oameni din sală apar în cadru doar cu acordul lor.
- Fișierul original se trimite pe cablu sau pe Drive. Pe WhatsApp se trimite ca „Document”, nu comprimat.

## Proba din 13.12.2026 (Creatină Ready To Go)
- Fișierele: `D:\Prime Supplements\REELS\proba-2026-12-13\`. Sunt două variante: `reel-proba-creatina-ready-to-go.mp4`, cu muzica din filmare sub voce, și `…-doar-voce.mp4`, la care muzica se pune din Instagram. Plus coperta.
- 25,4 s, 1080×1920, 30 fps, voce la -14 LUFS. Cadrele vin din `video mihai diaconu evo gym/4K Video 1`, filmare orizontală 4K tăiată vertical pe fiecare cadru.
- Vocea e **temporară**: o voce sintetică gratuită (edge-tts, ro-RO-EmilNeural), doar ca să se vadă fluxul. În reel-urile reale se folosește vocea lui Marius.
- Mențiunea despre creatină e cea autorizată în UE, cuvânt cu cuvânt, cu aportul de 3 g.
- **Greșeală în filmarea originală:** cadrul de final al ambelor clipuri 4K scrie „WWW.PRIMESUPPLEMENETS.RO”. Nu se folosește; proba are cadrul ei de final.
- Scriptul este `social/reels-montaj/monteaza-proba-creatina-ready-to-go.py`. Pentru un reel nou se schimbă doar `SEGS` (textul și cadrele), `HOOK` și `SRC`.
- Uneltele de pe PC: `C:\Users\mariu\.ig-studio\venv` (faster-whisper, modelul `small`, plus edge-tts) și fonturile `C:\Users\mariu\.ig-studio\fonts\PoppinsPrime-*.ttf` (Poppins cu diacritice, făcut din fonturile din prime-expediere).
