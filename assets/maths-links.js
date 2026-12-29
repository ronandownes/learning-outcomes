"use strict";
// tsc assets/maths-links.ts --strict --target es2020 --lib es2020,dom
// A bookmark to a strand should open the on-site text even if it used to be a PDF page.
var MathsLinks;
(function (MathsLinks) {
    const juniorPages = {
        1: '', 2: 'contents', 13: 'expectations', 14: 'unifying-strand', 15: 'number-strand',
        16: 'number-strand', 17: 'geometry-and-trigonometry-strand',
        18: 'algebra-and-functions-strand', 19: 'algebra-and-functions-strand',
        20: 'statistics-and-probability-strand'
    };
    const primaryPages = {
        61: 'introduction',
        62: 'principles',
        63: 'key-competencies',
        64: 'competency-attributes',
        65: 'curriculum-overview',
        68: 'rationale',
        69: 'every-child-is-mathematical',
        70: 'aims',
        71: 'strands-and-elements',
        72: 'figure-6',
        73: 'elements',
        74: 'connections-across-strands',
        75: 'number-connections',
        76: 'learning-outcomes',
        77: 'algebra',
        78: 'data-and-chance',
        79: 'measures',
        80: 'number',
        81: 'shape-and-space',
        82: 'curriculum-in-practice',
        83: 'learning-primary-mathematics',
        84: 'teaching-primary-mathematics',
        85: 'interconnectivity',
        86: 'fostering-productive-disposition',
        87: 'encouraging-playfulness',
        88: 'emphasising-mathematical-modeling',
        89: 'using-cognitively-challenging-tasks',
        90: 'promoting-maths-talk',
        92: 'assessment',
        93: 'assessment-continuum',
        94: 'contingency-moments',
        95: 'assessment-methods',
        96: 'toolkit',
        97: 'progression-continua',
        98: 'glossary',
        99: 'glossary-m-t',
        100: 'references'
    };
    function resolve(key, hash) {
        const page = /^#page=(\d+)$/.exec(hash);
        if (!page)
            return hash;
        const anchors = key === 'jc-maths' ? juniorPages : primaryPages;
        const id = anchors[Number(page[1])];
        // Other sections of the specification remain available from the source link.
        return id === undefined ? hash : id ? '#' + id : '';
    }
    MathsLinks.resolve = resolve;
    function sourcePage(key, hash, doc) {
        const explicit = /^#page=(\d+)$/.exec(hash);
        if (explicit)
            return Number(explicit[1]);
        if (key !== 'primary-maths')
            return;
        const el = doc?.getElementById(hash.slice(1));
        const page = el?.closest('section[data-page]')?.dataset.page;
        if (page)
            return Number(page);
        return Number(Object.keys(primaryPages).find(n => '#' + primaryPages[Number(n)] === hash)) || 80;
    }
    MathsLinks.sourcePage = sourcePage;
})(MathsLinks || (MathsLinks = {}));
