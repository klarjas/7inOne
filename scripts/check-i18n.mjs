// Fails the check when a MARKETPLACE_UI_MESSAGES entry lacks English or Chinese.
// The language switcher refuses to switch to a locale whose catalog is incomplete,
// so one missing text would block «English» / «中文» for everybody.
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../frontend/public/marketplace/app.js', import.meta.url), 'utf8');
const start = source.indexOf('const MARKETPLACE_UI_MESSAGES = Object.freeze({');
const end = source.indexOf('\n});', start);
if (start < 0 || end < 0) { console.error('check-i18n: MARKETPLACE_UI_MESSAGES not found'); process.exit(1); }
const body = source.slice(start, end);
const entry = /^\s*"((?:[^"\\]|\\.)+)":\s*\{(.*)\},?\s*$/gm;
const problems = [];
let count = 0;
for (const match of body.matchAll(entry)) {
  count += 1;
  const [, key, fields] = match;
  const hasEn = /\ben:\s*"(?:[^"\\]|\\.)+"/.test(fields);
  const hasZh = /'zh-CN':\s*"(?:[^"\\]|\\.)+"/.test(fields);
  if (!hasEn) problems.push('missing en: ' + key);
  if (!hasZh) problems.push('missing zh-CN: ' + key);
}
if (!count) { console.error('check-i18n: no entries parsed'); process.exit(1); }
if (problems.length) {
  console.error('check-i18n: ' + problems.length + ' problem(s)\n' + problems.slice(0, 30).join('\n'));
  process.exit(1);
}
console.log('check-i18n: ' + count + ' entries OK');
