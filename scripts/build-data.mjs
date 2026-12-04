// Builds js/data.js (window.BP_DATA) from:
//   *-best-practice.md         (source practices, one numbered "## N." section each)
//   content/refs/<id>.json     (references, "why", related links, enrichment, new practices)
// Practices shared by several solutions are merged into ONE node (see SHARED).
// Run: node scripts/build-data.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

const PHASES = [
  { key: 'initiation', name: 'Initiation', pmi: 'Initiating' },
  { key: 'planning', name: 'Planning', pmi: 'Planning' },
  { key: 'execution', name: 'Execution', pmi: 'Executing' },
  { key: 'monitoring', name: 'Monitoring & Controlling', pmi: 'Monitoring & Controlling' },
  { key: 'closure', name: 'Closure', pmi: 'Closing' },
];
const PHASE_KEYS = PHASES.map((p) => p.key);

const SOLUTIONS = [
  { id: 'jira', tagline: 'Plan, track and ship work for software and business teams', file: 'jira-best-practice.md', name: 'Jira', subtitle: 'Software & Work Management', accent: '#6f8fa8', logo: 'img/jira.svg', launched: 2002, launchedLabel: '2002', launchSrc: 'https://en.wikipedia.org/wiki/Jira_(software)', weight: 1, adoption: '125,000+ customers (Q1 FY26)', adoptionSrc: 'https://www.sec.gov/Archives/edgar/data/1650372/000165037225000064/teamq12026shareholderlet.htm',
    phases: { 1: 'initiation', 2: 'planning', 3: 'planning', 4: 'planning', 5: 'planning', 13: 'planning', 7: 'execution', 9: 'execution', 10: 'execution', 11: 'execution', 14: 'execution', 6: 'monitoring', 8: 'monitoring', 15: 'monitoring', 12: 'closure' } },
  { id: 'jsm', tagline: 'Service desk, incident and change management for IT and business teams', file: 'jsm-best-practice.md', name: 'Jira Service Management', subtitle: 'Service design & operations', accent: '#7f9f8a', logo: 'img/jsm.svg', launched: 2013.75, launchedLabel: 'Oct 2013 (as Jira Service Desk)', launchSrc: 'https://www.atlassian.com/blog/2013/10/introducing-jira-service-desk', weight: 0.52, adoption: '65,000+ customers (Q1 FY26)', adoptionSrc: 'https://www.sec.gov/Archives/edgar/data/1650372/000165037225000064/teamq12026shareholderlet.htm',
    phases: { 1: 'initiation', 2: 'initiation', 11: 'initiation', 3: 'planning', 4: 'planning', 5: 'planning', 6: 'planning', 7: 'execution', 8: 'execution', 9: 'execution', 10: 'initiation', 12: 'monitoring' } },
  { id: 'confluence', tagline: 'A connected workspace for team knowledge, documents and decisions', name: 'Confluence', file: 'confluence-best-practice.md', subtitle: 'Knowledge management', accent: '#b49a7c', logo: 'img/confluence.svg', launched: 2004.2, launchedLabel: 'Mar 2004', launchSrc: 'https://en.wikipedia.org/wiki/Confluence_(software)', weight: 0.8, adoption: '100,000+ customers (Q1 FY26)', adoptionSrc: 'https://www.sec.gov/Archives/edgar/data/1650372/000165037225000064/teamq12026shareholderlet.htm',
    phases: { 1: 'initiation', 2: 'initiation', 3: 'planning', 4: 'planning', 5: 'planning', 6: 'planning', 14: 'planning', 7: 'execution', 8: 'execution', 9: 'execution', 10: 'execution', 11: 'execution', 12: 'execution', 15: 'monitoring', 13: 'closure' } },
  { id: 'rovo', tagline: 'AI search, chat and agents across Atlassian and connected apps', name: 'Rovo', file: null, subtitle: 'AI search, chat & agents', accent: '#8a86b5', logo: 'img/rovo.svg', launched: 2024.77, launchedLabel: 'Oct 2024 (general availability)', launchSrc: 'https://techcrunch.com/2024/10/09/atlassians-rovo-ai-is-now-generally-available/', weight: 0.45, adoption: '5 million+ monthly active users (Q2 FY26)', adoptionSrc: 'https://www.atlassian.com/blog/company-news/shareholder-letter-q2fy26', phases: {} },
  { id: 'assets', tagline: 'Track assets and configuration items, and how they relate', name: 'Assets', file: null, dependsOn: 'jsm', subtitle: 'Asset & configuration management', accent: '#a88a9c', logo: 'img/assets.svg', launched: 2021, launchedLabel: '2021 (as Insight in Jira Service Management; Mindville acquired 2020)', launchSrc: 'https://www.atlassian.com/blog/company-news/atlassian-acquires-mindville', weight: 0.28, adoption: 'No separate figure published (included with Jira Service Management Premium and Enterprise)', adoptionSrc: '', phases: {} },
  { id: 'guard', name: 'Guard', file: null, subtitle: 'Identity & security', accent: '#7d8d99', logo: 'img/guard.svg', weight: 0.3, phases: {} },
  { id: 'statuspage', name: 'Statuspage', file: null, subtitle: 'Incident communication', accent: '#8fa59a', logo: 'img/statuspage.svg', weight: 0.22, phases: {} },
  { id: 'jpd', name: 'Jira Product Discovery', file: null, subtitle: 'Product discovery & roadmaps', accent: '#a493b8', logo: 'img/jpd.svg', weight: 0.22, phases: {} },
  { id: 'loom', name: 'Loom', file: null, subtitle: 'Async video', accent: '#b0899a', logo: 'img/loom.svg', weight: 0.3, phases: {} },
  { id: 'trello', name: 'Trello', file: null, subtitle: 'Visual boards', accent: '#7c9bb5', logo: 'img/trello.svg', weight: 0.4, phases: {} },
  { id: 'align', name: 'Jira Align', file: null, subtitle: 'Enterprise agility', accent: '#9a9a78', logo: 'img/align.svg', weight: 0.18, phases: {} },
];
// Assets and Rovo have no markdown source: its practices live in content/refs/assets.json ("new")
// unnumbered sections in file order: architecture -> planning, mistakes -> monitoring, success factors -> closure
const EXTRA_PHASES = ['planning', 'monitoring', 'closure'];

