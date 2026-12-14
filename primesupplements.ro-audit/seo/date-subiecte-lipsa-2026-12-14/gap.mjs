// Compară un univers de subiecte fitness/suplimente cu inventarul (articole publicate + programate + produse).
// Cererea: sugestiile Google România (autocomplete) pentru fiecare subiect.
import fs from 'node:fs';
const dir = process.argv[2];
const rd = f => fs.readFileSync(`${dir}/${f}`, 'utf8').split(/\r?\n/).filter(Boolean);
const pub = rd('publicate.txt'), prog = rd('programate.txt'), prod = rd('produse.txt');

// [grup, subiect (căutare semință), regex pe handle]
const T = [
 // ingrediente / suplimente
 ['supliment','cazeina','cazein'], ['supliment','proteina vegana','vegan|vegetal|mazare'], ['supliment','proteina din soia','soia'],
 ['supliment','proteina din ou','albus|proteina-din-ou'], ['supliment','beta alanina','beta-alanin'], ['supliment','citrulina','citrulin'],
 ['supliment','arginina','arginin'], ['supliment','leucina','leucin'], ['supliment','hmb','hmb'], ['supliment','cafeina','cafein'],
 ['supliment','cla','(^|-)cla(-|$)'], ['supliment','betaina','betain'], ['supliment','glicerol','glicerol'], ['supliment','dextrina','dextrin'],
 ['supliment','vitamina b12','b12'], ['supliment','complex b','complex-b|vitamine-b|vitaminele-b'], ['supliment','fier','(^|-)fier(-|$)'],
 ['supliment','calciu','calciu'], ['supliment','seleniu','seleniu'], ['supliment','iod','(^|-)iod(-|$)'], ['supliment','multivitamine','multivitamin'],
 ['supliment','probiotice','probiotic'], ['supliment','psyllium','psyllium'], ['supliment','fibre alimentare','fibre'], ['supliment','inulina','inulin'],
 ['supliment','rhodiola','rhodiola'], ['supliment','maca','(^|-)maca(-|$)'], ['supliment','tribulus','tribulus'], ['supliment','ginseng','ginseng'],
 ['supliment','ginkgo biloba','ginkgo'], ['supliment','melatonina','melatonin'], ['supliment','gaba','(^|-)gaba(-|$)'], ['supliment','5 htp','5-htp'],
 ['supliment','l teanina','teanin'], ['supliment','glucozamina','glucozamin'], ['supliment','condroitina','condroitin'], ['supliment','msm','(^|-)msm(-|$)'],
 ['supliment','acid hialuronic','hialuronic'], ['supliment','coenzima q10','q10'], ['supliment','spirulina','spirulin'], ['supliment','chlorella','chlorell'],
 ['supliment','moringa','moringa'], ['supliment','ghimbir','ghimbir'], ['supliment','echinacea','echinace'], ['supliment','propolis','propolis'],
 ['supliment','reishi','reishi'], ['supliment','lions mane','lion'], ['supliment','cordyceps','cordyceps'], ['supliment','shilajit','shilajit'],
 ['supliment','berberina','berberin'], ['supliment','crom picolinat','crom'], ['supliment','otet de mere capsule','otet'], ['supliment','extract de ceai verde','ceai-verde'],
 ['supliment','glucomanan','glucomanan'], ['supliment','zma','(^|-)zma(-|$)'], ['supliment','acid d aspartic','aspartic'], ['supliment','schinduf','schinduf|fenugreek'],
 ['supliment','bor supliment','(^|-)bor(-|$)'], ['supliment','resveratrol','resveratrol'], ['supliment','quercetina','quercetin'], ['supliment','alpha gpc','alpha-gpc|colin'],
 ['supliment','nootropice','nootrop'], ['supliment','oxid nitric','oxid-nitric|nitric'], ['supliment','electroliti','electrolit'], ['supliment','cetone exogene','ceton'],
 ['supliment','vitamina e','vitamina-e(-|$)'], ['supliment','vitamina a','vitamina-a(-|$)'], ['supliment','vitamina k2','k2'], ['supliment','acid folic','folic'],
 ['supliment','lecitina','lecitin'], ['supliment','creatina gummies','gumm|jeleur'], ['supliment','apa proteica','apa-proteic'],
 // întrebări de siguranță / mituri
 ['mit','creatina chelie','chel|par(-|$)|caderea'], ['mit','creatina acnee','acnee'], ['mit','proteina whey acnee','acnee'],
 ['mit','proteine rinichi','rinichi'], ['mit','alcool si sala','alcool'], ['mit','cafea inainte de sala','cafea'],
 ['mit','suplimente ozempic masa musculara','ozempic|glp'], ['mit','suplimente menopauza','menopauz'], ['mit','steroizi efecte','steroiz|sarm'],
 ['mit','proteine sarcina','sarcin'], ['mit','creatina femei','creatina.*(femei|femeie)|femei.*creatin'], ['mit','suplimente dupa 60 de ani','60-de-ani|seniori|varstnic'],
 // nutriție sport
 ['nutritie','cate proteine pe zi','proteine-pe-zi|cata-proteina|cate-proteine|proteina-pe-zi'], ['nutritie','deficit caloric','deficit'],
 ['nutritie','calculator calorii','calculator|calcul-calori'], ['nutritie','macronutrienti','macro'], ['nutritie','tdee','tdee|metabolism-bazal'],
 ['nutritie','post intermitent','post-intermitent|intermitent'], ['nutritie','recompozitie corporala','recompozit'], ['nutritie','bulk si cut','bulk|cut(-|$)'],
 ['nutritie','mic dejun proteic','mic-dejun'], ['nutritie','retete proteice','reteta|retete'], ['nutritie','clatite proteice','clatite'],
 ['nutritie','inghetata proteica','inghetat'], ['nutritie','ovaz','ovaz'], ['nutritie','orez basmati sala','orez(?!.*crema)'],
 ['nutritie','alimente bogate in proteine','alimente-bogate|surse-de-proteine|alimente.*proteine'], ['nutritie','meal prep','meal-prep|pregatire-mese'],
 ['nutritie','dieta vegana sala','vegan'], ['nutritie','fara lactoza proteina','lactoz'], ['nutritie','fara gluten','gluten'],
 ['nutritie','indice glicemic','glicemic'], ['nutritie','carbohidrati inainte de antrenament','carbohidrat'], ['nutritie','hidratare cata apa pe zi','apa-pe-zi|hidratare'],
 ['nutritie','procent grasime corporala','procent|grasime-corporala'], ['nutritie','imc calculator','imc|indice-de-masa'],
 // antrenament
 ['antrenament','plan antrenament sala incepatori','plan|program'], ['antrenament','push pull legs','push-pull|ppl'], ['antrenament','full body','full-body'],
 ['antrenament','antrenament acasa','acasa'], ['antrenament','hipertrofie','hipertrof'], ['antrenament','cardio dimineata pe stomacul gol','stomacul-gol|cardio'],
 ['antrenament','zona 2 cardio','zona-2|zone-2'], ['antrenament','stretching','stretch|intinder'], ['antrenament','mobilitate','mobilit'],
 ['antrenament','febra musculara','febra'], ['antrenament','supraantrenament','supraantren|overtrain'], ['antrenament','somn masa musculara','somn'],
 ['antrenament','genuflexiuni','genuflex|squat'], ['antrenament','deadlift','deadlift|indreptari'], ['antrenament','tractiuni','tractiun'],
 ['antrenament','flotari','flotar'], ['antrenament','exercitii abdomen','abdomen|abdominal'], ['antrenament','antrenament femei sala','femei'],
 ['antrenament','dureri de genunchi sala','genunch'], ['antrenament','tendinita','tendin'], ['antrenament','incalzire inainte de antrenament','incalzire'],
 ['antrenament','cate seturi si repetari','seturi|repetari'], ['antrenament','progresie','progres'], ['antrenament','deload','deload'],
];
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function sugestii(q) {
  const u = `https://suggestqueries.google.com/complete/search?client=firefox&hl=ro&gl=ro&q=${encodeURIComponent(q)}`;
  try { const r = await fetch(u); const j = JSON.parse(Buffer.from(await r.arrayBuffer()).toString('latin1')); return j[1] || []; } catch { return []; }
}
const out = [];
for (const [grup, q, re] of T) {
  const rx = new RegExp(re);
  const p = pub.filter(h => rx.test(h)), g = prog.filter(h => rx.test(h)), pr = prod.filter(h => rx.test(h));
  const s = await sugestii(q); await sleep(250);
  out.push({ grup, subiect: q, publicate: p.length, programate: g.length, produse: pr.length, exemplu: (p[0] || g[0] || ''), produs: pr[0] || '', nrSugestii: s.length, sugestii: s.slice(0, 8).map(norm) });
}
fs.writeFileSync(`${dir}/rezultat.json`, JSON.stringify(out, null, 1));
for (const r of out) console.log([r.grup, r.subiect, r.publicate, r.programate, r.produse, r.nrSugestii, r.exemplu].join(' | '));
