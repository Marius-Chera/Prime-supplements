// Builds the two test variants (buton / link) of footer-group.json and article.json
// from the exact copies of the live files in original/. Run: node build.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const dir = new URL('.', import.meta.url);
const read = (p) => readFileSync(new URL(p, dir), 'utf8');
const md5 = (s) => createHash('md5').update(s).digest('hex');

const footer = read('original/footer-group.json');
const article = read('original/article.json');
console.log('original footer-group.json md5', md5(footer), '(live bfe4a72467c8ef2ed1130d1da0960984)');
console.log('original article.json md5', md5(article), '(live 91615f51c4d6766a9c5ac822738a7c3a)');

const section = (stil, loc) =>
  `    "favorite_google": {\n      "type": "prime-favorite-google",\n      "settings": {\n        "stil": "${stil}",\n        "loc": "${loc}"\n      }\n    },\n`;

for (const stil of ['buton', 'link']) {
  mkdirSync(new URL(`${stil}/`, dir), { recursive: true });
  // footer: new section before the ANPC logos, after the footer
  let f = footer
    .replace('    "custom_liquid_c8cJ96": {', section(stil, 'footer') + '    "custom_liquid_c8cJ96": {')
    .replace('    "footer",\n    "custom_liquid_c8cJ96"', '    "footer",\n    "favorite_google",\n    "custom_liquid_c8cJ96"');
  // article: new section after the WhatsApp custom liquid (it moves itself into .article-content)
  let a = article
    .replace('    "custom_liquid_yizBPH": {', section(stil, 'articol') + '    "custom_liquid_yizBPH": {')
    .replace('    "custom_liquid_yizBPH"\n  ]', '    "custom_liquid_yizBPH",\n    "favorite_google"\n  ]');
  if (f === footer || a === article) throw new Error('replace failed for ' + stil);
  JSON.parse(f.replace(/^\/\*[\s\S]*?\*\/\s*/, ''));
  JSON.parse(a.replace(/^\/\*[\s\S]*?\*\/\s*/, ''));
  writeFileSync(new URL(`${stil}/footer-group.json`, dir), f);
  writeFileSync(new URL(`${stil}/article.json`, dir), a);
  console.log(stil, 'footer md5', md5(f), 'article md5', md5(a));
}
console.log('section md5', md5(read('prime-favorite-google.liquid')));
console.log('snippet md5', md5(read('prime-preferate-google.liquid')));

// 6.12, a doua rundă (Marius a ales LINK + „mai la vedere”): doar pentru tema LINK.
const FAV = 'https://www.google.com/preferences/favorites?q=primesupplements.ro';
const patch = (name, src, from, to) => {
  const out = src.replace(from, to);
  if (out === src) throw new Error('replace failed: ' + name);
  writeFileSync(new URL(`link/${name}`, dir), out);
  console.log('link', name, md5(out));
  return out;
};
// 1. sub titlul articolului (după data și autor)
patch('article-banner.liquid', read('original/article-banner.liquid'),
  '        </a>\n      {%- endif -%}\n    </div>\n  </div>',
  "        </a>\n      {%- endif -%}\n    </div>\n\n    {%- render 'prime-preferate-google', loc: 'titlu' -%}\n  </div>");
// 2. pagina de produs: al 4-lea rând, pe toată lățimea, în lista de garanții
patch('prime-livrare.liquid', read('original/prime-livrare.liquid'),
  "      {%- endif -%}\n    </ul>",
  "      {%- endif -%}\n      {%- render 'prime-preferate-google', loc: 'produs' -%}\n    </ul>");
// 3. pagina blogului: un paragraf nou în textul antetului + secțiunea care îl stilizează
let blog = read('original/blog.json')
  .replace('batoane proteice</a></p>",', `batoane proteice</a></p><p><a href=\\"${FAV}\\" target=\\"_blank\\" title=\\"Adaugă Prime Supplements la sursele preferate în Google\\">Adaugă Prime Supplements la preferate în Google</a></p>",`)
  .replace('  "order": [\n    "main"\n  ]', '  "order": [\n    "main",\n    "favorite_google"\n  ]')
  .replace('  "sections": {\n', '  "sections": {\n' + section('link', 'blog'));
JSON.parse(blog.replace(/^\/\*[\s\S]*?\*\/\s*/, ''));
if (!blog.includes('favorite_google') || !blog.includes('preferences/favorites')) throw new Error('blog patch failed');
writeFileSync(new URL('link/blog.json', dir), blog);
console.log('link blog.json', md5(blog));
// 4. bara de anunțuri: al doilea mesaj (temporar, ~2 săptămâni după publicare)
let header = read('original/header-group.json')
  .replace('        "message_zhFtUB": {', `        "message_preferate": {\n          "type": "message",\n          "settings": {\n            "text": "Adaugă Prime Supplements la preferate în Google",\n            "url": "${FAV}"\n          }\n        },\n        "message_zhFtUB": {`)
  .replace('        "message",\n        "message_zhFtUB",', '        "message",\n        "message_preferate",\n        "message_zhFtUB",');
JSON.parse(header.replace(/^\/\*[\s\S]*?\*\/\s*/, ''));
if ((header.match(/message_preferate/g) || []).length !== 2) throw new Error('header patch failed');
writeFileSync(new URL('link/header-group.json', dir), header);
console.log('link header-group.json', md5(header));
