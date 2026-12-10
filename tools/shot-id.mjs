import puppeteer from 'puppeteer-core';
const [id, out, w = '1440'] = process.argv.slice(2);
const b = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const p = await b.newPage(); await p.setViewport({ width: +w, height: 900 });
await p.goto('http://localhost:3000/', { waitUntil: 'networkidle0' });
await p.addStyleTag({ content: 'html{scroll-behavior:auto !important}' });
const el = await p.$(id); await el.scrollIntoView(); await new Promise(r => setTimeout(r, 700));
await el.screenshot({ path: `temporary screenshots/${out}.png` });
await b.close();
