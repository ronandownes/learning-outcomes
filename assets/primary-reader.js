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
        link, strand: document.getElementById(link.hash.slice(1))
    }));
    const compact = matchMedia('(max-width:48rem)');
    const stages = document.querySelector('thead');
    const measure = () => {
        const inset = compact.matches ? nav.offsetHeight : 0;
        const style = document.documentElement.style;
        style.setProperty('--nav-height', inset + 'px');
        // Match the rendered header, including wrapped labels and text zoom.
        style.setProperty('--stage-height', Math.ceil(stages.getBoundingClientRect().height) + 'px');
    };
    measure();
    if (typeof ResizeObserver !== 'undefined') {
        const size = new ResizeObserver(measure);
        size.observe(nav);
        size.observe(stages);
    }
    else
        addEventListener('resize', measure);
    compact.addEventListener('change', measure);
    // The navigation follows the visible strand, without rewriting the URL on scroll.
    let active;
    function showCurrent() {
        const edge = (compact.matches ? nav.offsetHeight : 0) + 32;
        const last = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        const item = last ? items[items.length - 1] :
            items.reduce((best, row) => row.strand.getBoundingClientRect().top <= edge ? row : best, items[0]);
        if (item.link === active)
            return;
        active?.removeAttribute('aria-current');
        active = item.link;
        active.setAttribute('aria-current', 'location');
    }
    showCurrent();
    addEventListener('scroll', showCurrent, { passive: true });
    addEventListener('resize', showCurrent);
    addEventListener('pageshow', showCurrent);
})();
