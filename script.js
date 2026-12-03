
// ==============================
// MOBILE NAVIGATION
// ==============================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

document.addEventListener("click", (event) => {
    if (!navLinks.contains(event.target) && !menuBtn.contains(event.target)) {
        navLinks.classList.remove("active");
    }
});


// ==============================
// LANGUAGE SYSTEM
// ==============================

const translations = {

    en: {
        navProblems: "Problems",
        navProcess: "Process",
        navWork: "Work",
        navStack: "Stack",
        navAbout: "About",
        navContact: "Contact",
        navTalk: "Let's talk ↗",

        available: "AVAILABLE FOR NEW PROJECTS",
        location: "BASED IN ALGERIA · WORKING WORLDWIDE",
        heroEyebrow: "SOFTWARE DEVELOPER / DIGITAL CREATOR",
        heroHello: "Hello, I'm",
        heroDescription: "I build digital experiences with a focus on clean design, thoughtful details and meaningful functionality.",
        explore: "Explore my work",
        moreAbout: "More about me",
        imageCaption: "THE PERSON BEHIND THE CODE",
        scroll: "SCROLL TO EXPLORE",

        introLabel: "INTRODUCTION",
        introTitle: "Turning ideas into digital experiences, one line of code at a time.",
        introDescription: "I am a developer interested in building useful, modern and visually thoughtful websites. I believe great digital experiences come from the balance between design, functionality and attention to detail.",

        problemsLabel: "WHAT I FOCUS ON",
        problemsTitle: "Good design should solve real problems.",
        problemsDescription: "Digital experiences should be more than just attractive. They should make things easier, clearer and more accessible.",

        problem1Title: "Digital Presence",
        problem1Text: "Helping ideas and businesses establish a clear and professional online presence.",
        problem1Tag: "WEB EXPERIENCE",

        problem2Title: "User Experience",
        problem2Text: "Creating interfaces that feel natural, intuitive and easy to navigate.",
        problem2Tag: "USABILITY",

        problem3Title: "Responsive Design",
        problem3Text: "Building layouts that adapt smoothly to different screens and devices.",
        problem3Tag: "ACCESSIBILITY",

        problem4Title: "Continuous Improvement",
        problem4Text: "Learning, experimenting and refining every detail to create better digital products.",
        problem4Tag: "GROWTH",

        processLabel: "MY PROCESS",
        processTitle: "From an idea to a finished experience.",
        processDescription: "A simple approach that keeps every project organized and focused.",

        step1Title: "Understanding",
        step1Text: "Understanding the idea, goals and the people who will use the product.",
        step2Title: "Planning & Design",
        step2Text: "Organizing the structure and shaping the visual direction.",
        step3Title: "Development",
        step3Text: "Turning the design into a functional and responsive website.",
        step4Title: "Testing & Refinement",
        step4Text: "Testing different screens, fixing issues and improving details.",

        workLabel: "SELECTED WORK",
        workTitle: "Ideas are better when they become real.",
        workDescription: "A space for selected projects, experiments and things I build.",
        workEmptyTitle: "More work coming soon.",
        workEmptyText: "New projects and experiments will be featured here.",

        stackLabel: "TECH STACK",
        stackTitle: "Tools I use to bring ideas to life.",
        stackDescription: "Technologies I work with and continue to explore.",

        aboutLabel: "ABOUT & JOURNEY",
        aboutTitle: "Always curious. Always building.",
        aboutBig: "I believe progress is built through curiosity, consistency and the courage to create.",
        aboutText: "My journey in technology is driven by a passion for learning how things work and turning that knowledge into real projects. Every challenge is an opportunity to improve.",

        journey1Title: "The Beginning",
        journey1Text: "Discovering programming and the world of technology.",
        journey2Title: "Learning by Building",
        journey2Text: "Practicing through personal projects and experiments.",
        journey3Title: "What's Next",
        journey3Text: "Expanding my skills and building more meaningful products.",

        contactLabel: "GET IN TOUCH",
        contactEyebrow: "HAVE AN IDEA?",
        contactTitle: "Let's make something meaningful.",
        contactDescription: "Have a project, an opportunity or simply want to connect? I'd be happy to hear from you.",
        contactButton: "Get in touch",

        footerLocation: "BASED IN ALGERIA",
        footerAvailability: "OPEN TO NEW OPPORTUNITIES",
        rights: "All rights reserved.",
        backTop: "BACK TO TOP ↑"
    },

    fr: {
        navProblems: "Problèmes",
        navProcess: "Processus",
        navWork: "Projets",
        navStack: "Technologies",
        navAbout: "À propos",
        navContact: "Contact",
        navTalk: "Parlons ↗",

        available: "DISPONIBLE POUR DE NOUVEAUX PROJETS",
        location: "BASÉ EN ALGÉRIE · DISPONIBLE À L'INTERNATIONAL",
        heroEyebrow: "DÉVELOPPEUR LOGICIEL / CRÉATEUR DIGITAL",
        heroHello: "Bonjour, je suis",
        heroDescription: "Je crée des expériences numériques en mettant l'accent sur un design épuré, des détails soignés et des fonctionnalités utiles.",
        explore: "Découvrir mes projets",
        moreAbout: "En savoir plus",
        imageCaption: "LA PERSONNE DERRIÈRE LE CODE",
        scroll: "DÉFILER POUR EXPLORER",

        introLabel: "INTRODUCTION",
        introTitle: "Transformer des idées en expériences numériques, une ligne de code à la fois.",
        introDescription: "Je suis un développeur intéressé par la création de sites web utiles, modernes et visuellement soignés. Je crois que les meilleures expériences numériques reposent sur l'équilibre entre design, fonctionnalité et attention aux détails.",

        problemsLabel: "MES DOMAINES D'INTÉRÊT",
        problemsTitle: "Un bon design doit résoudre de vrais problèmes.",
        problemsDescription: "Les expériences numériques ne doivent pas seulement être esthétiques. Elles doivent rendre les choses plus simples, plus claires et plus accessibles.",

        problem1Title: "Présence numérique",
        problem1Text: "Aider les idées et les entreprises à établir une présence en ligne claire et professionnelle.",
        problem1Tag: "EXPÉRIENCE WEB",

        problem2Title: "Expérience utilisateur",
        problem2Text: "Créer des interfaces naturelles, intuitives et faciles à utiliser.",
        problem2Tag: "ERGONOMIE",

        problem3Title: "Design responsive",
        problem3Text: "Créer des mises en page qui s'adaptent à différents écrans et appareils.",
        problem3Tag: "ACCESSIBILITÉ",

        problem4Title: "Amélioration continue",
        problem4Text: "Apprendre, expérimenter et perfectionner chaque détail pour créer de meilleurs produits numériques.",
        problem4Tag: "ÉVOLUTION",

        processLabel: "MON PROCESSUS",
        processTitle: "D'une idée à une expérience aboutie.",
        processDescription: "Une approche simple pour garder chaque projet organisé et concentré.",

        step1Title: "Compréhension",
        step1Text: "Comprendre l'idée, les objectifs et les futurs utilisateurs du produit.",
        step2Title: "Planification et design",
        step2Text: "Organiser la structure et définir la direction visuelle.",
        step3Title: "Développement",
        step3Text: "Transformer le design en un site web fonctionnel et responsive.",
        step4Title: "Tests et amélioration",
        step4Text: "Tester différents écrans, corriger les problèmes et améliorer les détails.",

        workLabel: "PROJETS SÉLECTIONNÉS",
        workTitle: "Les idées prennent vie lorsqu'on les réalise.",
        workDescription: "Un espace dédié à mes projets, expériences et créations.",
        workEmptyTitle: "De nouveaux projets bientôt.",
        workEmptyText: "De nouveaux projets et expérimentations seront présentés ici.",

        stackLabel: "TECHNOLOGIES",
        stackTitle: "Les outils que j'utilise pour concrétiser mes idées.",
        stackDescription: "Les technologies que j'utilise et que je continue à explorer.",

        aboutLabel: "À PROPOS ET PARCOURS",
        aboutTitle: "Toujours curieux. Toujours en création.",
        aboutBig: "Je crois que le progrès repose sur la curiosité, la régularité et le courage de créer.",
        aboutText: "Mon parcours dans la technologie est guidé par la passion d'apprendre comment les choses fonctionnent et de transformer ces connaissances en projets concrets. Chaque défi est une occasion de progresser.",

        journey1Title: "Le début",
        journey1Text: "Découverte de la programmation et du monde de la technologie.",
        journey2Title: "Apprendre en créant",
        journey2Text: "Pratiquer à travers des projets personnels et des expérimentations.",
        journey3Title: "La suite",
        journey3Text: "Développer mes compétences et créer des produits plus utiles.",

        contactLabel: "CONTACT",
        contactEyebrow: "UNE IDÉE EN TÊTE ?",
        contactTitle: "Créons quelque chose qui a du sens.",
        contactDescription: "Vous avez un projet, une opportunité ou souhaitez simplement échanger ? Je serais ravi d'en discuter.",
        contactButton: "Me contacter",

        footerLocation: "BASÉ EN ALGÉRIE",
        footerAvailability: "OUVERT AUX NOUVELLES OPPORTUNITÉS",
        rights: "Tous droits réservés.",
        backTop: "RETOUR EN HAUT ↑"
    }
};


// ==============================
// APPLY LANGUAGE
// ==============================

const languageBtn = document.getElementById("languageBtn");

let currentLanguage = "en";

function changeLanguage(language) {

    currentLanguage = language;

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }

    });

    document.documentElement.lang = language;

    languageBtn.textContent = language === "en" ? "FR" : "EN";
}

languageBtn.addEventListener("click", () => {

    const nextLanguage = currentLanguage === "en" ? "fr" : "en";

    changeLanguage(nextLanguage);

});


// ==============================
// SCROLL REVEAL
// ==============================

const revealElements = document.querySelectorAll(
    ".section-heading, .intro, .problem-card, .process-item, .work-empty, .stack-item, .about-grid, .contact-content"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});


// ==============================
// CURRENT YEAR
// ==============================

document.getElementById("year").textContent = new Date().getFullYear();


// ==============================
// INITIALIZE
// ==============================

changeLanguage("en");
