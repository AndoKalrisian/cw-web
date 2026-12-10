// Usage: node screenshot.mjs http://localhost:3000 [label] [width] [viewport-only]
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';
const [url = 'http://localhost:3000', label = '', width = '1440', vp] = process.argv.slice(2);
const dir = path.join(import.meta.dirname, 'temporary screenshots');
fs.mkdirSync(dir, { recursive: true });
const n = fs.readdirSync(dir).map(f => /^screenshot-(\d+)/.exec(f)?.[1]).filter(Boolean).map(Number).reduce((a, b) => Math.max(a, b), 0) + 1;
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: +width, height: 900 });
await page.goto(url, { waitUntil: 'networkidle0', timeout: 60000 });
await new Promise(r => setTimeout(r, 800));
const file = path.join(dir, `screenshot-${n}${label ? '-' + label : ''}.png`);
await page.screenshot({ path: file, fullPage: !vp });
console.log(file);
await browser.close();
