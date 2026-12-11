// Shared helpers for the app pages.
function slug(s){ return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
function toast(msg){
  let t = document.querySelector('.toast');
  if (!t){ t = document.createElement('div'); t.className = 'toast'; document.body.append(t); }
  t.textContent = msg || 'Copied'; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 900);
}
function copy(text){ if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => toast(), () => toast()); else toast(); }
function esc(s){ return String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
// Render one or more markdown texts into el, give every h2 an id and build a jump list.
function renderMarkdown(el, texts){
  el.innerHTML = texts.map(t => marked.parse(t)).join('');
  // Links to other pages' anchors: "Combos" mentions get linked where an id exists on combos.html.
  const hs = [...el.querySelectorAll('h2')];
  hs.forEach(h => h.id = slug(h.textContent));
  if (hs.length > 3){
    const toc = document.createElement('div'); toc.className = 'lz-toc';
    toc.innerHTML = hs.map(h => `<a href="#${h.id}">${esc(h.textContent.replace(/^\d+\.\s*/, ''))}</a>`).join('');
    el.querySelector('h1') ? el.querySelector('h1').after(toc) : el.prepend(toc);
  }
  if (location.hash){ const t = document.getElementById(location.hash.slice(1)); if (t) t.scrollIntoView(); }
}
