/* Проверка внутренних ссылок и ассетов: без зависимостей, только fs. */
const fs = require('fs'), path = require('path');
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === '.git' || e.name === 'node_modules') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}
const bad = [];
for (const file of walk('.')) {
  const html = fs.readFileSync(file, 'utf8');
  const refs = html.match(/(?:href|src)="[^"]+"/g) || [];
  for (const r of refs) {
    const url = r.slice(r.indexOf('"') + 1, -1);
    if (/^(https?:|mailto:|tel:|data:|#|\/\/)/.test(url)) continue;
    const clean = url.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = clean.startsWith('/')
      ? path.join('.', clean.replace(/^\/FinFocus\//, ''))
      : path.join(path.dirname(file), clean);
    if (!fs.existsSync(target)) bad.push(file + ' -> ' + url);
  }
}
if (bad.length) { console.error('BROKEN LINKS:\n' + bad.join('\n')); process.exit(1); }
console.log('LINKS OK');
