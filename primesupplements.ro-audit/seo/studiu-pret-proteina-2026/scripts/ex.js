const fs=require("fs");const {strip}=require("./prot.js");
const f=process.argv[2];const h=fs.readFileSync(f,"utf8");
const title=(h.match(/<title>([\s\S]*?)<\/title>/i)||[])[1]?.trim().slice(0,120);
console.log("TITLE:",title);
const offers=[];
for(const m of h.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)){
 try{const j=JSON.parse(m[1].trim());const walk=o=>{if(!o||typeof o!=="object")return;if(Array.isArray(o))return o.forEach(walk);
  if(/Product/.test(o["@type"]||"")){const of=[].concat(o.offers||[]);for(const x of of){if(x.offers)[].concat(x.offers).forEach(y=>offers.push([o.name,y.name||y.sku,y.price||y.lowPrice,y.highPrice]));else offers.push([o.name,x.name||x.sku,x.price||x.lowPrice,x.highPrice]);}}
  if(o.hasVariant)walk(o.hasVariant);if(o["@graph"])walk(o["@graph"]);};walk(j)}catch(e){}
}
for(const o of offers.slice(0,12))console.log("OFFER:",o.join(" | ").slice(0,200));
const t=strip(h);
const re=/.{0,160}Protein[eăa]?\s*\(?g?\)?\s*[:|]?\s*\d+[.,]?\d*\s*g.{0,120}/gi;let n=0;
for(const m of t.matchAll(re)){if(/100\s?g|nutri/i.test(m[0])){console.log("NUT:",m[0].slice(0,300));if(++n>=3)break}}
const ps=[...t.matchAll(/.{0,60}\d+[.,]?\d*\s*g\s*(de\s*)?proteine?.{0,60}(por[tț]i[ea]|serving|doz[aă]).{0,40}/gi)].slice(0,2);for(const m of ps)console.log("SERV:",m[0].slice(0,220));
