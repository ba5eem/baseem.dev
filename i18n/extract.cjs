// Collects every translatable string from the built English pages into i18n/strings.json.
// Units: the highest element whose children are all inline (text with <a>, <b>, <span>…), keyed by normalized innerHTML.
// Run after the English pages are built: node i18n/extract.cjs
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const SITE = path.join(__dirname, '..', 'site');
const PAGES = ['index.html', 'resume.html', 'project.html'];
const JS = require('./js-strings.json');

const walker = () => {
  const INLINE = new Set(['A', 'B', 'STRONG', 'EM', 'I', 'SPAN', 'SMALL', 'BR', 'CODE', 'KBD', 'SUP', 'SUB', 'ABBR', 'MARK', 'S', 'U', 'IMG', 'TIME', 'LABEL', 'WBR']);
  const SKIP = new Set(['SCRIPT', 'STYLE', 'SVG', 'PRE', 'NOSCRIPT', 'TEMPLATE', 'CODE', 'KBD']);
  const letters = t => /[A-Za-z]{2,}/.test(t);
  const norm = s => s.trim().replace(/\s+/g, ' ');
  const inlineOnly = el => [...el.querySelectorAll('*')].every(c => INLINE.has(c.tagName));
  const skip = el => SKIP.has(el.tagName) || el.closest('.nodecode,.code,pre,svg,[data-i18n-skip]');
  const out = [];
  const visit = el => {
    if (skip(el)) return;
    if (!INLINE.has(el.tagName) || el === document.body) {
      if (el !== document.body && inlineOnly(el) && letters(el.textContent)) { out.push(norm(el.innerHTML)); return; }
      for (const n of el.childNodes) if (n.nodeType === 3 && letters(n.textContent)) out.push(norm(n.textContent));
      for (const c of el.children) visit(c);
    } else {
      // an inline element whose parent is mixed: treat it as a unit
      if (letters(el.textContent)) out.push(norm(el.innerHTML));
    }
  };
  visit(document.body);
  const attrs = [];
  for (const el of document.querySelectorAll('[alt],[aria-label],[title],[placeholder]')) {
    if (el.closest('[data-i18n-skip]') || (el.closest('svg') && el.tagName !== 'svg')) continue;
    for (const a of ['alt', 'aria-label', 'title', 'placeholder']) { const v = el.getAttribute(a); if (v && letters(v)) attrs.push(norm(v)); }
  }
  attrs.push(norm(document.title));
  for (const m of document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]')) attrs.push(norm(m.content));
  return { units: out, attrs };
};

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ javaScriptEnabled: false });
  const units = new Map(), attrs = new Set();
  for (const f of PAGES) {
    const p = await ctx.newPage();
    await p.goto('file://' + path.join(SITE, f));
    const r = await p.evaluate(walker);
    r.units.forEach(u => units.set(u, (units.get(u) || []).concat(f)));
    r.attrs.forEach(a => attrs.add(a));
    await p.close();
  }
  await b.close();
  const list = [...units.keys()];
  const data = { html: list, attr: [...attrs].filter(a => !units.has(a)), js: JS.strings };
  fs.writeFileSync(path.join(__dirname, 'strings.json'), JSON.stringify(data, null, 1));
  console.log('html', data.html.length, 'attr', data.attr.length, 'js', data.js.length, 'chars', JSON.stringify(data).length);
})();
