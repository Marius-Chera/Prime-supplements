// extract protein per 100g candidates from HTML/text
const strip=s=>s.replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<\/(td|th)>/gi," | ").replace(/<\/tr>/gi," ;; ").replace(/<[^>]+>/g," ").replace(/&nbsp;/g," ").replace(/&#\d+;|&\w+;/g," ").replace(/\s+/g," ");
module.exports.strip=strip;
module.exports.hits=(t)=>[...t.matchAll(/(.{0,120})(Proteine|Proteină|Proteina|Protein)(\s*\(g\))?\s*[:|]?\s*([^;]{0,90})/gi)].map(m=>(m[0])).filter(x=>/\d/.test(x)).slice(0,6);
