/* ===== Bilingual DE / EN Content Dictionary ===== */
const TRANSLATIONS = {
  de: {
    "nav.about": "Über mich",
    "nav.project": "Flaggschiff-Projekt",
    "nav.experience": "Werdegang",
    "nav.skills": "Kompetenzen",
    "nav.contact": "Kontakt",

    "hero.status": "Berlin, Deutschland · Offen für neue Herausforderungen",
    "hero.role": "Data Scientist & AI Solutions Architect",
    "hero.lead":
      "Ich entwickle datensouveräne, lokale KI-Systeme und belastbare Datenarchitekturen – an der Schnittstelle aus klassischem Engineering, Python-Automatisierung und Cybersecurity.",
    "hero.cta_project": "Flaggschiff-Projekt ansehen",
    "hero.card_label": "PROFIL-ÜBERBLICK",
    "hero.card_badge": "Systems & AI",
    "hero.stat1_unit": "Jahre",
    "hero.stat1_desc": "Systemarchitektur, Datenmanagement & Engineering bei IAV",
    "hero.stat2_desc": "Maschinenbau (TU Berlin) & Kraftfahrzeugmeister",
    "hero.stat3_val": "100 %",
    "hero.stat3_desc": "Fakten-Recall im lokalen Vision-First RAG Benchmark (vs. 48,9 % Text-RAG)",
    "hero.stat4_desc": "Google Cybersecurity Certificate · On-Premise & DSGVO-Fokus",
    "hero.card_footer": "Berlin · Hybrid · Remote",

    "about.kicker": "PROFIL & ANSATZ",
    "about.title": "Ingenieurs-Disziplin trifft auf datensouveräne KI",
    "about.subtitle":
      "Daten sind nur so wertvoll wie die Sicherheit und Architektur, mit der sie verarbeitet werden. Mein Weg vom Kfz-Meister und M.Sc. Maschinenbau über die Fahrzeugprüfung bis zu Software-Architektur, Datenmanagement und KI-Systemen prägt meine Arbeitsweise: reproduzierbar, prüfbar und ohne unnötige Blackbox.",
    "about.p1_title": "Local AI & On-Premise Inference",
    "about.p1_desc":
      "Konzeption und Optimierung lokaler LLM- und Multimodal-Pipelines (z. B. Qwen, OMLX, Qdrant, Docling, n8n, ComfyUI) auf dedizierter GPU- und Unified-Memory-Hardware – für echte Datensouveränität ohne Cloud-Zwang.",
    "about.p2_title": "Data Science & Python Automation",
    "about.p2_desc":
      "End-to-End-Datenanalyse, strukturierte Extraktion und die gezielte Verbindung deterministischer Prüfketten (Python, SQL, Pydantic) mit generativer KI, damit Ergebnisse messbar und verlässlich bleiben.",
    "about.p3_title": "AI Security & Governance",
    "about.p3_desc":
      "Absicherung von KI-Workflows durch Least-Privilege-Rechte, Prompt-Injection-Prävention, nachvollziehbare Audit-Trails und DSGVO-konforme Architektur – untermauert durch das Google Cybersecurity Certificate.",

    "project.kicker": "OPEN-SOURCE FLAGGSCHIFF-PROJEKT",
    "project.title": "Vision-First Local RAG — 3-Ebenen-Qdrant + Qwen4-35B",
    "project.subtitle":
      "Klassisches Text-RAG verliert in technischen Dokumenten Diagramme, Farbcodierungen, Stempel und kleingedruckte Fußnoten. Dieses lokal auf einem Mac Studio (96 GB Unified Memory) entwickelte System versteht PDF-Seiten direkt als Bilder und skaliert über eine 3-Ebenen-Qdrant-Architektur mühelos auf hunderte Seiten.",
    "project.zoom_hint": "Klicken zum Vergrößern",
    "project.cta_repo": "Quellcode auf GitHub ansehen",
    "project.bench_label": "GEMESSENER PRAXIS-BENCHMARK",
    "project.bench_hw": "Mac Studio M5 Ultra 96 GB · 0 Cloud",
    "project.bar_text": "Klassisches Text-Chunk RAG (Baseline)",
    "project.bar_text_val": "48,9 %",
    "project.bar_vision": "3-Ebenen Qdrant Vision-First RAG (max. 4 Bilder)",
    "project.bar_vision_val": "100,0 %",
    "project.m1_num": "356 S.",
    "project.m1": "NASA SE Handbook live indiziert (0 Fehler)",
    "project.m2": "Prompt-Tokens/Frage (<10 % Kontextbudget)",
    "project.m3_num": "99,9 %",
    "project.m3": "OMLX KV-Cache-Hit auf Folgefragen",
    "project.m4": "Tokens/s Live-Streaming lokal",
    "project.tab1": "1. Smart Ingestion",
    "project.tab2": "2. 3-Ebenen Qdrant",
    "project.tab3": "3. KV-Cache & Check",
    "project.tab1_body":
      "Dual-Resolution-Rendering (1280 / 2048 px) kombiniert mit konservativem Smart Page Routing via PyMuPDF: Reine Fließtext-Seiten (47,8 % im NASA-Test) werden verlustfrei lokal indiziert, während jede Seite mit Diagrammen, Tabellen, Callout-Boxen oder Fußnoten (<7,8pt) direkt ans VLM geht. Alle Seitenbilder bleiben für Q&A erhalten; der PDF-vs.-Druckseiten-Offset (z. B. +13) wird automatisch erkannt.",
    "project.tab2_body":
      "Statt das Kontextfenster künstlich auf 1M Tokens hochzuschrauben, speichert Qdrant drei Ebenen lokal: Dokument-Überblick (Ebene 3), verlustfreie 10-Seiten-Blöcke (Ebene 2) und Einzelseiten plus SQLite FTS5 BM25 (Ebene 1, fusioniert via RRF). Nachbarseiten (p±1) und Querverweise werden automatisch nachgezogen.",
    "project.tab3_body":
      "Eine Append-Only Chat-Session hält geladene Blöcke und Bilder byte-identisch im OMLX Paged SSD KV-Cache und hängt bei Themenwechseln nur neue Seiten hinten an (bis 99,9 % Cache-Treffer, Live-Streaming). Danach prüft ein deterministischer Python-Verifier jede zitierte Seitenzahl und Kennzahl gegen die geladenen Quellen.",
    "project.more_note":
      'Weitere Open-Source-Projekte rund um Local AI, Automatisierung und AI Security werden fortlaufend auf <a href="https://github.com/tamkar1982" target="_blank" rel="noopener noreferrer">GitHub</a> ergänzt.',

    "exp.kicker": "WERDEGANG & QUALIFIKATIONEN",
    "exp.title": "Über 10 Jahre Engineering-Praxis & fundierte Ausbildung",
    "exp.work_heading": "Berufserfahrung",
    "exp.iav_span": "Apr. 2017 – Heute · Berlin",
    "exp.current_badge": "Aktuell",
    "exp.iav_r0": "Systemarchitekt & Berater für Automatisierung",
    "exp.iav_r0_date": "Jan. 2025 – Heute",
    "exp.iav_r0_note": "Systemarchitektur-Modellierung, Requirements Traceability, Python-Automatisierung & KI-Workflows",
    "exp.iav_r1": "Systems Engineer – Datenmanagement & Validierung",
    "exp.iav_r1_date": "Okt. 2021 – Jan. 2025",
    "exp.iav_r1_note": "Technisches Datenmanagement, Systemvalidierung & Python-Datenanalyse",
    "exp.iav_r2": "Versuchs- und Entwicklungsingenieur",
    "exp.iav_r2_date": "Apr. 2017 – Okt. 2021",
    "exp.iav_r2_note": "Regulatorische Prüfprozesse, Messdatenanalyse (Python) & Qualitätssicherung",
    "exp.dekra_date": "Juli 2015 – März 2017 · Berlin",
    "exp.dekra_role": "Amtlich anerkannter Prüfer / Prüfingenieur",
    "exp.gtue_date": "Aug. 2014 – Juni 2015 · Berlin",
    "exp.gtue_role": "Prüfingenieur (Qualifizierung)",
    "exp.edu_heading": "Ausbildung",
    "exp.meister_org": "Innung des Kraftfahrzeuggewerbes Berlin",
    "exp.meister_title": "Kraftfahrzeugmeister, Fahrzeugtechnik",
    "exp.cert_heading": "Zertifikate",

    "skills.kicker": "TECH STACK & KOMPETENZEN",
    "skills.title": "Werkzeuge & Schwerpunkte",
    "skills.g1": "Local AI & Retrieval",
    "skills.g2": "Data Science & Engineering",
    "skills.g3": "Security & System-Architektur",
    "skills.t_analytics": "Datenanalyse",
    "skills.t_prompt_inj": "Prompt-Injection-Prävention",
    "skills.t_gdpr": "Datensouveränität & DSGVO",
    "skills.t_sysarch": "Systemarchitektur",
    "skills.t_dataman": "Datenmanagement",

    "contact.kicker": "KONTAKT",
    "contact.title": "Interesse an einem fachlichen Austausch oder einer Zusammenarbeit?",
    "contact.desc":
      "Ob für eine Rolle im Bereich Data Science, AI Solutions Architecture oder lokale, datensouveräne KI-Systeme in Berlin (Hybrid oder Remote) – ich freue mich über eine direkte Nachricht auf LinkedIn oder einen Blick in meine Repositories auf GitHub.",
    "contact.cta_linkedin": "Auf LinkedIn vernetzen",
    "contact.cta_github": "GitHub-Profil ansehen",

    "footer.note": "Ohne Tracker & ohne Cookies · Gehostet auf GitHub Pages",
  },
  en: {
    "nav.about": "About",
    "nav.project": "Flagship Project",
    "nav.experience": "Experience",
    "nav.skills": "Skills",
    "nav.contact": "Contact",

    "hero.status": "Berlin, Germany · Open to new opportunities",
    "hero.role": "Data Scientist & AI Solutions Architect",
    "hero.lead":
      "I design sovereign local AI systems and reliable data architectures — bridging hands-on mechanical and software engineering with Python automation and cybersecurity.",
    "hero.cta_project": "Explore Flagship Project",
    "hero.card_label": "EXECUTIVE SNAPSHOT",
    "hero.card_badge": "Systems & AI",
    "hero.stat1_unit": "Years",
    "hero.stat1_desc": "Systems Architecture, Data Management & Engineering at IAV",
    "hero.stat2_desc": "Mechanical Engineering (TU Berlin) & Master Automotive Technician",
    "hero.stat3_val": "100%",
    "hero.stat3_desc": "Fact recall in local Vision-First RAG benchmark (vs. 48.9% text RAG)",
    "hero.stat4_desc": "Google Cybersecurity Certificate · On-Premise & GDPR focus",
    "hero.card_footer": "Berlin · Hybrid · Remote",

    "about.kicker": "PROFILE & APPROACH",
    "about.title": "Engineering discipline meets sovereign local AI",
    "about.subtitle":
      "Data is only as reliable as the security and architecture behind it. My path from Master Automotive Technician and M.Sc. Mechanical Engineering to vehicle inspection, software architecture, data management, and AI shapes how I build systems: reproducible, verifiable, and transparent.",
    "about.p1_title": "Local AI & On-Premise Inference",
    "about.p1_desc":
      "Designing and optimizing local LLM and multimodal pipelines (e.g., Qwen, OMLX, Qdrant, Docling, n8n, ComfyUI) on dedicated GPU and unified-memory hardware — delivering true data sovereignty without cloud lock-in.",
    "about.p2_title": "Data Science & Python Automation",
    "about.p2_desc":
      "End-to-end analytics, structured extraction, and combining deterministic verification (Python, SQL, Pydantic) with generative AI so outputs stay measurable and trustworthy.",
    "about.p3_title": "AI Security & Governance",
    "about.p3_desc":
      "Hardening AI workflows with least-privilege boundaries, prompt-injection defense, auditable trails, and GDPR-compliant architecture — backed by the Google Cybersecurity Certificate.",

    "project.kicker": "OPEN-SOURCE FLAGSHIP PROJECT",
    "project.title": "Vision-First Local RAG — 3-Level Qdrant + Qwen4-35B",
    "project.subtitle":
      "Traditional text RAG routinely loses diagrams, color-coded status matrices, stamps, and fine-print footnotes in technical PDFs. Built locally on a Mac Studio (96 GB Unified Memory), this system reads PDF pages directly as images and scales across hundreds of pages via a 3-level Qdrant memory hierarchy.",
    "project.zoom_hint": "Click to enlarge",
    "project.cta_repo": "View Source on GitHub",
    "project.bench_label": "MEASURED ENGINEERING BENCHMARK",
    "project.bench_hw": "Mac Studio M5 Ultra 96 GB · Zero Cloud",
    "project.bar_text": "Classical Text-Chunk RAG (Baseline)",
    "project.bar_text_val": "48.9%",
    "project.bar_vision": "3-Level Qdrant Vision-First RAG (max. 4 images)",
    "project.bar_vision_val": "100.0%",
    "project.m1_num": "356 p.",
    "project.m1": "NASA SE Handbook indexed live (0 errors)",
    "project.m2": "Prompt tokens/query (<10% context budget)",
    "project.m3_num": "99.9%",
    "project.m3": "OMLX KV-Cache hit rate on follow-ups",
    "project.m4": "Tokens/s live local streaming",
    "project.tab1": "1. Smart Ingestion",
    "project.tab2": "2. 3-Level Qdrant",
    "project.tab3": "3. KV-Cache & Check",
    "project.tab1_body":
      "Dual-resolution rendering (1280 / 2048 px) paired with conservative Smart Page Routing via PyMuPDF: pure prose pages (47.8% in the 356-page NASA test) are indexed locally from lossless native text, while every page with charts, tables, callout boxes, or tiny footnotes (<7.8pt) is analyzed by the VLM. All page images remain on disk for Q&A, and PDF-vs.-printed page offsets (e.g., +13) are auto-detected.",
    "project.tab2_body":
      "Instead of forcing a 1M-token window, Qdrant stores three local tiers: whole-document overview (Level 3), lossless 10-page context blocks (Level 2), and individual pages plus SQLite FTS5 BM25 (Level 1, fused via RRF). Neighboring pages (p±1) and cross-references are pulled in automatically.",
    "project.tab3_body":
      "An append-only chat session keeps loaded blocks and images byte-identical inside OMLX's Paged SSD KV-Cache and appends only newly needed pages on topic shifts (up to 99.9% cache hit, live token streaming). A deterministic Python verifier then audits every cited page and metric against the loaded sources.",
    "project.more_note":
      'Additional open-source projects on local AI, automation, and AI security are continuously published on <a href="https://github.com/tamkar1982" target="_blank" rel="noopener noreferrer">GitHub</a>.',

    "exp.kicker": "BACKGROUND & CREDENTIALS",
    "exp.title": "10+ years of engineering practice & solid academic roots",
    "exp.work_heading": "Experience",
    "exp.iav_span": "Apr 2017 – Present · Berlin",
    "exp.current_badge": "Current",
    "exp.iav_r0": "Systems Architect & Automation Consultant",
    "exp.iav_r0_date": "Jan 2025 – Present",
    "exp.iav_r0_note": "Systems architecture modeling, requirements traceability, Python automation & AI workflows",
    "exp.iav_r1": "Systems Engineer – Data Management & Validation",
    "exp.iav_r1_date": "Oct 2021 – Jan 2025",
    "exp.iav_r1_note": "Technical data management, system validation & Python data analytics",
    "exp.iav_r2": "Test & Validation Engineer",
    "exp.iav_r2_date": "Apr 2017 – Oct 2021",
    "exp.iav_r2_note": "Regulatory compliance testing, measurement analytics (Python) & quality assurance",
    "exp.dekra_date": "Jul 2015 – Mar 2017 · Berlin",
    "exp.dekra_role": "Inspection Engineer / Officially Authorized Inspector",
    "exp.gtue_date": "Aug 2014 – Jun 2015 · Berlin",
    "exp.gtue_role": "Inspection Engineer (Qualification)",
    "exp.edu_heading": "Education",
    "exp.meister_org": "Automotive Trade Guild Berlin",
    "exp.meister_title": "Master Automotive Technician (Kraftfahrzeugmeister)",
    "exp.cert_heading": "Certifications",

    "skills.kicker": "TECH STACK & EXPERTISE",
    "skills.title": "Core Tools & Focus Areas",
    "skills.g1": "Local AI & Retrieval",
    "skills.g2": "Data Science & Engineering",
    "skills.g3": "Security & System Architecture",
    "skills.t_analytics": "Data Analytics",
    "skills.t_prompt_inj": "Prompt Injection Defense",
    "skills.t_gdpr": "Data Sovereignty & GDPR",
    "skills.t_sysarch": "Systems Architecture",
    "skills.t_dataman": "Data Management",

    "contact.kicker": "CONTACT",
    "contact.title": "Interested in connecting or discussing an AI / Data role?",
    "contact.desc":
      "Whether you are hiring for Data Science, AI Solutions Architecture, or sovereign on-premise AI systems in Berlin (hybrid or remote) — feel free to reach out directly on LinkedIn or explore my code on GitHub.",
    "contact.cta_linkedin": "Connect on LinkedIn",
    "contact.cta_github": "Visit GitHub Profile",

    "footer.note": "Zero trackers & zero cookies · Hosted on GitHub Pages",
  },
};

