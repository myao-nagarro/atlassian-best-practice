/* Language layer: runs after data.js and before app.js.
   window.BP_LANG is chosen in index.html (?lang=, then localStorage, default en); for zh / ja js/lang-<code>.js defines
   window.BP_I18N = { ui: {english text: translation}, meta: {...}, leaves: {id: {title, body, why}} }.
   The overlay replaces the translatable texts in BP_DATA; reference titles, product names and URLs stay as they are. */
(() => {
  'use strict';
  const X = window.BP_I18N, D = window.BP_DATA;
  const ui = (X && X.ui) || {};
  // t('Phase {n} of 5', { n: 2 }): looks the English text up in the dictionary, falls back to the English text
  window.BP_T = (s, v) => {
    let r = Object.prototype.hasOwnProperty.call(ui, s) ? ui[s] : s;
    if (v) r = r.replace(/\{(\w+)\}/g, (m, k) => (v[k] != null ? v[k] : m));
    return r;
  };
  if (!X || !D) return;
  const put = (target, src, keys) => { if (target && src) keys.forEach((k) => { if (typeof src[k] === 'string' && src[k].trim()) target[k] = src[k]; }); };
  const M = X.meta || {};
  D.phases.forEach((p) => put(p, (M.phases || {})[p.key], ['name', 'summary']));
  D.solutions.forEach((s) => put(s, (M.solutions || {})[s.id], ['subtitle', 'tagline', 'intro', 'launchedLabel', 'adoption']));
  D.leaves.forEach((l) => put(l, (X.leaves || {})[l.id], ['title', 'body', 'why']));
  if (D.integrations) {
    (D.integrations.edges || []).forEach((e) => put(e, (M.integrations || {})[e.a + '-' + e.b], ['label', 'summary']));
    (D.integrations.platform || []).forEach((q) => put(q, (M.platform || {})[q.id], ['label', 'summary']));
  }
})();
