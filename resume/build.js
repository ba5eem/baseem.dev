// Renders resume/resume.html to site/Baseem_Missaghi_Resume.pdf. Run: node resume/build.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('file://' + path.join(__dirname, 'resume.html'), { waitUntil: 'networkidle' });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(__dirname, '..', 'site', 'Baseem_Missaghi_Resume.pdf'), format: 'Letter', preferCSSPageSize: true, printBackground: true });
  await b.close();
})();
