// Christmas Sale 2026 – e-mailurile theMarketer (design Black Friday 2026). node build.mjs
import fs from 'fs';
const CDN='https://cdn.shopify.com/s/files/1/0917/5138/3415/files/';
const HDR=m=>`${CDN}craciun-feed-${m}-negru.jpg?v=1797184974`;
const COL='https://primesupplements.ro/collections/christmas-sale', SITE='https://primesupplements.ro', KIT='https://primesupplements.ro/pages/kit-sportivi-craciun';
const P={
 // 19.12: 500 g e fără stoc din 29.11 → 300 g (92/115), cu linkul direct pe varianta de 300 g; poza e cea folosită și pe site la varianta de 300 g
 creapure:['Creatină Creapure® 300 g','creatina-creapure?variant=56938509336951','01_PRIME_CREATINE_Creapure_500g_front_508a0239-fe0e-4167-9d15-12bc1a93fc8c.jpg?v=1794828862',92,115],
 eaa:['EAA 500 g','eaa-aminoacizi-esentiali','01_PRIME_EAA_Blueberry_500g_front_69ace7f5-a663-4032-97c8-c94138efaa5a.jpg?v=1794828862',140,175],
 nitrox:['Nitrox 3D 500 g','nitrox','01_PRIME_NITROX3D_Cherry_500g_front.jpg?v=1794828862',152,190],
 combat:['Combat Pro 500 g','combat-pro','01_PRIME_COMBATPRO_ForestFruit_500g_front.jpg?v=1794828909',112,140],
 glut:['L-glutamină Kyowa® 500 g','recovery-glutamin','01_RECOVERYGLUTAMIN_blueberry_500g_front.jpg?v=1794828908',132,165],
 daily:['Daily Vitamin Formula','daily-vitamin-formula','ALLMERCH321.jpg?v=1794829000',128,160],
 mg:['Magneziu bisglicinat 300 mg','magneziu-bisglicinat-80-caps','01_MAGNEZIU_80cabs_front.jpg?v=1794828861',44,55],
 d3:['Vitamina D3 + K2','vitamina-d3-k2','01_D3_K2_80cabs_front.jpg?v=1795913995',44,55],
 rice:['Creamy Rice afine / cocos','crema-de-orez-blueberry-muffin','1_f47496a8-b02a-4a4e-9bc0-dd301df6e1d6.jpg?v=1794828955',63,70],
};
const ent=s=>s.replace(/[^\x00-\x7F]/g,c=>'&#'+c.codePointAt(0)+';');
const T=(h,lh='1.55')=>`<tr><td style="padding:12px 32px 8px 32px;font-size:16px;line-height:${lh};color:#111111">${h}</td></tr>`;
const L=(t,bg='#ec1e24')=>`<tr><td style="padding:14px 32px 4px 32px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:${bg};color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:1px;padding:6px 14px">${t}</td></tr></table></td></tr>`;
const B=(t,u)=>`<tr><td align="center" style="padding:18px 32px 10px 32px"><table role="presentation" cellpadding="0" cellspacing="0"><tr><td style="background:#ec1e24"><a href="${u}" style="display:inline-block;padding:14px 28px;color:#ffffff;font-size:16px;font-weight:bold;text-decoration:none;letter-spacing:1px">${t}</a></td></tr></table></td></tr>`;
const card=k=>{const[n,h,img,p,o]=P[k];return `<td width="33%" valign="top" style="padding:6px"><a href="${SITE}/products/${h}" style="text-decoration:none;color:#111111"><img src="${CDN}${img}&width=340" width="170" alt="${n}" style="display:block;width:100%;height:auto;border:0"><div style="font-size:14px;font-weight:bold;padding-top:8px;line-height:1.3">${n}</div><div style="font-size:15px;padding-top:4px"><span style="color:#ec1e24;font-weight:bold">${p} lei</span> <span style="color:#888888;text-decoration:line-through;font-size:13px">${o} lei</span></div></a></td>`;};
const G=ks=>{let r='';for(let i=0;i<ks.length;i+=3)r+=`<tr><td style="padding:6px 26px"><table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr>${ks.slice(i,i+3).map(card).join('')}</tr></table></td></tr>`;return r;};
const STD='Prețurile sunt reduse direct pe site cu 10–20 %, iar la casă mai primești <b>încă 10 % cu CHRISTMAS10 sau cu codul sportivului tău preferat</b> (un singur cod pe comandă). Codul merge și la produsele care nu sunt reduse pe site, inclusiv la proteine.';
const LIV='Comenzile plasate până joi, 24 decembrie, la ora 14:00, pleacă înainte de Crăciun. Cele de după pleacă luni, 28 decembrie (Cargus nu livrează pe 25 și 26 decembrie).';
const FOOT_C='Primești acest e-mail pentru că ești abonat la newsletterul Prime Supplements.';
const page=(pre,hdr,rows,foot)=>ent(`<!DOCTYPE html>
<html lang="ro"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prime Supplements</title></head><body style="margin:0;padding:0">
<div style="display:none;max-height:0;overflow:hidden">${pre}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f2f2f2"><tr><td align="center" style="padding:20px 10px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff">
${hdr?`<tr><td style="padding:0"><img src="${HDR(hdr)}" width="600" alt="Christmas Sale Prime Supplements" style="display:block;width:100%;height:auto;border:0"></td></tr>`:`<tr><td style="padding:22px 32px 4px 32px;font-size:22px;font-weight:bold;color:#111111;letter-spacing:1px">PRIME SUPPLEMENTS</td></tr>`}
${rows.join('\n')}
<tr><td style="padding:20px 32px 28px 32px;font-size:12px;color:#777777;line-height:1.5;border-top:1px solid #eeeeee">${foot} Prime Sport Supplements SRL, Str. Ioan Virgil Ispas nr. 17A, Cisnădie, jud. Sibiu. <a href="{{unsubscribe_link}}" style="color:#777777">Dezabonare</a></td></tr>
</table></td></tr></table></body></html>`);
const E={
'1-sportivi-incepe-luni':{s:'Christmas Sale începe luni: reduceri de până la 28% cu codul tău',p:'Ce ai de făcut până luni dimineață, în 3 pași',h:page('Ce ai de făcut până luni dimineață, în 3 pași','incepe-luni',[
 T('Salut!<br><br>Luni, 21 decembrie, începe Christmas Sale la Prime Supplements și ține până duminică, 27 decembrie. Prețurile scad direct pe site cu 10–20 %, iar <b>cu codul tău clienții mai primesc 10 %</b>, adică reduceri totale de până la 28 %.<br><br>De data asta, pe o comandă se poate folosi <b>un singur cod</b>. Vom promova și un cod general, CHRISTMAS10, pentru cei care nu urmăresc niciun sportiv. Clienții tăi aleg codul tău doar dacă îl văd la tine, așa că postarea ta contează mai mult ca oricând.'),
 L('CE ÎȚI CEREM: UN VIDEO DE 15–20 DE SECUNDE'),
 T('Filmează un video scurt cu un produs Prime pe care chiar îl folosești și spune codul. Nu trebuie să fie regizat: contează să fii tu. Răspunde la mesaje și comentarii în zilele campaniei; oamenii cumpără de la cei în care au încredere.'),
 L('CEI 3 PAȘI','#111111'),
 T('<b>1.</b> Ia kitul de pe pagina de mai jos: imagini și texte gata de copiat.<br><b>2.</b> Filmează videoul până duminică, 20 decembrie.<br><b>3.</b> Postează-l luni, 21 decembrie, dimineața, cu codul tău scris pe ecran și în descriere.','1.7'),
 L('OBLIGATORIU LA POSTARE','#111111'),
 T('• Marchează postarea ca reclamă: „Parteneriat plătit” pe Instagram, „Conținut promoțional” pe TikTok, și începe descrierea cu #reclamă. E obligatoriu prin lege, pentru că primești comision.<br>• Dă-ne tag: @primesupplements_ro pe Instagram, @primesupplements.ro pe TikTok.<br>• Fără „cel mai bun” și fără promisiuni de slăbire, vindecare sau alte efecte.','1.7'),
 B('DESCARCĂ KITUL',KIT),
 T('Dacă postezi și ne dai tag, îți repostăm story-ul pe contul Prime Supplements.<br><br>Mulțumim că ești parte din echipă și sărbători frumoase!<br>Echipa Prime Supplements')],
 'Primești acest e-mail pentru că ești partener Prime Supplements.')},
'2-teaser':{s:'Christmas Sale începe mâine la Prime Supplements',p:'Reduceri de până la 28%, 21–27 decembrie',h:page('Reduceri de până la 28%, 21–27 decembrie','incepe-luni',[
 T('Salut!<br><br>Mâine, luni, 21 decembrie, de la ora 00:00, începe Christmas Sale la Prime Supplements și ține până duminică, 27 decembrie.<br><br>'+STD),
 L('CE TE AȘTEAPTĂ'),
 T('• prețuri reduse la creatină, aminoacizi, pre-workout, vitamine și minerale<br>• încă 10 % cu CHRISTMAS10 sau cu codul sportivului tău preferat, inclusiv la proteine<br>• livrare gratuită la comenzi peste 300 lei<br>• ultima predare la curier înainte de Crăciun: joi, 24 decembrie, la 14:00','1.7'),
 T('Pregătește-ți lista. Mâine dimineață îți scriem când e live.<br><br>Echipa Prime Supplements'),
 B('VEZI SITE-UL',SITE)],FOOT_C)},
'3-lansare':{s:'Christmas Sale a început: reduceri de până la 28%',p:'Prețuri reduse pe site, plus 10% cu CHRISTMAS10. Până duminică, 27 decembrie.',h:page('Prețuri reduse pe site, plus 10% cu CHRISTMAS10. Până duminică, 27 decembrie.','a-inceput',[
 T('A început. Până duminică, 27 decembrie, la Prime Supplements ai <b>reduceri de până la 28 %</b>.<br><br>'+STD),
 L('PREȚURI DE CRĂCIUN'),G(['creapure','eaa','nitrox','combat','glut','daily','mg','d3','rice']),
 B('VEZI TOATE OFERTELE',COL),
 L('ȘI LA PROTEINE','#111111'),
 T('Prime Whey, Pure Isolate și Gainer Emperor Mass nu sunt reduse pe site, dar cu CHRISTMAS10 sau cu codul sportivului tău preferat primești 10 % la casă.<br><br>'+LIV+'<br><br>Livrare gratuită la comenzi peste 300 lei.<br><br>Echipa Prime Supplements'),
 B('INTRĂ PE SITE',SITE)],FOOT_C)},
'4-sportivi-live':{s:'Christmas Sale e live: codul tău e activ',p:'Reduceri de până la 28% cu codul tău, până duminică',h:page('Reduceri de până la 28% cu codul tău, până duminică','a-inceput',[
 T('Salut!<br><br>A început. Până duminică, 27 decembrie, prețurile de pe primesupplements.ro sunt reduse cu 10–20 %, iar <b>codul tău de 10 % se aplică peste ele</b>, inclusiv la proteine. Pe o comandă intră un singur cod, așa că fiecare client care îți vede postarea și îți folosește codul îți aduce comision.'),
 L('CE AI DE FĂCUT AZI'),
 T('<b>1.</b> Postează videoul de 15–20 de secunde, cu codul tău spus și scris pe ecran, marcat „Parteneriat plătit” și cu #reclamă.<br><b>2.</b> Pune și un story cu codul și linkul tău personal.<br><b>3.</b> Dă-ne tag @primesupplements_ro: îți repostăm story-ul.','1.7'),
 B('DESCHIDE KITUL',KIT),
 T('Mulțumim că ești parte din echipă!<br>Echipa Prime Supplements')],
 'Primești acest e-mail pentru că faci parte din echipa de sportivi Prime Supplements.')},
'5-reamintire':{s:'Mai ai 5 zile de Christmas Sale',p:'Prețurile reduse țin până duminică. Ultima predare înainte de Crăciun: joi, la 14:00.',h:page('Prețurile reduse țin până duminică. Ultima predare înainte de Crăciun: joi, la 14:00.','a-inceput',[
 T('Salut!<br><br>Christmas Sale la Prime Supplements ține până duminică, 27 decembrie.<br><br>'+STD+'<br><br>Dacă vrei coletul înainte de Crăciun, comandă până <b>joi, 24 decembrie, la ora 14:00</b>: atunci predăm ultimele colete la curier. Comenzile de după pleacă luni, 28 decembrie, tot cu prețurile de Crăciun.'),
 L('PREȚURI DE CRĂCIUN'),G(['creapure','eaa','nitrox','mg','d3','rice']),
 B('VEZI OFERTELE',COL),
 T('Echipa Prime Supplements')],FOOT_C)},
'6-ultimele-48h':{s:'Mai ai 48 de ore de Christmas Sale',p:'Duminică la 23:59 se termină. Prețurile revin la normal.',h:page('Duminică la 23:59 se termină. Prețurile revin la normal.','ultimele',[
 T('Salut!<br><br>Au mai rămas 48 de ore. Duminică, 27 decembrie, la 23:59, Christmas Sale la Prime Supplements se termină și prețurile revin la normal.<br><br>'+STD),
 L('CE MAI PRINZI'),G(['creapure','eaa','nitrox']),
 B('COMANDĂ ACUM',COL),
 T('Comenzile plasate până duminică la 23:59 au prețurile de Crăciun și pleacă luni, 28 decembrie.<br><br>Echipa Prime Supplements')],FOOT_C)},
'7-multumire':{s:'Mulțumim pentru Christmas Sale',p:'Comenzile pleacă pe rând, în 1–2 zile lucrătoare',h:page('Comenzile pleacă pe rând, în 1–2 zile lucrătoare',null,[
 T('Salut!<br><br>Christmas Sale la Prime Supplements s-a încheiat. Mulțumim tuturor celor care au comandat.<br><br>Comenzile pleacă pe rând, în 1–2 zile lucrătoare, cu Cargus. Pe 1 și 2 ianuarie curierul nu livrează. Primești un e-mail cu numărul de urmărire când coletul tău iese din depozit.<br><br>Dacă ai întrebări despre comandă sau despre cum folosești produsele, răspunde la acest e-mail sau scrie-ne pe WhatsApp la 0775 286 584.<br><br>Îți dorim un an nou cu antrenamente bune!<br>Echipa Prime Supplements'),
 B('VEZI SITE-UL',SITE)],FOOT_C)},
};
const meta={};
for(const[k,v]of Object.entries(E)){fs.writeFileSync(k+'.html',v.h);meta[k]={subject:v.s,preview:v.p,chars:v.h.length};}
fs.writeFileSync('emailuri.json',JSON.stringify(meta,null,1));console.log(meta);
