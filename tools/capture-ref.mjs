import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
const url = process.argv[2];
const out = process.argv[3] || 'ref';
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 60000 });
await new Promise(r => setTimeout(r, 2500));
// scroll to trigger lazy content
await page.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 150)); } window.scrollTo(0,0); });
await page.screenshot({ path: `temporary screenshots/${out}.png`, fullPage: true });
const info = await page.evaluate(() => ({
  title: document.title,
  nav: [...document.querySelectorAll('nav a, header a')].map(a => [a.innerText.trim(), a.href]),
  text: document.body.innerText,
  fonts: [...new Set([...document.querySelectorAll('h1,h2,h3,p,a,button')].slice(0,60).map(e => getComputedStyle(e).fontFamily))],
  colors: [...new Set([...document.querySelectorAll('body,header,section,footer,a,button,h1,h2')].map(e => { const s = getComputedStyle(e); return s.backgroundColor + ' | ' + s.color; }))].slice(0,30),
}));
fs.writeFileSync(`temporary screenshots/${out}.json`, JSON.stringify(info, null, 2));
console.log(JSON.stringify({title: info.title, nav: info.nav, fonts: info.fonts, colors: info.colors}, null, 1));
await browser.close();
