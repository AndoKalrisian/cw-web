// Builds the one-page site: content/*.md  ->  docs/index.html   (run: node build.mjs)
import fs from 'node:fs';
import path from 'node:path';
import { marked } from 'marked';
import YAML from 'yaml';

const root = import.meta.dirname;
const CONTENT = path.join(root, 'content');
const OUT = path.join(root, 'docs');

/* ---------- content loading ---------- */
function readMd(name) {
  const raw = fs.readFileSync(path.join(CONTENT, name), 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? YAML.parse(m[1]) || {} : {};
}
const site = readMd('site.md');
const tokens = { owner_name: site.owner_name, phone: site.phone, email: site.email, business_name: site.business_name, availability_note: site.availability_note };
const fill = (v) =>
  typeof v === 'string' ? v.replace(/\{\{(\w+)\}\}/g, (_, k) => tokens[k] ?? `{{${k}}}`)
  : Array.isArray(v) ? v.map(fill)
  : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, fill(x)]))
  : v;
const page = (name) => fill(readMd(name));
Object.assign(site, fill(site));

/* ---------- helpers ---------- */
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const md = (s = '') => marked.parse(String(s));
const mdi = (s = '') => marked.parseInline(String(s));
const telHref = (p) => 'tel:' + String(p).replace(/[^\d+]/g, '');
const imgSrc = (file, w, h, label) =>
  file ? (/^https?:/.test(file) ? file : `assets/images/${file}`)
       : `https://placehold.co/${w}x${h}/DDE5E8/132E3A/png?text=${encodeURIComponent(label)}`;

