import puppeteer from 'puppeteer-core';
const [url, prefix, ...ys] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: 1440, height: 900 });
await p.goto(url, { waitUntil: 'load', timeout: 60000 });
await new Promise(r => setTimeout(r, 5000));
for (let i = 0; i < 4; i++) { try { await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } window.scrollTo(0, 0); }); break; } catch { await new Promise(r => setTimeout(r, 2000)); } }
await new Promise(r => setTimeout(r, 1500));
for (const y of ys) await p.screenshot({ path: `temporary screenshots/${prefix}-${y}.png`, clip: { x: 0, y: +y, width: 1440, height: 900 }, captureBeyondViewport: true });
await b.close();
