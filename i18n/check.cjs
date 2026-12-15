// Checks a translation file against strings.json: every key present, HTML tags kept.
// Usage: node i18n/check.cjs ja   (or ko, zh-TW)
const fs = require('fs'), path = require('path');
const lang = process.argv[2];
const S = JSON.parse(fs.readFileSync(path.join(__dirname, 'strings.json'), 'utf8'));
const T = JSON.parse(fs.readFileSync(path.join(__dirname, lang + '.json'), 'utf8'));
const tags = s => (s.match(/<[^>]+>/g) || []).sort().join('');
let bad = 0;
for (const k of ['html', 'attr', 'js']) {
  for (const en of S[k]) {
    const tr = T[k] && T[k][en];
    if (typeof tr !== 'string' || !tr.trim()) { console.log('MISSING', k, JSON.stringify(en).slice(0, 120)); bad++; continue; }
    if (k === 'html' && tags(en) !== tags(tr)) { console.log('TAGS', JSON.stringify(en).slice(0, 120)); bad++; }
    if (k !== 'html' && /<[^>]+>/.test(tr) !== /<[^>]+>/.test(en)) { console.log('MARKUP', k, JSON.stringify(en).slice(0, 80)); bad++; }
  }
}
console.log(bad ? `${bad} problem(s)` : 'OK: all strings translated, tags intact');
process.exit(bad ? 1 : 0);
