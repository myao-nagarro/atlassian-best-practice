(() => {
  'use strict';

  const { phases: PHASES, general: GENERAL, solutions: SOLS, leaves: LEAVES, updated: UPDATED } = window.BP_DATA;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s) => document.querySelector(s);
  const world = $('#world'), links = $('#links');
  const panel = $('#panel'), panelScroll = $('#panelScroll'), panelNav = $('#panelNav');
  const crumbs = $('#crumbs'), hint = $('#hint');

  /* ---------- contact + updated date ---------- */
  const t = window.BP_T || ((s) => s), LANG = window.BP_LANG || 'en';
  const CJK = LANG !== 'en';
  const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString({ en: 'en-GB', zh: 'zh-TW', ja: 'ja-JP' }[LANG] || 'en-GB', { day: 'numeric', month: LANG === 'en' ? 'short' : 'long', year: 'numeric', timeZone: 'UTC' });
  const CONTACT = '<a href="https://www.linkedin.com/in/monanyao/" target="_blank" rel="noopener noreferrer">LinkedIn</a>' +
    ' · <a href="mailto:monan.yao01@nagarro.com">monan.yao01@nagarro.com</a>';
  const contactHtml = 'Monan Yao · ' + CONTACT + (UPDATED ? ' · ' + t('Updated {d}', { d: fmtDate(UPDATED) }) : '');
  $('#credit').innerHTML = '<span>' + contactHtml + '</span><span class="credit-tm">' + t('Atlassian product names and logos are trademarks of Atlassian. App names and logos belong to their vendors.') + '</span>';

  /* ---------- language: static texts of index.html + switcher (a switch reloads the page; the texts come from js/lang-<code>.js) ---------- */
  if (LANG !== 'en') {
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t(meta.getAttribute('content')));
    const set = (sel, attr, key) => { const e = document.querySelector(sel); if (e) e.setAttribute(attr, t(key)); };
    $('.brand-text').textContent = t('Atlassian best practices');
    set('.brand', 'aria-label', 'Back to start'); set('#crumbs', 'aria-label', 'Breadcrumb'); set('#themeToggle', 'aria-label', 'Toggle night mode');
    set('#stage', 'aria-label', 'Mind map'); set('#panel', 'aria-label', 'Details'); set('#lang', 'aria-label', 'Language'); set('#mapCta', 'title', 'How the Atlassian solutions work together');
    $('.cta-long').textContent = t('Integration map'); $('.cta-short').textContent = t('Map');
    $('#themeToggle').title = t('Night mode');
  }
  document.querySelectorAll('#lang button').forEach((b) => {
    b.setAttribute('aria-pressed', b.dataset.lang === LANG);
    b.addEventListener('click', () => {
      if (b.dataset.lang === LANG) return;
      try { localStorage.setItem('bp-lang', b.dataset.lang); } catch { /* storage unavailable */ }
      const u = new URL(location.href); u.searchParams.delete('lang'); if (u.toString() !== location.href) location.replace(u.toString()); else location.reload();
    });
  });

  /* ---------- tiny markdown renderer (subset used by the guides) ---------- */
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = (s) => esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');

  function md(src, baseLevel = 3) {
    const lines = (src || '').split('\n');
    let out = '', i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }
      if (line.trim().startsWith('```')) {
        const lang = line.trim().slice(3).trim();
        const buf = [];
        i++;
        while (i < lines.length && !lines[i].trim().startsWith('```')) buf.push(lines[i++]);
        i++;
        out += `<pre${lang ? ` data-lang="${esc(lang)}"` : ''}><code>${esc(buf.join('\n'))}</code></pre>`;
        continue;
      }
      const h = /^(#{3,4})\s+(.*)$/.exec(line);
      if (h) { const lv = baseLevel + h[1].length - 3; out += `<h${lv}>${inline(h[2])}</h${lv}>`; i++; continue; }
      if (line.startsWith('>')) {
        const buf = [];
        while (i < lines.length && lines[i].startsWith('>')) buf.push(lines[i++].replace(/^>\s?/, ''));
        out += `<blockquote>${inline(buf.join(' '))}</blockquote>`;
        continue;
      }
      if (line.trim().startsWith('|')) {
        const rows = [];
        while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
        const cells = (r) => r.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
        const parsed = rows.map(cells).filter((r) => r.length > 1 && !r.every((c) => /^:?-+:?$/.test(c)));
        if (parsed.length) {
          const [head, ...rest] = parsed;
          out += '<div class="table-wrap"><table><thead><tr>' + head.map((c) => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>' +
            rest.map((r) => '<tr>' + r.map((c) => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table></div>';
        }
        continue;
      }
      if (/^\s*([-*]|\d+\.)\s+/.test(line)) {
        const ordered = /^\s*\d+\./.test(line);
        const items = [];
        while (i < lines.length && /^\s*([-*]|\d+\.)\s+/.test(lines[i])) items.push(lines[i++].replace(/^\s*([-*]|\d+\.)\s+/, ''));
        const tag = ordered ? 'ol' : 'ul';
        out += `<${tag}>${items.map((t) => `<li>${inline(t)}</li>`).join('')}</${tag}>`;
        continue;
      }
      const buf = [];
      while (i < lines.length && lines[i].trim() && !/^(```|#{3,4}\s|>|\||\s*([-*]|\d+\.)\s+)/.test(lines[i])) buf.push(lines[i++]);
      if (!buf.length) buf.push(lines[i++]);
      out += `<p>${inline(buf.join(' '))}</p>`;
    }
    return out;
  }

  /* ---------- references ---------- */
  const safeUrl = (u) => (/^https?:\/\//i.test(u) ? u : '#');
  function refList(refs, label = 'Sources') {
    if (!refs || !refs.length) return '';
    return `<details class="fold"><summary><span>${esc(t(label))}</span><b class="count">${refs.length}</b></summary><ul class="refs">` + refs.map((r) =>
      `<li><a href="${esc(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">` +
      `<span class="ref-type">${esc(t(r.type || 'Source'))}</span><span class="ref-title">${esc(r.title)}</span>` +
      `<span class="ref-pub">${esc(r.publisher || '')} ↗</span></a></li>`).join('') + '</ul></details>';
  }


  /* ---------- graph + layout (world coordinates, y down) ----------
     Progressive disclosure: root -> solutions -> (select) phases -> (select) practices.
     A shared practice is ONE node; it is placed in the column of whichever solution is active. */
  const SOL_POS = {
    jira: [-2550, -1250], jsm: [-850, -1250], statuspage: [850, -1250], confluence: [2550, -1250], assets: [-850, -2500],
    rovo: [-2550, 0], trello: [-850, 0], jpd: [850, 0], loom: [2550, 0],
    guard: [-2550, 1250], align: [-850, 1250],
  };
  const PH_X = 420, PH_GAP = 104;     // phases form one column to the right of the solution, listed top-down (Initiation first)
  const LEAF_DX = 330;                // practice column distance from the phase column
  const COL2_DX = 300;                // first column when a phase needs two (compact) columns
  const ST_X = -380;                  // where the Apps space station docks (left of the solution, on the phase level) when it is selected
  const APP_R = 250;                  // radius of the arc its apps dock on
  const ROW = 86;                     // vertical pitch of practice nodes (node height <= 76)
  const rad = (d) => (d * Math.PI) / 180;
  // planet diameter (CSS px) ~ sqrt(adoption weight), so area follows adoption
  const diaOf = (sol) => Math.round(190 * Math.sqrt(sol.weight));
  const nodes = [];
  const byId = {};
  const add = (n) => { nodes.push(n); byId[n.id] = n; return n; };
  const solById = Object.fromEntries(SOLS.map((s) => [s.id, s]));
  const phaseIdx = Object.fromEntries(PHASES.map((p, i) => [p.key, i]));
  const leafById = Object.fromEntries(LEAVES.map((l) => [l.id, l]));

  const root = add({ id: 'root', kind: 'root', x: 0, y: 0 });
  const leafNodes = {};
  const phaseNodes = {};
  const stationNodes = {};
  const appNodes = {};

  SOLS.forEach((sol) => {
    [sol.x, sol.y] = SOL_POS[sol.id] || [0, 0];
    const mine = LEAVES.filter((l) => l.solutions.includes(sol.id));
    sol.stepCount = mine.filter((l) => l.kind === 'step').length;
    sol.node = add({ id: sol.id, kind: 'solution', sol, x: sol.x, y: sol.y });
    phaseNodes[sol.id] = {};
    sol.seq = [sol.node];
    let prev = sol.node, row = 0;   // the solution links to the first phase only; every other phase links to the one before it
    PHASES.forEach((p, k) => {
      const leaves = [...mine.filter((l) => l.phase === p.key && l.solutions.length > 1), ...mine.filter((l) => l.phase === p.key && l.solutions.length === 1)];
      if (!leaves.length) return;
      const pn = add({ id: `${sol.id}/p-${p.key}`, kind: 'phase', sol, phase: p, phaseIndex: k, leaves, prev, x: sol.x + PH_X, y: sol.y + row * PH_GAP });
      prev = pn; row++;
      phaseNodes[sol.id][p.key] = pn;
      sol.seq.push(pn, ...leaves.map((l) => (leafNodes[l.id] = leafNodes[l.id] || add({ id: 'leaf/' + l.id, kind: 'leaf', leaf: l, x: sol.x, y: sol.y }))));
    });
    if ((sol.apps || []).length) {   // space station "Apps": its children are the most installed Marketplace apps
      const st = add({ id: `${sol.id}/apps`, kind: 'station', sol, apps: [], x: sol.x + ST_X, y: sol.y, e: 0, et: 0 });
      stationNodes[sol.id] = st;
      sol.apps.forEach((a) => { const an = add({ id: `${sol.id}/app-${a.id}`, kind: 'app', sol, app: a, station: st, x: st.x, y: st.y }); st.apps.push(an); appNodes[`${sol.id}/${a.id}`] = an; });
      sol.seq.push(st, ...st.apps);
    }
  });
  // every leaf has a node even if never reached through a phase above (defensive)
  LEAVES.forEach((l) => { if (!leafNodes[l.id]) leafNodes[l.id] = add({ id: 'leaf/' + l.id, kind: 'leaf', leaf: l, x: 0, y: 0 }); });

  // column position of a leaf inside a phase, for a given solution context
  const colPos = (pn, leaf) => {
    const n = pn.leaves.length, i = pn.leaves.indexOf(leaf);
    const cols = n > 9 ? 2 : 1, rows = Math.ceil(n / cols);   // long phases use two columns
    const c = Math.floor(i / rows), r = i % rows;
    return cols === 1
      ? { x: pn.x + LEAF_DX, y: pn.y + (r - (rows - 1) / 2) * ROW }
      : { x: pn.x + COL2_DX + c * 226, y: pn.y + (r - (rows - 1) / 2) * ROW };
  };
  // apps dock on an arc around their station (facing away from the solution); every link is a straight radial line
  const appPos = (st, i) => {
    const n = st.apps.length, step = Math.min(0.42, 2.7 / Math.max(1, n - 1)), a = Math.PI - (i - (n - 1) / 2) * step;
    return { x: st.x + Math.cos(a) * APP_R, y: st.y + Math.sin(a) * APP_R };
  };

  /* ---------- DOM ---------- */
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const ACCENT_SHARED = '#8c877d';

  // CSS-styled space station: a habitat ring with spokes, a hub and solar arrays (colours come from the solution accent)
  const STATION_ART = '<svg class="station-art" viewBox="0 0 132 72" aria-hidden="true">' +
    '<path class="st-truss" d="M20 36H112"/>' +
    '<g class="st-panel"><rect x="2" y="9" width="26" height="20" rx="2"/><rect x="2" y="43" width="26" height="20" rx="2"/><rect x="104" y="9" width="26" height="20" rx="2"/><rect x="104" y="43" width="26" height="20" rx="2"/></g>' +
    '<g class="st-cells"><path d="M15 9v20M15 43v20M117 9v20M117 43v20M2 19h26M2 53h26M104 19h26M104 53h26"/></g>' +
    '<g class="st-spin"><path class="st-spokes" d="M66 10V62M40 36H92M47.6 17.6L84.4 54.4M84.4 17.6L47.6 54.4"/></g>' +
    '<circle class="st-ring" cx="66" cy="36" r="26"/><rect class="st-hub" x="52" y="24" width="28" height="24" rx="9"/><circle class="st-dome" cx="66" cy="36" r="6"/>' +
    '<path class="st-ant" d="M66 24V14M61 14h10"/>' +
    '<circle class="st-pulse" cx="66" cy="11" r="3"/><circle class="st-beacon" cx="66" cy="11" r="3"/>' +
    '<circle class="st-led st-led-a" cx="20" cy="36" r="2.2"/><circle class="st-led st-led-b" cx="112" cy="36" r="2.2"/></svg>';

  nodes.forEach((n) => {
    let el;
    if (n.kind === 'root') {
      el = mk('button', 'node node-root', '<img class="root-logo" src="img/atlassian.svg" alt="" width="56" height="56"><span class="node-title">Atlassian</span>');
      el.title = t('How the solutions integrate');
    } else if (n.kind === 'solution') {
      el = mk('button', 'node node-solution' + (n.sol.dependsOn ? ' is-moon' : ''),
        `<img class="node-logo" src="${esc(n.sol.logo)}" alt="" width="44" height="44"><span class="node-text"><span class="node-title">${esc(n.sol.name)}</span><span class="node-sub">${esc(n.sol.subtitle)}</span></span><span class="node-label">${esc(n.sol.name)}</span>`);
      el.dataset.sol = n.sol.id;
      el.title = `${n.sol.name} — ${n.sol.subtitle}`;
      el.style.setProperty('--pk', diaOf(n.sol) / 200);
    } else if (n.kind === 'phase') {
      el = mk('button', 'node node-phase', `<span class="phase-idx">${n.phaseIndex + 1}</span><span class="phase-text"><span class="phase-name">${esc(n.phase.name)}</span><span class="phase-count">${t(n.leaves.length === 1 ? '{n} practice' : '{n} practices', { n: n.leaves.length })}</span></span>`);
    } else if (n.kind === 'station') {
      el = mk('button', 'node node-station', STATION_ART);
      el.title = t('Apps');
      el.style.setProperty('--bd', `-${(SOLS.indexOf(n.sol) * 0.43).toFixed(2)}s`);   // blink out of step
      el.setAttribute('aria-label', t('{name} apps — most installed Marketplace apps', { name: n.sol.name }));
    } else if (n.kind === 'app') {
      el = mk('button', 'node node-app', n.app.logo ? `<img src="${esc(n.app.logo)}" alt="" width="40" height="40" loading="lazy">` : `<span class="app-initial">${esc(n.app.name.charAt(0))}</span>`);
      el.dataset.name = n.app.name;
      el.setAttribute('aria-label', n.app.name);
    } else {
      const l = n.leaf;
      const badge = l.shared
        ? `<span class="badge-logos">${l.solutions.map((s) => `<img src="${esc(solById[s].logo)}" alt="" width="20" height="20">`).join('')}</span>`
        : `<span class="step-num">${l.kind === 'reference' ? 'i' : ''}</span>`;
      el = mk('button', 'node node-step' + (l.shared ? ' is-shared' : '') + (l.kind === 'reference' ? ' is-reference' : ''), `${badge}<span class="step-title">${esc(l.title)}</span>`);
      el.title = l.title + (l.shared ? ' — ' + t('shared by {names}', { names: l.solutions.map((s) => solById[s].name).join(', ') }) : '');
      el.style.setProperty('--accent', l.shared ? ACCENT_SHARED : solById[l.solutions[0]].accent);
    }
    el.addEventListener('click', () => go(n.kind === 'root' ? (state.map ? '/' : '/map') : state.map && n.kind === 'solution' ? '/map/' + n.sol.id : pathFor(n)));
    if (n.sol) el.style.setProperty('--accent', n.sol.accent);
    n.el = el;
    place(n, n.x, n.y);
    world.appendChild(el);
  });

  function place(n, x, y) { n.px = x; n.py = y; n.el.style.setProperty('--x', x + 'px'); n.el.style.setProperty('--y', y + 'px'); }

  const ctxSol = (n) => (state.sol && (n.kind !== 'leaf' || n.leaf.solutions.includes(state.sol.id)) ? state.sol : n.kind === 'leaf' ? solById[n.leaf.solutions[0]] : n.sol);
  function pathFor(n, sol) {
    if (n.kind === 'root') return '/';
    if (n.kind === 'solution') return '/' + n.sol.id;
    if (n.kind === 'phase') return '/' + n.id;
    if (n.kind === 'station') return '/' + n.sol.id + '/apps';
    if (n.kind === 'app') return '/' + n.sol.id + '/app-' + n.app.id;
    return '/' + (sol || ctxSol(n)).id + '/' + n.leaf.id;
  }

  /* ---------- routing ---------- */
  function parseHash() {
    const mm = /^#\/map(?:\/([a-z0-9-]+))?/.exec(location.hash);
    if (mm) return { sol: null, node: root, map: true, edge: mm[1] || null };
    const m = /^#\/([a-z0-9]+)?(?:\/([a-z0-9-]+(?:\/[a-z0-9-]+)?))?/.exec(location.hash) || [];
    const sol = solById[m[1]];
    if (!sol) return { sol: null, node: root };
    let seg = m[2] || '';
    if (seg.includes('/')) seg = seg.split('/').pop();
    let node = sol.node;
    if (/^p-/.test(seg)) node = phaseNodes[sol.id][seg.slice(2)] || node;
    else if (seg === 'apps' && stationNodes[sol.id]) node = stationNodes[sol.id];
    else if (/^app-/.test(seg) && appNodes[`${sol.id}/${seg.slice(4)}`]) node = appNodes[`${sol.id}/${seg.slice(4)}`];
    else if (leafNodes[seg] && leafNodes[seg].leaf.solutions.includes(sol.id)) node = leafNodes[seg];
    return { sol, node };
  }
  const go = (path) => { if (location.hash === '#' + path) render(); else location.hash = path; };
  let state = { sol: null, node: root };
  const parentOf = (n, sol) => (n.kind === 'leaf' ? phaseNodes[sol.id][n.leaf.phase] : n.kind === 'phase' || n.kind === 'station' ? sol.node : n.kind === 'app' ? n.station : n.kind === 'solution' ? root : null);


  /* ---------- solar system: Atlassian is the sun, solutions are planets, Assets is a moon of Jira Service Management ----------
     On the start screen the planets share one angular speed (rigid rotation), so their distances never change; the moon
     circles its planet. The layout was checked numerically so no two nodes overlap at any angle. */
  // planet size ~ sqrt(adoption weight); distance from the sun grows with the square root of years since the oldest launch (2002)
  const ROOT_S = 1.5;
  const ORB = { f: 1.52, angle: {}, moon: [237, 218], base: 390, k: 95, spin: 0.042, slow: 0.35, idleMs: 1200, travel: 1100 };
  // The orbit shape adapts to the page: wide pages get flatter, wider ellipses, tall pages near-circular ones, so the system fills the space.
  // Each preset (viewport aspect w/h) was found by numeric search: no two bodies ever overlap (gap >= 45 px) at any rotation angle.
  const PRESETS = [
    { aspect: 3.25, f: 3.4, angle: { jira: 258.4, confluence: 148.9, jsm: 224.5, rovo: 120, guard: 142.8, statuspage: 254.5, jpd: 274.9, loom: 113.1, trello: 178.5, align: 158.4 }, moon: [383, 218] },
    { aspect: 2.0, f: 2.09, angle: { jira: 289, confluence: 247.4, jsm: 172.5, rovo: 112, guard: 218, statuspage: 202.5, jpd: 93, loom: 234.2, trello: 101, align: 338.7 }, moon: [310, 216] },
    { aspect: 1.44, f: 1.44, angle: { jira: 123.2, confluence: 343.4, jsm: 220.4, rovo: 28, guard: 325.5, statuspage: 250.4, jpd: 277.2, loom: 186.8, trello: 289.2, align: 247.9 }, moon: [351, 215] },
    { aspect: 0.7, f: 1.13, angle: { jira: 188.3, confluence: 25.5, jsm: 220.5, rovo: 322, guard: 269.3, statuspage: 250.5, jpd: 44.7, loom: 23.3, trello: 336.3, align: 55.9 }, moon: [264, 215] },
  ];
  // distance follows launch order (sqrt of years since 2002), but neighbouring orbits are kept at least LANE px apart so the rings stay readable
  const LANE = 46, RHO = {};
  SOLS.filter((x) => !x.dependsOn).sort((x, y) => x.launched - y.launched).forEach((x, i, all) => {
    RHO[x.id] = Math.max(ORB.base + ORB.k * Math.sqrt(Math.max(0, x.launched - 2002)), i ? RHO[all[i - 1].id] + LANE : 0);
  });
  const rhoOf = (sol) => RHO[sol.id];
  const orb = { theta: 0, phi: 0.8, k: parseHash().sol ? 1 : 0, kt: 0, omega: 0, focus: null, last: 0, raf: 0, act: performance.now() };
  orb.kt = orb.k;
  const smooth = (t) => t * t * (3 - 2 * t);
  const wrapPi = (a) => ((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function orbitXY(sol, th) {
    if (sol.dependsOn) { const p = orbitXY(solById[sol.dependsOn], th); return [p[0] + ORB.moon[0] * Math.cos(orb.phi), p[1] + ORB.moon[1] * Math.sin(orb.phi)]; }
    const r = rhoOf(sol), t = th + rad(ORB.angle[sol.id] || 0);
    return [ORB.f * r * Math.cos(t), r * Math.sin(t)];
  }
  function placeSolutions() {
    const e = smooth(orb.k), th = wrapPi(orb.theta) * (1 - e);
    SOLS.forEach((sol) => {
      const [ox, oy] = orbitXY(sol, th);
      place(sol.node, ox + (sol.x - ox) * e, oy + (sol.y - oy) * e);
    });
  }
  // outline of everything the orbits can reach (for the start-screen camera)
  let ORBIT_EXT = { x: 1, y: 1 };
  const computeExt = () => {
    let x = 0, y = 0;
    const keep = orb.phi;
    for (let a = 0; a < 360; a += 6) for (let b = 0; b < 360; b += 10) {
      orb.phi = rad(b);
      SOLS.forEach((sol) => { const [px, py] = orbitXY(sol, rad(a)); x = Math.max(x, Math.abs(px) + diaOf(sol) * ROOT_S / 2); y = Math.max(y, Math.abs(py) + diaOf(sol) * ROOT_S / 2 + 34); });   // +34: the name under the planet
    }
    orb.phi = keep;
    ORBIT_EXT = { x: x + 10, y: y + 10 };
  };
  let presetAt = null;
  function adaptOrbit(v) {
    const a = v.w / v.h;
    const p = PRESETS.reduce((b, c) => (Math.abs(Math.log(c.aspect / a)) < Math.abs(Math.log(b.aspect / a)) ? c : b));
    if (p === presetAt) return;
    presetAt = p; ORB.f = p.f; ORB.moon = p.moon;
    Object.assign(ORB.angle, p.angle);
    computeExt();
  }
  // hovering a planet highlights its own orbit, so the many faint rings stay legible
  const hotRing = (sol, on) => { if (sol.ringEl) sol.ringEl.classList.toggle('is-hot', on); };
  SOLS.forEach((sol) => { sol.node.el.addEventListener('pointerenter', () => hotRing(sol, true)); sol.node.el.addEventListener('pointerleave', () => hotRing(sol, false)); });
  function drawStartLinks() {
    const ring = (sol, node) => {
      const el = document.createElementNS(NS, 'ellipse');
      el.setAttribute('class', 'orbit-ring');
      links.appendChild(el);
      linkRecs.push({ ring: el, node, sol });
      sol.ringEl = el;
    };
    SOLS.filter((s) => !s.dependsOn).forEach((s) => ring(s, null));
    SOLS.filter((s) => s.dependsOn).forEach((s) => ring(s, solById[s.dependsOn].node));
    updateLinks();
  }
  function updateLinks() {
    linkRecs.forEach((r) => {
      if (r.ring) {   // the orbit lines only change when the layout does: skip identical writes so a frame does not repaint them
        const dep = r.sol.dependsOn, ry = dep ? ORB.moon[1] : rhoOf(r.sol);
        const v = [r.node ? r.node.px : 0, r.node ? r.node.py : 0, dep ? ORB.moon[0] : ORB.f * ry, ry].map((x) => Math.round(x * 10) / 10);
        if (!r.v) r.v = [];
        ['cx', 'cy', 'rx', 'ry'].forEach((k, i) => { if (r.v[i] !== v[i]) { r.ring.setAttribute(k, v[i]); r.v[i] = v[i]; } });
      } else if (r.t) {   // a caption sitting on the visible part of a link (between the planet's edge and the target's edge)
        const dir = Math.sign(r.b.px - r.a.px) || 1;
        const x1 = r.a.px + dir * (diaOf(r.a.sol) * (state.node === r.a ? 1.4 : 1)) / 2, x2 = r.b.px - dir * r.b.el.offsetWidth / 2;
        r.t.setAttribute('x', (x1 + x2) / 2); r.t.setAttribute('y', (r.a.py + r.b.py) / 2);
        if (r.b.kind === 'station') r.t.style.opacity = r.b.e >= 1 ? 1 : 0;   // only once the satellite has docked
      } else r.p.setAttribute('d', linkD(r.a, r.b));
    });
  }
  function linkLabel(a, b, text) {
    const t = document.createElementNS(NS, 'text');
    t.setAttribute('class', 'link-label'); t.textContent = text;
    if (b.kind !== 'station' && b.stag != null) t.style.animation = 'link-in .5s var(--ease) ' + (b.stag + 450) + 'ms both';
    links.appendChild(t); linkRecs.push({ t, a, b });
    return t;
  }
  // called by render(): retarget the planets (start screen <-> inside a solution); returns the travel time still to wait
  function orbitTarget(sol, map) {
    if (sol) orb.focus = sol.node; else if (map) orb.focus = null;
    SOLS.forEach((s) => s.node.el.classList.toggle('orb-focus', s.node === orb.focus));
    const kt = sol || map ? 1 : 0;
    if (kt !== orb.kt) { orb.kt = kt; orb.theta = wrapPi(orb.theta); orb.omega = 0; }
    document.body.classList.toggle('orb-moving', orb.k !== orb.kt);
    wake();
    return orb.k !== orb.kt ? ORB.travel : 0;
  }
  function tick(now) {
    orb.raf = 0;
    const dt = Math.min(0.05, (now - orb.last) / 1000 || 0.016); orb.last = now;
    let busy = false;
    if (orb.k !== orb.kt) {
      const step = dt / (ORB.travel / 1000);
      orb.k = orb.kt > orb.k ? Math.min(orb.kt, orb.k + step) : Math.max(orb.kt, orb.k - step);
      if (orb.k === orb.kt) { document.body.classList.remove('orb-moving'); if (orb.k === 1) orb.theta = 0; }
      busy = true;
    }
    // the planets always orbit on the start screen; while the pointer is moving they slow down a little
    const idle = !state.sol && orb.k === 0 && orb.kt === 0 && !reduceMotion && !document.hidden;
    const calm = now - orb.act > ORB.idleMs;
    orb.omega += ((idle ? ORB.spin * (calm ? 1 : ORB.slow) : 0) - orb.omega) * Math.min(1, dt * 1.5);
    if (!idle && Math.abs(orb.omega) < 2e-4) orb.omega = 0;
    if (orb.omega) { orb.theta += orb.omega * dt; orb.phi += 3 * orb.omega * dt; busy = true; }
    placeSolutions(); updateLinks();
    if (busy || idle) orb.raf = requestAnimationFrame(tick);
  }
  function wake() { if (!orb.raf) orb.raf = requestAnimationFrame(tick); }
  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, () => { orb.act = performance.now(); }, { passive: true }));
  document.addEventListener('visibilitychange', () => { if (!document.hidden && !state.sol) { orb.last = performance.now(); wake(); } });

  /* ---------- the Apps station orbits its solution ----------
     Seen slightly from above: on the near half of the ellipse the station is larger and floats in front of the planet, on the far half
     it is smaller and passes behind it. Selecting the solution or the satellite docks it beside the solution, where its apps appear. */
  const SO = { w: 0.5, tilt: -0.2, flat: 0.34, smin: 0.7, smax: 1.04, dock: 0.9 };
  const SAT_BASE = { jira: 1.19, confluence: 5.24, jsm: 5.65 };   // starting angle of each satellite on its orbit
  Object.values(stationNodes).forEach((st) => { st.base = SAT_BASE[st.sol.id] || 0; });
  const orbitRadii = (sol) => { const R = diaOf(sol) * 0.7 + 84; return [R, R * SO.flat]; };
  const stOrb = { raf: 0, last: 0, st: null, slow: 1, tau: 0, hold: 0 };
  const mix = (a, b, t) => a + (b - a) * t;
  function stationFrame(st) {
    const cx = st.sol.x, cy = st.sol.y, R = orbitRadii(st.sol)[0], r = R * SO.flat;
    const th = st.base + stOrb.tau, c = Math.cos(SO.tilt), sn = Math.sin(SO.tilt);
    const ox = R * Math.cos(th), oy = r * Math.sin(th);
    const z = Math.sin(th);                          // +1: nearest to the viewer (in front of the planet), -1: farthest (behind it)
    const e = smooth(st.e);
    place(st, mix(cx + ox * c - oy * sn, st.x, e), mix(cy + ox * sn + oy * c, st.y, e));
    st.el.style.setProperty('--s', mix(mix(SO.smin, SO.smax, (z + 1) / 2), 1, e).toFixed(3));
    st.el.style.zIndex = e > 0.5 || z > 0 ? 2 : 0;
  }
  function stationTick(now) {
    stOrb.raf = 0;
    const st = stOrb.st;
    if (!st) return;
    const dt = Math.min(0.05, (now - stOrb.last) / 1000 || 0.016); stOrb.last = now;
    let busy = false;
    if (stOrb.hold > 0) { stOrb.hold -= dt; busy = true; }
    else if (st.e !== st.et) { const step = dt / SO.dock; st.e = st.et > st.e ? Math.min(st.et, st.e + step) : Math.max(st.et, st.e - step); busy = true; }
    if (!reduceMotion && !document.hidden && st.e < 1) {
      stOrb.slow += ((st.el.matches(':hover') ? 0 : 1) - stOrb.slow) * Math.min(1, dt * 5);   // hold still under the pointer
      stOrb.tau += SO.w * stOrb.slow * dt; busy = true;
    }
    stationFrame(st); updateLinks();
    if (busy) stOrb.raf = requestAnimationFrame(stationTick);
  }
  function stationSync(sol, activeStation, wait = 0) {
    Object.values(stationNodes).forEach((n) => { if (n.sol !== sol) { n.e = 0; n.et = 0; } });
    const st = sol ? stationNodes[sol.id] || null : null;
    stOrb.st = st;
    stOrb.hold = wait / 1000;   // docking starts once the planet has arrived
    if (!st) return;
    st.et = activeStation ? 1 : 0;
    if (reduceMotion) st.e = st.et;
    stationFrame(st);
    if (!stOrb.raf) { stOrb.last = performance.now(); stOrb.raf = requestAnimationFrame(stationTick); }
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && stOrb.st && !stOrb.raf) { stOrb.last = performance.now(); stOrb.raf = requestAnimationFrame(stationTick); } });

  /* ---------- render ---------- */
  function drawLink(a, b, cls, accent) {
    const path = drawLinkRaw(a, b, cls, accent);
    if (b.stag != null) {   // line is drawn after its child has appeared
      const d = (b.stag + 450) + 'ms';
      if (/link-shared/.test(cls)) { path.style.animation = 'link-in .5s var(--ease) ' + d + ' both'; }
      else { path.setAttribute('pathLength', 1); path.style.strokeDasharray = 1; path.style.animation = 'link-draw .6s var(--ease) ' + d + ' both'; }
    }
    return path;
  }
  const linkRecs = [];
  // Links into a practice node attach to its facing edge (and leave a phase/practice from its facing edge), so a curve
  // never runs underneath neighbouring nodes. Circular nodes (root, solutions) keep centre-to-centre links.
  const linkD = (a, b) => {
    if (b.kind === 'app') return `M${a.px},${a.py} L${b.px},${b.py}`;                       // radial dock line
    if (b.kind === 'phase' && a.kind === 'phase') return `M${a.px},${a.py + a.el.offsetHeight / 2} L${b.px},${b.py - b.el.offsetHeight / 2}`;   // phases chain top-down
    let sx = a.px, ex = b.px;
    if (b.kind === 'leaf' || b.kind === 'phase' || b.kind === 'station') {
      const dir = Math.sign(b.px - a.px) || 1;
      if (a.kind === 'phase' || a.kind === 'leaf') sx += dir * (a.el.offsetWidth / 2);
      ex -= dir * (b.el.offsetWidth / 2);
    }
    const dx = ex - sx;
    if (b.kind === 'leaf' && Math.abs(dx) > 200) {
      // run level out of the parent and only drop/rise in the gap just before the practice, so the curve stays clear of other phase nodes
      const sg = Math.sign(dx), g = 70;
      return `M${sx},${a.py} C${ex - sg * g * 1.6},${a.py} ${ex - sg * g * 0.6},${b.py} ${ex},${b.py}`;
    }
    return `M${sx},${a.py} C${sx + dx * 0.5},${a.py} ${ex - dx * 0.5},${b.py} ${ex},${b.py}`;
  };
  function drawLinkRaw(a, b, cls, accent) {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', linkD(a, b));
    p.setAttribute('class', 'link ' + cls);
    if (accent) p.style.setProperty('--accent', accent);
    links.appendChild(p);
    linkRecs.push({ p, a, b });
    return p;
  }


  /* ---------- integration map: an application landscape (C4 system-context style) ----------
     Solutions are boxes, the Jira family is one boundary, and every documented integration is a labelled connector.
     Guard and Rovo work across the products, so they sit in a platform band and appear as small badges on what they cover. */
  const INTEG = window.BP_DATA.integrations || { edges: [], platform: [] };
  const EDGES = INTEG.edges.filter((e) => solById[e.a] && solById[e.b]);
  const edgeKey = (e) => e.a + '-' + e.b;
  const edgeByKey = Object.fromEntries(EDGES.map((e) => [edgeKey(e), e]));
  const PLATFORM = ['guard', 'rovo'];
  const isPlat = (e) => PLATFORM.includes(e.a) || PLATFORM.includes(e.b);
  const MAP_H = 76;
  const MAP_DIM = { guard: [440, MAP_H], rovo: [440, MAP_H], assets: [230, 64] };
  const mapDim = (id) => MAP_DIM[id] || [290, MAP_H];
  const MAP_POS = {
    jpd: [-560, -250], jira: [-560, -90], jsm: [-560, 95], assets: [-560, 215],
    confluence: [200, -270], loom: [200, -135], align: [200, 0], trello: [200, 135], statuspage: [200, 270],
    guard: [-435, 470], rovo: [65, 470],
  };
  const MAP_BOXES = [
    { id: 'jira-family', label: t('Jira product family'), x0: -780, y0: -345, x1: -360, y1: 300 },
    { id: 'others', label: t('Other solutions'), x0: 10, y0: -362, x1: 390, y1: 352 },
    { id: 'platform', label: t('Platform services · across the products'), x0: -780, y0: 385, x1: 390, y1: 535, platform: true },
  ];
  const MAP_BOX = { x0: -780, y0: -362, x1: 390, y1: 535 };
  const mapEdges = [], placedLabels = [];
  const rightOf = (id) => [MAP_POS[id][0] + mapDim(id)[0] / 2, MAP_POS[id][1]];
  const leftOf = (id) => [MAP_POS[id][0] - mapDim(id)[0] / 2, MAP_POS[id][1]];
  const topOf = (id) => [MAP_POS[id][0], MAP_POS[id][1] - mapDim(id)[1] / 2];
  const botOf = (id) => [MAP_POS[id][0], MAP_POS[id][1] + mapDim(id)[1] / 2];
  const cubic = (p0, c0, c1, p1, t) => [0, 1].map((k) => (1 - t) ** 3 * p0[k] + 3 * (1 - t) ** 2 * t * c0[k] + 3 * (1 - t) * t * t * c1[k] + t ** 3 * p1[k]);
  // route of one connector; returns the SVG path and a function giving a point on it
  function routeFor(e) {
    let a = e.a, b = e.b;
    if (MAP_POS[a][1] > MAP_POS[b][1] || (MAP_POS[a][1] === MAP_POS[b][1] && MAP_POS[a][0] > MAP_POS[b][0])) [a, b] = [b, a];
    const pair = [a, b].sort().join();
    if (pair === 'assets,jira') {   // around the left side, inside the Jira boundary
      const p0 = leftOf('jira'), p1 = leftOf('assets'), c = -23;
      return { d: `M${p0[0]},${p0[1]} C${p0[0] + c * 2.6},${p0[1]} ${p1[0] + c * 2.6},${p1[1]} ${p1[0]},${p1[1]}`, at: (t) => cubic(p0, [p0[0] + c * 2.6, p0[1]], [p1[0] + c * 2.6, p1[1]], p1, t) };
    }
    if (Math.abs(MAP_POS[a][0] - MAP_POS[b][0]) < 5) {   // stacked: a straight vertical connector
      const p0 = botOf(a), p1 = topOf(b);
      return { d: `M${p0[0]},${p0[1]} L${p1[0]},${p1[1]}`, at: (t) => [p0[0], p0[1] + (p1[1] - p0[1]) * t] };
    }
    const [l, r] = MAP_POS[a][0] < MAP_POS[b][0] ? [a, b] : [b, a];
    const p0 = rightOf(l), p1 = leftOf(r), mx = (p0[0] + p1[0]) / 2, c0 = [mx, p0[1]], c1 = [mx, p1[1]];
    return { d: `M${p0[0]},${p0[1]} C${c0[0]},${c0[1]} ${c1[0]},${c1[1]} ${p1[0]},${p1[1]}`, at: (t) => cubic(p0, c0, c1, p1, t) };
  }
  function drawMapLinks(lead) {
    mapEdges.length = 0; placedLabels.length = 0;
    const g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'map-links'); g.style.animation = 'link-in .6s var(--ease) ' + lead + 'ms both'; links.appendChild(g);
    MAP_BOXES.forEach((bx) => {
      const r = document.createElementNS(NS, 'rect');
      [['x', bx.x0], ['y', bx.y0], ['width', bx.x1 - bx.x0], ['height', bx.y1 - bx.y0], ['rx', 26]].forEach(([k, v]) => r.setAttribute(k, v));
      r.setAttribute('class', 'map-box' + (bx.platform ? ' is-platform' : ''));
      const t = document.createElementNS(NS, 'text'); t.setAttribute('class', 'map-box-label'); t.setAttribute('x', bx.x0 + 20); t.setAttribute('y', bx.y0 + 26); t.textContent = bx.label;
      g.append(r, t);
    });
    const drawn = EDGES.filter((e) => !isPlat(e));
    const labelLayer = document.createElementNS(NS, 'g');   // all captions sit above all lines, so a line never runs over a label
    drawn.forEach((e) => {
      const rt = routeFor(e);
      const grp = document.createElementNS(NS, 'g');
      grp.setAttribute('class', 'int-edge' + ([e.a, e.b].sort().join() === 'assets,jira' ? ' int-quiet' : '') + (state.edge === edgeKey(e) ? ' is-active' : ''));
      grp.setAttribute('tabindex', '0'); grp.setAttribute('role', 'link'); grp.setAttribute('aria-label', t('{a} and {b}: {label}', { a: solById[e.a].name, b: solById[e.b].name, label: e.label }));
      const vis = document.createElementNS(NS, 'path'); vis.setAttribute('d', rt.d); vis.setAttribute('class', 'int-line');
      const hit = document.createElementNS(NS, 'path'); hit.setAttribute('d', rt.d); hit.setAttribute('class', 'int-hit');
      // the label sits where no other label is
      const w = e.label.length * (CJK ? 13 : 7.4) + 14;
      let pos = rt.at(0.5);
      for (const t of [0.5, 0.42, 0.58, 0.36, 0.64, 0.3, 0.7, 0.24, 0.76]) {
        const q = rt.at(t);
        if (!placedLabels.some((o) => Math.abs(o.x - q[0]) < (o.w + w) / 2 + 4 && Math.abs(o.y - q[1]) < 22)) { pos = q; break; }
      }
      placedLabels.push({ x: pos[0], y: pos[1], w });
      const tx = document.createElementNS(NS, 'text'); tx.setAttribute('class', 'int-label'); tx.setAttribute('x', pos[0]); tx.setAttribute('y', pos[1]); tx.textContent = e.label;
      const tip = document.createElementNS(NS, 'title'); tip.textContent = e.label;
      const lab = document.createElementNS(NS, 'g'); lab.setAttribute('class', grp.getAttribute('class') + ' int-cap'); lab.append(tx);
      grp.append(tip, vis, hit);
      [grp, lab].forEach((el) => {
        el.addEventListener('click', () => go('/map/' + edgeKey(e)));
        el.addEventListener('pointerenter', () => mapFocus(null, e));
        el.addEventListener('pointerleave', () => mapFocus(null, null));
      });
      grp.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); go('/map/' + edgeKey(e)); } });
      g.appendChild(grp); labelLayer.appendChild(lab); mapEdges.push({ el: grp, lab, e });
    });
    g.appendChild(labelLayer);
    // badges: what Guard and Rovo cover
    SOLS.forEach((x) => {
      x.node.el.querySelectorAll('.chip').forEach((c) => c.remove());
      PLATFORM.forEach((pid, k) => {
        const e = EDGES.find((q) => (q.a === pid && q.b === x.id) || (q.b === pid && q.a === x.id));
        if (!e || x.id === pid) return;
        const c = document.createElement('span'); c.className = 'chip chip-' + pid; c.style.right = 14 + k * 30 + 'px';
        c.title = `${solById[pid].name}: ${e.label}`; c.innerHTML = `<img src="${esc(solById[pid].logo)}" alt="" width="18" height="18">`;
        x.node.el.appendChild(c);
      });
    });
    mapFocus(null, null);
  }
  // hovering or selecting a solution lights up what it works with and quiets the rest
  function mapFocus(hid, hedge) {
    if (!state.map) return;
    const sel = state.edge && solById[state.edge] ? state.edge : null, selEdge = state.edge && edgeByKey[state.edge] ? edgeByKey[state.edge] : null;
    const id = hid || (hedge ? null : sel), edge = hedge || (hid ? null : selEdge);
    mapEdges.forEach(({ el, lab, e }) => {
      const hot = edge ? e === edge : id ? e.a === id || e.b === id : false;
      [el, lab].forEach((x) => { x.classList.toggle('is-hot', hot); x.classList.toggle('is-faint', !!(id || edge) && !hot); });
    });
    const partner = (x) => (edge ? x === edge.a || x === edge.b : x === id || EDGES.some((e) => (e.a === id && e.b === x) || (e.b === id && e.a === x)));
    SOLS.forEach((x) => {
      x.node.el.classList.toggle('map-faint', !!(id || edge) && !partner(x.id));
      x.node.el.classList.toggle('map-sel', !!id && x.id === id);
    });
  }
  SOLS.forEach((x) => { x.node.el.addEventListener('pointerenter', () => mapFocus(x.id, null)); x.node.el.addEventListener('pointerleave', () => mapFocus(null, null)); });

  function renderMapPanel() {
    panel.hidden = false; document.body.classList.add('has-panel'); panel.style.setProperty('--accent', '#6f8fa8');
    const pair = (e, px = 22) => `<span class="pair"><img src="${esc(solById[e.a].logo)}" alt="" width="${px}" height="${px}"><img src="${esc(solById[e.b].logo)}" alt="" width="${px}" height="${px}"></span>`;
    const e = state.edge && edgeByKey[state.edge], ms = !e && state.edge && solById[state.edge];
    const row = (x, self) => { const o = x.a === self ? x.b : x.a; return `<li><a href="#/map/${edgeKey(x)}"><span class="pair"><img src="${esc(solById[o].logo)}" alt="" width="26" height="26"></span><span class="int-li"><span class="int-li-name">${esc(solById[o].name)}</span><span class="int-li-meta">${esc(x.label)}</span></span></a></li>`; };
    let html;
    if (e) {
      html = `<p class="eyebrow">${esc(t('Integration'))}</p><h2 class="with-logo int-head">${pair(e, 34)}<span>${esc(solById[e.a].name)} ↔ ${esc(solById[e.b].name)}</span></h2>` +
        `<p class="tagline">${esc(e.label)}</p><div class="prose lead"><p>${esc(e.summary)}</p></div>` +
        `<ul class="int-open"><li><a href="#/map/${e.a}">${esc(t('{name}: everything it works with →', { name: solById[e.a].name }))}</a></li><li><a href="#/map/${e.b}">${esc(t('{name}: everything it works with →', { name: solById[e.b].name }))}</a></li></ul>` +
        refList(e.refs, 'Sources');
    } else if (ms) {
      const mine = EDGES.filter((x) => x.a === ms.id || x.b === ms.id);
      const direct = mine.filter((x) => !isPlat(x)), plat = mine.filter(isPlat);
      html = `<p class="eyebrow">${esc(t('Works together with'))}</p><h2 class="with-logo"><img src="${esc(ms.logo)}" alt="" width="36" height="36">${esc(ms.name)}</h2>` +
        (ms.tagline ? `<p class="tagline">${esc(ms.tagline)}</p>` : '') +
        (PLATFORM.includes(ms.id)
          ? `<div class="prose lead"><p>${esc(t('{name} works across the Atlassian products rather than through one connection. The solutions it covers:', { name: ms.name }))}</p></div>`
          : '') +
        (direct.length ? `<h3 class="section-label">${esc(t('Native integrations'))} <b class="count">${direct.length}</b></h3><ul class="int-list">${direct.map((x) => row(x, ms.id)).join('')}</ul>` : '') +
        (plat.length ? `<h3 class="section-label">${esc(t(PLATFORM.includes(ms.id) ? 'Covers' : 'Platform services'))} <b class="count">${plat.length}</b></h3><ul class="int-list">${plat.map((x) => row(x, ms.id)).join('')}</ul>` : '') +
        (!mine.length ? `<p class="dep-note">${esc(t('No documented integration with the other solutions in this map.'))}</p>` : '') +
        `<ul class="int-open"><li><a href="#/${ms.id}">${esc(t('Open {name} best practices →', { name: ms.name }))}</a></li></ul>`;
    } else {
      const plat = (INTEG.platform || []).map((q) => `<li class="plat"><span class="plat-label">${esc(q.label)}</span><span class="plat-logos">${q.applies.filter((i) => solById[i]).map((i) => `<img src="${esc(solById[i].logo)}" alt="${esc(solById[i].name)}" title="${esc(solById[i].name)}" width="20" height="20">`).join('')}</span><span class="plat-text">${esc(q.summary)}</span>${refList(q.refs, 'Sources')}</li>`).join('');
      html = `<p class="eyebrow">Atlassian</p><h2>${esc(t('What works together'))}</h2>` +
        `<div class="prose lead"><p>${esc(t('An application landscape of the native Atlassian solutions. A labelled line is a documented integration between two solutions. The platform band shows Guard and Rovo, which work across the products; the small badges on a box show what covers it.'))}</p><p>${esc(t('Select a solution to see everything it works with, or select a line for what the integration does and where Atlassian documents it.'))}</p></div>` +
        (plat ? `<h3 class="section-label">${esc(t('Across the platform'))}</h3><ul class="plat-list">${plat}</ul>` : '');
    }
    panelScroll.innerHTML = html + `<p class="panel-contact">${contactHtml}</p>`;
    measurePanel(); sizePanel();
    panelNav.innerHTML = `<a class="btn ghost" href="#/"><span>${esc(t('← Start'))}</span></a>` + (e || ms ? `<a class="btn primary" href="#/map"><span>${esc(t('Whole map →'))}</span></a>` : '');
  }

  function render() {
    state = parseHash();
    const { sol, node } = state;
    document.body.dataset.level = state.map ? 'map' : node.kind;
    $('#mapCta').setAttribute('href', '#/map' + (sol ? '/' + sol.id : ''));   // the map opens with the solution you are in already selected
    const trail = new Set();
    if (sol) for (let n = node; n; n = parentOf(n, sol)) trail.add(n);
    const activeStation = !sol ? null : node.kind === 'station' ? node : node.kind === 'app' ? node.station : node.kind === 'solution' ? stationNodes[sol.id] || null : null;   // the planet shows its apps just like its satellite does
    const activePhase = !sol ? null : node.kind === 'phase' ? node : node.kind === 'leaf' ? phaseNodes[sol.id][node.leaf.phase] : null;

    SOLS.forEach((x) => { [x.x, x.y] = (state.map ? MAP_POS : SOL_POS)[x.id] || [0, 0]; x.node.x = x.x; x.node.y = x.y; });   // the same planets, laid out as a mind map
    const lead = orbitTarget(sol, state.map);   // children wait for a planet that is still travelling to its place
    const stagN = { phase: 0, leaf: 0, app: 0 };
    const dockWait = activeStation && activeStation.e < 1 ? 750 : 0;   // apps appear once the station has docked
    nodes.forEach((n) => {
      const el = n.el;
      el.className = el.className.replace(/\bis-(active|dim|hidden|trail)\b/g, '').replace(/\s+/g, ' ').trim();
      let cls = '', visible = true;
      if (n.kind === 'phase') {
        visible = !!sol && n.sol === sol;
        if (!visible) cls = 'is-hidden'; else if (n === node) cls = 'is-active'; else if (trail.has(n)) cls = 'is-trail'; else if (node.kind !== 'solution') cls = 'is-dim';
        if (visible) place(n, n.x, n.y); else place(n, n.sol.x, n.sol.y);
      } else if (n.kind === 'station') {
        visible = !!sol && n.sol === sol;   // the satellite only exists inside its solution (hidden on the start screen)
        if (!visible) cls = 'is-hidden'; else if (n === node) cls = 'is-active'; else if (n === activeStation) cls = 'is-trail'; else if (node.kind !== 'solution') cls = 'is-dim';
        if (!visible) place(n, n.sol.x, n.sol.y);   // visible: positioned by the orbit animation
      } else if (n.kind === 'app') {
        visible = !!activeStation && n.station === activeStation;
        if (!visible) { cls = 'is-hidden'; place(n, n.station.x, n.station.y); }
        else { const c = appPos(n.station, n.station.apps.indexOf(n)); place(n, c.x, c.y); if (n === node) cls = 'is-active'; else if (node.kind === 'app') cls = 'is-dim'; }
      } else if (n.kind === 'leaf') {
        visible = !!activePhase && n.leaf.phase === activePhase.phase.key && n.leaf.solutions.includes(sol.id);
        if (!visible) {
          cls = 'is-hidden';
          const anchor = sol && n.leaf.solutions.includes(sol.id) ? phaseNodes[sol.id][n.leaf.phase] : null;
          if (anchor) place(n, anchor.x, anchor.y);
        } else {
          const c = colPos(activePhase, n.leaf);
          place(n, c.x, c.y);
          el.style.setProperty('--accent', sol.accent);   // same colour group as the parent chain
          n.el.classList.toggle('is-compact', activePhase.leaves.length > 9);
          if (n === node) cls = 'is-active'; else if (node.kind === 'leaf') cls = 'is-dim';
        }
      } else if (n.kind === 'solution') {
        if (sol && n.sol === sol) cls = node.kind === 'solution' ? 'is-active' : 'is-trail';
        else if (sol) cls = 'is-dim';
      } else if (sol || state.map) cls = 'is-hidden'; // the Atlassian node only belongs on the start screen
      if (cls) el.classList.add(cls);
      const hidden = cls === 'is-hidden';
      if (n.kind === 'phase' || n.kind === 'leaf' || n.kind === 'station' || n.kind === 'app') {   // children appear one by one
        const sk = n.kind === 'station' ? 'phase' : n.kind;
        n.stag = !hidden && n.wasHidden !== false ? lead + (n.kind === 'app' ? dockWait : 0) + 110 * (stagN[sk]++) : null;
        n.wasHidden = hidden;
        el.style.transitionDelay = n.stag != null ? n.stag + 'ms' : '';
      }
      el.tabIndex = hidden ? -1 : 0;
      el.setAttribute('aria-hidden', hidden);
      if (n === node) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
    });

    adaptOrbit(viewport());
    placeSolutions();
    // links are redrawn for what is currently visible
    links.innerHTML = ''; linkRecs.length = 0;
    if (state.map) drawMapLinks(lead); else if (!sol) drawStartLinks();
    if (sol) {
      const pns = Object.values(phaseNodes[sol.id]), activeIdx = pns.indexOf(activePhase);
      const st = stationNodes[sol.id];
      if (st && activeStation) {
        drawLink(sol.node, st, 'link-phase is-active', sol.accent);
        linkLabel(sol.node, st, t('Apps'));
        st.apps.forEach((an) => drawLink(st, an, 'link-app' + (an === node ? ' is-active' : ''), sol.accent));
      }
      pns.forEach((pn, i) => {
        drawLink(pn.prev, pn, 'link-phase' + (i <= activeIdx ? ' is-active' : ''), sol.accent);
        if (pn.prev === sol.node) linkLabel(sol.node, pn, t('Implementation'));
        if (pn === activePhase) pn.leaves.forEach((l, i) => drawLink(pn.leaves.length > 9 && i >= Math.ceil(pn.leaves.length / 2) ? leafNodes[pn.leaves[i - Math.ceil(pn.leaves.length / 2)].id] : pn, leafNodes[l.id], 'link-leaf' + (l.shared ? ' link-shared' : '') + (leafNodes[l.id] === node ? ' is-active' : ''), sol.accent));
      });
    }

    stationSync(sol, activeStation, lead);
    renderCrumbs(sol, node);
    renderPanel(sol, node);
    hint.textContent = t(state.map ? 'Select a solution or a connection' : node.kind === 'root' ? 'Select a solution to begin' : node.kind === 'solution' ? (stationNodes[sol.id] ? 'Select a phase or an app' : 'Select a phase') : node.kind === 'phase' ? 'Select a practice' : node.kind === 'station' ? 'Select an app' : '');
    hint.classList.toggle('show', state.map || node.kind === 'root' || node.kind === 'solution' || node.kind === 'phase' || node.kind === 'station');
    document.title = (state.map ? t('Integrations') + ' · ' : node.kind === 'root' ? '' : title(node) + ' · ') + t('Atlassian Best Practices');
    camera();
    panelScroll.scrollTop = 0;
  }

  const title = (n) => (n.kind === 'solution' ? n.sol.name : n.kind === 'phase' ? n.phase.name : n.kind === 'station' ? t('Apps') : n.kind === 'app' ? n.app.name : n.leaf.title);
  const short = (s, n = 30) => { if (CJK) n = Math.ceil(n * 0.6); return s.length > n ? s.slice(0, n - 1) + '…' : s; };

  function renderCrumbs(sol, node) {
    const parts = [`<a href="#/">${esc(t('Start'))}</a>`];
    if (state.map) {
      const e = state.edge && edgeByKey[state.edge], ms = state.edge && solById[state.edge];
      parts.push(e || ms ? `<a href="#/map">${esc(t('Integration map'))}</a>` : `<span aria-current="page">${esc(t('Integration map'))}</span>`);
      if (e) parts.push(`<span aria-current="page">${esc(solById[e.a].name)} ↔ ${esc(solById[e.b].name)}</span>`);
      else if (ms) parts.push(`<span aria-current="page">${esc(ms.name)}</span>`);
    } else if (sol) {
      const chain = [];
      for (let n = node; n; n = parentOf(n, sol)) if (n.kind !== 'root') chain.unshift(n);
      chain.forEach((n, i) => {
        const label = short(title(n));
        parts.push(i === chain.length - 1 ? `<span aria-current="page">${esc(label)}</span>` : `<a href="#${pathFor(n, sol)}">${esc(label)}</a>`);
      });
    }
    crumbs.innerHTML = parts.join('<i aria-hidden="true">/</i>');
  }

  /* ---------- side panel ---------- */
  const names = (l) => l.solutions.map((s) => solById[s].name).join(' · ');
  const itemLink = (l, sol) =>
    `<li><a href="#/${sol.id}/${l.id}"><span class="num">${l.shared ? '⇄' : l.kind === 'reference' ? 'i' : '•'}</span><span>${esc(l.title)}</span></a></li>`;

  function relatedList(l, sol) {
    if (!l.related.length) return '';
    return `<details class="fold"><summary><span>${esc(t('Related best practices'))}</span><b class="count">${l.related.length}</b></summary><ul class="related">` + l.related.map((id) => {
      const r = leafById[id];
      const s = sol && r.solutions.includes(sol.id) ? sol : solById[r.solutions[0]];
      return `<li><a href="#/${s.id}/${r.id}"><span class="rel-title">${esc(r.title)}</span><span class="rel-meta">${esc(names(r))} · ${esc(PHASES[phaseIdx[r.phase]].name)}</span></a></li>`;
    }).join('') + '</ul></details>';
  }

  const APP_NOTE = {
    jira: t('The Jira cloud apps with the most installs on the Atlassian Marketplace: scripting and workflow tools, time tracking, test management, portfolio structure and reporting.'),
    jsm: t('The most installed Marketplace apps built for Jira Service Management: customer portal extensions, Microsoft 365 integration, status communication, reporting and chat.'),
    confluence: t('The Confluence cloud apps with the most installs on the Atlassian Marketplace: diagramming, tables and charts, PDF export, Markdown and document workflows.'),
  };
  const APPS_FETCHED = window.BP_DATA.appsFetched || UPDATED;
  const appItem = (a, sol) => `<li><a href="#/${sol.id}/app-${a.id}">${a.logo ? `<img src="${esc(a.logo)}" alt="" width="28" height="28">` : '<span class="app-dot"></span>'}<span class="app-li-text"><span class="app-li-name">${esc(a.name)}</span><span class="app-li-meta">${esc(a.vendor)}${a.installs != null ? ' · ' + t('{n} installs', { n: a.installs.toLocaleString('en-US') }) : ''}</span></span></a></li>`;

  function renderPanel(sol, node) {
    if (state.map) { renderMapPanel(); return; }
    if (!sol) { panel.hidden = true; document.body.classList.remove('has-panel'); return; }
    panel.hidden = false;
    document.body.classList.add('has-panel');
    panel.style.setProperty('--accent', sol.accent);
    let html = '';

    if (node.kind === 'solution') {
      const groupsHtml = Object.values(phaseNodes[sol.id]).map((pn) =>
        `<li class="phase-group"><a class="phase-link" href="#/${pn.id}"><span class="num">${pn.phaseIndex + 1}</span><span>${esc(pn.phase.name)}</span></a>` +
        `<ul class="step-list">${pn.leaves.map((l) => itemLink(l, sol)).join('')}</ul></li>`).join('');
      const dep = sol.dependsOn ? `<p class="dep-note">${t('Depends on {name} for its core ITSM use: linking objects to requests, incidents, problems and changes.', { name: `<a href="#/${sol.dependsOn}">${esc(solById[sol.dependsOn].name)}</a>` })}</p>` : '';
      const kids = SOLS.filter((s) => s.dependsOn === sol.id).map((s) => `<a href="#/${s.id}">${esc(s.name)}</a>`);
      const used = kids.length ? `<p class="dep-note">${t('Works together with {names}, which depends on it.', { names: kids.join(', ') })}</p>` : '';
      const lnk = (u, t) => (u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>` : esc(t));
      const facts = `<dl class="facts"><dt>${esc(t('Launched'))}</dt><dd>${lnk(sol.launchSrc, sol.launchedLabel)}</dd><dt>${esc(t('Adoption'))}</dt><dd>${lnk(sol.adoptionSrc, sol.adoption)}</dd></dl>`;
      html = `<p class="eyebrow">${esc(t('Solution'))}</p><h2 class="with-logo"><img src="${esc(sol.logo)}" alt="" width="36" height="36">${esc(sol.name)}</h2>` + (sol.tagline ? `<p class="tagline">${esc(sol.tagline)}</p>` : '') + facts + dep + used +
        `<div class="prose lead">${md(sol.intro)}</div>` +
        `<h3 class="section-label">${esc(t('Implementation phases'))}</h3><ol class="phase-list">${groupsHtml}</ol>` +
        `<p class="legend"><span>⇄</span> ${esc(t('shared with other solutions'))} &nbsp; <span>i</span> ${esc(t('reference'))}</p>` +
        (stationNodes[sol.id] ? `<details class="fold"><summary><span>${esc(t('Apps'))}</span><b class="count">${stationNodes[sol.id].apps.length}</b></summary><p class="dep-note">${t('The most installed Marketplace apps for {name}, connected to the {link}.', { name: esc(sol.name), link: `<a href="#/${sol.id}/apps">${esc(t('Apps satellite'))}</a>` })}</p><ul class="app-list">${stationNodes[sol.id].apps.map((an) => appItem(an.app, sol)).join('')}</ul></details>` : '') +
        refList(sol.refs, 'Product & framework sources') + refList(GENERAL, 'Foundations');
    } else if (node.kind === 'station') {
      const note = APP_NOTE[sol.id] || t('Ranked by total installs on the Atlassian Marketplace (cloud).');
      html = `<p class="eyebrow">${esc(sol.name)} · ${esc(t('Satellite'))}</p><h2>${esc(t('Apps'))}</h2>` +
        `<div class="prose lead"><p>${esc(note)}</p></div>` +
        `<h3 class="section-label">${esc(t('Apps connected to this satellite'))}</h3><ul class="app-list">${node.apps.map((an) => appItem(an.app, sol)).join('')}</ul>` +
        `<p class="app-source">${t('Listing data from the {link}, fetched {d}. App names and logos are trademarks of their vendors.', { link: '<a href="https://marketplace.atlassian.com" target="_blank" rel="noopener noreferrer">Atlassian Marketplace</a>', d: esc(fmtDate(APPS_FETCHED)) })}</p>`;
    } else if (node.kind === 'app') {
      const a = node.app;
      const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return ''; } };
      const link = (type, u, label) => (u ? `<li><a href="${esc(safeUrl(u))}" target="_blank" rel="noopener noreferrer"><span class="ref-type">${esc(type)}</span><span class="ref-title">${esc(label)}</span><span class="ref-pub">${esc(host(u))} ↗</span></a></li>` : '');
      const stats = [a.installs != null ? [t('Installs'), a.installs.toLocaleString('en-US')] : null, a.cloudFortified ? [t('Security'), 'Cloud Fortified'] : null].filter(Boolean);
      html = `<p class="eyebrow">${esc(sol.name)} · ${esc(t('Apps'))}</p><h2 class="with-logo app-head">${a.logo ? `<img src="${esc(a.logo)}" alt="" width="44" height="44">` : ''}${esc(a.name)}</h2>` +
        `<p class="app-vendor">${t('by {vendor}', { vendor: a.vendorUrl ? `<a href="${esc(safeUrl(a.vendorUrl))}" target="_blank" rel="noopener noreferrer">${esc(a.vendor)}</a>` : esc(a.vendor) })}</p>` +
        `<div class="prose lead"><p>${esc(a.summary)}</p>${a.tagline && a.tagline !== a.summary ? `<p class="app-tag">${esc(a.tagline)}</p>` : ''}</div>` +
        (stats.length ? `<dl class="facts">${stats.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>` : '') +
        (a.categories.length ? `<p class="app-cats">${a.categories.map((c) => `<span>${esc(c)}</span>`).join('')}</p>` : '') +
        `<h3 class="section-label">${esc(t('Links'))}</h3><ul class="refs app-links">` +
        link(t('Marketplace'), a.marketplaceUrl, t('Atlassian Marketplace listing')) + link(t('Vendor'), a.vendorUrl, t('Official vendor website')) +
        link(t('Docs'), a.docsUrl, t('Technical documentation')) + link(t('Support'), a.supportUrl, t('Vendor support')) + `</ul>` +
        `<p class="app-source">${esc(t("Description and statistics are taken from the app's Atlassian Marketplace listing (fetched {d}).", { d: fmtDate(APPS_FETCHED) }))}</p>`;
    } else if (node.kind === 'phase') {
      const p = node.phase;
      html = `<p class="eyebrow">${esc(sol.name)} · ${esc(t('Phase {n} of 5', { n: node.phaseIndex + 1 }))}</p><h2>${esc(p.name)}</h2>` +
        (p.summary ? `<div class="prose lead"><p>${esc(p.summary)}</p></div>` : '') +
        `<h3 class="section-label">${esc(t('Best practices in this phase'))}</h3><ul class="step-list">${node.leaves.map((l) => itemLink(l, sol)).join('')}</ul>` +
        refList(p.refs, 'Framework sources');
    } else {
      const l = node.leaf;
      const shared = l.shared
        ? `<p class="shared-note">${esc(t('Shared practice'))} · ${l.solutions.map((s) => `<a href="#/${s}/${l.id}">${esc(solById[s].name)}</a>`).join(' · ')}</p>` : '';
      html = `<p class="eyebrow">${esc(sol.name)} · ${esc(PHASES[phaseIdx[l.phase]].name)}${l.kind === 'reference' ? ' · ' + esc(t('Reference')) : ''}</p><h2>${esc(l.title)}</h2>` + shared +
        (l.why ? `<div class="why"><span>${esc(t('Why it matters'))}</span>${l.why.split('\n').map((x) => `<p>${esc(x)}</p>`).join('')}</div>` : '') +
        `<div class="prose">${md(l.body) || `<p>${esc(t('No further details.'))}</p>`}</div>` + relatedList(l, sol) + refList(l.refs);
    }
    panelScroll.innerHTML = html + `<p class="panel-contact">${contactHtml}</p>`;
    measurePanel();
    sizePanel();
    // long lists of very short items flow into two columns (less scrolling)
    const maxChars = panelW >= 500 ? 30 : 22;
    panelScroll.querySelectorAll('.prose ul').forEach((ul) => {
      const li = [...ul.children];
      if (li.length >= 6 && li.every((e) => e.textContent.length <= maxChars) && window.innerWidth >= 820) ul.classList.add('compact-list');
    });

    const seq = sol.seq, idx = seq.indexOf(node);
    const prev = seq[idx - 1], next = seq[idx + 1];
    const lbl = (n) => esc(n.kind === 'solution' ? t('Overview') : short(title(n), 42));
    panelNav.innerHTML =
      (prev ? `<a class="btn ghost" href="#${pathFor(prev, sol)}"><span>← ${lbl(prev)}</span></a>` : `<a class="btn ghost" href="#/"><span>${esc(t('← All solutions'))}</span></a>`) +
      (next ? `<a class="btn primary" href="#${pathFor(next, sol)}"><span>${lbl(next)} →</span></a>` : `<a class="btn primary" href="#/${sol.id}"><span>${esc(t('Finish · overview →'))}</span></a>`);
  }

  /* ---------- adaptive panel size ----------
     Wider for long / table / code content so less scrolling is needed; always leaves the map enough room. */
  let panelW = 480, sheetFrac = 0.5, contentLen = 0, contentWide = false;
  function measurePanel() {
    const c = panelScroll.cloneNode(true);
    c.querySelectorAll('details').forEach((d) => d.remove());   // collapsed sections do not count
    contentLen = c.textContent.length;
    contentWide = !!panelScroll.querySelector('pre, table');
  }
  function sizePanel() {
    const W = innerWidth, H = innerHeight;
    if (W < 820) {                                  // bottom sheet: taller for longer content
      sheetFrac = contentLen < 900 ? 0.42 : contentLen < 2200 ? 0.52 : 0.62;
      document.documentElement.style.setProperty('--sheet-h', Math.round(H * sheetFrac) + 'px');
      return;
    }
    const base = Math.min(Math.max(W * 0.32, 400), 540);
    const extra = Math.min(170, Math.max(0, (contentLen - 1200) / 12)) + (contentWide ? 50 : 0);
    const maxW = Math.min(W * 0.46, 720, W - 560);   // keep >= 560px for the map
    panelW = Math.round(Math.max(380, Math.min(base + extra, maxW)));
    document.documentElement.style.setProperty('--panel-w', panelW + 'px');
  }

  /* ---------- camera ---------- */
  const isNarrow = () => innerWidth < 820;
  function viewport() {
    const W = innerWidth, H = innerHeight, top = 56, foot = 64; // foot: room for the hint line
    if (!document.body.classList.contains('has-panel')) return { cx: W / 2, cy: top + (H - top - foot) / 2, w: W, h: H - top - foot };
    if (isNarrow()) { const sheet = Math.round(H * sheetFrac); return { cx: W / 2, cy: top + (H - sheet - top) / 2, w: W, h: H - sheet - top }; }
    const pw = panelW;
    return { cx: (W - pw) / 2, cy: top + (H - top - foot) / 2, w: W - pw, h: H - top - foot };
  }
  // centre on the bounding box of `pts` and zoom so all of it stays on screen
  const fitBox = (pts, v, max, min) => {
    const xs = pts.map((o) => o.x), ys = pts.map((o) => o.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const hw = (x1 - x0) / 2 + 150, hh = (y1 - y0) / 2 + 70;
    return { fx: (x0 + x1) / 2, fy: (y0 + y1) / 2, s: Math.max(min, Math.min(v.w / 2 / hw, v.h / 2 / hh, max)) };
  };

  function camera() {
    const { sol, node } = state;
    const v = viewport();
    let fx = node.kind === 'solution' ? node.x : node.px, fy = node.kind === 'solution' ? node.y : node.py, s = 1;
    if (state.map) {
      fx = (MAP_BOX.x0 + MAP_BOX.x1) / 2; fy = (MAP_BOX.y0 + MAP_BOX.y1) / 2;
      s = Math.min(v.w / (MAP_BOX.x1 - MAP_BOX.x0 + 60), v.h / (MAP_BOX.y1 - MAP_BOX.y0 + 40), 1.3);
    } else if (node.kind === 'root') {
      fx = 0; fy = 0;
      adaptOrbit(v);
      // fit the whole solar system to the page (zooms in on large screens too, with a small margin)
      s = Math.min(v.w / (2 * ORBIT_EXT.x), v.h / (2 * ORBIT_EXT.y), 2.2) * 0.97;
    } else {
      const phases = Object.values(phaseNodes[sol.id]), st = stationNodes[sol.id];
      const at = (n) => ({ x: n.x, y: n.y });
      let box = null;
      const orbitL = st ? [{ x: sol.x - orbitRadii(sol)[0] - 60, y: sol.y }] : [];
      if (node.kind === 'solution') box = fitBox([at(sol.node), ...phases.map(at), ...(st ? [at(st), ...st.apps.map((_, i) => appPos(st, i))] : [])], v, 1, 0.5);
      else if (node.kind === 'phase') box = fitBox([at(sol.node), ...phases.map(at), ...orbitL, ...node.leaves.map((l) => colPos(node, l))], v, 1, 0.5);
      else if (node.kind === 'station' || node.kind === 'app') { const sn = node.kind === 'app' ? node.station : node; box = fitBox([at(sol.node), at(sn), ...sn.apps.map((_, i) => appPos(sn, i))], v, 1, 0.5); }
      if (box) ({ fx, fy, s } = box); else s = isNarrow() ? 0.85 : 1;
    }
    world.style.setProperty('--cam', s);
    world.style.transform = `translate(${v.cx - fx * s}px, ${v.cy - fy * s}px) scale(${s})`;
  }

  /* ---------- keyboard ---------- */
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    const { sol, node } = state;
    if (state.map) { if (e.key === 'Escape') { go(state.edge ? '/map' : '/'); e.preventDefault(); } return; }
    if (!sol) return;
    const i = sol.seq.indexOf(node);
    if (e.key === 'ArrowRight' || e.key === 'j') { if (sol.seq[i + 1]) go(pathFor(sol.seq[i + 1], sol)); }
    else if (e.key === 'ArrowLeft' || e.key === 'k') { if (sol.seq[i - 1]) go(pathFor(sol.seq[i - 1], sol)); }
    else if (e.key === 'Escape') go(pathFor(parentOf(node, sol), sol));
    else return;
    e.preventDefault();
  });

  addEventListener('hashchange', render);
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { sizePanel(); adaptOrbit(viewport()); placeSolutions(); updateLinks(); camera(); }, 80); });
  // night mode toggle (remembered in localStorage)
  const themeBtn = $('#themeToggle');
  const setTheme = (night) => {
    if (night) document.documentElement.setAttribute('data-theme', 'night'); else document.documentElement.removeAttribute('data-theme');
    themeBtn.setAttribute('aria-pressed', night); themeBtn.title = t(night ? 'Day mode' : 'Night mode');
    try { localStorage.setItem('bp-theme', night ? 'night' : 'day'); } catch { /* storage unavailable */ }
  };
  themeBtn.addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') !== 'night'));
  themeBtn.setAttribute('aria-pressed', document.documentElement.getAttribute('data-theme') === 'night');
  document.body.classList.add('no-anim');
  render();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('no-anim')));
})();
