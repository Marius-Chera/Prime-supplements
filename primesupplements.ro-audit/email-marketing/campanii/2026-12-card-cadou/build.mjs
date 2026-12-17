// E-mail campanie „Card cadou Prime Supplements” (18.12.2026), designul din email-marketing/design/DESIGN-EMAIL-PRIME.md. node build.mjs
import fs from 'fs';
const ent=s=>s.replace(/[^\x00-\x7F]/g,c=>'&#'+c.codePointAt(0)+';');
const U='https://primesupplements.ro/products/card-cadou'; // UTM-urile le pune theMarketer la trimitere
const IMG='https://cdn.shopify.com/s/files/1/0917/5138/3415/files/card-cadou-prime-supplements.png?v=1797497705&width=1200&format=pjpg';
const F='font-family:Poppins,Arial,Helvetica,sans-serif;';
const H=t=>`<tr><td align="center" style="padding:26px 32px 6px 32px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:26px;line-height:32px;color:#111111;text-transform:uppercase;letter-spacing:1px;">${t}</td></tr>`;
const P=(t,pad='0 40px 16px 40px')=>`<tr><td align="center" style="padding:${pad};font-size:16px;line-height:25px;color:#222222;">${t}</td></tr>`;
const BTN=(t)=>`<tr><td align="center" style="padding:8px 32px 26px 32px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center"><tr><td align="center" bgcolor="#ec1e24" style="background-color:#ec1e24;border-radius:3px;"><a href="${U}" style="display:inline-block;padding:15px 30px;${F}font-size:15px;line-height:16px;font-weight:bold;color:#ffffff;text-decoration:none;text-transform:uppercase;border-radius:3px;">${t}</a></td></tr></table></td></tr>`;
const STEP=(n,t,d)=>`<tr><td style="padding:0 24px 10px 24px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f6f6f6" style="background-color:#f6f6f6;"><tr><td width="56" align="center" valign="top" style="padding:18px 0 18px 18px;"><div style="width:38px;height:38px;line-height:38px;border-radius:19px;background-color:#ec1e24;color:#ffffff;font-weight:bold;font-size:18px;text-align:center;">${n}</div></td><td valign="top" style="padding:18px 20px 18px 14px;font-size:15px;line-height:23px;color:#222222;"><div style="font-weight:bold;color:#111111;font-size:15px;">${t}</div>${d}</td></tr></table></td></tr>`;
const pre='De la 100 la 1.000 de lei. Ajunge pe e-mail, la tine sau direct la cel căruia îi faci cadoul.';
const html=ent(`<div style="display:none;max-height:0;overflow:hidden;">${pre}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f6f6f6;">
<tr><td align="center" style="padding:0;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:100%;background-color:#ffffff;${F}color:#222222;">
<tr><td align="center" bgcolor="#000000" style="background-color:#000000;padding:22px 24px;border-bottom:4px solid #ec1e24;"><a href="https://primesupplements.ro" style="text-decoration:none;"><img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/afiliati-logo-prime-alb.png" width="190" alt="Prime Supplements" style="display:block;width:190px;height:auto;border:0;"></a></td></tr>
<tr><td align="center" bgcolor="#111111" style="background-color:#111111;padding:0;"><a href="${U}" style="text-decoration:none;"><img src="${IMG}" width="600" alt="Card cadou Prime Supplements, de la 100 la 1.000 de lei" style="display:block;width:100%;max-width:600px;height:auto;border:0;"></a></td></tr>
<tr><td align="center" style="padding:26px 32px 0 32px;font-size:12px;line-height:16px;font-weight:bold;color:#ec1e24;text-transform:uppercase;letter-spacing:3px;">Nou pe primesupplements.ro</td></tr>
<tr><td align="center" style="padding:10px 32px 8px 32px;font-family:Impact,'Arial Black',Arial,sans-serif;font-size:32px;line-height:38px;color:#111111;text-transform:uppercase;letter-spacing:1px;">Nu știi ce să-i iei? Dă-i un card cadou</td></tr>
${P('<strong>Salut!</strong> Ai pe cineva drag care se antrenează și nu știi ce să-i iei de sărbători? De acum găsești pe site <strong>cardul cadou Prime Supplements</strong>: alegi suma, iar el își alege singur produsele.','6px 40px 18px 40px')}
${BTN('Alege cardul cadou')}
${H('Cum funcționează')}
<tr><td style="height:10px;line-height:10px;font-size:0;">&nbsp;</td></tr>
${STEP(1,'Alegi valoarea','De la 100 la 1.000 de lei.')}
${STEP(2,'Alegi cui îl trimiți','Pe e-mailul tău sau, dacă bifezi „Vreau să trimit acest lucru drept cadou”, direct la persoana dragă, în ziua pe care o alegi, cu mesajul tău.')}
${STEP(3,'Se folosește la plată','Cu codul din e-mail, la orice produs de pe site, în una sau mai multe comenzi, timp de 12 luni.')}
${H('Nu depinde de curier')}
${P('Cardul ajunge pe e-mail, deci nu așteaptă niciun colet. Îl poți cumpăra și în ultima clipă, inclusiv în zilele de sărbătoare, sau îl poți programa să ajungă chiar în dimineața de Crăciun.')}
${BTN('Vreau un card cadou')}
${P('Ai o întrebare? Răspunde la acest e-mail sau scrie-ne pe WhatsApp la 0775 286 584.<br><br>Sărbători frumoase!<br>Echipa Prime Supplements','0 40px 28px 40px')}
<tr><td align="center" bgcolor="#000000" style="background-color:#000000;padding:28px 32px;font-size:12px;line-height:19px;color:#bbbbbb;">
<div style="padding-bottom:14px;"><img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/afiliati-logo-prime-alb.png" width="110" alt="Prime Supplements" style="display:inline-block;width:110px;height:auto;border:0;"></div>
<div style="font-size:13px;line-height:20px;color:#ffffff;padding-bottom:12px;">contact@primesupplements.ro · 0775 286 584</div>
<div style="padding-bottom:12px;">PRIME SPORT SUPPLEMENTS SRL · CUI 46260823 · J32/1155/2022</div>
<div>Primești acest e-mail pentru că ești abonat la newsletterul Prime Supplements. <a href="{{unsubscribe_link}}" style="color:#ffffff;text-decoration:underline;">Nu mai vreau e-mailuri</a> · <a href="https://primesupplements.ro/policies/privacy-policy" style="color:#ffffff;text-decoration:underline;">Politica de confidențialitate</a></div>
</td></tr>
</table></td></tr></table>`);
fs.writeFileSync('card-cadou.html',html);
fs.writeFileSync('meta.json',JSON.stringify({subject:'Nu știi ce să-i iei? Dă-i un card cadou Prime Supplements',subject_b:'Nou: cardul cadou Prime Supplements, de la 100 la 1.000 de lei',preview:pre,chars:html.length},null,1));
console.log(html.length);
