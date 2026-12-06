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
function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
/* Инпут считается подписанным, если: у него есть for-связь, aria-label,
 * aria-labelledby на существующий элемент или он вложен в <label>. */
function inputHasLabel(s, tag, index) {
  if (/\baria-label=/.test(tag)) return true;
  const labelledBy = (tag.match(/aria-labelledby="([^"]+)"/) || [])[1];
  if (labelledBy && labelledBy.split(/\s+/).every((id) => new RegExp('id="' + escapeRegExp(id) + '"').test(s))) {
    return true;
  }
  const id = (tag.match(/id="([^"]+)"/) || [])[1];
  if (id && new RegExp('for="' + escapeRegExp(id) + '"').test(s)) return true;
  for (const label of s.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)) {
    if (label.index < index && index < label.index + label[0].length) return true;
  }
  return false;
}
let issues = 0;
for (const file of walk('.')) {
  const s = fs.readFileSync(file, 'utf8');
  const add = (m) => { issues++; console.log('WARN ' + file + ': ' + m); };
  if (!/<html[^>]+lang=/.test(s)) add('нет lang у html');
  if (!/<main[\s>]/.test(s)) add('нет landmark main');
  const imgs = s.match(/<img\b[^>]*>/g) || [];
  imgs.forEach((t) => { if (!/\balt=/.test(t)) add('img без alt'); });
  for (const m of s.matchAll(/<input\b[^>]*>/g)) {
    const tag = m[0];
    if (/type="(hidden|submit|button)"/.test(tag)) continue;
    if (!inputHasLabel(s, tag, m.index)) {
      const id = (tag.match(/id="([^"]+)"/) || [])[1];
      add('input без label/aria-label' + (id ? ' #' + id : ''));
    }
  }
  const h1 = (s.match(/<h1\b/g) || []).length;
  if (h1 !== 1) add('h1 = ' + h1 + ', ожидался 1');
}
console.log(issues ? 'A11Y findings: ' + issues : 'A11Y OK');
if (strict && issues) process.exit(1);
