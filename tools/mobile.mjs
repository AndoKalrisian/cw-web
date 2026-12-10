import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 390, height: 844, isMobile: true, deviceScaleFactor: 1 });
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
await new Promise(r => setTimeout(r, 1500));
await p.screenshot({ path: 'temporary screenshots/m-top.png' });
await p.click('.nav-toggle'); await new Promise(r => setTimeout(r, 500));
await p.screenshot({ path: 'temporary screenshots/m-nav.png' });
await p.click('.nav-toggle');
const overflow = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
for (const [id, name] of [['property', 'm-property'], ['simulator', 'm-sim'], ['coverage', 'm-cov'], ['pricing', 'm-price'], ['contact', 'm-contact']]) {
  await p.evaluate((id) => { document.getElementById(id).scrollIntoView(); window.scrollBy(0, 80); }, id);
  await new Promise(r => setTimeout(r, 500));
  await p.screenshot({ path: `temporary screenshots/${name}.png` });
}
console.log(JSON.stringify(overflow), errs.join('|') || 'no errors');
await b.close();
