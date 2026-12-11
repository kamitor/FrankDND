// Tab bar shown on every page. Add a tab here and it appears everywhere.
(function(){
  const base = document.currentScript.src.replace(/app\/nav\.js.*$/, '');
  const tabs = [
    ['Lazaret_sheet.html', 'Sheet'],
    ['Lazaret_lines.html', 'Things he says'],
    ['spells.html', 'Spells'],
    ['combos.html', 'Combos'],
    ['rules.html', 'Rules & situations'],
  ];
  const here = location.pathname.split('/').pop() || 'index.html';
  const nav = document.createElement('nav'); nav.className = 'lz-nav';
  nav.innerHTML = `<a class="brand" href="${base}Lazaret_sheet.html">Lazaret</a>` + tabs.map(([href, label]) =>
    `<a href="${base}${href}"${href === here ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const add = () => { document.body.prepend(nav); const cur = nav.querySelector('[aria-current]'); if (cur) nav.scrollLeft = cur.offsetLeft - 60; };
  document.body ? add() : document.addEventListener('DOMContentLoaded', add);
  // Make the site installable and usable offline (only works over http/https, not file://).
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register(base + 'sw.js');
  if (!document.querySelector('link[rel=manifest]')){ const m = document.createElement('link'); m.rel = 'manifest'; m.href = base + 'manifest.webmanifest'; document.head.append(m); }
})();
