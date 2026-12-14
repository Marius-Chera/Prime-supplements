// Șablon comun (copiat din lotul 7, 10.12.2026) pentru lotul 9 (14.12.2026): ingrediente din produsele noastre, vitamine și minerale, comparații.
// Aceleași blocuri ca loturile din 16.11 (rescrieri-oportunitati-2026-11-16/build-*.mjs): caseta produs, tabel,
// „Pe scurt”, surse, mențiunea standard, caseta autorului, „Articole Similare”, plus verificările de cuvinte interzise.
import fs from 'node:fs';
import path from 'node:path';

export const pubmed = (pmid, text) => `<a href="https://pubmed.ncbi.nlm.nih.gov/${pmid}/" rel="noopener">${text}</a>`;
export const REG = '<a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">Regulamentul (UE) nr. 432/2012</a>';
export const REG1169 = '<a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">Regulamentul (UE) nr. 1169/2011</a>';

export function productBox(P, line, cta) {
  return `<div style="margin: 30px 0; padding: 20px; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px;">
  <div style="display: flex; gap: 20px; align-items: center; flex-wrap: wrap;">
    <a href="/products/${P.handle}" style="flex-shrink: 0;"><img src="${P.img}&width=240" alt="${P.title}" loading="lazy" width="120" height="120" style="width: 120px; height: 120px; object-fit: cover; border-radius: 8px;"></a>
    <div style="flex: 1; min-width: 200px;">
      <p style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #1e293b;">${P.title}</p>
      <p style="margin: 0 0 12px 0; color: #334155;">${line}</p>
      <a href="/products/${P.handle}" style="display: inline-block; background: #b65b5d; color: #ffffff; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: 600;">${cta} →</a>
    </div>
  </div>
</div>`;
}

export function table(head, rows) {
  const th = head.map(h => `<th style="padding: 12px; text-align: left; border: 1px solid #ddd;">${h}</th>`).join('');
  const tr = rows.map(r => `<tr>${r.map(c => `<td style="padding: 10px; border: 1px solid #ddd;">${c}</td>`).join('')}</tr>`).join('\n    ');
  return `<table style="width: 100%; border-collapse: collapse; margin: 20px 0;">
  <thead><tr style="background-color: #b65b5d; color: #ffffff;">${th}</tr></thead>
  <tbody>
    ${tr}
  </tbody>
</table>`;
}

export function shortBox(items) {
  return `<div style="background: #ea8a8a15; border-left: 4px solid #ea8a8a; padding: 16px 20px; margin-bottom: 24px; border-radius: 4px;">
  <p style="margin: 0 0 12px 0; font-weight: 600; color: #a54f51;">Pe scurt</p>
  <ul style="margin: 0; padding-left: 20px; color: #334155;">
${items.map(i => `    <li style="margin-bottom: 8px;">${i}</li>`).join('\n')}
  </ul>
</div>`;
}

export function figure(url, alt, caption) {
  return `<figure style="margin: 24px 0;"><img src="${url}&width=1200" alt="${alt}" loading="lazy" width="1200" height="800" style="width: 100%; height: auto; border-radius: 12px;"><figcaption style="font-size: 14px; color: #5f6e85; margin-top: 8px;">${caption}</figcaption></figure>`;
}

export function sources(list) {
  return `<h2 id="surse">Surse</h2>
<p>Lucrările de mai jos sunt citate în text; fiecare link duce la rezumatul de pe PubMed (Biblioteca Națională de Medicină a SUA) sau la textul oficial al legislației UE.</p>
<ol style="padding-left: 20px; color: #334155;">
${list.map(s => `  <li style="margin-bottom: 8px;">${s}</li>`).join('\n')}
</ol>`;
}
export const src = (cit, pmid, doi) => `${cit} <a href="https://pubmed.ncbi.nlm.nih.gov/${pmid}/" rel="noopener">PubMed ${pmid}</a> · <a href="https://doi.org/${doi}" rel="noopener">doi:${doi}</a>`;
export const SRC_REG432 = 'Regulamentul (UE) nr. 432/2012 al Comisiei – lista mențiunilor de sănătate permise pentru alimente. <a href="https://eur-lex.europa.eu/eli/reg/2012/432/oj" rel="noopener">EUR-Lex</a>';
export const SRC_REG1169 = 'Regulamentul (UE) nr. 1169/2011 privind informarea consumatorilor cu privire la produsele alimentare (anexa XIII, valorile nutriționale de referință). <a href="https://eur-lex.europa.eu/eli/reg/2011/1169/oj" rel="noopener">EUR-Lex</a>';

