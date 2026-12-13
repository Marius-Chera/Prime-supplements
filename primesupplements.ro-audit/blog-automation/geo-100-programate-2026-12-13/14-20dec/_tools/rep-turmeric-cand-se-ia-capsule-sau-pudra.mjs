import { aplica } from './_rep-lib.mjs';
const f = process.argv[2];
aplica(f, [
 ['<li><a href="#dimineata-sau-seara">Dimineața sau seara: ce alegi</a></li>', '<li><a href="#dimineata-sau-seara">Dimineața sau seara: când iei capsula?</a></li>'],
 ['<h2 id="dimineata-sau-seara">Dimineața sau seara: ce alegi</h2>', '<h2 id="dimineata-sau-seara">Dimineața sau seara: când iei capsula?</h2>'],
 ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
 ['sau la textul oficial al legislației UE.</p>\n<ol', 'sau la textul oficial al legislației UE.</p>\n<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: lucrarea despre piperină a avut puțini voluntari și o doză de curcumină mult mai mare decât cea dintr-o capsulă, analiza pudrelor a măsurat doar curcumina, nu toate curcuminoidele, iar niciuna nu a testat produsul nostru.</p>\n<ol'],
]);
