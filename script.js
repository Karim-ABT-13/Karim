// --- Theme Toggle (Light / Dark) ---
const themeToggle = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');
const rootEl = document.documentElement;

const savedTheme = localStorage.getItem('karim_theme') || 'light';
applyTheme(savedTheme);

themeToggle.addEventListener('click', () => {
    const current = rootEl.getAttribute('data-theme');
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
});

function applyTheme(theme) {
    rootEl.setAttribute('data-theme', theme);
    localStorage.setItem('karim_theme', theme);

    if (theme === 'dark') {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
}

// --- Bilingual Copy (EN / FR) ---
const copy = {
    en: {
        name_heading: "Karim",
        role_line: "Web Developer & Founder of ZIRLEX",
        nav_about: "About",
        nav_projects: "Projects",
        nav_contact: "Contact",
        sec_about: "01. About Me",
        about_p1: "> I build web applications, tailored websites, and practical digital tools with a focus on clarity, speed, and real-world utility.",
        about_p2: "Through ZIRLEX, I work on web development, bots, and AI-driven workflows while continuously sharpening my engineering skills across frontend craft and Python.",
        about_p3: "Outside of shipping code, I spend time training, studying, and testing ideas from scratch.",
        puzzle_label: "Quick logic check — order 1 to 8",
        puzzle_shuffle: "Shuffle",
        puzzle_hint: "Tap a tile next to the empty space to slide it.",
        puzzle_solved: "Solved. Clean sequence.",
        sec_projects: "02. Projects",
        p1_title: "Vocational Training Centers Platform",
        p1_desc: "Web platform built for vocational training centers to present programs, specializations, schedules, and student information in a structured, mobile-ready interface.",
        p2_title: "ZIRLEX",
        p2_desc: "Digital agency and studio focused on custom web development, Discord and WhatsApp automation bots, and AI integrations.",
        p3_title: "Next Project Slot (Editable)",
        p3_desc: "Reserved slot ready to be updated later with your next product, SaaS tool, or client build.",
        p3_tag1: "Upcoming",
        p3_tag2: "Customizable",
        link_demo: "Link",
        link_code: "Code",
        sec_contact: "03. Contact",
        contact_intro: "Open to web development work, collaborations, and new builds.",
        footer_rights: "© 2026 Karim. All rights reserved."
    },
    fr: {
        name_heading: "Karim",
        role_line: "Développeur Web & Fondateur de ZIRLEX",
        nav_about: "À propos",
        nav_projects: "Projets",
        nav_contact: "Contact",
        sec_about: "01. À propos",
        about_p1: "> Je conçois des applications web, des sites sur mesure et des outils numériques utiles avec un accent sur la clarté, la rapidité et l'usage réel.",
        about_p2: "Avec ZIRLEX, je travaille sur le développement web, les bots et l'automatisation IA tout en développant mes compétences en frontend et en Python.",
        about_p3: "En dehors du code, je m'entraîne, j'étudie et je teste de nouvelles idées.",
        puzzle_label: "Mini défi logique — ordonner de 1 à 8",
        puzzle_shuffle: "Mélanger",
        puzzle_hint: "Touchez une case adjacente à l'espace vide pour la déplacer.",
        puzzle_solved: "Résolu. Séquence validée.",
        sec_projects: "02. Projets",
        p1_title: "Plateforme des Centres de Formation Professionnelle",
        p1_desc: "Plateforme web conçue pour les centres de formation professionnelle afin de présenter les filières, programmes et informations étudiants sur mobile et ordinateur.",
        p2_title: "ZIRLEX",
        p2_desc: "Studio et agence numérique spécialisée dans le développement web sur mesure, les bots Discord et WhatsApp et l'intégration de solutions IA.",
        p3_title: "Prochain Projet (Modifiable)",
        p3_desc: "Emplacement réservé pour mettre à jour ultérieurement votre prochain produit, outil SaaS ou projet client.",
        p3_tag1: "À venir",
        p3_tag2: "Modifiable",
        link_demo: "Lien",
        link_code: "Code",
        sec_contact: "03. Contact",
        contact_intro: "Disponible pour des projets web, collaborations et nouvelles créations.",
        footer_rights: "© 2026 Karim. Tous droits réservés."
    }
};

const langToggle = document.getElementById('lang-toggle');
const langLabel = document.getElementById('lang-label');
let currentLang = localStorage.getItem('karim_lang') || 'en';
let solvedFlag = false;

applyLang(currentLang);

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    applyLang(currentLang);
});

function applyLang(lang) {
    rootEl.setAttribute('lang', lang);
    localStorage.setItem('karim_lang', lang);
    langLabel.textContent = lang === 'en' ? 'FR' : 'EN';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (copy[lang][key]) {
            el.textContent = copy[lang][key];
        }
    });

    updatePuzzleStatus();
}

// --- 3x3 Sliding Tile Puzzle ---
const puzzleBoard = document.getElementById('puzzle-board');
const puzzleReset = document.getElementById('puzzle-reset');
const puzzleStatus = document.getElementById('puzzle-status');

const goalState = [1, 2, 3, 4, 5, 6, 7, 8, 0];
let tiles = [1, 2, 3, 4, 5, 6, 7, 0, 8]; // 1 move away or shuffled

function shuffleTiles() {
    tiles = [...goalState];
    let emptyIdx = 8;
    let previousEmpty = -1;

    for (let step = 0; step < 36; step++) {
        const neighbors = getNeighbors(emptyIdx).filter((n) => n !== previousEmpty);
        const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
        [tiles[emptyIdx], tiles[pick]] = [tiles[pick], tiles[emptyIdx]];
        previousEmpty = emptyIdx;
        emptyIdx = pick;
    }

    if (isSolved()) {
        shuffleTiles();
        return;
    }

    solvedFlag = false;
    renderBoard();
    updatePuzzleStatus();
}

function getNeighbors(idx) {
    const row = Math.floor(idx / 3);
    const col = idx % 3;
    const result = [];

    if (row > 0) result.push(idx - 3);
    if (row < 2) result.push(idx + 3);
    if (col > 0) result.push(idx - 1);
    if (col < 2) result.push(idx + 1);

    return result;
}

function isSolved() {
    return goalState.every((val, idx) => tiles[idx] === val);
}

function updatePuzzleStatus() {
    if (!puzzleStatus) return;
    puzzleStatus.textContent = solvedFlag
        ? copy[currentLang].puzzle_solved
        : copy[currentLang].puzzle_hint;
}

function renderBoard() {
    puzzleBoard.innerHTML = '';
    const emptyIdx = tiles.indexOf(0);
    const movableSet = new Set(getNeighbors(emptyIdx));

    tiles.forEach((value, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tile-btn';

        if (value === 0) {
            btn.classList.add('empty-tile');
            btn.setAttribute('aria-label', 'Empty tile');
        } else {
            btn.textContent = String(value);
            btn.addEventListener('click', () => {
                if (!movableSet.has(idx)) return;
                [tiles[emptyIdx], tiles[idx]] = [tiles[idx], tiles[emptyIdx]];
                solvedFlag = isSolved();
                renderBoard();
                updatePuzzleStatus();
            });
        }

        puzzleBoard.appendChild(btn);
    });
}

puzzleReset.addEventListener('click', shuffleTiles);
renderBoard();
updatePuzzleStatus();
