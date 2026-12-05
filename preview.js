// Review tools for LOCAL+: switch colour schemes and the position of "This month's box".
// Remove the <script src="preview.js"> tag from each page when you've picked your favourites,
// then set the chosen theme on <html data-theme="..."> (leave off for the original).
// Try it without the widget too: ?theme=earthy|ocean|bold and ?layout=before|after
(function () {
  const me = document.currentScript;
  const tools = ((me && me.dataset.tools) || '').split(/\s+/).filter(Boolean);
  if (!tools.length) return;
  const root = document.documentElement;
  const q = new URLSearchParams(location.search);
  const get = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const put = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const THEMES = [['original', 'Original'], ['earthy', 'Earthy'], ['ocean', 'Green & blue'], ['bold', 'Bold']];
  const LAYOUTS = [['before', 'Before the form'], ['after', 'After the form']];
  // Language: links between the English page and its full Spanish copy in es/.
  const inEs = /\/es\/[^/]*$/.test(location.pathname);
  const LANGS = [['en', 'English', inEs ? '../index.html' : 'index.html'], ['es', 'Español', inEs ? 'index.html' : 'es/index.html']];
  const pick = (list, v, d) => (list.some(x => x[0] === v) ? v : d);

  let theme = pick(THEMES, q.get('theme') || get('lp-theme'), 'original');
  let layout = pick(LAYOUTS, q.get('layout') || get('lp-layout'), 'before');
  const applyTheme = () => { if (!tools.includes('theme')) return; theme === 'original' ? root.removeAttribute('data-theme') : root.setAttribute('data-theme', theme); };
  const applyLayout = () => root.setAttribute('data-layout', layout);
  applyTheme(); applyLayout();

  document.addEventListener('DOMContentLoaded', () => {
    const d = document.createElement('details');
    d.className = 'pv';
    const group = (title, list, cur, key) =>
      `<h5>${title}</h5><div class="row">${list.map(([v, n]) => `<button type="button" data-${key}="${v}" aria-pressed="${v === cur}">${n}</button>`).join('')}</div>`;
    d.innerHTML = '<summary>Preview options</summary><div class="box">' +
      (tools.includes('theme') ? group('Colour scheme', THEMES, theme, 'theme') : '') +
      (tools.includes('layout') ? group('Kit section', LAYOUTS, layout, 'layout') : '') +
      (tools.includes('lang') ? group('Language', LANGS, inEs ? 'es' : 'en', 'href') : '') +
      '<p class="hint">Review tool only. Remove preview.js when you have decided.</p><button type="button" class="close">Close</button></div>';
    document.body.appendChild(d);
    d.addEventListener('click', e => {
      const b = e.target.closest('button');
      if (!b) return;
      if (b.classList.contains('close')) { d.open = false; return; }
      if (b.dataset.href) { location.href = LANGS.find(x => x[0] === b.dataset.href)[2]; return; }
      if (b.dataset.theme) { theme = b.dataset.theme; put('lp-theme', theme); applyTheme(); }
      if (b.dataset.layout) { layout = b.dataset.layout; put('lp-layout', layout); applyLayout(); }
      d.querySelectorAll('button[data-theme]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.theme === theme)));
      d.querySelectorAll('button[data-layout]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.layout === layout)));
    });
  });
})();
