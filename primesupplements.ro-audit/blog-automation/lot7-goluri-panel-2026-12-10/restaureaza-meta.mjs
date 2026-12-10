// Dupa un build: pune inapoi in <handle>.meta.json campurile id, publishDate, image, imageAlt din PLAN-PUBLICARE.json. Folosire: node restaureaza-meta.mjs <handle>
import fs from "node:fs";
const h=process.argv[2];const plan=JSON.parse(fs.readFileSync(new URL("./PLAN-PUBLICARE.json",import.meta.url),"utf8"));const p=plan.find(x=>x.handle===h);if(!p)throw new Error("handle necunoscut "+h);
const f=new URL("./"+h+".meta.json",import.meta.url);const m=JSON.parse(fs.readFileSync(f,"utf8"));
for(const k of ["id","publishDate","image","imageAlt"])if(p[k])m[k]=p[k];
fs.writeFileSync(f,JSON.stringify(m,null,1));console.log("ok",h,m.id||"fara id");
