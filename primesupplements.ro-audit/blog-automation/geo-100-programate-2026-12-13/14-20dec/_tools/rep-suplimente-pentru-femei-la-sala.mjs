import { aplica } from './_rep-lib.mjs';
aplica(process.argv[2], [
 ['<li><a href="#proteina">Proteina: cât îți trebuie</a></li>', '<li><a href="#proteina">Câtă proteină îți trebuie pe zi?</a></li>'],
 ['<h2 id="proteina">Proteina: cât îți trebuie</h2>', '<h2 id="proteina">Câtă proteină îți trebuie pe zi?</h2>'],
 ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
]);
