import fs from "fs";
const parse=l=>{const o=[];let c="",q=false;for(const ch of l){if(ch=='"'){q=!q;continue}if(ch==','&&!q){o.push(c);c="";continue}c+=ch}o.push(c);return o};
const [h,...rows]=fs.readFileSync(process.argv[2],"utf8").trim().split(/\r?\n/);
const H=parse(h);const R=rows.map(l=>Object.fromEntries(parse(l).map((v,i)=>[H[i],v])));
for(const r of R){const g=+r.gramaj_g,p=+r.pret_lei,pr=+r.proteina_100g;r.prot_total_g=(g*pr/100);r.lei_25g=(p/r.prot_total_g*25);r.lei_kg_prot=(p/r.prot_total_g*1000);r.lei_kg_produs=p/g*1000;
 const m=(r.reducere_temporara||"").match(/([\d.]+) lei/);r.pret_azi=m?+m[1]:p;r.lei_25g_azi=r.pret_azi/r.prot_total_g*25;}
R.sort((a,b)=>a.lei_25g-b.lei_25g);
const f=(x,d=2)=>x.toFixed(d).replace(".",",");
const out=[["#","magazin","marca","produs","tip","gramaj_g","pret_lei","proteina_100g","proteina_totala_g","lei_per_25g_proteina","lei_per_kg_proteina","pret_azi_lei","lei_per_25g_azi","reducere_temporara","sursa_proteina","url"].join(";")];
R.forEach((r,i)=>out.push([i+1,r.magazin,r.marca,r.produs,r.tip,r.gramaj_g,f(+r.pret_lei),f(+r.proteina_100g,1),Math.round(r.prot_total_g),f(r.lei_25g),f(r.lei_kg_prot,0),f(r.pret_azi),f(r.lei_25g_azi),r.reducere_temporara,r.sursa_proteina,r.url].join(";")));
fs.writeFileSync(process.argv[3],"﻿"+out.join("\n"));
fs.writeFileSync(process.argv[4],JSON.stringify(R,null,1));
for(const [i,r] of R.entries())console.log(String(i+1).padStart(2),f(r.lei_25g).padStart(6),r.tip.padEnd(14),(r.marca+" – "+r.produs).padEnd(58),r.magazin,r.pret_azi!=+r.pret_lei?"(azi "+f(r.lei_25g_azi)+")":"");
