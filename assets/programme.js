(() => {
  const input = document.querySelector('.tools input');
  const status = document.querySelector('.tools output');
  const results = document.querySelector('#outcomes');
  const menu = document.querySelector('#strand-menu');

  function filter() {
    const query = input.value.trim().toLowerCase();
    let count = 0;
    for (const unit of results.querySelectorAll('.strand')) {
      const before = count;
      const title = unit.querySelector('h2').textContent;
      for (const group of unit.querySelectorAll('article')) {
        const heading = (title + ' ' + group.querySelector('h3').textContent).toLowerCase();
        const all = heading.includes(query);
        const start = count;
        for (const row of group.querySelectorAll('.row')) {
          row.hidden = !all && !row.textContent.toLowerCase().includes(query);
          if (!row.hidden) count++;
        }
        group.hidden = start === count;
      }
      unit.hidden = before === count;
    }
    status.textContent = count === 0 ? 'No matches' : count + (count === 1 ? ' outcome' : ' outcomes');
  }

  function reset() {
    if (!input.value) return;
    input.value = '';
    filter();
  }

  input.addEventListener('input', () => {
    if (window.matchMedia('(max-width: 51.99rem)').matches) menu.open = false;
    filter();
    if (results.getBoundingClientRect().top < 0) results.scrollIntoView();
  });
  document.querySelector('.tools button').addEventListener('click', () => {
    reset();
    input.focus();
  });
  // Make a filtered-out unit available before the browser follows its anchor.
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) reset();
  });
  window.addEventListener('hashchange', () => {
    if (!input.value) return;
    reset();
    document.getElementById(location.hash.slice(1))?.scrollIntoView();
  });
  filter();
})();