/* Line icons (24px grid) */
const P = {
  house: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  clipboard: '<path d="M9 4h6v3H9z"/><path d="M7 5.5H6a1 1 0 0 0-1 1V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V6.5a1 1 0 0 0-1-1h-1"/><path d="M9 14l2 2 4-4"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13.5" r="3.5"/>',
  key: '<circle cx="8" cy="15" r="3.5"/><path d="M10.5 12.5L19 4M16 7l2.5 2.5M13.5 9.5L16 12"/>',
  leaf: '<path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19l8-8"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L10 21a2.1 2.1 0 0 1-3-3L16.5 8.5"/><path d="M14.5 6.5l3-3 3 3-3 3"/>',
  scissors: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><path d="M8 7.5L20 17M8 16.5L20 7"/>',
  tree: '<path d="M12 3l6 8h-3l5 7H4l5-7H6z"/><path d="M12 18v3"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  shieldcheck: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bin: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v6M14 11v6"/>',
  send: '<path d="M21 3L3 11l7 3 3 7z"/><path d="M10 14L21 3"/>',
  fence: '<path d="M4 20V8l1.5-2L7 8v12M10.5 20V8L12 6l1.5 2v12M17 20V8l1.5-2L20 8v12M3 12h18M3 17h18"/>',
  snowflake: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5"/>',
  droplet: '<path d="M12 3c3.5 4.2 6 7.4 6 10.5a6 6 0 0 1-12 0C6 10.400 8.500 7.200 12 3z"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  sparkles: '<path d="M10 4l1.800 4.700L16.500 10.500l-4.700 1.800L10 17l-1.800-4.700L3.500 10.500l4.700-1.800z"/><path d="M18 3v4M16 5h4M18 15v4M16 17h4"/>',
  coins: '<circle cx="9" cy="9" r="5"/><path d="M15 6.500A5 5 0 1 1 9 18"/><path d="M9 7v4M7.500 9h3"/>',
  pin: '<path d="M12 21s-6.500-5.600-6.500-11a6.500 6.500 0 0 1 13 0c0 5.400-6.500 11-6.500 11z"/><circle cx="12" cy="10" r="2.300"/>',
  book: '<path d="M4 5.500A2.500 2.500 0 0 1 6.500 3H20v15H6.500A2.500 2.500 0 0 0 4 20.500z"/><path d="M4 20.500A2.500 2.500 0 0 0 6.500 23H20"/><path d="M8 7h8M8 11h6"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.600 2.600 0 1 1 3.700 2.300c-.8.400-1.200 1-1.200 1.900M12 17h.01"/>',
  nav: '<path d="M3 11l18-8-8 18-2-8z"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1.500"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2"/>',
  arrow: '<path d="M4 12h15m-5-5l5 5-5 5"/>',
  check: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  checkcircle: '<circle cx="12" cy="12" r="9"/><path d="M8 12.500l2.800 2.800L16 9.500"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  chevron: '<path d="M6 9l6 6 6-6"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  facebook: '<path d="M14 8h2.500V4.500H14a3.500 3.500 0 0 0-3.500 3.500v2H8v3.500h2.500V21H14v-7.500h2.500L17 10h-3z"/>',
  instagram: '<rect x="4" y="4" width="16" height="16" rx="4.500"/><circle cx="12" cy="12" r="3.600"/><circle cx="16.600" cy="7.400" r=".7"/>',
  file: '<path d="M14 3H7a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
};
const icon = (n, cls = '') => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || P.house}</svg>`;

/* Illustrated icons (24px grid): flat, filled and two-tone, drawn to match the logo.
   Colour classes (n navy, c copper, a amber, s slate, f fog, w cream) are set in styles.css. */
const D = {
  coins: '<circle class="a" cx="9.500" cy="9" r="6.500"/><circle class="c" cx="14.500" cy="15" r="6.500"/><circle class="n" cx="14.500" cy="15" r="2.600"/>',
  bin: '<path class="n" d="M5.500 8h13l-1.200 12a1.500 1.500 0 0 1-1.500 1.300H8.200a1.500 1.500 0 0 1-1.500-1.300z"/><rect class="c" x="4" y="5" width="16" height="3" rx="1.500"/><path class="s" d="M9.500 5V3.800a.8.8 0 0 1 .8-.8h3.400a.8.8 0 0 1 .8.8V5z"/><path class="wk" d="M10 11.500v6M14 11.500v6"/>',
  camera: '<rect class="n" x="2.500" y="7.500" width="19" height="13" rx="3"/><path class="s" d="M8.200 7.500l1.100-2.200a1 1 0 0 1 .9-.6h3.600a1 1 0 0 1 .9.6l1.100 2.200z"/><circle class="f" cx="12" cy="14" r="4.300"/><circle class="c" cx="12" cy="14" r="2.300"/>',
  clipboard: '<rect class="n" x="4.500" y="4" width="15" height="17.500" rx="2.500"/><rect class="w" x="7" y="7.500" width="10" height="11.500" rx="1"/><rect class="c" x="8.500" y="2.500" width="7" height="4" rx="1.500"/><path class="ck" d="M9.200 13.200l2 2 3.600-4"/>',
  compass: '<circle class="n" cx="12" cy="12" r="9.500"/><circle class="f" cx="12" cy="12" r="7"/><path class="c" d="M16 8l-2.200 5.800L10.200 10.200z"/><path class="n" d="M8 16l2.200-5.800 3.600 3.600z"/>',
  droplet: '<path class="s" d="M12 2.500c3.900 4.500 6.300 7.600 6.300 10.800a6.300 6.300 0 0 1-12.600 0C5.700 10.100 8.100 7 12 2.500z"/><path class="fk" d="M8.800 13.800a3.300 3.300 0 0 0 2.300 3"/>',
  eye: '<path class="n" d="M1.500 12S5.500 4.800 12 4.800 22.500 12 22.500 12 18.500 19.200 12 19.200 1.500 12 1.500 12z"/><path class="w" d="M4.300 12C6 9.300 8.700 7.200 12 7.200s6 2.100 7.700 4.800c-1.700 2.700-4.400 4.800-7.700 4.800S6 14.700 4.300 12z"/><circle class="s" cx="12" cy="12" r="3.900"/><circle class="n" cx="12" cy="12" r="1.800"/>',
  fence: '<path class="n" d="M3.500 9.500l2-3 2 3V21h-4zM10 9.500l2-3 2 3V21h-4zM16.500 9.500l2-3 2 3V21h-4z"/><rect class="c" x="2" y="11" width="20" height="2.500" rx="1.250"/><rect class="c" x="2" y="16" width="20" height="2.500" rx="1.250"/>',
  leaf: '<path class="s" d="M4.500 19.500C4 10 10 4 20 4c0 10-5.500 16-15.500 15.500z"/><path class="wk" d="M5.500 18.500L14 10"/>',
  mail: '<rect class="n" x="2.500" y="5" width="19" height="14" rx="2.500"/><path class="f" d="M2.800 6.600A2.500 2.500 0 0 1 5 5h14a2.500 2.500 0 0 1 2.200 1.600L12 13.400z"/>',
  scissors: '<path class="nk k3" d="M8 15L18.500 4M16 15L5.500 4"/><circle class="c" cx="7" cy="18" r="3.200"/><circle class="c" cx="17" cy="18" r="3.200"/><circle class="w" cx="7" cy="18" r="1.200"/><circle class="w" cx="17" cy="18" r="1.200"/>',
  send: '<path class="n" d="M21.500 2.500l-19 8 7 3z"/><path class="c" d="M21.500 2.500l-12 11 4 7z"/>',
  shield: '<path class="n" d="M12 2.500l8 3v6.500c0 5-3.400 8.200-8 9.500-4.600-1.300-8-4.500-8-9.500V5.500z"/><path class="s" d="M12 4.800l5.800 2.200v5c0 3.600-2.400 6.100-5.800 7.300z"/><path class="wk" d="M8.500 12.200l2.500 2.500 4.500-5"/>',
  snowflake: '<path class="sk" d="M12 3v18M4.200 7.500l15.600 9M4.200 16.500l15.600-9M9.500 4.500L12 7l2.500-2.500M9.500 19.500L12 17l2.500 2.500"/><circle class="c" cx="12" cy="12" r="2.500"/>',
  sparkles: '<path class="c" d="M10 3.500l2 5.500 5.500 2-5.500 2-2 5.500-2-5.500L2.500 11 8 9z"/><path class="a" d="M18.500 2.500l1 2.500 2.500 1-2.500 1-1 2.500-1-2.500-2.500-1 2.500-1z"/><path class="s" d="M18.500 15.500l.9 2.200 2.200.9-2.200.9-.9 2.200-.9-2.200-2.200-.9 2.200-.9z"/>',
  tree: '<path class="n" d="M12 2.500L17.500 10h-3l5 6.500h-15l5-6.500h-3z"/><rect class="c" x="10.500" y="16.500" width="3" height="5" rx=".8"/>',
  wrench: '<g transform="rotate(45 12 12)"><rect class="n" x="10.500" y="10.500" width="3" height="11.500" rx="1.500"/><path class="c" d="M7.500 2.500h3v4h3v-4h3v5.500a4.500 4.500 0 0 1-9 0z"/></g>',
  key: '<path class="nk k3" d="M11 13L20 4M17 7l2.500 2.500M14.500 9.500l2 2"/><circle class="c" cx="7.500" cy="16.500" r="5"/><circle class="w" cx="7.500" cy="16.500" r="1.800"/>',
};
const ico = (n, cls = '') => D[n]
  ? `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${D[n]}</svg>`
  : icon(n, cls);

/* Logo mark: the real logo file (assets/logo.svg). Decorative here, since the
   business name always appears as text next to it. */
const logoMark = (size = 40) =>
  `<img class="logo-mark" src="assets/logo.svg" width="${size}" height="${size}" alt="" decoding="async">`;

/* Fir-tree silhouettes for the hero (used when no hero photo is set) */
const firs = () => {
  const tree = (x, h, w) => {
    const top = 400 - h, tiers = 5, L = [], R = [];
    for (let i = 0; i < tiers; i++) {
      const yb = top + (h * 0.94) * (i + 1) / tiers;
      const hw = (w / 2) * (0.35 + 0.65 * (i + 1) / tiers);
      L.push([x - hw, yb]); R.unshift([x + hw, yb]);
      if (i < tiers - 1) { L.push([x - hw * 0.5, yb - h * 0.015]); R.unshift([x + hw * 0.5, yb - h * 0.015]); }
    }
    const pts = [[x, top], ...L, [x - w * 0.04, 400], [x + w * 0.04, 400], ...R];
    return '<path d="M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'z"/>';
  };
  const spec = []; let x = 10, s = 7;
  while (x < 1500) { s = (s * 9301 + 49297) % 233280; const r = s / 233280; spec.push([x, 150 + r * 190, 60 + r * 50]); x += 38 + r * 52; }
  const back = spec.map(([x, h, w], i) => tree(x + 18, h * 0.8, w * 0.9)).join('');
  const front = spec.filter((_, i) => i % 2 === 0).map(([x, h, w]) => tree(x, h, w)).join('');
  return `<svg class="firs" viewBox="0 0 1500 400" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g fill="#16394A" opacity=".55">${back}</g><g fill="#0C2330" opacity=".7">${front}</g></svg>`;
};

/* ---------- section builders ---------- */
const pill = (text, ic) => `<p class="pill">${ic ? icon(ic) : ''}<span>${esc(text)}</span></p>`;
const sectionHead = (eyebrow, h, lede, { center = true, pillIcon = '' } = {}) => `
<div class="s-head${center ? ' center' : ''}">
  ${eyebrow ? (pillIcon ? pill(eyebrow, pillIcon) : `<p class="eyebrow">${esc(eyebrow)}</p>`) : ''}
  <h2>${mdi(h)}</h2>
  ${lede ? `<p class="s-lede">${mdi(lede)}</p>` : ''}
