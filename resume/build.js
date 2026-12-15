// Renders resume/resume.html to two PDFs in site/:
//   Baseem_Missaghi_Resume.pdf        full (2 pages)
//   Baseem_Missaghi_Resume_1page.pdf  one page (hides items marked class="x")
//   Baseem_Missaghi_Resume_JA.pdf / _KO.pdf / _ZH-TW.pdf  translations (A4), bodies in resume/i18n/
// Run: node resume/build.js
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'resume.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  const out = n => path.join(__dirname, '..', 'site', n);
  const opts = { format: 'Letter', preferCSSPageSize: true, printBackground: true };
  await p.pdf({ ...opts, path: out('Baseem_Missaghi_Resume.pdf') });
  await p.evaluate(() => document.body.classList.add('one'));
  await p.pdf({ ...opts, preferCSSPageSize: false, margin: { top: '0.4in', bottom: '0.35in', left: '0.5in', right: '0.5in' }, path: out('Baseem_Missaghi_Resume_1page.pdf') });
  // translations: same styles, A4, with a CJK font after Geist
  const src = fs.readFileSync(path.join(__dirname, 'resume.html'), 'utf8');
  const head = src.slice(0, src.indexOf('<body>'));
  const email = src.match(/[\w.+-]+@[\w.-]+\.\w+/)[0];
  for (const [code, lang, font, suffix] of [['ja', 'ja', 'Noto Sans JP', 'JA'], ['ko', 'ko', 'Noto Sans KR', 'KO'], ['zh-TW', 'zh-Hant-TW', 'Noto Sans TC', 'ZH-TW']]) {
    const body = fs.readFileSync(path.join(__dirname, 'i18n', code + '.html'), 'utf8').split('{{EMAIL}}').join(email);
    const css = `@page{size:A4;margin:0.5in 0.55in}body{font-family:"Geist","${font}",sans-serif;line-height:1.5}h2{font-family:"Geist Mono","${font}",monospace;text-transform:none;letter-spacing:.04em}.contact,.when,.line span:last-child{font-family:"Geist Mono","${font}",monospace}.skills{grid-template-columns:128pt 1fr}`;
    const html = head.replace('<html lang="en">', `<html lang="${lang}">`).replace('</style>', css + '</style>')
      .replace('</head>', `<link href="https://fonts.googleapis.com/css2?family=${font.replace(/ /g, '+')}:wght@400;500;600;700&display=swap" rel="stylesheet">\n</head>`) + body;
    const q = await b.newPage();
    await q.setContent(html, { waitUntil: 'networkidle' });
    await q.evaluate(() => document.fonts.ready);
    await q.pdf({ format: 'A4', preferCSSPageSize: true, printBackground: true, path: out(`Baseem_Missaghi_Resume_${suffix}.pdf`) });
    await q.close();
  }
  await b.close();
})();