/* ===== Language Switcher ===== */
const META_DESC = {
  de: "Portfolio von Tamer Karakaya — Data Scientist & AI Solutions Architect in Berlin. Local AI Inference, Vision-First RAG mit Qdrant, Python Automation & Cybersecurity.",
  en: "Portfolio of Tamer Karakaya — Data Scientist & AI Solutions Architect in Berlin. Local AI inference, Vision-First RAG with Qdrant, Python automation & cybersecurity.",
};

function setLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.de;
  document.documentElement.lang = lang;
  localStorage.setItem("tk_lang", lang);
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && META_DESC[lang]) {
    metaDesc.setAttribute("content", META_DESC[lang]);
  }

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (!dict[key]) return;
    if (key === "project.more_note") {
      el.innerHTML = dict[key];
    } else {
      el.textContent = dict[key];
    }
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
});

const savedLang = localStorage.getItem("tk_lang");
if (savedLang === "en" || savedLang === "de") {
  setLanguage(savedLang);
}

/* ===== Dark / Light Theme Switcher ===== */
const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("tk_theme", next);
});

/* ===== Mobile Navigation ===== */
const mobileBtn = document.getElementById("mobile-menu-btn");
const navLinks = document.getElementById("nav-links");

mobileBtn.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  mobileBtn.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    mobileBtn.setAttribute("aria-expanded", "false");
  });
});

