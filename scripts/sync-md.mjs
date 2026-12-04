// Writes the researched content (content/refs/*.json) back into the markdown source files.
//  - jira / jsm / confluence: appends an idempotent block between <!-- research:begin --> and <!-- research:end -->
//    (build-data.mjs strips that block before parsing, so the site is unaffected)
//  - assets / rovo: generated in full (they have no hand-written markdown source)
// usage: node scripts/sync-md.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (f) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : null);
const BEGIN = '<!-- research:begin -->', END = '<!-- research:end -->';
const PHASE = { initiation: 'Initiation', planning: 'Planning', execution: 'Execution', monitoring: 'Monitoring & Controlling', closure: 'Closure' };

const FILES = [
  { id: 'jira', file: 'jira-best-practice.md', name: 'Jira' },
  { id: 'jsm', file: 'jsm-best-practice.md', name: 'Jira Service Management' },
  { id: 'confluence', file: 'confluence-best-practice.md', name: 'Confluence' },
  { id: 'assets', file: 'assets-best-practice.md', name: 'Assets', generated: true, dependsOn: 'Jira Service Management' },
  { id: 'rovo', file: 'rovo-best-practice.md', name: 'Rovo', generated: true },
  { id: 'guard', file: 'guard-best-practice.md', name: 'Guard', generated: true },
  { id: 'statuspage', file: 'statuspage-best-practice.md', name: 'Statuspage', generated: true },
  { id: 'jpd', file: 'jpd-best-practice.md', name: 'Jira Product Discovery', generated: true },
  { id: 'loom', file: 'loom-best-practice.md', name: 'Loom', generated: true },
  { id: 'trello', file: 'trello-best-practice.md', name: 'Trello', generated: true },
  { id: 'align', file: 'align-best-practice.md', name: 'Jira Align', generated: true },
];

const srcLine = (r) => `- [${r.title}](${r.url}) — ${r.publisher || ''}${r.type ? ` (${r.type})` : ''}`;
const srcBlock = (refs) => (refs?.length ? `\n**Sources**\n\n${refs.map(srcLine).join('\n')}\n` : '');

function load(f) {
  const base = readJson(join(root, 'content', 'refs', f.id + '.json')) || {};
  const more = readJson(join(root, 'content', 'refs', f.id + '-more.json')) || {};
  const enrich = { ...(base.enrich || base.steps || {}) };
  for (const [n, m] of Object.entries(more.enrich || {})) {
    const e = (enrich[n] = { ...(enrich[n] || {}) });
    e.addBody = [e.addBody, m.addBody].filter(Boolean).join('\n\n');
    e.refs = [...(e.refs || []), ...(m.refs || []).filter((r) => !(e.refs || []).some((x) => x.url === r.url))];
    e.related = [...(e.related || []), ...(m.related || [])];
  }
  return { base, enrich, news: [...(base.new || []), ...(more.new || [])] };
}