// ONE node for practices that appear in several solutions. members are '<solution>:<key>' where key is the
// source section number or the slug of a "new" practice in content/refs/<solution>.json.
const SHARED = [
  { id: 'operating-model', title: 'Design the Operating Model First', phase: 'initiation', members: ['jira:1', 'jsm:2'] },
  { id: 'governance', title: 'Establish Governance from Day One', phase: 'initiation', members: ['jsm:10', 'confluence:2', 'jsm:align-itil-and-iso-20000', 'assets:name-cmdb-and-data-owners'] },
  { id: 'templates', title: 'Standardize with Templates', phase: 'planning', members: ['jira:2', 'confluence:4', 'confluence:global-template-governance'] },
  { id: 'workflows', title: 'Keep Processes and Workflows Simple', phase: 'planning', members: ['jira:3', 'jsm:3'] },
  { id: 'naming', title: 'Establish Naming Standards', phase: 'planning', members: ['jira:13', 'confluence:5'] },
  { id: 'permissions', title: 'Manage Permissions by Role and Group', phase: 'execution', members: ['jira:10', 'confluence:10', 'jira:govern-admin-access-and-changes', 'jsm:secure-customer-access-and-intake', 'confluence:role-based-space-access', 'confluence:access-audit-routine', 'assets:layer-schema-permissions-by-role'] },
  { id: 'automation', title: 'Automate Selectively', phase: 'execution', members: ['jira:11', 'jsm:8', 'jira:optimize-automation-rules', 'jsm:tune-automation-for-performance', 'confluence:automate-space-setup', 'assets:automate-lifecycle-and-links'] },
  { id: 'integration', title: 'Integrate Jira and Confluence', phase: 'execution', members: ['jira:15', 'confluence:11'] },
  { id: 'reporting', title: 'Design Reporting and Metrics Early', phase: 'monitoring', members: ['jira:8', 'jsm:12', 'confluence:15', 'confluence:page-properties-reporting'] },
  { id: 'lifecycle', title: 'Manage Lifecycle, Archive and Retention', phase: 'closure', members: ['jira:12', 'confluence:13', 'jira:archive-stale-work-for-performance', 'confluence:bulk-content-cleanup', 'assets:retire-objects-deliberately'] },
  ...(existsSync(join(root, 'content', 'shared-new.json')) ? JSON.parse(readFileSync(join(root, 'content', 'shared-new.json'), 'utf8')) : []),
];

