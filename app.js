/* Karim portfolio — React (UMD + htm, no build step) + GSAP ScrollTrigger + Lenis */
(() => {
const { useState, useEffect, useRef } = React;
const html = htm.bind(React.createElement);
gsap.registerPlugin(ScrollTrigger);
const EMAIL = "YOUR_EMAIL@example.com";
const A = Object.fromEntries(["cfpa", "bmw", "square", "oumrane", "craft"].map((k) => [k, { v: `assets/${k}.mp4`, p: `assets/${k}.jpg` }]));
const ME = "me.jpg";

const PROJECTS = [
  { k: "cfpa", n: "CFPA Karim Saïd", url: "", tags: ["AR / FR", "Filters", "Map"],
    d: { en: "Vocational training center in Draâ El Mizan: specialty filters, gallery, FAQ and a registration page with map.", fr: "Centre de formation à Draâ El Mizan : filtre des spécialités, galerie, FAQ et inscription avec carte.", ar: "مركز تكوين مهني في ذراع الميزان: تصفية التخصصات، معرض صور، أسئلة شائعة وتسجيل مع خريطة." } },
  { k: "bmw", n: "BMW Group concept", url: "", tags: ["AR / FR / EN", "Accordion", "Dark UI"],
    d: { en: "A cinematic concept site in three languages with smooth, expandable brand sections.", fr: "Un site concept cinématique en trois langues, avec des sections de marques dépliables.", ar: "موقع تصوري سينمائي بثلاث لغات مع أقسام علامات تجارية قابلة للتوسيع." } },
  { k: "square", n: "Square Coffee", url: "", tags: ["Menu", "Booking", "Gallery"],
    d: { en: "A café website with a swipeable menu by category, table booking, photo gallery and map.", fr: "Site de café : menu par catégories, réservation, galerie photo et carte.", ar: "موقع مقهى: قائمة طعام حسب الفئات، حجز طاولة، معرض صور وخريطة." } },
  { k: "oumrane", n: "Colonel Oumrane", url: "", tags: ["AR / FR", "Gallery", "Team"],
    d: { en: "Website for a scout group in Frikat: activities gallery, members and a bilingual interface.", fr: "Site d’un groupe scout à Frikat : galerie des activités, membres et interface bilingue.", ar: "موقع فوج كشفي في فريكات: معرض الأنشطة، الأعضاء وواجهة بلغتين." } },
  { k: "craft", n: "Craft Laand", url: "", tags: ["WhatsApp", "Order form", "Showcase"],
    d: { en: "Custom clothing print atelier: services, product showcase and an order form linked to WhatsApp.", fr: "Atelier d’impression sur vêtements : services, produits et commande via WhatsApp.", ar: "ورشة طباعة على الملابس: الخدمات، المنتجات ونموذج طلب مرتبط بواتساب." } },
];

const T = {
  en: { nav: ["Work", "Services", "Process", "About"], next: "FR", avail: "Available for new projects", hello: "Hello, I’m", role: ["I build websites that feel ", "fast, clear and alive."], sub: "Software developer from Algeria, working in Arabic, French and English.", c1: "See my work", c2: "Get in touch", tip: "Grab the badge and swing it",
    stmt: "I turn ideas into useful, modern and carefully detailed websites, for businesses, institutions and people who want to be found online.", st: ["Websites built", "Languages per site", "Responsive"],
    workT: "Selected work", visit: "Visit site ↗", soon: "More soon.", svcT: "What I do", svc: [["Websites", "Clear, fast sites for businesses, schools and local brands."], ["Interfaces", "Interactive UI that feels natural on every screen."], ["Multilingual", "Arabic (RTL), French and English done properly."], ["Motion", "Scroll animation and details that guide the eye."]],
    procT: "How I work", proc: [["Understand", "The idea, the goals and the people who will use it."], ["Design", "Structure first, then the visual direction."], ["Build", "Responsive, accessible code with attention to detail."], ["Refine", "Test on real screens, fix, polish, launch."]],
    aboutT: "Always curious. Always building.", about: ["I’m driven by learning how things work and turning that knowledge into real projects.", "Every project is practice. I keep what works, improve what doesn’t, and ship."],
    contT: "Let’s make something meaningful.", contK: "Have a project?", copy: "Copy email", copied: "Email copied", loc: "Based in Algeria", time: "Local time", rights: "All rights reserved." },
  fr: { nav: ["Projets", "Services", "Méthode", "À propos"], next: "AR", avail: "Disponible pour de nouveaux projets", hello: "Bonjour, je suis", role: ["Je crée des sites ", "rapides, clairs et vivants."], sub: "Développeur logiciel en Algérie, en arabe, français et anglais.", c1: "Voir mes projets", c2: "Me contacter", tip: "Attrape le badge et balance-le",
    stmt: "Je transforme les idées en sites utiles, modernes et soignés, pour les entreprises, institutions et personnes qui veulent être trouvés en ligne.", st: ["Sites réalisés", "Langues par site", "Responsive"],
    workT: "Projets sélectionnés", visit: "Voir le site ↗", soon: "Bientôt plus.", svcT: "Ce que je fais", svc: [["Sites web", "Des sites clairs et rapides pour entreprises, écoles et marques locales."], ["Interfaces", "Une UI interactive, naturelle sur tous les écrans."], ["Multilingue", "Arabe (RTL), français et anglais, bien faits."], ["Animation", "Animations au scroll et détails qui guident le regard."]],
    procT: "Ma méthode", proc: [["Comprendre", "L’idée, les objectifs et les futurs utilisateurs."], ["Concevoir", "La structure d’abord, puis la direction visuelle."], ["Développer", "Un code responsive et accessible, soigné."], ["Affiner", "Tests sur vrais écrans, corrections, lancement."]],
    aboutT: "Toujours curieux. Toujours en création.", about: ["Je suis guidé par l’envie de comprendre comment les choses fonctionnent et d’en faire des projets concrets.", "Chaque projet est un entraînement. Je garde ce qui marche, j’améliore le reste, et je livre."],
    contT: "Créons quelque chose qui a du sens.", contK: "Un projet ?", copy: "Copier l’email", copied: "Email copié", loc: "Basé en Algérie", time: "Heure locale", rights: "Tous droits réservés." },
  ar: { nav: ["الأعمال", "الخدمات", "المنهجية", "نبذة"], next: "EN", avail: "متاح لمشاريع جديدة", hello: "مرحبا، أنا", role: ["أبني مواقع ", "سريعة وواضحة وحيّة."], sub: "مطوّر برمجيات من الجزائر، أعمل بالعربية والفرنسية والإنجليزية.", c1: "شاهد أعمالي", c2: "تواصل معي", tip: "أمسك البطاقة وحرّكها",
    stmt: "أحوّل الأفكار إلى مواقع مفيدة وحديثة ومتقنة التفاصيل، للشركات والمؤسسات وكل من يريد أن يُرى على الإنترنت.", st: ["موقعًا منجزًا", "لغات لكل موقع", "متجاوب"],
    workT: "أعمال مختارة", visit: "زيارة الموقع ↗", soon: "المزيد قريبًا.", svcT: "ماذا أقدّم", svc: [["مواقع إلكترونية", "مواقع واضحة وسريعة للشركات والمدارس والعلامات المحلية."], ["واجهات", "واجهات تفاعلية طبيعية على كل الشاشات."], ["متعدد اللغات", "العربية (RTL) والفرنسية والإنجليزية بإتقان."], ["الحركة", "حركات عند التمرير وتفاصيل توجّه النظر."]],
    procT: "كيف أعمل", proc: [["الفهم", "الفكرة والأهداف ومن سيستخدمها."], ["التصميم", "البنية أولًا ثم الاتجاه البصري."], ["البناء", "كود متجاوب وسهل الوصول بعناية."], ["التحسين", "اختبار على شاشات حقيقية ثم إصلاح وإطلاق."]],
    aboutT: "فضولي دائمًا. أبني دائمًا.", about: ["يقودني شغف فهم كيف تعمل الأشياء وتحويل ذلك إلى مشاريع حقيقية.", "كل مشروع تمرين. أُبقي ما ينجح وأحسّن ما لا ينجح ثم أُطلق."],
    contT: "لنصنع شيئًا ذا معنى.", contK: "لديك مشروع؟", copy: "نسخ الإيميل", copied: "تم نسخ الإيميل", loc: "من الجزائر", time: "الوقت المحلي", rights: "جميع الحقوق محفوظة." },
};
const NEXT = { en: "fr", fr: "ar", ar: "en" };
const TECH = ["HTML5", "CSS3", "JavaScript", "React", "GSAP", "Python", "Git", "GitHub"];

/* ---- Verlet rope with a draggable badge ---- */
function Rope({ t }) {
  const box = useRef();
  useEffect(() => {
    const el = box.current, cv = el.querySelector("canvas"), badge = el.querySelector(".badge"), ctx = cv.getContext("2d");
    const dpr = Math.min(devicePixelRatio || 1, 2), N = 12, AY = -24, S = 30;
    let W, H, Hc, Lr, Ls, P = [], T, B, drag = false, fv = 0.4, m = { x: 0, y: 0 }, raf, tm = 0;
    const init = () => {
      const r = el.getBoundingClientRect(); W = r.width; H = r.height; Hc = badge.offsetHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      Lr = Math.max(130, H - Hc - 70); Ls = (Lr - S) / (N - 1);
      P = Array.from({ length: N }, (_, i) => { const x = W / 2 + i * 4, y = AY + i * Ls; return { x, y, px: x - 3, py: y, w: i ? 1 : 0 }; });
      const R = P[N - 1];
      T = { x: R.x, y: R.y + S, px: R.x - 3, py: R.y + S, w: 1 };
      B = { x: T.x, y: T.y + Hc, px: T.x - 7, py: T.y + Hc, w: 0.3 };
    };
    const local = (e) => { const r = el.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
    const down = (e) => {
      const q = local(e), vx = B.x - T.x, vy = B.y - T.y;
      fv = Math.max(0.1, Math.min(0.9, ((q.x - T.x) * vx + (q.y - T.y) * vy) / (Hc * Hc)));
      drag = true; m = q; badge.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (drag) { m = local(e); return; }
      if (e.target.closest && e.target.closest(".badge")) { B.px -= (e.movementX || 0) * 0.9; B.py -= (e.movementY || 0) * 0.3; }
    };
    const up = () => { drag = false; };
    badge.addEventListener("pointerdown", down); addEventListener("pointermove", move); addEventListener("pointerup", up); addEventListener("pointercancel", up);
    const solve = (a, b, len) => {
      const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1, k = (d - len) / d, s = a.w + b.w;
      a.x += dx * k * a.w / s; a.y += dy * k * a.w / s; b.x -= dx * k * b.w / s; b.y -= dy * k * b.w / s;
    };
    const step = () => {
      tm += 0.016;
      const R = P[N - 1], pts = P.concat(T, B), reach = Lr + fv * Hc;
      if (drag) {
        let dx = m.x - W / 2, dy = m.y - AY; const d = Math.hypot(dx, dy);
        if (d > reach) { dx *= reach / d; dy *= reach / d; }
        m = { x: Math.max(30, Math.min(W - 30, W / 2 + dx)), y: AY + dy };
      } else B.x += Math.sin(tm * 0.8) * 0.03;
      for (let s = 0; s < 2; s++) {
        pts.forEach((p, i) => { if (!i) return; const vx = (p.x - p.px) * 0.993, vy = (p.y - p.py) * 0.993; p.px = p.x; p.py = p.y; p.x += vx; p.y += vy + (p === B ? 0.45 : 0.2); });
        for (let k = 0; k < 16; k++) {
          P[0].x = W / 2; P[0].y = AY;
          for (let i = 0; i < N - 1; i++) solve(P[i], P[i + 1], Ls);
          solve(R, T, S); solve(T, B, Hc);
          const d = Math.hypot(B.x - T.x, B.y - T.y) || 1;
          R.x += (T.x - ((B.x - T.x) / d) * S - R.x) * 0.5; R.y += (T.y - ((B.y - T.y) / d) * S - R.y) * 0.5;
          if (drag) { const dx = m.x - (T.x + (B.x - T.x) * fv), dy = m.y - (T.y + (B.y - T.y) * fv); T.x += dx; T.y += dy; B.x += dx; B.y += dy; }
        }
      }
      const ang = -Math.atan2(B.x - T.x, B.y - T.y), L2 = Math.hypot(B.x - T.x, B.y - T.y) || 1;
      const ex = T.x - ((B.x - T.x) / L2) * 12, ey = T.y - ((B.y - T.y) / L2) * 12;
      badge.style.transform = `translate(${T.x - badge.offsetWidth / 2}px,${T.y}px) rotate(${ang}rad)`;
      ctx.clearRect(0, 0, W, H); ctx.lineCap = "round"; ctx.lineJoin = "round";
      ctx.beginPath(); ctx.moveTo(P[0].x, P[0].y);
      for (let i = 1; i < N - 1; i++) ctx.quadraticCurveTo(P[i].x, P[i].y, (P[i].x + P[i + 1].x) / 2, (P[i].y + P[i + 1].y) / 2);
      ctx.lineTo(R.x, R.y); ctx.lineTo(ex, ey);
      ctx.strokeStyle = "#17140f22"; ctx.lineWidth = 8; ctx.stroke();
      ctx.strokeStyle = "#17140F"; ctx.lineWidth = 4; ctx.stroke();
      ctx.strokeStyle = "#F6F2EA"; ctx.setLineDash([4, 9]); ctx.stroke(); ctx.setLineDash([]);
      raf = requestAnimationFrame(step);
    };
    init(); step();
    const ro = new ResizeObserver(init); ro.observe(el);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); badge.removeEventListener("pointerdown", down); removeEventListener("pointermove", move); removeEventListener("pointerup", up); removeEventListener("pointercancel", up); };
  }, []);
  return html`<div class="rope" ref=${box} data-cur="Drag">
    <canvas></canvas>
    <div class="badge"><div class="clip"></div><div class="slot"></div><img src=${ME} alt="Portrait of Karim" draggable="false"/><h3>Karim</h3><p><span>Software Dev</span><span>DZ · 2026</span></p></div>
    <span class="tip">${t.tip}</span>
  </div>`;
}

function Clock() {
  const [s, set] = useState("");
  useEffect(() => { const f = () => set(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Africa/Algiers" }).format(new Date())); f(); const i = setInterval(f, 1000); return () => clearInterval(i); }, []);
  return html`<span style=${{ direction: "ltr", display: "inline-block" }}>${s}</span>`;
}

function Card({ p, i, lang, t }) {
  return html`<article class="card" dir=${lang === "ar" ? "rtl" : "ltr"}><div class="cin" data-tilt data-cur="Play">
    <div class="chrome"><i></i><i></i><i></i><span>0${i + 1} · ${p.k}</span></div>
    <div class="shot"><video data-v ref=${(e) => e && (e.muted = true)} src=${A[p.k].v} poster=${A[p.k].p} muted loop playsInline preload="none" aria-label=${p.n}></video></div>
    <div class="meta"><h3>${p.n}</h3><p>${p.d[lang]}</p>
      <div class="tags">${p.tags.map((x) => html`<span key=${x}>${x}</span>`)}</div>
      ${p.url && html`<a class="btn p" href=${p.url} target="_blank" rel="noopener">${t.visit}</a>`}</div>
  </div></article>`;
}

function App() {
  const [lang, setLang] = useState(() => { try { return localStorage.getItem("lang") || "en"; } catch (e) { return "en"; } });
  const [open, setOpen] = useState(false), [toast, setToast] = useState(false), [cnt, setCnt] = useState(0);
  const t = T[lang];

  useEffect(() => {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("lang", lang); } catch (e) {}
    setTimeout(() => ScrollTrigger.refresh(), 60);
  }, [lang]);

  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches, fine = matchMedia("(pointer: fine)").matches;
    let lenis = null;
    try { lenis = new Lenis({ lerp: reduce ? 1 : 0.09 }); lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add((s) => lenis.raf(s * 1000)); gsap.ticker.lagSmoothing(0); } catch (err) { lenis = null; }
    document.addEventListener("click", (e) => { const a = e.target.closest('a[href^="#"]'); if (a) { e.preventDefault(); setOpen(false); const el = document.querySelector(a.getAttribute("href")); if (lenis) lenis.scrollTo(el, { offset: -10 }); else if (el) el.scrollIntoView({ behavior: "smooth" }); } });

    const ctx = gsap.context(() => {
      gsap.to(".bar", { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.2 } });
      ScrollTrigger.create({ start: 200, onUpdate: (s) => document.querySelector(".nav").classList.toggle("hide", s.direction === 1 && s.scroll() > 400) });
      const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())), { threshold: 0.4 });
      document.querySelectorAll("video[data-v]").forEach((v) => io.observe(v));
      if (reduce) { document.querySelector(".load").remove(); document.querySelectorAll(".w").forEach((w) => (w.style.opacity = 1)); return; }

      // loader -> hero
      const o = { v: 0 }, ld = document.querySelector(".load b");
      gsap.timeline()
        .to(o, { v: 100, duration: 1.1, ease: "power2.inOut", onUpdate: () => (ld.textContent = Math.round(o.v)) })
        .to(".load", { yPercent: -100, duration: 0.9, ease: "power4.inOut" })
        .from(".ch", { yPercent: 115, duration: 1, ease: "power4.out", stagger: 0.07 }, "-=.4")
        .from(".hero .fd", { y: 30, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out" }, "-=.8");

      gsap.utils.toArray(".stmt").forEach((s) => gsap.fromTo(s.querySelectorAll(".w"), { opacity: 0.15 }, { opacity: 1, stagger: 0.12, ease: "none", scrollTrigger: { trigger: s, start: "top 80%", end: "bottom 55%", scrub: true } }));
      gsap.utils.toArray("[data-r]").forEach((e) => gsap.from(e, { y: 50, opacity: 0, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: e, start: "top 90%" } }));
      gsap.utils.toArray("[data-n]").forEach((e) => gsap.fromTo(e, { textContent: 0 }, { textContent: +e.dataset.n, duration: 1.6, snap: { textContent: 1 }, ease: "power2.out", scrollTrigger: { trigger: e, start: "top 92%", once: true } }));
      gsap.utils.toArray(".step").forEach((e) => ScrollTrigger.create({ trigger: e, start: "top 60%", toggleClass: { targets: e, className: "on" } }));
      gsap.to(".proc i", { scaleY: 1, ease: "none", scrollTrigger: { trigger: ".proc", start: "top 60%", end: "bottom 60%", scrub: true } });

      // marquee skew from scroll velocity
      let tgt = 0, sk = 0;
      ScrollTrigger.create({ onUpdate: (s) => (tgt = gsap.utils.clamp(-14, 14, s.getVelocity() / -220)) });
      gsap.ticker.add(() => { tgt *= 0.9; sk += (tgt - sk) * 0.15; gsap.set(".mq-in", { skewX: sk }); });

      // pinned horizontal projects
      gsap.matchMedia().add("(min-width: 901px)", () => {
        const tr = document.querySelector(".track"), d = () => tr.scrollWidth - document.documentElement.clientWidth;
        gsap.to(tr, { x: () => -d(), ease: "none", scrollTrigger: { trigger: ".pin", pin: true, scrub: 0.6, start: "top top", end: () => "+=" + d(), invalidateOnRefresh: true, anticipatePin: 1, onUpdate: (s) => setCnt(Math.round(s.progress * (PROJECTS.length - 1))) } });
      });

      if (fine) {
        const c = document.querySelector(".cur"), glow = document.querySelector(".glow");
        const cx = gsap.quickTo(c, "x", { duration: 0.18 }), cy = gsap.quickTo(c, "y", { duration: 0.18 }), gx = gsap.quickTo(glow, "x", { duration: 1.2 }), gy = gsap.quickTo(glow, "y", { duration: 1.2 });
        addEventListener("mousemove", (e) => {
          c.classList.add("on"); cx(e.clientX); cy(e.clientY); gx(e.clientX); gy(e.clientY);
          document.querySelectorAll(".ch").forEach((h) => { const r = h.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2)); h.style.fontVariationSettings = `'wght' ${Math.round(gsap.utils.clamp(250, 800, 250 + d * 1.4))}`; });
        });
        document.addEventListener("mouseover", (e) => { const h = e.target.closest("[data-cur],a,button"); c.classList.toggle("big", !!h); c.firstChild.textContent = (h && h.dataset.cur) || ""; });
        document.querySelectorAll("[data-tilt]").forEach((e) => {
          e.addEventListener("mousemove", (ev) => { const r = e.getBoundingClientRect(); gsap.to(e, { rotateY: ((ev.clientX - r.left) / r.width - 0.5) * 12, rotateX: -((ev.clientY - r.top) / r.height - 0.5) * 12, duration: 0.4 }); });
          e.addEventListener("mouseleave", () => gsap.to(e, { rotateX: 0, rotateY: 0, duration: 0.8, ease: "elastic.out(1,.5)" }));
        });
        document.querySelectorAll(".mag").forEach((e) => {
          e.addEventListener("mousemove", (ev) => { const r = e.getBoundingClientRect(); gsap.to(e, { x: (ev.clientX - r.left - r.width / 2) * 0.3, y: (ev.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 }); });
          e.addEventListener("mouseleave", () => gsap.to(e, { x: 0, y: 0, duration: 0.7, ease: "elastic.out(1,.4)" }));
        });
      }
    });
    return () => { ctx.revert(); if (lenis) lenis.destroy(); };
  }, []);

  const copy = () => { try { navigator.clipboard.writeText(EMAIL); } catch (e) {} setToast(true); setTimeout(() => setToast(false), 1800); };
  const words = (s) => s.split(" ").map((w, i) => html`<span class="w" key=${i}>${w}</span>`);

  return html`<${React.Fragment}>
    <div class="load"><b>0</b><small>Karim — 2026</small></div>
    <nav class=${"nav" + (open ? " open" : "")}>
      <a class="logo" href="#home">Karim<i>.</i></a>
      ${["work", "services", "process", "about"].map((id, i) => html`<a class="l" key=${id} href=${"#" + id}>${t.nav[i]}</a>`)}
      <button aria-label="Language" onClick=${() => setLang(NEXT[lang])}>${t.next}</button>
      <button class="m" aria-label="Menu" aria-expanded=${open} onClick=${() => setOpen(!open)}>☰</button>
    </nav>
    <main>
      <section class="wrap hero" id="home">
        <div>
          <div class="pill fd"><b></b>${t.avail}</div>
          <p class="hi fd">${t.hello}</p>
          <h1 class="name" aria-label="Karim">${"Karim".split("").map((c, i) => html`<span class="ch" key=${i}>${c}</span>`)}</h1>
          <p class="role fd">${t.role[0]}<em>${t.role[1]}</em></p>
          <p class="sub fd">${t.sub}</p>
          <div class="btns fd"><a class="btn p mag" href="#work">${t.c1} ↘</a><a class="btn mag" href="#contact">${t.c2}</a></div>
        </div>
        <${Rope} t=${t} />
      </section>

      <section class="wrap sec"><p class="stmt">${words(t.stmt)}</p>
        <div class="stats" data-r><div><strong data-n=${PROJECTS.length}>0</strong><span>${t.st[0]}</span></div><div><strong data-n="3">0</strong><span>${t.st[1]}</span></div><div><strong data-n="100">0</strong><span>% ${t.st[2]}</span></div></div>
      </section>

      <section class="pin" id="work">
        <div class="wrap top"><div><span class="k">01</span><h2>${t.workT}</h2></div><div class="count"><b>0${cnt + 1}</b> / 0${PROJECTS.length}</div></div>
        <div class="track">${PROJECTS.map((p, i) => html`<${Card} key=${p.k} p=${p} i=${i} lang=${lang} t=${t} />`)}<div class="card end"><div class="cin">${t.soon}</div></div></div>
      </section>

      <section class="wrap sec" id="services"><span class="k" data-r>02</span><h2 data-r>${t.svcT}</h2>
        <div class="rows">${t.svc.map((s, i) => html`<div class="row" data-r key=${i}><span>0${i + 1}</span><h3>${s[0]}</h3><p>${s[1]}</p></div>`)}</div></section>

      <section class="wrap sec" id="process"><span class="k" data-r>03</span><h2 data-r>${t.procT}</h2>
        <div class="proc"><i></i>${t.proc.map((s, i) => html`<div class="step" key=${i}><h3>${s[0]}</h3><p>${s[1]}</p></div>`)}</div></section>

      <div class="mq" aria-hidden="true"><div class="mq-in">${[0, 1].flatMap((n) => TECH.map((x) => html`<span key=${n + x}>${x}</span>`))}</div></div>

      <section class="wrap sec" id="about"><span class="k" data-r>04</span><h2 data-r>${t.aboutT}</h2>
        <div class="about" data-r><p>${t.about[0]}</p><p>${t.about[1]}</p></div></section>

      <section class="contact" id="contact"><div class="wrap">
        <span class="k">${t.contK}</span><h2 data-r>${t.contT}</h2>
        <button class="mail mag" onClick=${copy} data-cur="Copy">${EMAIL} ⧉</button>
        <div class="cf"><span>${t.loc} · ${t.time} <${Clock} /></span><span>© ${new Date().getFullYear()} Karim. ${t.rights}</span></div>
      </div></section>
    </main>
    <div class=${"toast" + (toast ? " on" : "")}>${t.copied}</div>
  <//>`;
}
ReactDOM.createRoot(document.getElementById("root")).render(html`<${App} />`);
})();
