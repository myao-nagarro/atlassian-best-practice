// Pulls the listing data for the apps in content/apps.config.json from the public Atlassian Marketplace API
// and writes content/apps.json (+ logos in img/apps/). build-data.mjs embeds apps.json into js/data.js.
// usage: node scripts/fetch-apps.mjs
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const MP = 'https://marketplace.atlassian.com';
const cfg = JSON.parse(readFileSync(join(root, 'content', 'apps.config.json'), 'utf8'));
rmSync(join(root, 'img', 'apps'), { recursive: true, force: true });
mkdirSync(join(root, 'img', 'apps'), { recursive: true });

const getJson = async (u) => { const r = await fetch(u, { headers: { accept: 'application/json' } }); if (!r.ok) throw new Error(r.status + ' ' + u); return r.json(); };
const slug = (k) => k.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
const strip = (h) => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const vendorCache = new Map();
async function vendorSite(href) {   // the vendor page carries the vendor's own website ("Visit Website")
  if (vendorCache.has(href)) return vendorCache.get(href);
  let url = null;
  try {
    const html = await (await fetch(MP + href)).text();
    const m = /aria-label="Visit Website" href="([^"]+)"/.exec(html);
    if (m) url = m[1].replace(/&amp;/g, '&');
  } catch { /* leave null */ }
  vendorCache.set(href, url);
  return url;
}

// Marketplace vendor pages sometimes link a support page, a marketplace profile or nothing: correct those by vendor name
const VENDOR_SITE = { 'Deviniti': 'https://deviniti.com', 'Atlassian': 'https://www.atlassian.com', 'Atlassian Labs': 'https://www.atlassian.com', 'Stiltsoft Europe OÜ': 'https://stiltsoft.com', 'Bytera': 'https://bytera.tech' };
const HOST_FIX = { 'confluence.getxray.app': 'docs.getxray.app' };
const clean = (u) => { if (!u) return u; try { const x = new URL(u); if (HOST_FIX[x.host]) x.host = HOST_FIX[x.host]; [...x.searchParams.keys()].filter((k) => /^utm_/i.test(k)).forEach((k) => x.searchParams.delete(k)); return x.toString(); } catch { return u; } };
const upgrade = async (u) => {   // prefer https when the site answers on it
  if (!u || !u.startsWith('http://')) return u;
  const h = 'https://' + u.slice(7);
  try { const r = await fetch(h, { method: 'HEAD', redirect: 'follow', signal: AbortSignal.timeout(15000) }); return r.status < 400 ? h : u; } catch { return u; }
};
const out = {};
for (const [sol, keys] of Object.entries(cfg)) {
  if (sol.startsWith('_')) continue;
  out[sol] = [];
  for (const key of keys) {
    try {
      const a = await getJson(`${MP}/rest/2/addons/${encodeURIComponent(key)}`);
      let ver = null;
      try { ver = await getJson(`${MP}/rest/2/addons/${encodeURIComponent(key)}/versions/latest?hosting=cloud`); } catch { try { ver = await getJson(`${MP}/rest/2/addons/${encodeURIComponent(key)}/versions/latest`); } catch { /* no version info */ } }
      const logoUrl = a._embedded?.logo?._links?.highRes?.href || a._embedded?.logo?._links?.image?.href;
      const listing = MP + (a._links.alternate?.href || '').split('?')[0];
      const id = slug(listing.split('/').pop() || key);   // short, readable id used in URLs (#/jira/app-<id>)
      const file = `img/apps/${id}.png`;
      if (logoUrl) writeFileSync(join(root, file), Buffer.from(await (await fetch(logoUrl)).arrayBuffer()));
      const vh = a._embedded?.vendor?._links?.alternate?.href;
      const vname = a._embedded?.vendor?.name || '';
      let vurl = vh ? await vendorSite(vh) : null;
      if (VENDOR_SITE[vname]) vurl = VENDOR_SITE[vname]; else if (!vurl || /marketplace\.atlassian\.com/.test(vurl) || /\/support\/?$/.test(vurl)) vurl = vurl && /\/support\/?$/.test(vurl) ? vurl.replace(/\/support\/?$/, '') : null;
      out[sol].push({
        key, id, name: a.name, vendor: a._embedded?.vendor?.name || '',
        vendorMarketplaceUrl: vh ? MP + vh : null, vendorUrl: await upgrade(clean(vurl)),
        marketplaceUrl: listing, docsUrl: await upgrade(clean(ver?.vendorLinks?.documentation || null)), supportUrl: a.vendorLinks?.supportTicketSystem || a.vendorLinks?.issueTracker || null,
        summary: strip(a.summary), tagline: strip(a.tagLine), categories: (a._embedded?.categories || []).map((c) => c.name),
        installs: a._embedded?.distribution?.totalInstalls ?? null,
        cloudFortified: a.programs?.cloudFortified?.status === 'approved', logo: logoUrl ? file : null,
      });
      console.log('ok  ', sol, a.name);
    } catch (e) { console.log('FAIL', sol, key, e.message); }
  }
}
writeFileSync(join(root, 'content', 'apps.json'), JSON.stringify({ fetched: new Date().toISOString().slice(0, 10), source: MP, apps: out }, null, 1));
