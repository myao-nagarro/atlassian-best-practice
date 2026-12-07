// Extracts every translatable text of the site (from js/data.js) into content/i18n/src/chunk-NN.json.
// Source titles of references, product names, URLs and code stay untouched. usage: node scripts/i18n-extract.mjs [chunks=8]
import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(join(root, 'js', 'data.js'), 'utf8'), ctx);
const D = ctx.window.BP_DATA;
const N = +process.argv[2] || 8;

const meta = { phases: {}, solutions: {}, integrations: {}, platform: {} };
for (const p of D.phases) meta.phases[p.key] = { name: p.name, summary: p.summary };
for (const s of D.solutions) meta.solutions[s.id] = { subtitle: s.subtitle, tagline: s.tagline || '', intro: s.intro || '', launchedLabel: s.launchedLabel, adoption: s.adoption };
for (const e of D.integrations.edges) meta.integrations[e.a + '-' + e.b] = { label: e.label, summary: e.summary };
for (const q of D.integrations.platform || []) meta.platform[q.id] = { label: q.label, summary: q.summary };

const leaves = D.leaves.map((l) => ({ id: l.id, title: l.title, body: l.body || '', why: l.why || '' }));
const size = (l) => l.title.length + l.body.length + l.why.length;
const total = leaves.reduce((a, l) => a + size(l), 0), per = total / (N - 1);
const chunks = Array.from({ length: N }, () => ({}));
chunks[0].meta = meta;
let i = 1, acc = 0;
for (const l of leaves) { if (acc > per && i < N - 1) { i++; acc = 0; } chunks[i][l.id] = { title: l.title, body: l.body, why: l.why }; acc += size(l); }
const dir = join(root, 'content', 'i18n', 'src'); mkdirSync(dir, { recursive: true });
for (const f of readdirSync(dir)) unlinkSync(join(dir, f));
chunks.forEach((c, k) => writeFileSync(join(dir, `chunk-${String(k).padStart(2, '0')}.json`), JSON.stringify(c, null, 1)));
console.log('leaves', leaves.length, 'chars', total, 'chunks', chunks.map((c) => JSON.stringify(c).length));
