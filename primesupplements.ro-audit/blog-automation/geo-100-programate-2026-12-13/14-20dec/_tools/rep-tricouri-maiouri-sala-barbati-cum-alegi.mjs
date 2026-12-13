import { aplica } from './_rep-lib.mjs';
const pm = (id, t) => `<a href="https://pubmed.ncbi.nlm.nih.gov/${id}/" rel="noopener">${t}</a>`;
const eur = 'https://eur-lex.europa.eu/legal-content/RO/TXT/?uri=CELEX:32011R1007';
aplica(process.argv[2], [
 ['Iar acolo unde pagina nu declară compoziția, o găsești pe eticheta cusută în produs; dacă pentru tine contează, întreabă înainte de comandă.</p>',
  `Iar acolo unde pagina nu declară compoziția, o găsești pe eticheta cusută în produs; dacă pentru tine contează, întreabă înainte de comandă.</p>
<p>Pe eticheta cusută, compoziția în procente (de exemplu „100% bumbac” sau „50% bumbac, 50% poliester”) este obligatorie, conform <a href="${eur}" rel="noopener">Regulamentului (UE) nr. 1007/2011</a> privind denumirile fibrelor textile.</p>
<p>Bumbacul sau sinteticul schimbă mai puțin decât promite reclama. Într-un studiu randomizat, 8 bărbați antrenați au alergat 30 de minute la 30 °C în tricou de bumbac sau din poliester „evaporativ”, iar temperatura corpului, pulsul și confortul au ieșit la fel (${pm('11740309', 'Gavin și colab., 2001')}). O recenzie din 2013 găsește același lucru la majoritatea țesăturilor sintetice testate (${pm('23620245', 'Davis și Bishop, 2013')}). Diferența apare la miros: după o sesiune intensă de spinning, tricourile din poliester ale celor 26 de participanți, păstrate 28 de ore, au mirosit mai intens și mai neplăcut decât cele din bumbac (${pm('25128346', 'Callewaert și colab., 2014')}).</p>`],
 ['</ol>\n\n<div class="author author-box"',
  `</ol>
<p>Lucrările de mai jos sunt citate în text; fiecare link duce la rezumatul de pe PubMed (Biblioteca Națională de Medicină a SUA) sau la textul oficial al legislației UE.</p>
<p><strong>Limitele dovezilor.</strong> Lucrările de mai jos au și limite: studiul despre temperatură a avut doar 8 bărbați și o singură sesiune, cu 45 de minute de alergare și mers, cel despre miros a analizat tricourile nespălate, iar niciunul nu a testat antrenamentul de forță sau hainele noastre.</p>
<ol style="padding-left: 20px; color: #334155;">
  <li style="margin-bottom: 8px;">Gavin TP și colab. Clothing fabric does not affect thermoregulation during exercise in moderate heat. Med Sci Sports Exerc. 2001;33(12):2124-30. ${pm('11740309', 'PubMed 11740309')}</li>
  <li style="margin-bottom: 8px;">Davis JK, Bishop PA. Impact of clothing on exercise in the heat. Sports Med. 2013;43(8):695-706. ${pm('23620245', 'PubMed 23620245')}</li>
  <li style="margin-bottom: 8px;">Callewaert C și colab. Microbial odor profile of polyester and cotton clothes after a fitness session. Appl Environ Microbiol. 2014;80(21):6611-9. ${pm('25128346', 'PubMed 25128346')}</li>
  <li style="margin-bottom: 8px;">Regulamentul (UE) nr. 1007/2011 privind denumirile fibrelor textile și etichetarea produselor textile. <a href="${eur}" rel="noopener">EUR-Lex</a></li>
</ol>

<div class="author author-box"`],
]);
