import fs from 'fs';
const dir = process.argv[2];
const B = m => JSON.parse(fs.readFileSync(`${dir}/balanta-sint-2026-${String(m).padStart(2,'0')}.json`)).rows;
const C=(r,p)=>r.filter(x=>x.cont.startsWith(p)).reduce((a,x)=>a+x.rlC,0);
const D=(r,p)=>r.filter(x=>x.cont.startsWith(p)).reduce((a,x)=>a+x.rlD,0);
const SF=(r,p)=>r.filter(x=>x.cont.startsWith(p)).reduce((a,x)=>a+x.sfD-x.sfC,0);
const SI=(r,p)=>r.filter(x=>x.cont.startsWith(p)).reduce((a,x)=>a+x.siD-x.siC,0);
const f=n=>Math.round(n).toLocaleString('ro-RO');
const keys={ca:['704','707','708'],v70:['70'],v707:['707'],c607:['607'],c6232:['6232'],c623:['623'],c624:['624'],c608:['608'],c627:['627'],c628:['628'],c6588:['6588'],c641:['641'],c6461:['6461'],c612:['612'],c6:['6'],v7:['7'],c691:['691'],c371out:['371']};
const tot={},sep={},oct={};
for(let m=1;m<=10;m++){const r=B(m);for(const[k,ps] of Object.entries(keys)){const isC=k.startsWith('v')||k==='ca'||k==='c371out';const val=ps.reduce((a,p)=>a+(k==='c371out'?C(r,p):(isC?C(r,p):D(r,p))),0);tot[k]=(tot[k]||0)+val;if(m<=9)sep[k]=(sep[k]||0)+val;else oct[k]=val;}}
for(const k of Object.keys(keys)) console.log(k.padEnd(8),f(tot[k]).padStart(12),' ian-sep',f(sep[k]).padStart(12),' oct',f(oct[k]).padStart(10));
console.log('rezultat 10 luni', f(tot.v7-tot.c6), ' ian-sep', f(sep.v7-sep.c6), ' oct', f(oct.v7-oct.c6));
console.log('alte venituri (7 - CA 704/707/708)', f(tot.v7-tot.ca));
// monthly 607/707, 6232, 628+6588, 641+6461
for(let m=1;m<=11;m++){const r=B(m);console.log(m, 'CA',f(C(r,'704')+C(r,'707')+C(r,'708')),'607',f(D(r,'607')),'marja',((1-D(r,'607')/(C(r,'704')+C(r,'707')+C(r,'708')))*100).toFixed(1)+'%','623',f(D(r,'623')),'628+6588',f(D(r,'628')+D(r,'6588')),'641+646',f(D(r,'641')+D(r,'646')),'rez',f(C(r,'7')-D(r,'6')));}
const r1=B(1), r10=B(10);
for (const p of ['371','4111','401','512','531','542','4551','455','167']) console.log(p,'SI01',f(SI(r1,p)),'SF10',f(SF(r10,p)));
