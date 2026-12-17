(() => {
  const field = document.getElementById('q');
  const clear = document.getElementById('clear');
  const count = document.getElementById('count');
  const language = document.getElementById('language');
  const skills = [...document.querySelectorAll('details.common')];
  let expanded;

  // Each outcome has both wordings in the same list item. Search both together.
  const normalise = text => text.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const sections = [...document.querySelectorAll('.strand')].map(section => ({
    section,
    units: [...section.querySelectorAll('.unit')].map(unit => {
      const title = section.querySelector('h2').textContent + ' ' + unit.querySelector('summary,h3').textContent;
      const lines = [...unit.querySelectorAll('li')].map(item => ({
        item, text: normalise(title + ' ' + item.textContent)
      }));
      return {unit, lines};
    })
  }));

  function filter() {
    const words = normalise(field.value).split(' ').filter(Boolean);
    const searching = words.length > 0;
    if (searching && !expanded) expanded = skills.filter(detail => detail.open);
    let matches = 0;
    for (const {section, units} of sections) {
      let any = false;
      for (const {unit, lines} of units) {
        let visible = false;
        for (const {item, text} of lines) {
          item.hidden = !words.every(word => text.includes(word));
          if (!item.hidden) {
            visible = true;
            matches++;
          }
        }
        unit.hidden = !visible;
        if (unit.matches('details') && searching) unit.open = visible;
        if (visible) any = true;
      }
      section.hidden = !any;
    }
    if (!searching && expanded) {
      for (const detail of skills) detail.open = expanded.includes(detail);
      expanded = null;
    }
    clear.hidden = !field.value;
    count.textContent = !searching ? '' : matches === 0 ? 'No matches. Try budgeting or wages.'
      : matches === 1 ? '1 match' : matches + ' matches';
  }

  function reset() {
    field.value = '';
    filter();
  }
  function showLanguage() {
    document.body.classList.toggle('simplified', language.checked);
  }
  field.addEventListener('input', filter);
  clear.addEventListener('click', () => { reset(); field.focus(); });
  language.addEventListener('change', showLanguage);
  // Reveal the target before the shared reader opens it and scrolls to it.
  document.querySelector('.index-tree').addEventListener('click', event => {
    if (field.value && event.target.closest('a')) reset();
  }, true);
  window.addEventListener('hashchange', () => {
    if (field.value) reset();
  }, true);
  showLanguage();
  filter();
  document.getElementById('searchbar').hidden = false;
})();
