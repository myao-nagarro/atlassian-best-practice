// One-off: extracts official Atlassian product icons (Apache-2.0, @atlaskit/logo) to img/*.svg
// usage: node scripts/extract-logos.mjs <path-to-unpacked-package>/dist/esm/artifacts/logo-components/
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const base = process.argv[2];
const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'img');
mkdirSync(out, { recursive: true });
for (const [dir, name] of [['jira', 'jira'], ['jira-service-management', 'jsm'], ['confluence', 'confluence'], ['rovo', 'rovo'], ['guard', 'guard'], ['statuspage', 'statuspage'], ['jira-product-discovery', 'jpd'], ['loom', 'loom'], ['trello', 'trello'], ['align', 'align']]) {
  const src = readFileSync(join(base, dir, 'icon.js'), 'utf8');
  const m = /var svg = ("(?:[^"\\]|\\.)*");/.exec(src);
  let svg = JSON.parse(m[1]);
  svg = svg
    .replace(/var\(--[\w-]+,\s*(#[0-9a-fA-F]+|white|currentcolor)\)/g, '$1')
    .replace('<svg height="100%"', '<svg xmlns="http://www.w3.org/2000/svg"');
  writeFileSync(join(out, name + '.svg'), svg);
  console.log(name, 'unresolved vars:', /var\(/.test(svg));
}
