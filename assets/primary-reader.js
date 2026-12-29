"use strict";
// Compile from the repository root with TypeScript 5.9:
// tsc assets/primary-reader.ts --strict --target es2020 --lib es2020,dom,dom.iterable
// The full Mathematics text lives in primary.html so it also works without scripts.
(() => {
    const subject = new URLSearchParams(location.search).get('subject');
    const current = subject === 'science' || subject === 'coding' ? subject : 'maths';
    document.querySelector('[data-maths-course="primary-' + current + '"]').setAttribute('aria-current', 'page');
    // Retain the original direct-source navigation for Science and Coding.
    if (current !== 'maths') {
        const title = current === 'science' ? 'Primary Science, Technology and Engineering' : 'Primary Technology';
        document.querySelector('h1').textContent = title;
        document.title = title + ' · Learning Outcomes';
        const pages = current === 'science'
            ? [['Nature of STEM', 22], ['Living things', 23], ['Materials', 24], ['Energy and forces', 25], ['Technology', 26], ['Engineering', 27]]
            : [['Technology', 26]];
        const strandList = document.getElementById('other-strands');
        const pdf = document.querySelector('#full').href;
        const open = document.querySelector('#open');
        open.href = pdf + '#page=' + pages[0][1];
        open.textContent = 'Open original ' + pages[0][0] + ' outcomes ↗';
        for (const [name, page] of pages) {
            const link = document.createElement('a');
            link.textContent = name + ' · ' + page;
            link.href = pdf + '#page=' + page;
            link.target = '_blank';
            link.rel = 'noopener';
            strandList.append(link);
        }
        strandList.hidden = false;
        document.getElementById('other-source').hidden = false;
        return;
    }
    const nav = document.querySelector('.strands.maths');
    const items = Array.from(nav.querySelectorAll('a'), link => ({
        link, target: document.getElementById(link.hash.slice(1)),
        branch: link.closest('.branch').querySelector('a')
    }));
    const compact = matchMedia('(max-width:48rem)');
    // Keep the five strands visible on narrow screens. A single menu gives
    // direct access to every other section without a tall sticky heading.
    const menu = document.createElement('select');
    menu.className = 'context-nav';
    menu.setAttribute('aria-label', 'Go to a curriculum section');
    menu.add(new Option('Specification', ''));
    for (const group of nav.querySelectorAll('.context')) {
        const list = document.createElement('optgroup');
        const first = group.querySelector('a');
        list.label = first.textContent;
        const seen = new Set();
        for (const link of [...group.querySelectorAll('.units a'), first]) {
            if (seen.has(link.hash))
                continue;
            seen.add(link.hash);
            const option = new Option(link.textContent, link.hash);
            if (link === first)
                list.prepend(option);
            else
                list.append(option);
        }
        menu.append(list);
    }
    nav.append(menu);
    menu.addEventListener('change', () => {
        const dest = menu.value;
        menu.selectedIndex = 0;
        if (!dest)
            return;
        if (location.hash === dest)
            document.getElementById(dest.slice(1))?.scrollIntoView();
        else
            location.hash = dest;
    });
    const measure = () => {
        const inset = compact.matches ? nav.offsetHeight : 0;
        const style = document.documentElement.style;
        style.setProperty('--nav-height', inset + 'px');
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
        const size = new ResizeObserver(measure);
        size.observe(nav);
    }
    else
        addEventListener('resize', measure);
    compact.addEventListener('change', measure);
    // Follow the text without changing the address or adding history on scroll.
    let activeItem;
    function showCurrent() {
        const edge = (compact.matches ? nav.offsetHeight : 0) + 32;
        const atEnd = document.documentElement.scrollHeight > innerHeight &&
            scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
        const item = atEnd ? items[items.length - 1] : items.reduce((best, row) => row.target.getBoundingClientRect().top <= edge ? row : best, items[0]);
        if (item === activeItem)
            return;
        activeItem?.link.removeAttribute('aria-current');
        activeItem?.branch.removeAttribute('aria-current');
        activeItem = item;
        item.branch.setAttribute('aria-current', 'location');
        item.link.setAttribute('aria-current', 'location');
        menu.classList.toggle('current', item.branch.parentElement.classList.contains('context'));
        if (!compact.matches) {
            const rail = nav.closest('aside');
            const box = rail.getBoundingClientRect();
            const row = item.link.getBoundingClientRect();
            if (row.bottom > box.bottom)
                rail.scrollTop += row.bottom - box.bottom + 12;
            if (row.top < box.top)
                rail.scrollTop -= box.top - row.top + 12;
        }
        document.dispatchEvent(new CustomEvent('primary-location', { detail: item.link.hash }));
    }
    showCurrent();
    addEventListener('scroll', showCurrent, { passive: true });
    addEventListener('resize', showCurrent);
    addEventListener('pageshow', showCurrent);
})();
