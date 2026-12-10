import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
await new Promise(r => setTimeout(r, 2500));
await p.screenshot({ path: 'temporary screenshots/probe-viewport.png' });
console.log(await p.evaluate(() => { const e = document.querySelector('.hero-card'); const r = e.getBoundingClientRect(); const top = document.elementFromPoint(r.x + r.width / 2, r.y + 20); return top.className + ' / ' + top.tagName; }));
await b.close();