</div>`;
const bullets = (items) => `<ul class="dots">${items.map((i) => `<li>${mdi(i)}</li>`).join('')}</ul>`;

function header() {
  const links = [['How it works', '#how'], ['Service area', '#coverage'], ['Pricing', '#pricing'], ...(site.show_guides ? [['Guides', '#guides', 'book']] : []), ['FAQs', '#faq']];
  return `<header class="site-header">
  <div class="wrap bar">
    <a class="brand" href="#home" aria-label="${esc(site.business_name)}, top of page">
      <span class="brand-mark">${logoMark(60)}</span>
      <span class="brand-text"><b>Coastal Watchtower</b><small>Property Services</small></span>
    </a>
    <nav class="nav" id="site-nav" aria-label="Main">
      <div class="dropdown">
        <button class="nav-link dd-toggle" type="button" aria-expanded="false" aria-haspopup="true" aria-controls="dd-menu">Services ${icon('chevron')}</button>
        <div class="dd-menu" id="dd-menu">
          <a href="#services">${ico('eye')}<span><b>Home watch</b><small>Inspections while you're away</small></span></a>
          <a href="#services">${ico('key')}<span><b>Concierge</b><small>Keys, mail, plants and more</small></span></a>
          <a href="#property">${ico('leaf')}<span><b>Property maintenance</b><small>Yard, blackberry, fences</small></span></a>
          <a href="#property">${ico('wrench')}<span><b>Handyman, interior</b><small>Light repairs, winterization</small></span></a>
        </div>
      </div>
      ${links.map(([l, h, ic]) => `<a class="nav-link" href="${h}">${ic ? icon(ic) : ''}${l}</a>`).join('')}
      <a class="nav-phone" href="#contact" data-topic="callback">${icon('phone')}Request a callback</a>
      <a class="btn btn-copper btn-sm" href="#contact">Request a quote${icon('arrow')}</a>
    </nav>
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span class="sr-only">Menu</span><i></i><i></i><i></i></button>
  </div>
</header>`;
}

function hero() {
  const h = page('hero.md');
  const bg = h.hero_image ? ` style="background-image:linear-gradient(180deg,rgba(19,46,58,.78),rgba(19,46,58,.92)),url('assets/images/${esc(h.hero_image)}');background-size:cover;background-position:center"` : '';
  return `<section class="hero" id="home"${bg}>
  ${h.hero_image ? '' : firs()}
  <div class="hero-glow" aria-hidden="true"></div>
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="hero-badge"><i class="live-dot" aria-hidden="true"></i><b>${esc(h.badge.split('|')[0].trim())}</b>${h.badge.includes('|') ? `<span>${esc(h.badge.split('|').slice(1).join('|').trim())}</span>` : ''}</p>
      <h1>${mdi(h.headline)}</h1>
      <p class="hero-lede">${mdi(h.lede)}</p>
      <ul class="hero-bullets">${h.bullets.map((b) => `<li>${icon('checkcircle')}<span>${esc(b)}</span></li>`).join('')}</ul>
      <div class="actions">
        <a class="btn btn-copper btn-lg" href="${h.primary.href}">${icon('file')}${esc(h.primary.label)}</a>
        <a class="btn btn-ghost btn-lg" href="${h.secondary.href}">${icon('compass')}${esc(h.secondary.label)}</a>
      </div>
    </div>
    <div class="hero-card" aria-hidden="true">
      <div class="hero-logo">${logoMark(150)}<b>Coastal Watchtower</b><span>Property Services</span></div>
    </div>
  </div>
  <svg class="hero-wave" viewBox="0 0 1440 64" preserveAspectRatio="none" aria-hidden="true"><path class="w-back" d="M0 40c180-34 360-34 540-8s360 30 540 4 270-26 360-12v40H0z"/><path class="w-front" d="M0 50c200-30 400-30 600-6s400 28 600 2l240-10v28H0z"/></svg>