/* ===== Interactive Architecture Tabs ===== */
document.querySelectorAll(".arch-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.dataset.tab;
    document.querySelectorAll(".arch-tab").forEach((t) => {
      const active = t.dataset.tab === target;
      t.classList.toggle("active", active);
      t.setAttribute("aria-selected", String(active));
    });
    document.querySelectorAll(".arch-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === target);
    });
  });
});

/* ===== Lightbox Modal ===== */
const lightbox = document.getElementById("lightbox");
const openLightboxBtn = document.getElementById("open-lightbox");
const closeLightboxBtn = document.getElementById("close-lightbox");

function toggleLightbox(open) {
  lightbox.classList.toggle("open", open);
  lightbox.setAttribute("aria-hidden", String(!open));
  document.body.style.overflow = open ? "hidden" : "";
}

openLightboxBtn.addEventListener("click", () => toggleLightbox(true));
closeLightboxBtn.addEventListener("click", () => toggleLightbox(false));
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) toggleLightbox(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && lightbox.classList.contains("open")) {
    toggleLightbox(false);
  }
});

/* ===== Scroll Reveal & Animated Benchmark Bars ===== */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        entry.target.querySelectorAll(".bar-fill").forEach((bar) => {
          bar.style.width = bar.dataset.width || "0%";
        });
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

/* ===== Active Nav Link Highlight on Scroll ===== */
const sections = document.querySelectorAll("main section[id]");
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.querySelectorAll("a").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -50% 0px" }
);

sections.forEach((sec) => navObserver.observe(sec));

window.addEventListener(
  "scroll",
  () => {
    if (window.scrollY < 160) {
      navLinks.querySelectorAll("a").forEach((a) => a.classList.remove("active"));
    }
  },
  { passive: true }
);

/* ===== Dynamic Year ===== */
document.getElementById("year").textContent = String(new Date().getFullYear());
