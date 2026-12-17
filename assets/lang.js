// Language menu (docs/design.md « Site en 5 langues », 17 Dec 2026): a <details> that works without this script.
// This only remembers the choice (the home page reads it, see #lang-redirect) and closes the menu on an outside tap or Escape.
for (const menu of document.querySelectorAll('details.lang')) {
  menu.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-lang]');
    if (a) try { localStorage.setItem('clawarat.lang', a.dataset.lang); } catch { /* private mode: the link still works */ }
  });
  document.addEventListener('click', (e) => { if (menu.open && !menu.contains(e.target)) menu.open = false; });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.open) { menu.open = false; menu.querySelector('summary').focus(); }
  });
}