</section>`;
}

function about() {
  const a = page('about.md');
  const adv = a.advantage, o = a.owner;
  return `<section class="section bg-white" id="about">
  <div class="wrap narrow">
    ${pill(a.pill, 'shield')}
    <h2 class="left">${mdi(a.heading)}</h2>
    <div class="prose">${md(a.body)}</div>
    <div class="advantage">
      <div class="adv-top"><p class="mono-eyebrow">${esc(adv.eyebrow)}</p><span class="tag-pill">${esc(adv.tag)}</span></div>
      <h3>${esc(adv.heading)}</h3>
      <div class="adv-grid">${adv.cards.map((c) => `<article class="mini"><h4>${ico(c.icon)}${esc(c.title)}</h4><p>${mdi(c.text)}</p></article>`).join('')}</div>
    </div>
    <div class="extras">${adv.extras.map((e) => `<div><h4>${esc(e.title)}</h4><p>${mdi(e.text)}</p></div>`).join('')}</div>
    <div class="owner">
      <figure class="owner-photo"><img src="${imgSrc(o.photo, 480, 480, 'Photo: You')}" width="480" height="480" alt="${esc(o.photo_alt)}" loading="lazy"></figure>
      <div class="owner-copy">
        <p class="mono-eyebrow">${esc(o.eyebrow)}</p>
        <h3>${esc(o.heading)}</h3>
        <div class="prose">${md(o.body)}</div>
        <p class="signoff"><b>${esc(o.signoff)}</b><span>${esc(o.role)}</span></p>
        <ul class="ticks">${o.points.map((p) => `<li>${icon('check')}${esc(p)}</li>`).join('')}</ul>
      </div>
    </div>
  </div>
</section>`;
}

function homeWatch() {
  const h = page('home-watch.md');
  return `<section class="section bg-cream" id="services">
  <div class="wrap">
    ${sectionHead(h.eyebrow, h.heading, h.lede)}
    <div class="cards4">${h.cards.map((c) => `
      <article class="card">
        <span class="icon-tile">${ico(c.icon)}</span>
        <h3>${esc(c.title)}</h3>
        <p>${mdi(c.text)}</p>
        <ul class="dots small">${c.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </article>`).join('')}</div>
  </div>
</section>
<section class="band-navy">
  <div class="wrap">
    <div class="band-card">
      <div>
        <p class="mono-eyebrow copper">${icon('building')}${esc(h.band.eyebrow)}</p>
        <h3>${esc(h.band.heading)}</h3>
        <p>${mdi(h.band.text)}</p>
      </div>
      <a class="btn btn-copper btn-lg" href="${h.band.href}">${esc(h.band.label)}${icon('arrow')}</a>
    </div>
  </div>
</section>`;
}

function property() {
  const p = page('property-services.md');
  const c = p.complete;
  return `<section class="section bg-white" id="property">
  <div class="wrap">
    ${sectionHead(p.pill, p.heading, p.lede, { pillIcon: 'tree' })}
    <div class="cards2">${p.cards.map((card) => `
      <article class="card wide">
        <div class="card-top"><span class="icon-tile">${ico(card.icon)}</span><span class="tag-pill mono">${esc(card.tag)}</span></div>
        <h3>${esc(card.title)}</h3>
        <p class="sub">${esc(card.sub)}</p>
        <p>${mdi(card.text)}</p>
        <div class="scope"><p class="mono-label">Included scope:</p>
          <ul class="circle-list">${card.scope.map((s) => `<li>${icon('checkcircle')}<span>${esc(s)}</span></li>`).join('')}</ul></div>
        <div class="card-foot"><em>${esc(card.footer)}</em><a class="inquire" href="#contact" data-topic="${esc(card.topic)}">Inquire${icon('arrow')}</a></div>
      </article>`).join('')}</div>
    <div class="complete">
      <p class="mono-eyebrow copper">${esc(c.eyebrow)}</p>
      <h3>${esc(c.heading)}</h3>
      <p class="complete-text">${mdi(c.text)}</p>
      <div class="benefits">${c.benefits.map((b) => `<div><h4>${icon('checkcircle')}${esc(b.title)}</h4><p>${esc(b.text)}</p></div>`).join('')}</div>
      <div class="actions">
        <a class="btn btn-copper btn-lg" href="${c.primary_href}">${esc(c.primary_label)}</a>
        <a class="btn btn-outline btn-lg" href="#contact" data-topic="callback">${icon('phone')}Request a callback</a>
      </div>
    </div>
  </div>
