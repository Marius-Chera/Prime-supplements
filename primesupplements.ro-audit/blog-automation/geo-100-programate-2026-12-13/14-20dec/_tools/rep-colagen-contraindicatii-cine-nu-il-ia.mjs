import { aplica } from './_rep-lib.mjs';
aplica(process.argv[2], [
 ['<h2 id="surse">Surse</h2>', '<p><em>Articol verificat pe 13 decembrie 2026.</em></p>\n\n<h2 id="surse">Surse</h2>'],
 ['În UE, colagenul nu are nicio mențiune de sănătate autorizată, așa că', 'În UE, colagenul nu are nicio mențiune de sănătate autorizată în <a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">Regulamentul (UE) nr. 432/2012</a>, așa că'],
 ['doi:10.3390/nu11051079</a>\n</li>\n', 'doi:10.3390/nu11051079</a>\n</li>\n  <li style="margin-bottom: 8px;">Regulamentul (UE) nr. 432/2012 al Comisiei – lista mențiunilor de sănătate permise pentru alimente. <a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">EUR-Lex</a>\n</li>\n'],
]);
