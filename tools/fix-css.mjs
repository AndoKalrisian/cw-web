// Clean up stale simulator/reports rules in the (reformatted) stylesheet and add responsive rules for the new steps.
import fs from 'node:fs';
const file = new URL('../assets/css/styles.css', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
let c = fs.readFileSync(file, 'utf8');
const before = c.length;

c = c.replace(/,\s*\.how-steps ol\s*\{/, ' {');
c = c.replace(/\.sim-head,\s*\.sim-body,\s*\.reports-grid,\s*\.cov-body\s*\{[^}]*\}/,
  '.cov-body {\n    grid-template-columns: 1fr;\n  }\n\n  .steps {\n    grid-template-columns: 1fr 1fr;\n  }\n\n  .step:not(:last-child)::after {\n    display: none;\n  }\n\n  .after-visit {\n    padding: 1.5rem;\n  }\n\n  .after-grid {\n    grid-template-columns: 1fr;\n  }');
for (const sel of ['.sim-head', '.sim-progress', '.sim', '.reports-grid']) {
  const re = new RegExp('\\n\\s*' + sel.replace('.', '\\.') + '\\s*\\{[^}]*\\}\\n', 'g');
  c = c.replace(re, '\n');
}
c = c.replace(/\n\s*\.spot::after,/, '');
c = c.replace(/\n\s*\.spot,\n\s*\.bar-fill,/, '');
c = c.replace(/\.btn,\s*\.card,\s*\.article,/, '.btn,\n  .card,\n  .step,\n  .article,');
if (!/@media \(max-width: 36rem\) \{\s*\.steps/.test(c)) {
  c = c.replace('@media (max-width: 36rem) {', '@media (max-width: 36rem) {\n  .steps {\n    grid-template-columns: 1fr;\n  }\n');
}
fs.writeFileSync(file, c);
console.log('css cleaned', before, '->', c.length);
