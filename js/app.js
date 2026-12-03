(() => {
  'use strict';

  const { phases: PHASES, general: GENERAL, solutions: SOLS, leaves: LEAVES, updated: UPDATED } = window.BP_DATA;
  const NS = 'http://www.w3.org/2000/svg';
  const $ = (s) => document.querySelector(s);
  const world = $('#world'), links = $('#links');
  const panel = $('#panel'), panelScroll = $('#panelScroll'), panelNav = $('#panelNav');
  const crumbs = $('#crumbs'), hint = $('#hint');

  /* ---------- contact + updated date ---------- */
  const fmtDate = (iso) => new Date(iso + 'T00:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const CONTACT = '<a href="https://www.linkedin.com/in/monanyao/" target="_blank" rel="noopener noreferrer">LinkedIn</a>' +
    ' · <a href="mailto:monan.yao01@nagarro.com">monan.yao01@nagarro.com</a>';
  const contactHtml = 'Monan Yao · ' + CONTACT + (UPDATED ? ' · Updated ' + fmtDate(UPDATED) : '');
  $('#credit').innerHTML = '<span>' + contactHtml + '</span><span class="credit-tm">Jira, Jira Service Management, Assets and Confluence logos are trademarks of Atlassian.</span>';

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
    return `<details class="fold"><summary><span>${esc(label)}</span><b class="count">${refs.length}</b></summary><ul class="refs">` + refs.map((r) =>
      `<li><a href="${esc(safeUrl(r.url))}" target="_blank" rel="noopener noreferrer">` +
      `<span class="ref-type">${esc(r.type || 'Source')}</span><span class="ref-title">${esc(r.title)}</span>` +
      `<span class="ref-pub">${esc(r.publisher || '')} ↗</span></a></li>`).join('') + '</ul></details>';
  }


  /* ---------- graph + layout (world coordinates, y down) ----------
     Progressive disclosure: root -> solutions -> (select) phases -> (select) practices.
     A shared practice is ONE node; it is placed in the column of whichever solution is active. */
  const SOL_POS = { jira: [-866, -500], jsm: [866, -500], confluence: [0, 1000], assets: [1700, 300], rovo: [-1700, 300] };
  const RING_X = 340, RING_Y = 250;   // phase ring around a solution
  const COL_X = 650;                  // practice column distance from the solution centre
  const COL2_X = 590;                 // first column when a phase needs two (compact) columns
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

  SOLS.forEach((sol) => {
    [sol.x, sol.y] = SOL_POS[sol.id] || [0, 0];
    const mine = LEAVES.filter((l) => l.solutions.includes(sol.id));
    sol.stepCount = mine.filter((l) => l.kind === 'step').length;
    sol.node = add({ id: sol.id, kind: 'solution', sol, x: sol.x, y: sol.y });
    phaseNodes[sol.id] = {};
    sol.seq = [sol.node];
    PHASES.forEach((p, k) => {
      const leaves = [...mine.filter((l) => l.phase === p.key && l.solutions.length > 1), ...mine.filter((l) => l.phase === p.key && l.solutions.length === 1)];
      if (!leaves.length) return;
      const a = rad(-90 + 72 * k);
      const px = sol.x + Math.cos(a) * RING_X, py = sol.y + Math.sin(a) * RING_Y;
      const pn = add({ id: `${sol.id}/p-${p.key}`, kind: 'phase', sol, phase: p, phaseIndex: k, leaves, x: px, y: py, side: Math.cos(a) >= -1e-9 ? 1 : -1 });
      phaseNodes[sol.id][p.key] = pn;
      sol.seq.push(pn, ...leaves.map((l) => (leafNodes[l.id] = leafNodes[l.id] || add({ id: 'leaf/' + l.id, kind: 'leaf', leaf: l, x: sol.x, y: sol.y }))));
    });
  });
  // every leaf has a node even if never reached through a phase above (defensive)
  LEAVES.forEach((l) => { if (!leafNodes[l.id]) leafNodes[l.id] = add({ id: 'leaf/' + l.id, kind: 'leaf', leaf: l, x: 0, y: 0 }); });

  // column position of a leaf inside a phase, for a given solution context
  const colPos = (pn, leaf) => {
    const n = pn.leaves.length, i = pn.leaves.indexOf(leaf);
    const cols = n > 9 ? 2 : 1, rows = Math.ceil(n / cols);   // long phases use two columns
    const c = Math.floor(i / rows), r = i % rows;
    return cols === 1
      ? { x: pn.sol.x + pn.side * COL_X, y: pn.y + (r - (rows - 1) / 2) * ROW }
      : { x: pn.sol.x + pn.side * (COL2_X + c * 226), y: pn.y + (r - (rows - 1) / 2) * ROW };
  };

  /* ---------- DOM ---------- */
  const mk = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const ACCENT_SHARED = '#8c877d';

  nodes.forEach((n) => {
    let el;
    if (n.kind === 'root') {
      el = mk('button', 'node node-root', '<img class="root-logo" src="img/atlassian.svg" alt="" width="56" height="56"><span class="node-title">Atlassian</span>');
    } else if (n.kind === 'solution') {
      el = mk('button', 'node node-solution',
        `<img class="node-logo" src="${esc(n.sol.logo)}" alt="" width="44" height="44"><span class="node-title">${esc(n.sol.name)}</span>`);
      el.title = `${n.sol.name} — ${n.sol.subtitle}`;
      el.style.setProperty('--pk', diaOf(n.sol) / 200);
    } else if (n.kind === 'phase') {
      el = mk('button', 'node node-phase', `<span class="phase-idx">${n.phaseIndex + 1}</span><span class="phase-text"><span class="phase-name">${esc(n.phase.name)}</span><span class="phase-count">${n.leaves.length} ${n.leaves.length === 1 ? 'practice' : 'practices'}</span></span>`);
    } else {
      const l = n.leaf;
      const badge = l.shared
        ? `<span class="badge-logos">${l.solutions.map((s) => `<img src="${esc(solById[s].logo)}" alt="" width="20" height="20">`).join('')}</span>`
        : `<span class="step-num">${l.kind === 'reference' ? 'i' : ''}</span>`;
      el = mk('button', 'node node-step' + (l.shared ? ' is-shared' : '') + (l.kind === 'reference' ? ' is-reference' : ''), `${badge}<span class="step-title">${esc(l.title)}</span>`);
      el.title = l.title + (l.shared ? ' — shared by ' + l.solutions.map((s) => solById[s].name).join(', ') : '');
      el.style.setProperty('--accent', l.shared ? ACCENT_SHARED : solById[l.solutions[0]].accent);
    }
    el.addEventListener('click', () => go(pathFor(n)));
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
    return '/' + (sol || ctxSol(n)).id + '/' + n.leaf.id;
  }

  /* ---------- routing ---------- */
  function parseHash() {
    const m = /^#\/([a-z0-9]+)?(?:\/([a-z0-9-]+(?:\/[a-z0-9-]+)?))?/.exec(location.hash) || [];
    const sol = solById[m[1]];
    if (!sol) return { sol: null, node: root };
    let seg = m[2] || '';
    if (seg.includes('/')) seg = seg.split('/').pop();
    let node = sol.node;
    if (/^p-/.test(seg)) node = phaseNodes[sol.id][seg.slice(2)] || node;
    else if (leafNodes[seg] && leafNodes[seg].leaf.solutions.includes(sol.id)) node = leafNodes[seg];
    return { sol, node };
  }
  const go = (path) => { if (location.hash === '#' + path) render(); else location.hash = path; };
  let state = { sol: null, node: root };
  const parentOf = (n, sol) => (n.kind === 'leaf' ? phaseNodes[sol.id][n.leaf.phase] : n.kind === 'phase' ? sol.node : n.kind === 'solution' ? root : null);


  /* ---------- solar system: Atlassian is the sun, solutions are planets, Assets is a moon of Jira Service Management ----------
     On the start screen the planets share one angular speed (rigid rotation), so their distances never change; the moon
     circles its planet. The layout was checked numerically so no two nodes overlap at any angle. */
  // planet size ~ sqrt(adoption weight); distance from the sun grows with the square root of years since the oldest launch (2002)
  const ROOT_S = 1.5;
  const ORB = { f: 1.58, angle: { jira: 110.84, confluence: 261.61, jsm: 30.82, rovo: 167.22 }, moon: [384, 230], base: 390, k: 95, spin: 0.042, idleMs: 2500, travel: 1100 };
  // The orbit shape adapts to the page: wide pages get flatter, wider ellipses, tall pages near-circular ones, so the system fills the space.
  // Each preset (viewport aspect w/h) was found by numeric search: no two bodies ever overlap (gap >= 45 px) at any rotation angle.
  const PRESETS = [
    { aspect: 3.25, f: 2.32, angle: [194.43, 31.24, 304.27, 128.86], moon: [307.22, 230.1] },
    { aspect: 2.0, f: 1.93, angle: [191.16, 247.05, 55.82, 311.46], moon: [311.13, 230.08] },
    { aspect: 1.44, f: 1.2, angle: [140.43, 1.06, 228.2, 122.45], moon: [269.67, 230.55] },
    { aspect: 0.7, f: 0.93, angle: [217.17, 163.42, 110.91, 173.18], moon: [232.49, 309.5] },
  ];
  const rhoOf = (sol) => ORB.base + ORB.k * Math.sqrt(Math.max(0, sol.launched - 2002));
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
      SOLS.forEach((sol) => { const [px, py] = orbitXY(sol, rad(a)); x = Math.max(x, Math.abs(px) + diaOf(sol) * ROOT_S / 2); y = Math.max(y, Math.abs(py) + diaOf(sol) * ROOT_S / 2); });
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
    ['jira', 'confluence', 'jsm', 'rovo'].forEach((id, i) => { ORB.angle[id] = p.angle[i]; });
    computeExt();
  }
  function drawStartLinks() {
    const ring = (sol, node) => {
      const el = document.createElementNS(NS, 'ellipse');
      el.setAttribute('class', 'orbit-ring');
      links.appendChild(el);
      linkRecs.push({ ring: el, node, sol });
    };
    SOLS.filter((s) => !s.dependsOn).forEach((s) => ring(s, null));
    SOLS.filter((s) => s.dependsOn).forEach((s) => ring(s, solById[s.dependsOn].node));
    SOLS.filter((s) => !s.dependsOn).forEach((s) => drawLink(root, s.node, 'link-root', null));
    SOLS.filter((s) => s.dependsOn).forEach((s) => drawLink(solById[s.dependsOn].node, s.node, 'link-dep', s.accent));
    updateLinks();
  }
  function updateLinks() {
    linkRecs.forEach((r) => {
      if (r.ring) {
        r.ring.setAttribute('cx', r.node ? r.node.px : 0); r.ring.setAttribute('cy', r.node ? r.node.py : 0);
        const dep = r.sol.dependsOn, ry = dep ? ORB.moon[1] : rhoOf(r.sol);
        r.ring.setAttribute('rx', dep ? ORB.moon[0] : ORB.f * ry); r.ring.setAttribute('ry', ry);
      } else r.p.setAttribute('d', linkD(r.a, r.b));
    });
  }
  // called by render(): retarget the planets (start screen <-> inside a solution); returns the travel time still to wait
  function orbitTarget(sol) {
    if (sol) orb.focus = sol.node;
    SOLS.forEach((s) => s.node.el.classList.toggle('orb-focus', s.node === orb.focus));
    const kt = sol ? 1 : 0;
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
    const idle = !state.sol && orb.k === 0 && orb.kt === 0 && now - orb.act > ORB.idleMs && !reduceMotion && !document.hidden;
    orb.omega += ((idle ? ORB.spin : 0) - orb.omega) * Math.min(1, dt * 1.2);
    if (!idle && Math.abs(orb.omega) < 2e-4) orb.omega = 0;
    if (orb.omega) { orb.theta += orb.omega * dt; orb.phi += 3 * orb.omega * dt; busy = true; }
    placeSolutions(); updateLinks();
    if (busy || idle) orb.raf = requestAnimationFrame(tick);
  }
  function wake() { if (!orb.raf) orb.raf = requestAnimationFrame(tick); }
  ['pointermove', 'pointerdown', 'keydown', 'wheel', 'touchstart'].forEach((ev) => addEventListener(ev, () => { orb.act = performance.now(); }, { passive: true }));
  setInterval(() => { if (!state.sol && !orb.raf && performance.now() - orb.act > ORB.idleMs) wake(); }, 600);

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
    let sx = a.px, ex = b.px;
    if (b.kind === 'leaf') {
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

  function render() {
    state = parseHash();
    const { sol, node } = state;
    document.body.dataset.level = node.kind;
    const trail = new Set();
    if (sol) for (let n = node; n; n = parentOf(n, sol)) trail.add(n);
    const activePhase = !sol ? null : node.kind === 'phase' ? node : node.kind === 'leaf' ? phaseNodes[sol.id][node.leaf.phase] : null;

    const lead = orbitTarget(sol);   // children wait for a planet that is still travelling to its place
    const stagN = { phase: 0, leaf: 0 };
    nodes.forEach((n) => {
      const el = n.el;
      el.className = el.className.replace(/\bis-(active|dim|hidden|trail)\b/g, '').replace(/\s+/g, ' ').trim();
      let cls = '', visible = true;
      if (n.kind === 'phase') {
        visible = !!sol && n.sol === sol;
        if (!visible) cls = 'is-hidden'; else if (n === node) cls = 'is-active'; else if (trail.has(n)) cls = 'is-trail'; else if (node.kind !== 'solution') cls = 'is-dim';
        if (visible) place(n, n.x, n.y); else place(n, n.sol.x, n.sol.y);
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
      } else if (sol) cls = 'is-hidden'; // the Atlassian node only belongs on the start screen
      if (cls) el.classList.add(cls);
      const hidden = cls === 'is-hidden';
      if (n.kind === 'phase' || n.kind === 'leaf') {   // children appear one by one
        n.stag = !hidden && n.wasHidden !== false ? lead + 110 * (stagN[n.kind]++) : null;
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
    if (!sol) drawStartLinks();
    if (sol) {
      Object.values(phaseNodes[sol.id]).forEach((pn) => {
        drawLink(sol.node, pn, 'link-phase' + (trail.has(pn) ? ' is-active' : ''), sol.accent);
        if (pn === activePhase) pn.leaves.forEach((l, i) => drawLink(pn.leaves.length > 9 && i >= Math.ceil(pn.leaves.length / 2) ? leafNodes[pn.leaves[i - Math.ceil(pn.leaves.length / 2)].id] : pn, leafNodes[l.id], 'link-leaf' + (l.shared ? ' link-shared' : '') + (leafNodes[l.id] === node ? ' is-active' : ''), sol.accent));
      });
    }

    renderCrumbs(sol, node);
    renderPanel(sol, node);
    hint.textContent = node.kind === 'root' ? 'Select a solution to begin' : node.kind === 'solution' ? 'Select a phase' : node.kind === 'phase' ? 'Select a practice' : '';
    hint.classList.toggle('show', node.kind === 'root' || node.kind === 'solution' || node.kind === 'phase');
    document.title = (node.kind === 'root' ? '' : title(node) + ' · ') + 'Atlassian Best Practices';
    camera();
    panelScroll.scrollTop = 0;
  }

  const title = (n) => (n.kind === 'solution' ? n.sol.name : n.kind === 'phase' ? n.phase.name : n.leaf.title);
  const short = (s, n = 30) => (s.length > n ? s.slice(0, n - 1) + '…' : s);

  function renderCrumbs(sol, node) {
    const parts = ['<a href="#/">Start</a>'];
    if (sol) {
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
    return `<details class="fold"><summary><span>Related best practices</span><b class="count">${l.related.length}</b></summary><ul class="related">` + l.related.map((id) => {
      const r = leafById[id];
      const s = sol && r.solutions.includes(sol.id) ? sol : solById[r.solutions[0]];
      return `<li><a href="#/${s.id}/${r.id}"><span class="rel-title">${esc(r.title)}</span><span class="rel-meta">${esc(names(r))} · ${esc(PHASES[phaseIdx[r.phase]].name)}</span></a></li>`;
    }).join('') + '</ul></details>';
  }

  function renderPanel(sol, node) {
    if (!sol) { panel.hidden = true; document.body.classList.remove('has-panel'); return; }
    panel.hidden = false;
    document.body.classList.add('has-panel');
    panel.style.setProperty('--accent', sol.accent);
    let html = '';

    if (node.kind === 'solution') {
      const groupsHtml = Object.values(phaseNodes[sol.id]).map((pn) =>
        `<li class="phase-group"><a class="phase-link" href="#/${pn.id}"><span class="num">${pn.phaseIndex + 1}</span><span>${esc(pn.phase.name)}</span></a>` +
        `<ul class="step-list">${pn.leaves.map((l) => itemLink(l, sol)).join('')}</ul></li>`).join('');
      const dep = sol.dependsOn ? `<p class="dep-note">Depends on <a href="#/${sol.dependsOn}">${esc(solById[sol.dependsOn].name)}</a> for its core ITSM use: linking objects to requests, incidents, problems and changes.</p>` : '';
      const kids = SOLS.filter((s) => s.dependsOn === sol.id).map((s) => `<a href="#/${s.id}">${esc(s.name)}</a>`);
      const used = kids.length ? `<p class="dep-note">Works together with ${kids.join(', ')}, which depends on it.</p>` : '';
      const lnk = (u, t) => (u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>` : esc(t));
      const facts = `<dl class="facts"><dt>Launched</dt><dd>${lnk(sol.launchSrc, sol.launchedLabel)}</dd><dt>Adoption</dt><dd>${lnk(sol.adoptionSrc, sol.adoption)}</dd></dl>`;
      html = `<p class="eyebrow">Solution</p><h2 class="with-logo"><img src="${esc(sol.logo)}" alt="" width="36" height="36">${esc(sol.name)}</h2>` + facts + dep + used +
        `<div class="prose lead">${md(sol.intro)}</div>` +
        `<h3 class="section-label">Implementation phases</h3><ol class="phase-list">${groupsHtml}</ol>` +
        `<p class="legend"><span>⇄</span> shared with other solutions &nbsp; <span>i</span> reference</p>` +
        refList(sol.refs, 'Product & framework sources') + refList(GENERAL, 'Foundations');
    } else if (node.kind === 'phase') {
      const p = node.phase;
      html = `<p class="eyebrow">${esc(sol.name)} · Phase ${node.phaseIndex + 1} of 5</p><h2>${esc(p.name)}</h2>` +
        (p.summary ? `<div class="prose lead"><p>${esc(p.summary)}</p></div>` : '') +
        `<h3 class="section-label">Best practices in this phase</h3><ul class="step-list">${node.leaves.map((l) => itemLink(l, sol)).join('')}</ul>` +
        refList(p.refs, 'Framework sources');
    } else {
      const l = node.leaf;
      const shared = l.shared
        ? `<p class="shared-note">Shared practice · ${l.solutions.map((s) => `<a href="#/${s}/${l.id}">${esc(solById[s].name)}</a>`).join(' · ')}</p>` : '';
      html = `<p class="eyebrow">${esc(sol.name)} · ${esc(PHASES[phaseIdx[l.phase]].name)}${l.kind === 'reference' ? ' · Reference' : ''}</p><h2>${esc(l.title)}</h2>` + shared +
        (l.why ? `<div class="why"><span>Why it matters</span>${l.why.split('\n').map((t) => `<p>${esc(t)}</p>`).join('')}</div>` : '') +
        `<div class="prose">${md(l.body) || '<p>No further details.</p>'}</div>` + relatedList(l, sol) + refList(l.refs);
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
    const lbl = (n) => esc(n.kind === 'solution' ? 'Overview' : short(title(n), 42));
    panelNav.innerHTML =
      (prev ? `<a class="btn ghost" href="#${pathFor(prev, sol)}"><span>← ${lbl(prev)}</span></a>` : `<a class="btn ghost" href="#/"><span>← All solutions</span></a>`) +
      (next ? `<a class="btn primary" href="#${pathFor(next, sol)}"><span>${lbl(next)} →</span></a>` : `<a class="btn primary" href="#/${sol.id}"><span>Finish · overview →</span></a>`);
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
  // scale so that every point in `pts` stays on screen while `node` is centred
  const fitAround = (node, pts, v, max, min) => {
    const dx = Math.max(...pts.map((o) => Math.abs(o.x - node.x)), 1) + 130;
    const dy = Math.max(...pts.map((o) => Math.abs(o.y - node.y)), 1) + 50;
    return Math.max(min, Math.min((v.w / 2) / dx, (v.h / 2) / dy, max));
  };

  function camera() {
    const { sol, node } = state;
    const v = viewport();
    let fx = node.kind === 'solution' ? node.x : node.px, fy = node.kind === 'solution' ? node.y : node.py, s = 1;
    if (node.kind === 'root') {
      fx = 0; fy = 0;
      adaptOrbit(v);
      // fit the whole solar system to the page (zooms in on large screens too, with a small margin)
      s = Math.min(v.w / (2 * ORBIT_EXT.x), v.h / (2 * ORBIT_EXT.y), 2.2) * 0.97;
    } else if (node.kind === 'solution') {
      s = fitAround(node, Object.values(phaseNodes[sol.id]).map((p) => ({ x: p.x, y: p.y })), v, 1, 0.5);
    } else if (node.kind === 'phase') {
      s = fitAround(node, [...node.leaves.map((l) => colPos(node, l)), sol.node], v, 1, 0.5);
    } else {
      s = isNarrow() ? 0.85 : 1;
    }
    world.style.transform = `translate(${v.cx - fx * s}px, ${v.cy - fy * s}px) scale(${s})`;
  }

  /* ---------- keyboard ---------- */
  addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
    const { sol, node } = state;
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
    themeBtn.setAttribute('aria-pressed', night); themeBtn.title = night ? 'Day mode' : 'Night mode';
    try { localStorage.setItem('bp-theme', night ? 'night' : 'day'); } catch { /* storage unavailable */ }
  };
  themeBtn.addEventListener('click', () => setTheme(document.documentElement.getAttribute('data-theme') !== 'night'));
  themeBtn.setAttribute('aria-pressed', document.documentElement.getAttribute('data-theme') === 'night');
  document.body.classList.add('no-anim');
  render();
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('no-anim')));
})();
