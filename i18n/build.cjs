// Builds the Japanese, Korean and Taiwan (Traditional Chinese) versions of the site
// from the English pages in site/ and the dictionaries in i18n/<lang>.json.
//   site/index.html, resume.html, project.html   English (gets the language menu added)
//   site/ja/…, site/ko/…, site/zh-tw/…            translations
// Run after the English pages are built:  node i18n/build.cjs
// To refresh the strings to translate:     node i18n/extract.cjs   then   node i18n/check.cjs <lang>
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const SITE = path.join(__dirname, '..', 'site');
const OUT = process.env.I18N_OUT || SITE; // for test runs
const TEST_DICT = process.env.I18N_TEST_DICT; // use one dictionary for every language (test runs)
const PAGES = ['index.html', 'resume.html', 'project.html'];
const LANGS = [
  { code: 'en', dir: '', name: 'English', short: 'EN', font: '' },
  { code: 'ja', dir: 'ja', name: '日本語', short: '日本語', font: '"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic UI","Meiryo","Noto Sans JP"', dict: 'ja',
    showing: "'全'+v+'件のプロジェクトを表示':c.textContent+'のプロジェクト '+v+'件'", wb: 'word-break:auto-phrase;line-break:strict' },
  { code: 'ko', dir: 'ko', name: '한국어', short: '한국어', font: '"Apple SD Gothic Neo","Malgun Gothic","Noto Sans KR"', dict: 'ko',
    showing: "'프로젝트 '+v+'개 모두 표시':c.textContent+' 프로젝트 '+v+'개'", wb: 'word-break:keep-all' },
  { code: 'zh-Hant-TW', dir: 'zh-tw', name: '繁體中文', short: '繁中', font: '"PingFang TC","Microsoft JhengHei","Noto Sans TC"', dict: 'zh-TW',
    showing: "'顯示全部 '+v+' 個專案':c.textContent+' 專案 '+v+' 個'", wb: 'line-break:strict' },
];
const SHOWING_EN = "'Showing all '+v+' projects':'Showing '+v+' '+c.textContent+' project'+(v===1?'':'s')";
const ORIGIN = 'https://baseem.dev/';
const url = (l, p) => ORIGIN + (l.dir ? l.dir + '/' : '') + (p === 'index.html' ? '' : p);

const CSS = `<style id="i18n-css">
.langs{margin-left:2px}
.langs>summary{display:inline-flex;align-items:center;gap:4px;min-height:32px;padding:0 10px;border:1px solid var(--line);border-radius:8px;background:var(--card);color:var(--ink);font:500 12.5px "Geist Mono",ui-monospace,monospace;white-space:nowrap}
.langs>summary:hover{border-color:var(--soft)}
.langs .dlm{min-width:190px}
.langs .dlm a[aria-current]{background:var(--blue-soft);color:var(--blue)}
.langs .dlm a:nth-child(2){border-bottom:0;border-radius:8px;margin-bottom:0;padding-bottom:10px}
@media(max-width:700px){.langs>summary{min-height:36px;padding:0 8px}}
</style>`;

const menu = (cur, page) => {
  const up = cur.dir ? '../' : '';
  const items = LANGS.map(l => `<a href="${up}${l.dir ? l.dir + '/' : ''}${page}" hreflang="${l.code}" lang="${l.code}"${l === cur ? ' aria-current="true"' : ''}><span>${l.name}</span><small>${l.short === l.name ? l.code.slice(0, 2).toUpperCase() : l.short}</small></a>`).join('');
  return `<details class="dl langs" data-i18n-skip><summary aria-label="Language: ${cur.name}"><span aria-hidden="true">文A</span> ${cur.short} <span class="car" aria-hidden="true">▾</span></summary><div class="dlm">${items}</div></details>`;
};
const alternates = page => '<!--i18n-alt-->' + LANGS.map(l => `<link rel="alternate" hreflang="${l.code}" href="${url(l, page)}">`).join('') + `<link rel="alternate" hreflang="x-default" href="${url(LANGS[0], page)}"><!--/i18n-alt-->`;

// adds (or refreshes) the language menu, its CSS and the hreflang links in a page
const decorate = (html, cur, page) => {
  html = html.replace(/<details class="dl langs"[\s\S]*?<\/details>/, '').replace(/<style id="i18n-css">[\s\S]*?<\/style>/, '').replace(/<!--i18n-alt-->[\s\S]*?<!--\/i18n-alt-->/, '');
  const m = html.match(/<div class="themes"[\s\S]*?<\/button><\/div>/);
  if (!m) throw new Error(page + ': no theme switcher to put the language menu next to');
  html = html.replace(m[0], m[0] + menu(cur, page));
  return html.replace('</head>', alternates(page) + '\n' + CSS + '\n</head>');
};

