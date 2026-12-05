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