</section>`;
}

function howItWorks() {
  const h = page('how-it-works.md');
  return `<section class="section bg-cream" id="how">
  <div class="wrap">
    ${sectionHead(h.eyebrow, h.heading, h.lede, { pillIcon: 'compass' })}
    <ol class="steps">${h.steps.map((st, i) => `
      <li class="step">
        <span class="step-top"><span class="icon-tile">${ico(st.icon)}</span><b class="step-n">${i + 1}</b></span>
        <h3>${esc(st.title)}</h3>
        <p>${mdi(st.text)}</p>
      </li>`).join('')}</ol>
    <div class="after-visit">
      <div class="s-head center">
        <p class="eyebrow">${esc(h.after.eyebrow)}</p>
        <h3 class="h-lg">${esc(h.after.heading)}</h3>
      </div>
      <div class="after-grid">${h.after.items.map((it) => `
        <article class="after-item"><span class="icon-tile">${ico(it.icon)}</span><div><h4>${esc(it.title)}</h4><p>${mdi(it.text)}</p></div></article>`).join('')}</div>
      <div class="after-cta"><p>${esc(h.cta_text)}</p><a class="btn btn-copper btn-lg" href="${h.cta_href}">${esc(h.cta_label)}${icon('arrow')}</a></div>
    </div>
  </div>
</section>`;
}

/* Stylised coastline map. Towns come from site.md, ordered south-east -> north-west. */
function coverage() {
  const c = page('coverage.md');
  const all = [...site.active_areas.map((n) => ({ n, on: true })), ...site.waitlist_areas.map((n) => ({ n, on: false }))];
  /* The coastline is a chain of cubic Beziers running from the top-left (north-west) off the right edge (south-east).
     Towns are placed ON this curve, nudged slightly inland, so they always hug the shoreline. */
  const coastStart = [150, 0];
  const coastSegs = [[160, 45, 185, 85, 205, 120], [240, 165, 280, 205, 330, 250], [385, 290, 445, 310, 520, 345], [580, 380, 640, 395, 700, 430], [770, 455, 840, 462, 900, 478]];
  const coastD = coastSegs.map((s) => 'C' + s.join(' ')).join('');
  const samples = [coastStart];
  let from = coastStart;
  for (const [a, b, c, d, e, f] of coastSegs) {
    for (let i = 1; i <= 40; i++) {
      const t = i / 40, u = 1 - t;
      samples.push([u ** 3 * from[0] + 3 * u * u * t * a + 3 * u * t * t * c + t ** 3 * e, u ** 3 * from[1] + 3 * u * u * t * b + 3 * u * t * t * d + t ** 3 * f]);
    }
    from = [e, f];
  }
  const cum = [0];
  for (let i = 1; i < samples.length; i++) cum.push(cum[i - 1] + Math.hypot(samples[i][0] - samples[i - 1][0], samples[i][1] - samples[i - 1][1]));
  const along = (frac, inland = 14) => {
    const target = frac * cum[cum.length - 1];
    let i = 1;
    while (i < cum.length - 1 && cum[i] < target) i++;
    const k = (target - cum[i - 1]) / (cum[i] - cum[i - 1] || 1);
    const x = samples[i - 1][0] + (samples[i][0] - samples[i - 1][0]) * k;
    const y = samples[i - 1][1] + (samples[i][1] - samples[i - 1][1]) * k;
    const tx = samples[i][0] - samples[i - 1][0], ty = samples[i][1] - samples[i - 1][1], len = Math.hypot(tx, ty) || 1;
    return [Math.round(x + (ty / len) * inland), Math.round(y - (tx / len) * inland)];   // inland = up/right of the coast
  };
  // Spread the towns evenly along the shore, first in the list at the south-east end.
  const n = Math.max(all.length, 2);
  const pts = all.map((_, i) => along(0.88 - i * (0.78 / (n - 1))));
  const dots = all.map((t, i) => {
    const [x, y] = pts[i] || [300 + i * 30, 300];
    const w = t.n.length * 7.4 + 24;
    return `<g class="map-pt ${t.on ? 'on' : 'off'}">
      ${t.on ? `<circle cx="${x}" cy="${y}" r="16" fill="#C5802B" opacity=".18"/><circle cx="${x}" cy="${y}" r="7" fill="#C5802B"/>`
             : `<circle cx="${x}" cy="${y}" r="9" fill="#fff" stroke="#C5802B" stroke-width="2.5" stroke-dasharray="3 3"/>`}
      <rect x="${x - w / 2}" y="${y + 16}" width="${w}" height="24" rx="6" fill="${t.on ? '#132E3A' : '#FFFFFF'}" stroke="${t.on ? '#132E3A' : '#C5802B'}" stroke-width="1.5"${t.on ? '' : ' stroke-dasharray="4 3"'}/>
      <text x="${x}" y="${y + 33}" text-anchor="middle" font-size="13" font-weight="700" fill="${t.on ? '#FFFFFF' : '#8A5410'}">${esc(t.n)}</text>
    </g>`;
  }).join('');
  const map = `<svg class="cov-map" viewBox="0 0 900 520" role="img" aria-label="Schematic map of the lower Sunshine Coast showing service communities">
    <rect width="900" height="520" fill="#F6F9FA"/>
    <path d="M900 0H${coastStart[0]}${coastD}V0Z" fill="#EEF1EC"/>
    <path d="M${coastStart[0]} ${coastStart[1]}${coastD}" fill="none" stroke="#B8CAD2" stroke-width="3"/>
    <path d="M430 520c30-40 80-60 140-70M610 520c25-30 60-45 110-52" fill="none" stroke="#D8E4E8" stroke-width="2"/>
    <text x="80" y="420" font-size="13" font-style="italic" fill="#8FA7B0" letter-spacing="2">STRAIT OF GEORGIA</text>
    <text x="640" y="48" font-size="12" font-style="italic" fill="#8FA7B0" letter-spacing="2">JERVIS INLET</text>
    <text x="560" y="508" font-size="12" font-style="italic" fill="#8FA7B0" letter-spacing="2">HOWE SOUND</text>
    <g><circle cx="860" cy="40" r="16" fill="#fff" stroke="#D8DDD2"/><text x="860" y="45" text-anchor="middle" font-size="13" font-weight="700" fill="#132E3A">N</text></g>
    ${dots}
  </svg>`;
  return `<section class="section bg-white" id="coverage">
  <div class="wrap">
    ${sectionHead(c.eyebrow, c.heading, c.lede)}
    <div class="cov-card">
      <div class="cov-head center">
        ${pill(c.card_pill, 'nav')}
        <h3>${esc(c.card_heading)}</h3>
        <p>${mdi(c.card_text)}</p>
      </div>
      <div class="cov-body">
        <div class="cov-mapwrap">${map}<p class="map-note">${esc(c.map_note)}</p></div>
        <div class="cov-side">
          <div class="legend"><span><i class="lg on"></i>${esc(c.legend_active)}</span><span><i class="lg off"></i>${esc(c.legend_waitlist)}</span></div>
          <ul class="town-list">${site.active_areas.map((t) => `<li>${icon('pin')}${esc(t)}</li>`).join('')}</ul>
          <div class="waitlist-box">
            <h4>${esc(c.waitlist.heading)}</h4>
            <p>${mdi(c.waitlist.text)}</p>
            <a class="btn btn-copper" href="${c.waitlist.href}" data-topic="waitlist">${esc(c.waitlist.label)}${icon('arrow')}</a>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>`;
}

function pricing() {
  const p = page('pricing.md');
  const hw = p.home_watch;
  return `<section class="section bg-cream bordered" id="pricing">
  <div class="wrap">
    ${sectionHead(p.eyebrow, p.heading, p.lede)}
    <div class="panel">
      <div class="panel-head"><span class="icon-tile">${ico(hw.icon)}</span><div><h3>${esc(hw.heading)}</h3><p>${esc(hw.sub)}</p></div></div>
      <div class="tiers">${hw.tiers.map((t) => `<div class="tier"><small>${esc(t.label)}</small><b class="tier-name">${esc(t.name)}</b><span class="tier-price">${esc(t.price)}</span><small class="tier-unit">${esc(t.unit)}</small></div>`).join('')}</div>
      <div class="quoted">${p.quoted.map((q) => `<div class="quoted-row"><span class="icon-tile sm">${ico(q.icon)}</span><div><b>${esc(q.title)}</b><small>${esc(q.sub)}</small></div><div class="quoted-price"><b>${esc(q.price)}</b><small>${esc(q.unit)}</small></div></div>`).join('')}</div>
      <p class="mini-h">${esc(p.addons_heading)}</p>
      <ul class="addons">${p.addons.map((a, i) => `<li class="${i === p.addons.length - 1 ? 'warn' : ''}"><span class="addon-ic">${icon('check')}</span>${esc(a)}</li>`).join('')}</ul>
    </div>
    <div class="panel">
      <div class="panel-head"><span class="icon-tile warn">${ico('shield')}</span><h3>${esc(p.boundaries.heading)}</h3></div>
      <p class="panel-text">${mdi(p.boundaries.text)}</p>
      <div class="bounds">${p.boundaries.items.map((b) => `<div class="bound"><h4><i class="red-dot"></i>${esc(b.title)}</h4><p>${esc(b.text)}</p></div>`).join('')}</div>
    </div>
    <p class="fineprint center">${mdi(p.note)}</p>
  </div>