export const DISCLAIMER = `<p><em>Informațiile din acest articol au caracter general și nu înlocuiesc sfatul medicului sau al unui specialist în nutriție. Suplimentele alimentare nu înlocuiesc o dietă variată și echilibrată. Consultați medicul înainte de a începe un supliment, mai ales în caz de sarcină, alăptare, afecțiuni sau tratament medicamentos.</em></p>`;

export const AUTHOR = `<div class="author author-box" style="margin-top: 40px; padding: 24px; background: #f8f9fa; border-radius: 8px; display: flex; gap: 20px; align-items: flex-start;" itemprop="author" itemscope itemtype="https://schema.org/Person">
  <img src="https://cdn.shopify.com/s/files/1/0917/5138/3415/files/author-photo-primesupplements1-myshopify-com.jpg?v=1773308575&amp;width=160" alt="Marius Chera, antrenor de culturism" loading="lazy" itemprop="image" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; flex-shrink: 0;">
  <div style="flex: 1;">
    <p style="margin: 0 0 8px 0; font-size: 18px; font-weight: 600; color: #1a1a1a;"><a href="/pages/autor-marius-chera" itemprop="url" style="color: #1a1a1a; text-decoration: none;"><span itemprop="name">Marius Chera</span></a></p>
    <p style="margin: 0; font-size: 14px; color: #555; line-height: 1.6;" itemprop="description">Marius Chera – antrenor de culturism, fondatorul Prime Supplements (2022). Lector la cursurile de instructori din cadrul FRCF, a pregătit sportivi care au obținut carduri PRO și titluri europene și mondiale IFBB. Specializat în online coaching, îmbină experiența din competiții cu știința nutriției sportive.</p>
  </div>
</div>`;

export function related(list) {
  return `<div style="margin-top: 40px; padding-top: 32px; border-top: 1px solid #e2e8f0;">
  <h3 style="margin: 0 0 24px 0; font-size: 1.5rem; font-weight: 600; color: #a54f51;">Articole Similare</h3>
  <div class="related-posts-grid" style="display: flex; flex-wrap: wrap; gap: 24px;">
${list.map(r => `    <a href="/blogs/news/${r.handle}" class="related-post-card" style="text-decoration: none; color: inherit; display: block; flex: 1 1 calc(50% - 12px); min-width: 280px;">
      <div style="background: white; border-radius: 12px; box-shadow: 0 2px 12px rgba(0,0,0,0.08); overflow: hidden; height: 100%;">
        <img src="${r.img}&width=800" alt="${r.title}" loading="lazy" style="width: 100%; height: 180px; object-fit: cover;">
        <div style="padding: 20px;">
          <h4 style="margin: 0 0 10px 0; font-size: 1.1rem; font-weight: 600; color: #1e293b; line-height: 1.4;">${r.title}</h4>
          <p style="margin: 0; font-size: 0.9rem; color: #5f6e85; line-height: 1.6;">${r.summary}</p>
        </div>
      </div>
    </a>`).join('\n')}
  </div>
</div>`;
}

const FORBIDDEN = ['vindec', 'tratează', 'previne boala', 'detox', 'arde grăsim', 'garantat', '<h1', '<script', 'target="_blank"', 'slăbi', 'întinere', 'anti-aging', 'antirid'];

export function write(dir, META, parts, extraForbidden = [], metaForbidden = []) {
  const html = parts.join('\n\n');
  fs.writeFileSync(path.join(dir, `${META.handle}.html`), html);
  fs.writeFileSync(path.join(dir, `${META.handle}.meta.json`), JSON.stringify(META, null, 1));
  const text = html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  const low = html.toLowerCase();
  const metaText = [META.title, META.seoTitle, META.seoDesc, META.summary, META.imageAlt].join(' ').toLowerCase();
  const brandAlone = (text.match(/\bPrime\b(?! Supplements| Whey| Health| Creamy| Sport)/g) || []).length;
  console.log(`${META.handle}: cuvinte ${text.split(' ').length} · title ${META.title.length} · seoTitle ${META.seoTitle.length} · seoDesc ${META.seoDesc.length} · interzise: ${[...FORBIDDEN, ...extraForbidden].filter(w => low.includes(w)).join(',') || '-'} · meta interzise: ${metaForbidden.filter(w => metaText.includes(w)).join(',') || '-'} · „Prime” singur: ${brandAlone}`);
}