// runs inside the page (JavaScript disabled): swaps text, attributes and asset paths
function apply({ D, lang, sub, ogUrl }) {
  const INLINE = new Set(['A', 'B', 'STRONG', 'EM', 'I', 'SPAN', 'SMALL', 'BR', 'CODE', 'KBD', 'SUP', 'SUB', 'ABBR', 'MARK', 'S', 'U', 'IMG', 'TIME', 'LABEL', 'WBR']);
  const SKIP = new Set(['SCRIPT', 'STYLE', 'SVG', 'PRE', 'NOSCRIPT', 'TEMPLATE', 'CODE', 'KBD']);
  const letters = t => /[A-Za-z]{2,}/.test(t);
  const norm = s => s.trim().replace(/\s+/g, ' ');
  const inlineOnly = el => [...el.querySelectorAll('*')].every(c => INLINE.has(c.tagName));
  const skip = el => SKIP.has(el.tagName) || el.closest('.nodecode,.code,pre,svg,[data-i18n-skip]');
  const miss = [];
  const tr = (k, s) => { const t = D[k][s]; if (t == null) miss.push(s.slice(0, 80)); return t; };
  const visit = el => {
    if (skip(el)) return;
    if (!INLINE.has(el.tagName) || el === document.body) {
      if (el !== document.body && inlineOnly(el) && letters(el.textContent)) { const t = tr('html', norm(el.innerHTML)); if (t != null) el.innerHTML = t; return; }
      for (const n of el.childNodes) if (n.nodeType === 3 && letters(n.textContent)) { const t = tr('html', norm(n.textContent)); if (t != null) n.textContent = n.textContent.match(/^\s*/)[0] + t + n.textContent.match(/\s*$/)[0]; }
      for (const c of [...el.children]) visit(c);
    } else if (letters(el.textContent)) { const t = tr('html', norm(el.innerHTML)); if (t != null) el.innerHTML = t; }
  };
  visit(document.body);
  const ta = s => D.attr[s] ?? D.html[s] ?? (miss.push('@' + s.slice(0, 80)), null);
  for (const el of document.querySelectorAll('[alt],[aria-label],[title],[placeholder]')) {
    if (el.closest('[data-i18n-skip]') || (el.closest('svg') && el.tagName !== 'svg')) continue;
    for (const a of ['alt', 'aria-label', 'title', 'placeholder']) { const v = el.getAttribute(a); if (v && letters(v)) { const t = ta(norm(v)); if (t != null) el.setAttribute(a, t); } }
  }
  { const t = ta(norm(document.title)); if (t != null) document.title = t; }
  for (const m of document.querySelectorAll('meta[name=description],meta[property="og:title"],meta[property="og:description"],meta[name="twitter:title"],meta[name="twitter:description"]')) { const t = ta(norm(m.content)); if (t != null) m.content = t; }
  document.documentElement.lang = lang;
  const og = document.querySelector('meta[property="og:url"]'); if (og) og.content = ogUrl;
  // the translated pages live one folder down: point shared assets back up
  if (sub) for (const el of document.querySelectorAll('[src],[href]')) {
    const at = el.hasAttribute('src') ? 'src' : 'href', v = el.getAttribute(at);
    if (!v || /^(https?:|\/\/|#|mailto:|tel:|data:|\.\.\/)/.test(v) || /^(index|resume|project)\.html(#.*)?$/.test(v) || el.closest('[data-i18n-skip]')) continue;
    el.setAttribute(at, '../' + v.replace(/^\.\//, ''));
  }
  return miss;
}

const jsEscape = (s, q) => s.replace(/\\/g, '\\\\').split(q).join('\\' + q);

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ javaScriptEnabled: false });
  const english = {};
  for (const page of PAGES) {
    const src = fs.readFileSync(path.join(SITE, page), 'utf8');
    english[page] = decorate(src, LANGS[0], page);
    if (!TEST_DICT) fs.writeFileSync(path.join(SITE, page), english[page]);
  }
  let problems = 0;
  for (const L of LANGS.slice(1)) {
    const D = JSON.parse(fs.readFileSync(TEST_DICT || path.join(__dirname, L.dict + '.json'), 'utf8'));
    fs.mkdirSync(path.join(OUT, L.dir), { recursive: true });
    for (const page of PAGES) {
      const p = await ctx.newPage();
      await p.goto('file://' + path.join(SITE, page));
      const miss = await p.evaluate(apply, { D, lang: L.code, sub: true, ogUrl: url(L, page) });
      if (miss.length) { problems += miss.length; console.log(L.dir, page, 'untranslated:', miss.slice(0, 8)); }
      let html = '<!DOCTYPE html>\n' + await p.evaluate(() => document.documentElement.outerHTML);
      await p.close();
      // strings inside scripts
      html = html.replace(/(<script(?: [^>]*)?>)([\s\S]*?)(<\/script>)/g, (all, a, js, z) => {
        if (js.includes(SHOWING_EN)) js = js.split(SHOWING_EN).join(L.showing);
        for (const [en, t] of Object.entries(D.js).sort((x, y) => y[0].length - x[0].length)) {
          if (en === t) continue;
          if (en === 'Copied') { js = js.split("'Copied ").join("'" + jsEscape(t, "'") + ' '); continue; }
          js = js.split("'" + jsEscape(en, "'") + "'").join("'" + jsEscape(t, "'") + "'")
            .split(JSON.stringify(en)).join(JSON.stringify(t))
            .split('>' + en + '<').join('>' + t + '<')
            .split('>' + en + ' <').join('>' + t + ' <')
            .split('placeholder="' + en + '"').join('placeholder="' + t + '"')
            .split('aria-label="' + en + '"').join('aria-label="' + t + '"');
        }
        js = js.split("'Baseem_Missaghi_Resume").join("'../Baseem_Missaghi_Resume");
        return a + js + z;
      });
      html = decorate(html, L, page);
      html = html.replace('<style id="i18n-css">', `<style>:root body{font-family:"Geist",${L.font},sans-serif}:is(p,li,h1,h2,h3,dd,figcaption,small,b){${L.wb}}:is(h1,h2,h3){letter-spacing:-.01em!important}</style>\n<style id="i18n-css">`);
      fs.writeFileSync(path.join(OUT, L.dir, page), html);
    }
    console.log('built', L.dir);
  }
  await b.close();
  if (problems) { console.log(problems, 'untranslated strings (left in English)'); process.exitCode = 1; }
})();