</section>`;
}

function guides() {
  const g = page('guides.md');
  return `<section class="section bg-white" id="guides">
  <div class="wrap">
    ${sectionHead(g.pill, g.heading, g.lede, { pillIcon: 'book' })}
    <div class="articles">${g.articles.map((a) => `
      <article class="article">
        <p class="mono-eyebrow copper">${esc(a.tag)}</p>
        <p class="meta">${esc(a.date)} <i>&bull;</i> ${esc(a.read)}</p>
        <h3>${esc(a.title)}</h3>
        <p class="excerpt">${esc(a.excerpt)}</p>
        <details class="more"><summary><span>${esc(g.read_label)}</span>${icon('arrow')}</summary><div class="prose">${md(a.body)}</div></details>
        <ul class="hashtags">${a.tags.map((t) => `<li>#${esc(t)}</li>`).join('')}</ul>
      </article>`).join('')}</div>
    <p class="fineprint center">${esc(g.archive_note)}</p>
  </div>
</section>`;
}

function ctaBand() {
  const c = page('contact.md').cta;
  return `<section class="band-navy tall">
  <div class="wrap center">
    <p class="mono-eyebrow copper">${esc(c.eyebrow)}</p>
    <h2>${mdi(c.heading)}</h2>
    <p class="band-text">${mdi(c.text)}</p>
    <div class="actions center">
      <a class="btn btn-copper btn-lg" href="${c.primary_href}">${esc(c.primary_label)}</a>
      <a class="btn btn-ghost btn-lg" href="#contact" data-topic="callback">${icon('phone')}Request a callback</a>
    </div>
  </div>
</section>`;
}

function contact() {
  const c = page('contact.md');
  const communities = [...site.active_areas.map((a) => [a, a]), ...site.waitlist_areas.map((a) => [a + ' (waitlist)', a + ' (waitlist)']), ['Elsewhere on the Sunshine Coast', 'Other']];
  return `<section class="section bg-white bordered" id="contact">
  <div class="wrap">
    ${sectionHead(c.eyebrow, c.heading, c.lede)}
    <form class="form-card" id="quote-form" novalidate data-key="${esc(site.web3forms_access_key)}" data-subject="New enquiry from ${esc(site.business_name)} website">
      <div class="form-top">
        <p class="pill pill-green"><i class="dot"></i>${esc(c.form_pill)}</p>
        <span class="tag-pill mono">${icon('mail')}${esc(c.form_badge)}</span>
      </div>
      <h3>${esc(c.form_heading)}</h3>
      <p class="form-sub">${esc(c.form_text)}</p>
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="field-row">
        <div class="field"><label for="name">Full Name <b class="req">*</b></label><input id="name" name="name" type="text" autocomplete="name" placeholder="e.g. Jane Smith" required></div>
        <div class="field"><label for="email">Email Address <b class="req">*</b></label><input id="email" name="email" type="email" autocomplete="email" placeholder="e.g. jane@example.com" required></div>
      </div>
      <div class="field"><label for="phone">Phone Number <span class="opt" id="phone-opt">(Optional)</span></label><input id="phone" name="phone" type="tel" autocomplete="tel" placeholder="e.g. 604 555 0123"></div>
      <div class="field-row">
        <div class="field"><label for="address">Property Street Address <span class="opt">(Optional)</span></label><input id="address" name="address" type="text" autocomplete="street-address" placeholder="e.g. 123 Beach Ave"></div>
        <div class="field"><label for="community">Community</label>
          <select id="community" name="community"><option value="">Choose a community</option>${communities.map(([l, v]) => `<option value="${esc(v)}">${esc(l)}</option>`).join('')}</select></div>
      </div>
      <p class="hint">${mdi(c.communities_note)}</p>
      <fieldset class="field"><legend>${esc(c.services_label)}</legend>
        <div class="chips">${c.services.map((s) => `<label class="chip"><input type="checkbox" name="svc" value="${esc(s.label)}" id="svc-${s.id}" data-topic="${s.id}"><span>${esc(s.label)}</span></label>`).join('')}</div>
      </fieldset>
      <fieldset class="field trip" id="trip" hidden>
        <legend>Your trip</legend>
        <div class="field-row">
          <div class="field"><label for="depart">Departure date</label><input id="depart" name="depart" type="date"></div>
          <div class="field"><label for="return">Return date</label><input id="return" name="return" type="date"></div>
        </div>
        <div class="field"><label for="visits">How many check-ins do you need?</label>
          <select id="visits" name="visits"><option value="">Choose</option>${c.visits.map((v) => `<option>${esc(v)}</option>`).join('')}</select></div>
      </fieldset>
      <fieldset class="field trip" id="callback" hidden>
        <legend>${esc(c.callback_heading)}</legend>
        <p class="hint">${esc(c.callback_hint)}</p>
        <div class="field"><label for="calltime">${esc(c.callback_label)}</label>
          <select id="calltime" name="calltime">${c.callback_times.map((v) => `<option>${esc(v)}</option>`).join('')}</select></div>
      </fieldset>
      <div class="field"><label for="message">Details <span class="opt">(Optional)</span></label><textarea id="message" name="message" rows="4" placeholder="${esc(c.placeholder_details)}"></textarea></div>
      <button class="btn btn-copper btn-lg" type="submit">${icon('send')}${esc(c.submit_label)}</button>
      <p class="form-status" role="status" aria-live="polite" hidden></p>
      <div class="form-success" hidden tabindex="-1"><h3>${esc(c.success_heading)}</h3><p>${esc(c.success_text)}</p></div>
      <p class="form-error-text" hidden>${esc(c.error_text)}</p>
    </form>
  </div>
</section>`;
}

function faq() {
  const c = page('contact.md').faq;
  return `<section class="section bg-cream2" id="faq">
  <div class="wrap">
    ${sectionHead(c.pill, c.heading, c.lede, { pillIcon: 'help' })}
    <div class="faq-list">${c.items.map((i, n) => `<details class="faq-item" name="faq"${n === 0 ? ' open' : ''}><summary><span>${esc(i.q)}</span><i>${icon('chevron')}</i></summary><div class="faq-a">${mdi(i.a)}</div></details>`).join('')}</div>
    <div class="faq-more">
      <h3>${esc(c.more_heading)}</h3>
      <p>${mdi(c.more_text)}</p>
      <div class="actions center"><a class="btn btn-copper btn-lg" href="#contact">${esc(c.more_primary)}</a><a class="btn btn-outline btn-lg" href="#contact" data-topic="callback">${icon('phone')}Request a callback</a></div>
    </div>
  </div>
</section>`;
}

function footer() {
  const social = [site.facebook_url && ['Facebook', 'facebook', site.facebook_url], site.instagram_url && ['Instagram', 'instagram', site.instagram_url]]
    .filter(Boolean).map(([n, ic, u]) => `<a class="chip-link" href="${esc(u)}" rel="noopener">${icon(ic)}${n}</a>`).join('');
  const towns = [...site.active_areas, ...site.waitlist_areas.map((t) => t + ' (waitlist)')];
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="f-brand">
      <a class="brand brand-light" href="#home"><span class="brand-mark">${logoMark(40)}</span><span class="brand-text"><b>Coastal Watchtower</b><small>Property Services</small></span></a>
      <p>${esc(site.footer_blurb)}</p>
      <p class="license">${esc(site.license_note)}</p>
    </div>
    <div>
      <h4>Communities</h4>
      <ul class="f-towns">${towns.map((t) => `<li>${icon('pin')}${esc(t)}</li>`).join('')}</ul>
    </div>
    <div>
      <h4>Contact</h4>
      <ul class="f-contact">
        <li>${icon('phone')}<a href="#contact" data-topic="callback">Request a callback</a></li>
        <li>${icon('mail')}<a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>
      </ul>
      ${social ? `<p class="f-h2">Connect with us</p><div class="chip-links">${social}</div>` : ''}
      <div class="chip-links sep">${site.show_guides ? `<a class="chip-link copper" href="#guides">${icon('book')}Guides</a>` : ''}<a class="chip-link" href="#pricing">${icon('coins')}Pricing</a></div>
    </div>
  </div>
  <div class="wrap f-base"><span>&copy; ${new Date().getFullYear()} ${esc(site.business_name)}. All rights reserved.</span><span class="f-status"><i class="dot"></i>${esc(site.footer_status)}</span></div>
</footer>`;
}

/* ---------- page ---------- */
/* ---------- search & AI discoverability ---------- */
const origin = site.custom_domain ? `https://${site.custom_domain}` : '';
const pageTitle = `${site.business_name} | Home Watch, Property Maintenance & Handyman on the Sunshine Coast`;
const metaDesc = 'Home watch inspections, property maintenance and light handyman services in Langdale, Gibsons, Roberts Creek, Sechelt and Halfmoon Bay. One local owner-operator you can trust with your property.';
const serviceNames = [...page('home-watch.md').cards, ...page('property-services.md').cards].map((c) => c.title);
const areas = site.active_areas || [];
const sameAs = [site.instagram_url, site.facebook_url].filter(Boolean);

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: site.business_name,
  description: metaDesc,
  ...(origin && { url: origin + '/', image: `${origin}/assets/logo.svg`, logo: `${origin}/assets/logo.svg` }),
  email: site.email,
  founder: { '@type': 'Person', name: site.owner_name },
  address: { '@type': 'PostalAddress', addressRegion: 'BC', addressCountry: 'CA' },
  areaServed: areas.map((name) => ({ '@type': 'City', name })),
  knowsAbout: ['Home watch', 'Property maintenance', 'Handyman services'],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Services',
    itemListElement: serviceNames.map((name) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name } })),
  },
  ...(sameAs.length && { sameAs }),
};
const jsonLdTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`;

const seoTags = [
  origin && `<link rel="canonical" href="${origin}/">`,
  '<meta property="og:type" content="website">',
  `<meta property="og:site_name" content="${esc(site.business_name)}">`,
  `<meta property="og:title" content="${esc(pageTitle)}">`,
  `<meta property="og:description" content="${esc(metaDesc)}">`,
  origin && `<meta property="og:url" content="${origin}/">`,
  '<meta property="og:locale" content="en_CA">',
  '<meta name="twitter:card" content="summary">',
  `<meta name="twitter:title" content="${esc(pageTitle)}">`,
  `<meta name="twitter:description" content="${esc(metaDesc)}">`,
].filter(Boolean).join('\n');

const robotsTxt = `# Everyone, including search engines and AI assistants, is welcome to read this site.
User-agent: *
Allow: /
${origin ? `\nSitemap: ${origin}/sitemap.xml\n` : ''}`;

const sitemapXml = origin
  ? `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${origin}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
  </url>
