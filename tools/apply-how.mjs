// One-off refactor: replace the simulator + reports sections with a text-based "How it works" section.
import fs from 'node:fs';
const root = new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const read = (f) => fs.readFileSync(root + f, 'utf8');
const write = (f, s) => fs.writeFileSync(root + f, s);

/* ---------- build.mjs ---------- */
let b = read('build.mjs');
const s = b.indexOf('function walkthrough() {');
const e = b.indexOf('/* Stylised coastline map.');
if (s < 0 || e < 0) throw new Error('markers not found in build.mjs');
const how = `function howItWorks() {
  const h = page('how-it-works.md');
  return \`<section class="section bg-cream" id="how">
  <div class="wrap">
    \${sectionHead(h.eyebrow, h.heading, h.lede, { pillIcon: 'compass' })}
    <ol class="steps">\${h.steps.map((st, i) => \`
      <li class="step">
        <span class="step-top"><span class="icon-tile">\${icon(st.icon)}</span><b class="step-n">\${i + 1}</b></span>
        <h3>\${esc(st.title)}</h3>
        <p>\${mdi(st.text)}</p>
      </li>\`).join('')}</ol>
    <div class="after-visit">
      <div class="s-head center">
        <p class="eyebrow">\${esc(h.after.eyebrow)}</p>
        <h3 class="h-lg">\${esc(h.after.heading)}</h3>
      </div>
      <div class="after-grid">\${h.after.items.map((it) => \`
        <article class="after-item"><span class="icon-tile">\${icon(it.icon)}</span><div><h4>\${esc(it.title)}</h4><p>\${mdi(it.text)}</p></div></article>\`).join('')}</div>
      <div class="after-cta"><p>\${esc(h.cta_text)}</p><a class="btn btn-copper btn-lg" href="\${h.cta_href}">\${esc(h.cta_label)}\${icon('arrow')}</a></div>
    </div>
  </div>
</section>\`;
}

`;
b = b.slice(0, s) + how + b.slice(e);
b = b.replace('${walkthrough()}\n${reports()}', '${howItWorks()}');
b = b.replace("['How it works', '#simulator']", "['How it works', '#how']");
b = b.replace('<section class="section bg-cream" id="coverage">', '<section class="section bg-white" id="coverage">');
if (b.includes('walkthrough()') || b.includes('reports()') || b.includes('#simulator')) throw new Error('leftover references in build.mjs');
write('build.mjs', b);

/* ---------- styles.css ---------- */
let c = read('assets/css/styles.css');
const cs = c.indexOf('/* walkthrough simulator */');
const ce = c.indexOf('/* coverage */');
if (cs < 0 || ce < 0) throw new Error('markers not found in styles.css');
const css = `/* how it works */
.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1.5rem; counter-reset: step; position: relative; }
.step { position: relative; padding: 1.75rem 1.5rem 1.5rem; background: var(--white); border: 1px solid rgba(19,46,58,.06); border-radius: 22px; box-shadow: var(--sh-1); transition: transform .4s var(--spring), box-shadow .3s ease; }
.step:hover { transform: translateY(-4px); box-shadow: var(--sh-2); }
.step:not(:last-child)::after { content: ""; position: absolute; top: 3.15rem; right: -1.5rem; width: 1.5rem; border-top: 2px dashed rgba(197,128,43,.55); }
.step-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.25rem; }
.step .icon-tile { width: 3.25rem; height: 3.25rem; background: var(--cream); box-shadow: none; }
.step-n { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: 50%; background: var(--navy); color: #fff; font: 700 .85rem var(--sans); }
.step h3 { font-size: 1.25rem; margin-bottom: .5rem; }
.step p { margin: 0; font-size: .9rem; color: var(--soft); line-height: 1.7; }
.after-visit { margin-top: 4rem; padding: 2.5rem; background: var(--white); border: 1px solid var(--line); border-radius: 28px; box-shadow: var(--sh-2); }
.after-visit .s-head { margin-bottom: 2rem; }
.h-lg { font-size: clamp(1.6rem, 2.8vw, 2rem); letter-spacing: -.02em; }
.after-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1.25rem; }
.after-item { display: flex; gap: 1rem; align-items: flex-start; padding: 1.25rem; background: var(--cream); border: 1px solid rgba(19,46,58,.05); border-radius: 18px; }
.after-item .icon-tile { background: var(--white); }
.after-item h4 { font: 700 1rem var(--sans); margin-bottom: .25rem; }
.after-item p { margin: 0; font-size: .9rem; color: var(--soft); line-height: 1.65; }
.after-cta { display: flex; align-items: center; justify-content: center; gap: 1.5rem; flex-wrap: wrap; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--line); }
.after-cta p { margin: 0; font: 700 1.25rem var(--serif); color: var(--navy); }

`;
c = c.slice(0, cs) + css + c.slice(ce);
// responsive + reduced-motion rules that referenced the removed sections
c = c.replace('  .adv-grid, .benefits, .bounds, .how-steps ol { grid-template-columns: 1fr; }', '  .adv-grid, .benefits, .bounds { grid-template-columns: 1fr; }');
c = c.replace('  .sim-head, .sim-body, .reports-grid, .cov-body { grid-template-columns: 1fr; }\n  .sim-head { flex-direction: column; }\n  .sim-progress { text-align: left; min-width: 0; width: 100%; }\n  .sim { padding: 1.25rem; }\n  .reports-grid { gap: 2.5rem; }\n', '  .cov-body { grid-template-columns: 1fr; }\n  .steps { grid-template-columns: 1fr 1fr; }\n  .step:not(:last-child)::after { display: none; }\n  .after-visit { padding: 1.5rem; }\n  .after-grid { grid-template-columns: 1fr; }\n');
c = c.replace('  .hero-card, .spot::after, .live-dot::after { animation: none; }', '  .hero-card, .live-dot::after { animation: none; }');
c = c.replace('.btn, .card, .article, .chip span, .spot, .bar-fill, .more summary .ic,', '.btn, .card, .step, .article, .chip span, .more summary .ic,');
c = c.replace('@media (max-width: 36rem) {\n', '@media (max-width: 36rem) {\n  .steps { grid-template-columns: 1fr; }\n');
write('assets/css/styles.css', c);

/* ---------- site.js ---------- */
let j = read('assets/js/site.js');
const js = j.indexOf('/* ---------- Walk-through simulator ---------- */');
const je = j.indexOf('/* ---------- Contact form');
if (js < 0 || je < 0) throw new Error('markers not found in site.js');
j = j.slice(0, js) + j.slice(je);
write('assets/js/site.js', j);

console.log('refactor applied');
