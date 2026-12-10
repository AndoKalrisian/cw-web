import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
for (const t of [200, 1500, 3000]) {
  await new Promise(r => setTimeout(r, t));
  console.log(t, JSON.stringify(await p.evaluate(() => { const e = document.querySelector('.hero-card'); const s = getComputedStyle(e); return { op: s.opacity, bg: s.backgroundColor, anim: s.animationName, play: s.animationPlayState, rm: matchMedia('(prefers-reduced-motion: reduce)').matches }; })));
}
await b.close();
