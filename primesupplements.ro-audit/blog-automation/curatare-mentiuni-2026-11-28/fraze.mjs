import fs from 'node:fs';
const A=JSON.parse(fs.readFileSync('site-body.json'));
const RE=/\b(vindec\w*|trate[aă]z[aă]|tratea\w*|tratament\w*|previn\w*|prevenir\w*|boal[aăe]\w*|bolil\w*|afecțiun\w*|detox\w*|arde(rea)? gr[aă]sim\w*|tensiun\w*|hipertensiun\w*|cardiovascular\w*|colesterol\w*|diabet\w*|glicemi\w*|insulin\w*|ficat\w*|hepat\w*|mucolitic\w*|antiinflamat\w*|inflamaț\w*|cancer\w*|anxiet\w*|depresi\w*|testosteron\w*|libido|sl[aă]bi\w*|garantat\w*|imunitar\w*|imunitat\w*)\b/i;
const SAFE=/(discut[aă] cu medicul|cere(ți)? sfatul medic|consult[aă]\w* medicul|avizul medic|sfatul medicului|medicul (tău|de familie)|nu (înlocuie|e un tratament|este un tratament|tratează|vindecă|previne)|însărcinat|alăpt|tratament medicamentos|nu are (o )?mențiune|nu există (o )?mențiune|fără mențiune|nu promit|nu e medicament|nu este medicament|EFSA|Regulamentul)/i;
const out=[];
for(const a of A){
  if(!a.html){continue;}
  const t=(a.html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<(\/p|\/li|br|\/h\d)[^>]*>/g,'\n').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/[ \t]+/g,' ')).split(/\n\s*Surse\b/)[0];
  const sents=t.split(/(?<=[.!?])\s+|\n+/).map(s=>s.trim()).filter(Boolean);
  const bad=sents.filter(s=>RE.test(s)&&!SAFE.test(s));
  const head=[a.title,a.metaD].filter(s=>s&&RE.test(s));
  if(bad.length||head.length) out.push({slug:a.url.split('/').pop(),title:a.title,head,n:bad.length,fraze:bad});
}
out.sort((x,y)=>y.n-x.n);
fs.writeFileSync('fraze.json',JSON.stringify(out,null,1));
console.log('articole cu fraze',out.length,'fraze total',out.reduce((s,x)=>s+x.n,0),'titlu/meta cu termeni',out.filter(x=>x.head.length).length);
console.log('fara corp (prose):',A.filter(a=>!a.html).length);
out.slice(0,60).forEach(x=>console.log(x.n,x.slug,x.head.length?'[TITLU/META]':''));
