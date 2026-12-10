import puppeteer from 'puppeteer-core';
const [url, prefix, ...ys] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
await new Promise(r => setTimeout(r, 1000));
for (const y of ys) await p.screenshot({ path: `temporary screenshots/${prefix}-${y}.png`, clip: { x: 0, y: +y, width: 1440, height: 900 }, captureBeyondViewport: true });
await b.close();
