import fs from 'node:fs';
const t=(v,o={})=>({type:'text',value:v,...o});const l=(u,x)=>({type:'link',url:u,children:[t(x)]});
const h=(lv,x)=>({type:'heading',level:lv,children:[t(x)]});const p=(...c)=>({type:'paragraph',children:c.map(x=>typeof x==='string'?t(x):x)});
const li=(...c)=>({type:'list-item',children:c.map(x=>typeof x==='string'?t(x):x)});const ul=(...i)=>({type:'list',listType:'unordered',children:i});
const v=JSON.stringify({type:'root',children:[
 h(2,'Haine de sală pentru bărbați: Prime Supplements și MNX'),
 p('Aici găsești hainele de sală Prime Supplements și colecția MNX Sportswear, pentru care Prime Supplements este distribuitorul oficial în România. Toate modelele sunt bărbătești și sunt gândite pentru antrenament, dar merg și în ținutele de zi cu zi.'),
 h(3,'Ce găsești în colecție'),
 ul(li(t('Tricouri: ',{bold:true}),'oversized, cu umeri căzuți, și croieli atletice, din 100% bumbac sau din amestec de bumbac și poliester.'),
    li(t('Maiouri: ',{bold:true}),'stringere și maiouri de sală cu spate decupat, pentru libertate de mișcare la umeri.'),
    li(t('Pantaloni scurți: ',{bold:true}),'reiați, waffle sau din bumbac, pentru antrenamentul de picioare și zilele calde.'),
    li(t('Pantaloni lungi și de trening: ',{bold:true}),'pentru încălzire și drumul spre sală.'),
    li(t('Hanorace: ',{bold:true}),'cu glugă, cu sau fără fermoar, din amestec de bumbac și poliester.')),
 p('Toată gama MNX (Golden Era, Hammer, Extra, Edge, Industrial) este și în pagina separată ',l('/collections/haine-mnx','haine MNX'),'. Pentru shakere, centuri și prosoape vezi ',l('/collections/accesorii-sala','accesoriile de sală'),', iar pentru nutriția de după antrenament, ',l('/collections/pudra-proteica','proteinele whey'),' și ',l('/collections/creatina','creatina'),'.'),
 h(3,'Cum alegi materialul'),
 p('Bumbacul 100% e moale și lasă pielea să respire, așa că e potrivit pentru tricouri. Amestecul de bumbac cu poliester își păstrează mai bine forma și e folosit la hanorace și pantaloni. La fiecare produs găsești compoziția exactă, greutatea și instrucțiunile de îngrijire.'),
 h(2,'Întrebări frecvente'),
 h(3,'Ce mărime aleg la hainele de sală oversized?'),
 p('Modelele oversized sunt croite larg, cu umerii căzuți. Dacă vrei un croi mai aproape de corp, alege mărimea ta obișnuită sau una mai mică. Multe modele MNX au mărimi duble (S/M, L/XL, XXL/3XL), iar la majoritatea produselor scrie înălțimea și greutatea modelului din poze și ce mărime poartă.'),
 h(3,'Cum se spală hainele de sală?'),
 p('La 30 °C, fără înălbitor și fără uscător, cum scrie la fiecare produs. Unele materiale se strâng cu aproximativ 5% la prima spălare; când e cazul, informația apare în descrierea produsului.'),
 h(3,'Hainele MNX sunt originale?'),
 p('Da. Prime Supplements este distribuitorul oficial MNX în România, iar hainele vin prin canalul oficial al mărcii, cu etichetele MNX.'),
 h(3,'Pot returna o haină dacă nu îmi vine?'),
 p('Da, ai 14 zile de la primire pentru retur, în condițiile din ',l('/pages/politica-de-retur','politica de retur'),'. Livrarea se face prin curier în toată România; costurile și termenele sunt în ',l('/pages/politica-de-livrare','politica de livrare'),'.')]});
const input={id:'gid://shopify/Collection/671131107703',
 descriptionHtml:'<p><strong>Haine de sală pentru bărbați</strong> de la Prime Supplements și MNX: tricouri oversized, maiouri stringer, pantaloni scurți, pantaloni de trening și hanorace, pentru antrenament și pentru purtat zilnic. Prime Supplements este distribuitorul oficial MNX în România.</p>',
 seo:{title:'Haine de sală bărbați – tricouri, maiouri | Prime Supplements',description:'Haine de sală pentru bărbați: tricouri oversized, maiouri stringer, pantaloni scurți, pantaloni de trening și hanorace Prime și MNX. Mărimi de la XS la 5XL.'},
 image:{src:'https://cdn.shopify.com/s/files/1/0917/5138/3415/collections/Prime-Supliments-Razcan-GFuel-015-Edit.jpg?v=1749714531',altText:'Haine de sală pentru bărbați Prime Supplements și MNX'},
 metafields:[{namespace:'custom',key:'seo_text',type:'rich_text_field',value:v}]};
fs.writeFileSync('col.json',JSON.stringify({input}));console.log(input.seo.title.length,input.seo.description.length,v.length);
