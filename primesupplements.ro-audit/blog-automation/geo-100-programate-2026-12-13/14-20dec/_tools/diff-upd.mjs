import fs from 'node:fs';
const [, , tr, handle, file] = process.argv;
let found=null;
function scan(v){ if(typeof v==='string'){ if(v.includes('"articleUpdate"')&&v.includes(`"handle":"${handle}"`)){try{const a=JSON.parse(v)?.data?.articleUpdate?.article; if(a?.body) found=a;}catch{}} } else if(Array.isArray(v)) v.forEach(scan); else if(v&&typeof v==='object') Object.values(v).forEach(scan); }
for (const l of fs.readFileSync(tr,'utf8').split('\n').filter(Boolean)){try{const o=JSON.parse(l); if(o.type==='user') scan(o.message?.content);}catch{}}
const a=fs.readFileSync(file,'utf8'), b=found.body; let i=0; while(i<a.length&&a[i]===b[i]) i++;
console.log(i, JSON.stringify(a.slice(i-80,i+40))); console.log(JSON.stringify(b.slice(i-80,i+40)));
