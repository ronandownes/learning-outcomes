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
        1: 'stem',
        3: 'contents',
        4: 'stem-introduction',
        5: 'ste',
        6: 'ste-preface',
        7: 'ste-introduction',
        8: 'ste-principles',
        9: 'ste-principles-continued',
        10: 'photograph-8',
        11: 'ste-overview',
        12: 'ste-rationale',
        13: 'ste-aims',
        14: 'ste-strands-and-elements',
        15: 'ste-elements',
        16: 'ste-strands',
        17: 'photograph-15',
        18: 'ste-learning-outcomes',
        19: 'ste-key-competencies',
        20: 'ste-competency-attributes',
        21: 'competency-key',
        22: 'nature-of-stem',
        23: 'living-things',
        24: 'materials',
        25: 'energy-and-forces',
        26: 'technology',
        27: 'engineering',
        28: 'photograph-26',
        29: 'ste-in-practice',
        30: 'ste-learning',
        31: 'photograph-29',
        32: 'additional-support-pathways',
        33: 'support-examples',
        34: 'photograph-32',
        35: 'ste-teaching',
        36: 'dialogic-pedagogy',
        37: 'integration',
        38: 'scientific-inquiry',
        39: 'computational-thinking',
        40: 'design-thinking',
        41: 'ste-assessment',
        42: 'assessment-information',
        43: 'using-assessment',
        44: 'ste-toolkit',
        45: 'photograph-43',
        46: 'ste-glossary',
        47: 'ste-glossary-e',
        48: 'ste-glossary-p',
        49: 'photograph-47',
        50: 'ste-references',
        51: 'integrated-stem',
        52: 'integrated-learning',
        53: 'phases',
        54: 'supporting-engagement',
        55: 'prompts',
        56: 'connecting-ste-m',
        57: 'skills',
        58: 'photograph-56',
        59: 'primary-mathematics',
        60: 'photograph-58',
        61: 'introduction',
        62: 'principles',
        63: 'key-competencies',
        64: 'competency-attributes',
        65: 'curriculum-overview',
        66: 'photograph-64',
        67: 'photograph-65',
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
        91: 'photograph-89',
        92: 'assessment',
        93: 'assessment-continuum',
        94: 'contingency-moments',
        95: 'assessment-methods',
        96: 'toolkit',
        97: 'progression-continua',
        98: 'glossary',
        99: 'glossary-m-t',
        100: 'references',
        101: 'photograph-99',
        102: 'back-cover'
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
        if (!key.startsWith('primary-'))
            return;
        const el = doc?.getElementById(hash.slice(1));
        const page = el?.closest('section[data-page]')?.dataset.page;
        if (page)
            return Number(page);
        return Number(Object.keys(primaryPages).find(n => '#' + primaryPages[Number(n)] === hash)) ||
            (key === 'primary-coding' ? 26 : key === 'primary-science' ? 22 : 80);
    }
    MathsLinks.sourcePage = sourcePage;
})(MathsLinks || (MathsLinks = {}));
