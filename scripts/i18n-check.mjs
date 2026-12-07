// Validates a translated chunk against its source: same keys and fields, nothing empty, code/URLs/markdown structure kept.
// usage: node scripts/i18n-check.mjs <NN|all> <zh|ja>   (exit code 1 on problems)
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'content', 'i18n');
const [which, lang] = process.argv.slice(2);
const files = which === 'all' ? readdirSync(join(root, 'src')).map((f) => f.replace(/\D/g, '')) : [which];
const flat = (o, p = '', out = {}) => { for (const [k, v] of Object.entries(o)) typeof v === 'string' ? (out[p + k] = v) : flat(v, p + k + '/', out); return out; };
const urls = (s) => (s.match(/https?:\/\/[^\s)\]>"']+/g) || []).sort().join('|');
const ticks = (s) => (s.replace(/^```[\s\S]*?^```/gm, '').match(/`[^`\n]+`/g) || []).sort().join('|');
const count = (s, re) => (s.match(re) || []).length;
let bad = 0;
const fail = (m) => { bad++; console.log('PROBLEM', m); };

for (const n of files) {
  const nn = String(n).padStart(2, '0'), sp = join(root, 'src', `chunk-${nn}.json`), tp = join(root, lang, `chunk-${nn}.json`);
  if (!existsSync(tp)) { fail(`${lang}/chunk-${nn}.json missing`); continue; }
  let src, tgt;
  try { src = flat(JSON.parse(readFileSync(sp, 'utf8'))); tgt = flat(JSON.parse(readFileSync(tp, 'utf8'))); } catch (e) { fail(`${tp}: ${e.message}`); continue; }
  for (const k of Object.keys(src)) {
    if (!(k in tgt)) { fail(`${nn} missing ${k}`); continue; }
    const a = src[k], b = tgt[k];
    if (a.trim() && !b.trim()) fail(`${nn} empty ${k}`);
    if (urls(a) !== urls(b)) fail(`${nn} urls differ in ${k}`);
    if (ticks(a) !== ticks(b)) fail(`${nn} code spans differ in ${k}`);
    if (count(a, /^```/gm) !== count(b, /^```/gm)) fail(`${nn} code fences differ in ${k}`);
    if (count(a, /^\s*[-*]\s/gm) !== count(b, /^\s*[-*]\s/gm)) fail(`${nn} bullet count differs in ${k}`);
    if (count(a, /^#{3,4}\s/gm) !== count(b, /^#{3,4}\s/gm)) fail(`${nn} heading count differs in ${k}`);
    if (count(a, /^\|/gm) !== count(b, /^\|/gm)) fail(`${nn} table rows differ in ${k}`);
  }
  for (const k of Object.keys(tgt)) if (!(k in src)) fail(`${nn} extra key ${k}`);
  console.log(`chunk ${nn} ${lang}: ${Object.keys(src).length} fields checked`);
}
console.log(bad ? `${bad} problems` : 'OK');
process.exit(bad ? 1 : 0);
