// Merges content/i18n/<lang>/chunk-NN.json + content/i18n/ui-<lang>.json into js/lang-<lang>.js (window.BP_I18N).
// usage: node scripts/i18n-build.mjs   (run scripts/i18n-check.mjs all <lang> first)
import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
for (const lang of ['zh', 'ja']) {
  const dir = join(root, 'content', 'i18n', lang);
  if (!existsSync(dir)) continue;
  const out = { ui: JSON.parse(readFileSync(join(root, 'content', 'i18n', `ui-${lang}.json`), 'utf8')), meta: {}, leaves: {} };
  for (const f of readdirSync(dir).filter((x) => /^chunk-\d+\.json$/.test(x)).sort()) {
    const c = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    for (const [k, v] of Object.entries(c)) { if (k === 'meta' && f === 'chunk-00.json') out.meta = v; else out.leaves[k] = v; }
  }
  writeFileSync(join(root, 'js', `lang-${lang}.js`), `window.BP_I18N = ${JSON.stringify(out)};\n`);
  console.log(lang, 'ui', Object.keys(out.ui).length, 'leaves', Object.keys(out.leaves).length);
}
