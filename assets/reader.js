(() => {
  const menu = document.getElementById('strand-menu');
  const tree = menu.querySelector('.index-tree');
  const wideScreen = window.matchMedia('(min-width: 52rem)');
  const indexLinks = new Map(Array.from(tree.querySelectorAll('a:not([data-reference])'),
    link => [link.hash.slice(1), link]));
  let currentLink;

  function setMenuForWidth() {
    menu.open = wideScreen.matches;
  }

  function showInIndex(link) {
    for (let row = link.closest('li'); row && tree.contains(row); row = row.parentElement.closest('li')) {
      const group = row.querySelector(':scope > details.index-group');
      if (group) group.open = true;
    }
  }

  function keepIndexLinkVisible() {
    if (!menu.open || !currentLink || !currentLink.getClientRects().length) return;
    const frame = tree.getBoundingClientRect();
    const item = currentLink.getBoundingClientRect();
    if (item.top < frame.top) tree.scrollTop += item.top - frame.top - 4;
    else if (item.bottom > frame.bottom) tree.scrollTop += item.bottom - frame.bottom + 4;
  }

  function syncIndex() {
    const target = document.getElementById(location.hash.slice(1));
    let entry = target;
    while (entry && !indexLinks.has(entry.id)) entry = entry.parentElement;
    if (currentLink) currentLink.removeAttribute('aria-current');
    currentLink = entry ? indexLinks.get(entry.id) : null;
    if (!currentLink) return;
    const common = target.closest('details.common');
    if (common) common.open = true;
    showInIndex(currentLink);
    currentLink.setAttribute('aria-current', 'location');
    requestAnimationFrame(keepIndexLinkVisible);
  }

  setMenuForWidth();
  document.documentElement.classList.add('enhanced');
  if (!location.hash && wideScreen.matches) { const first = tree.querySelector('.index-group'); if (first) first.open = true; }
  syncIndex();
  window.addEventListener('hashchange', syncIndex);
  wideScreen.addEventListener('change', setMenuForWidth);
  menu.addEventListener('toggle', () => {
    if (menu.open) requestAnimationFrame(keepIndexLinkVisible);
  });

  tree.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const target = document.getElementById(link.hash.slice(1));
    if (!target) return;
    const common = target.closest('details.common');
    if (common) common.open = true;
    if (wideScreen.matches && link.classList.contains('branch-link')) {
      showInIndex(link);
      // Keep keyboard users in the index while they drill down.
      requestAnimationFrame(() => link.focus({preventScroll: true}));
    } else if (!wideScreen.matches) {
      menu.open = false;
    }
    if (link.hash === location.hash) syncIndex();
  });

  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    const group = wideScreen.matches && event.target.closest('details.index-group[open]');
    const closing = group || menu;
    closing.open = false;
    closing.querySelector(':scope > summary').focus();
    event.preventDefault();
  });

  const view = document.getElementById('view');
  if (!view) return;
  const root = document.documentElement;
  const nativeFullscreen = Boolean(document.fullscreenEnabled && root.requestFullscreen);
  function syncView() {
    const focused = document.body.classList.contains('focus');
    const active = Boolean(document.fullscreenElement) || focused;
    const label = nativeFullscreen && !focused
      ? (active ? 'Exit full screen' : 'Full screen')
      : (active ? 'Exit focus view' : 'Focus view');
    view.setAttribute('aria-pressed', String(active));
    view.setAttribute('aria-label', label);
    view.title = label;
  }
  view.addEventListener('click', async () => {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else if (nativeFullscreen && !document.body.classList.contains('focus')) {
      try {
        await root.requestFullscreen();
      } catch {
        document.body.classList.add('focus');
      }
    } else {
      document.body.classList.toggle('focus');
    }
    syncView();
  });
  document.addEventListener('fullscreenchange', syncView);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.body.classList.remove('focus');
      syncView();
    }
  });
  view.hidden = false;
  syncView();
})();