</urlset>
`
  : '';

/* llms.txt: a plain summary for AI assistants (https://llmstxt.org) */
const llmsTxt = `# ${site.business_name}

> ${site.tagline} One owner-operator, ${site.owner_name}, is the single point of contact for every job.

${site.business_name} serves homeowners on the lower Sunshine Coast, BC, Canada: ${areas.join(', ')}.${(site.waitlist_areas || []).length ? ` ${site.waitlist_areas.join(' and ')} are on a waitlist.` : ''}

## Services

- Home watch: scheduled inspections of vacant, seasonal or part-time homes, with a checklist and a photo report after every visit, plus storm and cold-snap checks and concierge help (keys, mail, plants, contractor access).
- Property maintenance: ${serviceNames.slice(4, 8).join(', ')}.
- Light handyman work: general repairs, touch-ups and winterization. Jobs are quoted individually.

## Contact and pricing

${origin ? `- Website: ${origin}/\n- Pricing and scope: ${origin}/#pricing\n- Request a quote or callback: ${origin}/#contact\n` : ''}- Email: ${site.email}

## Good to know

- Home watch is for vacant, seasonal or unoccupied homes. It is not an emergency response or alarm monitoring service.
`;

const html = `<!doctype html>
<html lang="en-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(pageTitle)}</title>
<meta name="description" content="${esc(metaDesc)}">
${seoTags}
${jsonLdTag}
<meta name="theme-color" content="#132E3A">
<link rel="icon" href="assets/logo.svg?v=2" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&family=Montserrat:wght@600;700;800&family=Playfair+Display:wght@500;700;900&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/styles.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
${header()}
<main id="main">
${hero()}
${about()}
${homeWatch()}
${property()}
${howItWorks()}
${coverage()}
${pricing()}
${site.show_guides ? guides() : ''}
${ctaBand()}
${contact()}
${faq()}
</main>
${footer()}
<script src="assets/js/site.js" defer></script>
</body>
</html>`;

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
fs.cpSync(path.join(root, 'assets'), path.join(OUT, 'assets'), { recursive: true });
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
if (site.custom_domain) fs.writeFileSync(path.join(OUT, 'CNAME'), `${site.custom_domain}\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), robotsTxt);
if (sitemapXml) fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemapXml);
fs.writeFileSync(path.join(OUT, 'llms.txt'), llmsTxt);
fs.writeFileSync(path.join(OUT, 'index.html'), html);
console.log('Built one-page site into docs/index.html');