// titles for related links: 'jira:3' -> "3. Keep Workflows Simple" style, 'jira:slug' -> title
function titleMap(files) {
  const map = new Map();
  for (const f of files) {
    const p = join(root, f.file);
    if (!f.generated && existsSync(p)) {
      const txt = readFileSync(p, 'utf8').replace(new RegExp(`${BEGIN}[\\s\\S]*?${END}`), '');
      for (const m of txt.matchAll(/^##\s+(\d+)\.\s+(.*)$/gm)) map.set(`${f.id}:${m[1]}`, m[2].trim());
    }
    for (const n of load(f).news) map.set(`${f.id}:${n.slug}`, n.title);
  }
  const shared = readJson(join(root, 'content', 'shared-new.json'));
  for (const list of Object.values(shared || {})) if (Array.isArray(list)) for (const n of list) if (n.slug) map.set(`shared:${n.slug}`, n.title);
  return map;
}
const TITLES = titleMap(FILES);
const rel = (keys) => (keys?.length ? `\n**Related best practices:** ${keys.map((k) => TITLES.get(k) || k).join('; ')}\n` : '');
const practice = (n, h = '###') =>
  `${h} ${n.title}\n\n*Phase: ${PHASE[n.phase] || n.phase}*\n\n${n.body}\n\n**Why it matters.** ${n.why || ''}\n${rel(n.related)}${srcBlock(n.refs)}`;

function addendum(f, d) {
  const out = [BEGIN, '', '## Research addendum', '',
    `Additional guidance gathered from Atlassian documentation and the framework sources below (ITIL, ISO, PMI and others). Each item lists its first-hand sources. Existing sections above are unchanged.`, ''];
  const nums = Object.keys(d.enrich).filter((k) => /^\d+$/.test(k)).sort((a, b) => a - b);
  if (nums.length) {
    out.push('### Additions to the numbered practices above', '');
    for (const n of nums) {
      const e = d.enrich[n];
      out.push(`#### §${n} ${TITLES.get(`${f.id}:${n}`) || ''}`.trim(), '');
      if (e.addBody) out.push(e.addBody, '');
      if (e.why) out.push(`**Why it matters.** ${e.why}`, '');
      out.push(rel(e.related).trim(), '', srcBlock(e.refs).trim(), '');
    }
  }
  if (d.news.length) {
    out.push('### Additional best practices', '');
    for (const n of d.news) out.push(practice(n, '####'));
  }
  if (d.base.solution?.refs?.length) out.push('### Solution-level sources', '', ...d.base.solution.refs.map(srcLine), '');
  const apps = readJson(join(root, 'content', 'apps.json'));
  const list = apps?.apps?.[f.id] || [];
  if (list.length) {
    out.push('### Marketplace apps', '', `The most installed Atlassian Marketplace apps for ${f.name} (listing data from the [Atlassian Marketplace](https://marketplace.atlassian.com), fetched ${apps.fetched}). App names and logos belong to their vendors.`, '');
    for (const a of list) {
      const links = [['Marketplace', a.marketplaceUrl], ['Vendor website', a.vendorUrl], ['Documentation', a.docsUrl], ['Support', a.supportUrl]].filter(([, u]) => u).map(([t, u]) => `[${t}](${u})`).join(' · ');
      out.push(`#### ${a.name}`, '', `${a.vendor}${a.installs != null ? ` · ${a.installs.toLocaleString('en-US')} installs` : ''}`, '', a.summary || a.tagline || '', '', links, '');
    }
  }
  out.push(END, '');
  return out.join('\n');
}

function generated(f, d) {
  const fx = d.base.facts;
  const facts = fx ? `\n*${fx.tagline}*\n\n- **Launched:** ${fx.launchedLabel}${fx.launchSrc ? ` ([source](${fx.launchSrc}))` : ''}\n- **Adoption:** ${fx.adoption}${fx.adoptionSrc ? ` ([source](${fx.adoptionSrc}))` : ''}\n` : '';
  const head = `# ${f.name} Best Practices\n${facts}\n## Introduction\n\n${d.base.intro || ''}\n${f.dependsOn ? `\n> ${f.name} depends on ${f.dependsOn}.\n` : ''}\n`;
  let body = '';
  for (const key of Object.keys(PHASE)) {
    const list = d.news.filter((n) => n.phase === key);
    if (!list.length) continue;
    body += `---\n\n## ${PHASE[key]}\n\n` + list.map((n) => practice(n, '###')).join('\n');
  }
  const src = d.base.solution?.refs?.length ? `---\n\n## Sources\n\n${d.base.solution.refs.map(srcLine).join('\n')}\n` : '';
  return head + body + src;
}

for (const f of FILES) {
  const d = load(f);
  const path = join(root, f.file);
  if (f.generated) { writeFileSync(path, generated(f, d)); console.log('generated', f.file, d.news.length, 'practices'); continue; }
  const cur = readFileSync(path, 'utf8').replace(new RegExp(`\\s*${BEGIN}[\\s\\S]*?${END}\\s*`), '\n').trimEnd();
  writeFileSync(path, cur + '\n\n---\n\n' + addendum(f, d));
  console.log('updated', f.file, Object.keys(d.enrich).length, 'additions,', d.news.length, 'new practices');
}

// integrations overview (the integration map)
const integ = readJson(join(root, 'content', 'integrations.json'));
if (integ) {
  const nm = Object.fromEntries(FILES.map((f) => [f.id, f.name]));
  let out = '# How the Atlassian solutions work together\n\nDocumented integrations between the solutions on the integration map. Each item lists its first-hand sources.\n\n## Integrations\n\n';
  for (const e of integ.edges) out += `### ${nm[e.a] || e.a} ↔ ${nm[e.b] || e.b}\n\n*${e.label}*\n\n${e.summary}\n${srcBlock(e.refs)}\n`;
  if (integ.platform?.length) {
    out += '## Across the platform\n\n';
    for (const q of integ.platform) out += `### ${q.label}\n\nApplies to: ${q.applies.map((i) => nm[i] || i).join(', ')}.\n\n${q.summary}\n${srcBlock(q.refs)}\n`;
  }
  writeFileSync(join(root, 'integrations.md'), out);
  console.log('generated integrations.md', integ.edges.length, 'integrations');
}
