"use strict";
// tsc assets/primary-reader.ts --strict --target es2020 --lib es2020,dom,dom.iterable
// One continuous text in print order. Subject links are entry points, not copies.
(() => {
    const subject = new URLSearchParams(location.search).get('subject');
    const start = subject === 'science' ? 'nature-of-stem' :
        subject === 'coding' ? 'coding' : subject === 'stem' ? 'contents' : 'number';
    const root = document.documentElement;
    const rail = document.querySelector('aside');
    const subjects = rail.querySelector('.subjects');
    const nav = rail.querySelector('.strands');
    const compact = matchMedia('(max-width:48rem)');
    const areas = ['stem', 'science', 'integrated', 'maths'];
    const pages = Array.from(document.querySelectorAll('main > section[data-page]'));
    const targets = Array.from(document.querySelectorAll('main > section[data-page], .topic, .progression[id]'));
    const links = new Map();
    for (const link of nav.querySelectorAll('a'))
        links.set(link.hash.slice(1), link);
    const menu = document.createElement('select');
    menu.className = 'context-nav';
    menu.setAttribute('aria-label', 'Go to a curriculum section');
    const addGroup = (title, entries) => {
        const group = document.createElement('optgroup');
        group.label = title;
        for (const [label, id] of entries)
            group.append(new Option(label, id));
        menu.append(group);
    };
    addGroup('Primary STEM', [['Maths · Number', 'number'], ['Science · Nature of STEM', 'nature-of-stem'], ['Coding', 'coding'],
        ['Computational thinking', 'computational-thinking'], ['Key to initials', 'competency-key'],
        ['Integrated STEM', 'integrated-stem'], ['Source and licence', 'stem']]);
    for (const [i, title] of ['Specification', 'Science, Technology and Engineering', 'Integrated STEM', 'Mathematics'].entries()) {
        const entries = [];
        for (const [id, link] of links) {
            if (link.closest('#' + areas[i] + '-links') && !Array.from(menu.options).some(option => option.value === id))
                entries.push([link.textContent, id]);
        }
        addGroup(title, entries);
    }
    subjects.append(menu);
    function jump(id) {
        const target = document.getElementById(id);
        if (!target)
            return;
        if (location.hash === '#' + id)
            target.scrollIntoView({ block: 'start' });
        else
            location.hash = id;
        target.focus({ preventScroll: true });
    }
    menu.onchange = () => jump(menu.value);
    const measure = () => root.style.setProperty('--nav-height', (compact.matches ? subjects.offsetHeight : 0) + 'px');
    root.classList.add('ready');
    measure();
    if (typeof ResizeObserver !== 'undefined')
        new ResizeObserver(measure).observe(subjects);
    compact.addEventListener('change', measure);
    // The text of Table 4 is also the accessible key for every STE code.
    const key = new Map();
    for (const row of document.querySelectorAll('#competencies tbody tr')) {
        key.set(row.cells[0].textContent, row.cells[1].textContent);
    }
    const note = document.createElement('span');
    note.className = 'competency-info';
    note.id = 'competency-info';
    note.setAttribute('role', 'status');
    const legend = document.createElement('a');
    legend.href = '#competency-key';
    legend.textContent = 'Table 4 · All initials';
    let opened;
    function closeNote() {
        opened?.setAttribute('aria-expanded', 'false');
        opened = undefined;
        note.remove();
    }
    for (const code of document.querySelectorAll('.codes a')) {
        const name = key.get(code.textContent);
        code.title = name;
        code.setAttribute('aria-label', code.textContent + ' · ' + name);
        code.setAttribute('aria-expanded', 'false');
        code.addEventListener('click', event => {
            if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey)
                return;
            event.preventDefault();
            const toggle = opened !== code;
            closeNote();
            if (!toggle)
                return;
            opened = code;
            code.setAttribute('aria-expanded', 'true');
            code.closest('li').append(note);
            note.replaceChildren(code.textContent + ' · ' + name, legend);
            note.scrollIntoView({ block: 'nearest', container: 'nearest' });
        });
    }
    document.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !opened)
            return;
        event.preventDefault();
        opened.focus({ preventScroll: true });
        closeNote();
    });
    document.addEventListener('click', event => {
        if (opened && !event.target.closest('.codes, .competency-info'))
            closeNote();
    });
    // Track the reading position independently of browser history and of the
    // sidebar's preferred order (e.g. Number is pinned above Algebra).
    let active;
    function update() {
        if (innerHeight === 0)
            return;
        const edge = (compact.matches ? subjects.offsetHeight : 0) + 32;
        let low = 0, high = targets.length;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (targets[mid].getBoundingClientRect().top <= edge)
                low = mid + 1;
            else
                high = mid;
        }
        const here = targets[Math.max(0, low - 1)];
        if (here === active)
            return;
        active = here;
        const page = Number(here.closest('[data-page]').dataset.page);
        const area = page < 5 ? 'stem' : page < 51 ? 'science' : page < 59 ? 'integrated' : 'maths';
        const current = here.id === 'coding' || here.id === 'computational-thinking' ? 'coding' : area;
        for (const name of areas)
            document.getElementById(name + '-links').hidden = area !== name;
        for (const el of rail.querySelectorAll('[aria-current]'))
            el.removeAttribute('aria-current');
        const subjectLink = subjects.querySelector('[data-maths-course="primary-' + current + '"]');
        (subjectLink ?? subjects.querySelector('.contents')).setAttribute('aria-current', 'location');
        let index = Math.max(0, low - 1);
        while (index > 0 && !links.has(targets[index].id))
            index--;
        const link = links.get(targets[index].id);
        const branch = link.closest('.branch').querySelector('a');
        branch.setAttribute('aria-current', 'location');
        link.setAttribute('aria-current', 'location');
        menu.value = targets[index].id;
        if (!compact.matches) {
            const box = rail.getBoundingClientRect();
            const item = link.getBoundingClientRect();
            if (item.bottom > box.bottom)
                rail.scrollTop += item.bottom - box.bottom + 12;
            if (item.top < box.top)
                rail.scrollTop -= box.top - item.top + 12;
        }
        document.dispatchEvent(new CustomEvent('primary-location', { detail: '#' + here.id }));
    }
    // Accept both human-readable fragments and old PDF viewer bookmarks.
    const initial = () => {
        const raw = location.hash.slice(1);
        const page = /^page=(\d+)$/.exec(raw);
        const target = page ? pages.find(el => el.dataset.page === page[1]) : document.getElementById(raw);
        const focus = target || document.getElementById(start);
        if (focus.id === 'coding' && !raw)
            history.replaceState(history.state, '', '#coding');
        const inset = compact.matches ? subjects.offsetHeight : 0;
        const margin = parseFloat(getComputedStyle(focus).scrollMarginTop) || 0;
        scrollTo(0, scrollY + focus.getBoundingClientRect().top - inset - margin);
        update();
    };
    addEventListener('hashchange', () => { closeNote(); initial(); });
    addEventListener('scroll', update, { passive: true });
    addEventListener('resize', () => { measure(); update(); });
    initial();
    addEventListener('load', initial, { once: true });
})();
