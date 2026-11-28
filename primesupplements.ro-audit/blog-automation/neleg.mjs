// Arată paragrafele pe care scor-articol.mjs le consideră „studii fără link”.
import fs from 'node:fs';
const html = fs.readFileSync(process.argv[2], 'utf8');
const paras = [...html.matchAll(/<(p|li)[^>]*>([\s\S]*?)<\/\1>/g)].map(m => m[2]);
const studyRe = /\b(studii(le)?|studiu(l)?|cercet[ăa]ri(le)?|cercet[ăa]tori(i)?|meta-analiz[ăa]|recenzi[ae] (sistematic|din))/i;
for (const p of paras) if (!/href="#/.test(p) && studyRe.test(p.replace(/<[^>]+>/g, '')) && !/pubmed\.ncbi|doi\.org|eur-lex/.test(p) && !/Lucr[ăa]rile de mai jos|mai sus|citat[ăe]? /.test(p)) console.log('-', p.replace(/<[^>]+>/g, '').slice(0, 160));
