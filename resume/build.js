// Renders resume/resume.html to two PDFs in site/:
//   Baseem_Missaghi_Resume.pdf        full (2 pages)
//   Baseem_Missaghi_Resume_1page.pdf  one page (hides items marked class="x")
// Run: node resume/build.js
const { chromium } = require('playwright');
const path = require('path');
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
  await b.close();
})();
