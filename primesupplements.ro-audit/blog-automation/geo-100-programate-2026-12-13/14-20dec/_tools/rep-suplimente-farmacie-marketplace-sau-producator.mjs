import { aplica } from './_rep-lib.mjs';
aplica(process.argv[2], [
  ['tratament medicamentos.</em></p>', 'tratament medicamentos.</em></p>\n\n<p><em>Articol verificat pe 13 decembrie 2026.</em></p>'],
  ['<a href="#farmacie">Farmacia: când are sens</a>', '<a href="#farmacie">Când are sens să cumperi suplimente din farmacie?</a>'],
  ['<h2 id="farmacie">Farmacia: când are sens</h2>', '<h2 id="farmacie">Când are sens să cumperi suplimente din farmacie?</h2>'],
]);
