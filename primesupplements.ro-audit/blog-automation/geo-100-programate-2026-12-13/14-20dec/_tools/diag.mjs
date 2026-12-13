import fs from 'node:fs';
const html = fs.readFileSync(process.argv[2], 'utf8');
const paras = [...html.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/g)].map(m => m[2]);
const studyRe = /\b(studii(le)?|studiu(l)?|cercet[ăa]ri(le)?|cercet[ăa]tori(i)?|meta-analiz[ăa]|recenzi[ae] (sistematic|din))/i;
paras.filter(p => !/href="#/.test(p) && studyRe.test(p.replace(/<[^>]+>/g, '')) && !/pubmed\.ncbi|doi\.org|eur-lex/.test(p) && !/Lucr[ăa]rile de mai jos|mai sus|citat[ăe]? /.test(p)).forEach(p => console.log('UNLINKED:', p.replace(/<[^>]+>/g,'').slice(0,160)));
const sections = [...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*?)(?=<h2|$)/g)].map(m => ({ t: m[1].replace(/<[^>]+>/g, ''), body: m[2] }));
for (const x of sections) { const p = x.body.match(/^\s*<p[^>]*>([\s\S]*?)<\/p>/); const n = p ? p[1].replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length : 0; console.log('H2:', x.t, '| primul p cuvinte:', n); }
