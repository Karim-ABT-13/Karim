// --- 1. Theme Toggle Logic ---
const themeToggleBtn = document.getElementById('theme-toggle');
const sunIcon = document.getElementById('sun-icon');
const moonIcon = document.getElementById('moon-icon');
const htmlElement = document.documentElement;

const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = htmlElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
});

function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
        sunIcon.style.display = 'block';
        moonIcon.style.display = 'none';
    } else {
        sunIcon.style.display = 'none';
        moonIcon.style.display = 'block';
    }
}

// --- 2. Bilingual Translation Logic (EN / FR) ---
const translations = {
    en: {
        availability: "Available for freelance & projects",
        hero_title: "Hi, I'm Karim — Web Developer & Founder of ZIRLEX.",
        hero_desc: "I build fast, clean, and functional web applications, custom websites, and automation solutions tailored for modern businesses and institutions.",
        btn_work: "View Selected Work",
        btn_contact: "Get in Touch",
        projects_title: "Selected Projects",
        p1_title: "Vocational Training Centers Platform",
        p1_desc: "An informational and administrative web portal designed for vocational training centers, featuring specialty catalogs, student registration guides, and responsive mobile access.",
        p2_title: "ZIRLEX — Digital & AI Agency",
        p2_desc: "Official website for ZIRLEX, showcasing custom web development, Discord & WhatsApp automation bots, and AI integration services with a sleek minimalist aesthetic.",
        p3_title: "Upcoming Project / Custom Template",
        p3_desc: "Reserved space for my next web application or SaaS release. Easily customizable with project details, live demo URL, and tech stack.",
        tag_soon: "In Progress",
        skills_title: "Technologies & Focus",
        contact_title: "Let's build something together.",
        contact_desc: "Have a project in mind or need a modern website for your business? Reach out through any of the platforms below.",
        footer_note: "Built with clean code & minimalism."
    },
    fr: {
        availability: "Disponible pour projets & freelance",
        hero_title: "Salut, je suis Karim — Développeur Web & Fondateur de ZIRLEX.",
        hero_desc: "Je conçois des applications web rapides, épurées et fonctionnelles, ainsi que des sites sur mesure et des solutions d'automatisation pour les entreprises et institutions.",
        btn_work: "Voir mes projets",
        btn_contact: "Me contacter",
        projects_title: "Projets Sélectionnés",
        p1_title: "Plateforme des Centres de Formation Professionnelle",
        p1_desc: "Un portail web informatif et administratif conçu pour les centres de formation professionnelle, incluant le catalogue des spécialités, les guides d'inscription et un accès mobile adaptatif.",
        p2_title: "ZIRLEX — Agence Digitale & IA",
        p2_desc: "Site officiel de ZIRLEX présentant le développement web sur mesure, les bots d'automatisation Discord & WhatsApp et les solutions d'IA avec un design minimaliste.",
        p3_title: "Projet à Venir / Modèle Sur Mesure",
        p3_desc: "Espace réservé pour ma prochaine application web ou solution SaaS. Facilement personnalisable avec les détails du projet et le lien de démonstration.",
        tag_soon: "En cours",
        skills_title: "Technologies & Domaines",
        contact_title: "Construisons quelque chose ensemble.",
        contact_desc: "Vous avez un projet en tête ou besoin d'un site web moderne pour votre activité ? Contactez-moi via l'une des plateformes ci-dessous.",
        footer_note: "Conçu avec un code propre et minimaliste."
    }
};

const langToggleBtn = document.getElementById('lang-toggle');
const langLabel = document.getElementById('lang-label');
let currentLang = localStorage.getItem('lang') || 'en';

applyLanguage(currentLang);

langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'fr' : 'en';
    localStorage.setItem('lang', currentLang);
    applyLanguage(currentLang);
});

function applyLanguage(lang) {
    htmlElement.setAttribute('lang', lang);
    langLabel.textContent = lang === 'en' ? 'FR' : 'EN';
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}
