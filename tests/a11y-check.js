/* Статическая проверка доступности. По умолчанию советующая: --strict делает её гейтом. */
const fs = require('fs'), path = require('path');
const strict = process.argv.includes('--strict');
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
let issues = 0;
for (const file of walk('.')) {
  const s = fs.readFileSync(file, 'utf8');
  const add = (m) => { issues++; console.log('WARN ' + file + ': ' + m); };
  if (!/<html[^>]+lang=/.test(s)) add('нет lang у html');
  if (!/<main[\s>]/.test(s)) add('нет landmark main');
  const imgs = s.match(/<img\b[^>]*>/g) || [];
  imgs.forEach((t) => { if (!/\balt=/.test(t)) add('img без alt'); });
  const inputs = s.match(/<input\b[^>]*>/g) || [];
  inputs.forEach((t) => {
    if (/type="(hidden|submit|button)"/.test(t)) return;
    const id = (t.match(/id="([^"]+)"/) || [])[1];
    const labelled = (id && s.includes('for="' + id + '"')) || /aria-label=/.test(t);
    if (!labelled) add('input без label/aria-label');
  });
  const h1 = (s.match(/<h1\b/g) || []).length;
  if (h1 !== 1) add('h1 = ' + h1 + ', ожидался 1');
}
console.log(issues ? 'A11Y findings: ' + issues : 'A11Y OK');
if (strict && issues) process.exit(1);
