import { aplica } from './_rep-lib.mjs';
aplica(process.argv[2], [
  ['tratament medicamentos.</em></p>', 'tratament medicamentos.</em></p>\n\n<p><em>Articol verificat pe 13 decembrie 2026.</em></p>'],
  ['<a href="#cum-o-iei">Dacă nu ești în aceste situații: cum o iei</a>', '<a href="#cum-o-iei">Cum o iei, dacă nu ești în aceste situații?</a>'],
  ['<h2 id="cum-o-iei">Dacă nu ești în aceste situații: cum o iei</h2>', '<h2 id="cum-o-iei">Cum o iei, dacă nu ești în aceste situații?</h2>'],
]);
