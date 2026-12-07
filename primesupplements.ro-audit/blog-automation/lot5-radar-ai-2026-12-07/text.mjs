import fs from 'node:fs';
const t=fs.readFileSync(process.argv[2]+'.html','utf8');
const x=t.replace(/<(h2|h3)[^>]*>/g,'\n## ').replace(/<\/(p|li|tr|h2|h3|div)>/g,'\n').replace(/<[^>]+>/g,' ').replace(/[ \t]+/g,' ').replace(/\n\s*\n+/g,'\n');
const a=x.indexOf('## Cuprins'), b=x.indexOf('## Surse');
console.log(x.slice(0,a>0?a:0).slice(0,1200)); console.log(x.slice(x.indexOf('##',a+5), b>0?b:undefined));
