import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(process.argv[2], { waitUntil: 'networkidle2', timeout: 60000 });
const out = await p.evaluate(() => {
  const h = document.querySelector('h1'); const em = h.querySelector('em, i, span');
  const g = (e) => { const s = getComputedStyle(e); return { tag: e.tagName, text: e.textContent.slice(0,30), font: s.fontFamily, size: s.fontSize, weight: s.fontWeight, style: s.fontStyle, ls: s.letterSpacing, lh: s.lineHeight, color: s.color, fvs: s.fontVariationSettings, fk: s.fontKerning, fl: s.fontFeatureSettings, fvl: s.fontVariantLigatures, ts: s.textRendering }; };
  return { h1: g(h), em: em ? g(em) : null, html: h.innerHTML.slice(0, 300) };
});
console.log(JSON.stringify(out, null, 1));
await b.close();