function parse(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const sections = [];
  let cur = { title: null, body: [] };
  let inFence = false;
  for (const line of lines) {
    if (line.trim().startsWith('```')) inFence = !inFence;
    const m = !inFence && /^##\s+(.*)$/.exec(line);
    if (m) { sections.push(cur); cur = { title: m[1].trim(), body: [] }; } else cur.body.push(line);
  }
  sections.push(cur);
  const clean = (b) => b.join('\n').replace(/^\s*---\s*$/gm, '').trim();
  let intro = '';
  const steps = [], extras = [];
  for (const s of sections) {
    if (s.title === null) { intro += clean(s.body.filter((l) => !/^#\s/.test(l))); continue; }
    const num = /^(\d+)\.\s+(.*)$/.exec(s.title);
    if (num) steps.push({ n: +num[1], title: num[2], body: clean(s.body) });
    else if (/^introduction$/i.test(s.title)) intro += (intro ? '\n\n' : '') + clean(s.body);
    else extras.push({ title: s.title, body: clean(s.body) });
  }
  return { intro, steps, extras };
}

const readJson = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null);
const phaseRefs = readJson(join(root, 'content', 'refs', 'phases.json'));
const phases = PHASES.map((p) => ({ ...p, summary: phaseRefs?.phases?.[p.key]?.summary || '', refs: phaseRefs?.phases?.[p.key]?.refs || [] }));

const warn = (m) => console.warn('WARN', m);
const entities = new Map(); // key -> leaf
const alias = new Map();    // 'jira:3' | 'jira:slug' -> leaf id
const solutions = [];

for (const cfg of SOLUTIONS) {
  const parsed = cfg.file ? parse(readFileSync(join(root, cfg.file), 'utf8').replace(/<!-- research:begin -->[\s\S]*?<!-- research:end -->/, '')) : { intro: '', steps: [], extras: [] };
  const refs = readJson(join(root, 'content', 'refs', cfg.id + '.json')) || {};
  const more = readJson(join(root, 'content', 'refs', cfg.id + '-more.json')) || {};
  refs.new = [...(refs.new || []), ...(more.new || [])];
  refs.enrich = refs.enrich || refs.steps || {};
  for (const [n, m] of Object.entries(more.enrich || {})) {
    const e = (refs.enrich[n] = refs.enrich[n] || {});
    e.addBody = [e.addBody, m.addBody].filter(Boolean).join('\n\n');
    e.refs = [...(e.refs || []), ...(m.refs || []).filter((r) => !(e.refs || []).some((x) => x.url === r.url))];
    e.related = [...(e.related || []), ...(m.related || [])];
  }
  const enrich = refs.enrich || refs.steps || {};
  const put = (key, leaf) => { entities.set(key, leaf); alias.set(key, leaf.id); };

  for (const s of parsed.steps) {
    const phase = cfg.phases[s.n];
    if (!phase) throw new Error(`${cfg.id}: no phase for step ${s.n}`);
    const e = enrich[s.n] || {};
    put(`${cfg.id}:${s.n}`, { id: `${cfg.id}-${s.n}`, kind: 'step', title: s.title, phase, solutions: [cfg.id],
      body: s.body + (e.addBody ? '\n\n' + e.addBody : ''), why: e.why || '', refs: e.refs || [], related: e.related || [] });
  }
  for (const n of refs.new || []) {
    if (!PHASE_KEYS.includes(n.phase)) { warn(`${cfg.id}:${n.slug} bad phase ${n.phase}`); continue; }
    put(`${cfg.id}:${n.slug}`, { id: `${cfg.id}-${n.slug}`, kind: 'step', title: n.title, phase: n.phase, solutions: [cfg.id],
      body: n.body || '', why: n.why || '', refs: n.refs || [], related: [...(n.related || []), ...(n.overlaps || [])], topic: n.topic });
  }
  parsed.extras.forEach((x, i) => {
    const e = refs.extras?.[x.title] || {};
    put(`${cfg.id}:x${i + 1}`, { id: `${cfg.id}-x${i + 1}`, kind: 'reference', title: x.title, phase: EXTRA_PHASES[i], solutions: [cfg.id],
      body: x.body, why: e.why || '', refs: e.refs || [], related: e.related || [] });
  });
  const f = refs.facts || {};
  solutions.push({ id: cfg.id, name: cfg.name, subtitle: cfg.subtitle, accent: cfg.accent, logo: cfg.logo, dependsOn: cfg.dependsOn || null, tagline: f.tagline || cfg.tagline || '', launched: f.launched ?? cfg.launched, launchedLabel: f.launchedLabel || cfg.launchedLabel, launchSrc: f.launchSrc || cfg.launchSrc, weight: cfg.weight, adoption: f.adoption || cfg.adoption, adoptionSrc: f.adoptionSrc ?? cfg.adoptionSrc, intro: parsed.intro || refs.intro || '', refs: refs.solution?.refs || [] });
}

// merge shared practices into single nodes
const nameOf = Object.fromEntries(SOLUTIONS.map((s) => [s.id, s.name]));
const dropped = new Set();
for (const sh of SHARED) {
  const members = sh.members.map((k) => [k, entities.get(k)]);
  const missing = members.filter(([, e]) => !e).map(([k]) => k);
  if (missing.length) { warn(`shared ${sh.id}: missing ${missing}`); continue; }
  const sid = 's-' + sh.id;
  const uniq = (a) => [...new Set(a.filter(Boolean))];
  const refs = [], seen = new Set();
  for (const [, e] of members) for (const r of e.refs) if (!seen.has(r.url)) { seen.add(r.url); refs.push(r); }
  const merged = {
    id: sid, kind: 'step', shared: true, title: sh.title, phase: sh.phase,
    solutions: uniq(members.flatMap(([, e]) => e.solutions)),
    body: members.map(([, e]) => {
      const same = members.filter(([, o]) => o.solutions[0] === e.solutions[0]).length > 1;
      return `### ${nameOf[e.solutions[0]]}${same ? ' — ' + e.title : ''}\n\n` + e.body.replace(/^###(?!#)/gm, '####');
    }).join('\n\n'),
    why: uniq(members.map(([, e]) => e.why)).join('\n'),
    refs, related: uniq(members.flatMap(([, e]) => e.related)),
  };
  const first = members[0][0];
  for (const [k] of members) { alias.set(k, sid); dropped.add(entities.get(k).id); entities.delete(k); }
  entities.set(first, merged);
}

// hand-curated cross-product links between genuinely related practices
const CROSS = [
  ['jsm:curate-knowledge-for-self-service', 'confluence:14'], ['jsm:curate-knowledge-for-self-service', 'confluence:8'],
  ['jsm:run-blameless-post-incident-reviews', 'confluence:4'], ['jira:plan-releases-with-versions', 'confluence:11'],
  ['jsm:manage-problems-and-known-errors', 'confluence:6'], ['jira:link-work-to-code-with-keys', 'jira:15'],
  ['jsm:match-change-rigor-to-risk', 'confluence:12'],
  ['jira:x1', 'jira:15'], ['jira:x2', 'jira:12'], ['jira:x3', 'jira:1'], ['jsm:x1', 'jsm:4'], ['jsm:x2', 'jsm:10'], ['jsm:x3', 'jsm:2'],
  ['confluence:x1', 'confluence:11'], ['confluence:x2', 'confluence:2'], ['confluence:x3', 'confluence:1'], ['jira:define-done-together', 'confluence:9'],
];
for (const [a, b] of CROSS) {
  const A = byIdLate(a), B = byIdLate(b);
  if (!A || !B) { warn('cross link unresolved ' + a + ' / ' + b); continue; }
  if (A !== B) { A.related.push(B.id); B.related.push(A.id); }
}
function byIdLate(k) { const id = alias.get(k); return [...entities.values()].find((l) => l.id === id); }

// resolve related links
const leaves = [...entities.values()];
const byId = new Map(leaves.map((l) => [l.id, l]));
for (const l of leaves) {
  const out = [];
  for (const r of l.related) {
    const id = alias.get(r) || (byId.has(r) ? r : null);
    if (!id) { warn(`${l.id}: unresolved related '${r}'`); continue; }
    if (id !== l.id && !out.includes(id)) out.push(id);
  }
  l.related = out;
}
// make related symmetric so every node lists the practices that point to it
for (const l of leaves) for (const id of l.related) { const o = byId.get(id); if (o && !o.related.includes(l.id)) o.related.push(l.id); }

// Marketplace apps per solution (content/apps.json, refreshed with scripts/fetch-apps.mjs)
const appsPath = join(root, 'content', 'apps.json');
const appsFile = existsSync(appsPath) ? JSON.parse(readFileSync(appsPath, 'utf8')) : { apps: {} };
for (const s of solutions) s.apps = appsFile.apps[s.id] || [];
const integrations = readJson(join(root, 'content', 'integrations.json')) || { edges: [], platform: [] };
const known = new Set(SOLUTIONS.map((x) => x.id));
integrations.edges = integrations.edges.filter((e) => (known.has(e.a) && known.has(e.b)) || (warn(`integration ${e.a}-${e.b}: unknown solution`), false));
integrations.platform = (integrations.platform || []).map((q) => ({ ...q, applies: q.applies.filter((i) => known.has(i)) }));
const data = { updated: new Date().toISOString().slice(0, 10), appsFetched: appsFile.fetched || null, phases, general: phaseRefs?.general || [], integrations, solutions, leaves };
writeFileSync(join(root, 'js', 'data.js'), 'window.BP_DATA = ' + JSON.stringify(data, null, 1) + ';\n');
for (const s of solutions) {
  const ls = leaves.filter((l) => l.solutions.includes(s.id));
  console.log(s.id, ls.length, 'nodes,', ls.filter((l) => l.shared).length, 'shared,', ls.filter((l) => l.refs.length).length, 'with refs');
}
console.log('total unique nodes:', leaves.length);

// cache-bust: stamp every build onto the css/js URLs so browsers never serve a stale page
const buildId = Date.now().toString(36);
const htmlPath = join(root, 'index.html');
writeFileSync(htmlPath, readFileSync(htmlPath, 'utf8').replace(/((?:css|js)\/[\w.-]+\.(?:css|js))(\?v=\w+)?(?=")/g, '$1?v=' + buildId));
