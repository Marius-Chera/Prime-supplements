import fs from 'node:fs';
const A=JSON.parse(fs.readFileSync('site-body.json'));
const HIGH={
 'vindecă/tratează':/\b(vindec\w*|trate[aă]z[aă]|tratea\w*|tratament\w*)\b/gi,
 'previne':/\b(previn\w*|prevenir\w*|prevenț\w*)\b/gi,
 'boală':/\b(boal[aăe]\w*|bolil\w*|afecțiun\w*)\b/gi,
 'detox':/\bdetox\w*/gi,
 'arde grăsimea':/\barde(rea)? gr[aă]sim\w*/gi,
 'tensiune/inimă':/\b(tensiun\w*|hipertensiun\w*|cardiovascular\w*)\b/gi,
 'colesterol':/\bcolesterol\w*/gi,
 'diabet/glicemie':/\b(diabet\w*|glicemi\w*|insulin\w*)\b/gi,
 'ficat':/\b(ficat\w*|hepat\w*)\b/gi,
 'mucolitic':/\bmucolitic\w*/gi,
 'inflamație':/\b(antiinflamat\w*|inflamaț\w*|inflamat\w*)\b/gi,
 'cancer':/\bcancer\w*/gi,
 'anxietate/depresie':/\b(anxiet\w*|depresi\w*)\b/gi,
 'testosteron/potență':/\b(testosteron\w*|poten[țt][aăe]\w*|libido)\b/gi,
 'slăbit':/\b(sl[aă]bi\w*|pierdere(a)? în greutate)\b/gi,
 'garantat':/\bgarantat\w*/gi,
 'fără efecte secundare':/fără efecte secundare/gi,
};
const rows=[];
for(const a of A){
  const t=a.html.replace(/<script[\s\S]*?<\/script>/g,'').replace(/<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/\s+/g,' ');
  // tai sectiunea Surse (titluri de studii)
  const body=t.split(/\bSurse\b/)[0];
  const hits={};let n=0;
  for(const [k,re] of Object.entries(HIGH)){const m=body.match(re);if(m){hits[k]=m.length;n+=m.length;}}
  rows.push({slug:a.url.split('/').pop(),title:a.title,n,hits,len:body.length});
}
rows.sort((x,y)=>y.n-x.n);
fs.writeFileSync('risc.json',JSON.stringify(rows,null,1));
console.log('articole',rows.length,'cu cel putin un termen',rows.filter(r=>r.n).length,'cu >=5',rows.filter(r=>r.n>=5).length);
const tot={};rows.forEach(r=>Object.entries(r.hits).forEach(([k,v])=>tot[k]=(tot[k]||0)+v));console.log(tot);
rows.slice(0,40).forEach(r=>console.log(r.n,r.slug,JSON.stringify(r.hits)));
