/* ============================================================
   OOI KAI HONG — INTERGALACTIC CV · galaxy.js  (v2 premium)
   Full 3D world: pop-up book stations rising from planets,
   camera fly-in focus mode, in-scene 3D HUD dashboard panels,
   holographic tooltip intel, multi-slide mission-log wizard.
   ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = matchMedia('(pointer: coarse)').matches || innerWidth < 768;
const QUALITY = isMobile ? { stars: 1400, seg: 32 } : { stars: 2800, seg: 48 };

/* ---------------- Mission data (from Master CV 2026) ---------------- */
const MISSIONS = {
  about: {
    label: 'CHARACTER PROFILE', title: 'About · The Explorer',
    planetName: 'OKH Prime',
    hover: '<b>Ooi Kai Hong</b><br>Biomedical researcher → applied AI. Home world of the whole career.',
    slides: [
      {
        h: 'Interdisciplinary biomedical researcher',
        meta: 'CELL BIOLOGY · MICROSCOPY · CLINICAL RESEARCH · ETHICS · AI',
        body: `<p>Interdisciplinary biomedical researcher with experience in cell biology, molecular and biochemical assays, advanced fluorescence microscopy, and quantitative bioimage analysis.</p>
        <p>Previously conducted research at HKUST(GZ) investigating kinase-associated regulation of microtubule nucleation and developed microscopy quantification workflows. Additional experience spans clinical-trial documentation QC, health research ethics, systematic evidence synthesis, and peer-reviewed scientific writing.</p>
        <p>Currently pursuing a <b>Master of Artificial Intelligence at Monash University</b>, developing practical scientific software for biomedical applications.</p>`,
        tags: ['Cell biology', 'Microscopy', 'Research ethics', 'Applied AI'],
      },
      {
        h: 'Career trajectory',
        meta: 'ONE CAREER, SEVERAL ANGLES',
        body: `<ul>
        <li><b>2018–2021</b> — BSc Medical Biotechnology (Sunway/Lancaster); bioinformatics project on HIV-1 G-quadruplexes.</li>
        <li><b>2021–2022</b> — Master of Health Research Ethics (University of Malaya / Johns Hopkins Berman Institute); NIH Fogarty full scholarship.</li>
        <li><b>2021</b> — Clinical-trial documentation QC at Syneos Health (Veeva Vault eTMF).</li>
        <li><b>2023–2025</b> — Research Assistant at HKUST(GZ): microtubule nucleation, super-resolution microscopy, image analysis.</li>
        <li><b>2026→</b> — Master of AI at Monash + GCI World 2026 (Matsuo-Iwasawa Lab, University of Tokyo).</li>
        </ul>`,
        tags: ['Biotech → Ethics → Microscopy → AI'],
      },
      {
        h: 'Languages & base',
        meta: 'PERSONNEL FILE',
        body: `<p><b>Languages:</b> English (IELTS 7.0, 2026) · Mandarin · Malay · Cantonese · Korean (beginner).</p>
        <p><b>Base:</b> Malaysia, Earth, Sol System.</p>
        <p>Open to opportunities connecting biomedical research, quantitative imaging, AI, scientific software, clinical research, or applied technical problem-solving.</p>`,
        tags: ['English', '中文', 'Malay', 'Cantonese', '한국어'],
      },
    ],
  },
  experience: {
    label: 'MISSION LOG', title: 'Experience · Quest Log',
    planetName: 'HKUST Station',
    hover: '<b>Professional experience</b><br>From KL clinics to the HKUST(GZ) microscopy bay — 6+ missions.',
    slides: [
      {
        h: 'Research Assistant — HKUST (Guangzhou)',
        meta: '09/2023 – 11/2025 · GUANGZHOU, CHINA',
        body: `<ul>
        <li>Investigated PI3K/PIKK-related regulation of centrosomal and acentrosomal <b>microtubule nucleation</b> via kinase perturbation and microtubule-regrowth experiments.</li>
        <li>Confocal & super-resolution microscopy of protein localization, microtubule asters and Golgi organization (RICTOR/mTORC2 perturbations).</li>
        <li>Immunostaining, cell culture, Western blot, Co-IP, cloning, PCR.</li>
        <li>Developed quantitative <b>Fiji/ImageJ workflows</b>; explored object-detection for cytosolic microtubules.</li>
        </ul>`,
        tags: ['Microtubules', 'Confocal', 'STED/SIM/STORM/MINFLUX', 'ImageJ'],
      },
      {
        h: 'Research Admin — University of Malaya',
        meta: '02/2026 – 04/2026 · KUALA LUMPUR',
        body: `<p>Faculty of Medicine. Synthesized literature to identify and validate research instruments for a qualitative <b>telenursing implementation</b> study; co-authored a published scoping review in BMJ Innovations.</p>`,
        tags: ['Telenursing', 'Scoping review'],
      },
      {
        h: 'Research Assistant — Faculty of Business & Economics, UM',
        meta: '05/2023 – 07/2023 · KUALA LUMPUR',
        body: `<p>Literature collection, survey finalization, participant recruitment and interviews for research on financial initiatives supporting quality caregiving for older adults. Outputs in WoS-ESCI and Scopus-indexed journals.</p>
        <p><b>Also:</b> Conference Support Volunteer, Int'l Conference on Cell Organization & Genome Integrity 2024, HKUST(GZ) — bilingual CN–EN delegate assistance.</p>`,
        tags: ['Health economics', 'Bibliometrics'],
      },
      {
        h: 'Earlier missions',
        meta: '2020 – 2023',
        body: `<ul>
        <li><b>UM Faculty of Medicine RA</b> (12/2022–02/2023): systematic review on knee osteoarthritis interventions.</li>
        <li><b>iENGAGE Summer Student</b>, Queen's University Belfast (07–08/2023): B-cell immune response desk research.</li>
        <li><b>Ethics Practicum</b>, UM (07–09/2022): mHealth for HIV prevention with Yale & UConn; JMIR publication.</li>
        <li><b>Master's thesis</b> (2022): ethics of clinical trials in LMICs — oral presenter, SIDCER-FERCAP 2022, Daegu; published in Discover Global Society.</li>
        <li><b>TMF Document Specialist 1</b>, Syneos Health (04–10/2021): Veeva Vault eTMF secondary QC, zero-error weeks, Accountability Badge.</li>
        <li><b>Genetic Product Specialist Intern</b>, Absolute Genetic (12/2020–02/2021): bilingual report interpretation.</li>
        <li><b>Bachelor's bioinformatics project</b>, Sunway (2020): G-quadruplexes in HIV-1 CRF01_AE across 1,335 strains.</li>
        </ul>`,
        tags: ['Clinical ops', 'Ethics', 'Bioinformatics'],
      },
    ],
  },
  projects: {
    label: 'PROJECT NEBULA', title: 'Projects · Software & AI',
    planetName: 'OrganelleScope',
    hover: '<b>Software & AI projects</b><br>5 builds: microscopy workbench, study planner, travel AI, CV models.',
    slides: [
      {
        h: 'OrganelleScope — desktop microscopy workbench',
        meta: 'RELEASED INDEPENDENT RESEARCH SOFTWARE · 2026',
        body: `<p>Unified platform merging the earlier <b>PCE</b> (colocalization) and <b>QILP</b> (line profiling) tools: calibrated TIFF inspection, ROI & 3D measurements, Pearson/Spearman/Manders colocalization, line profiles & FWHM, sensitivity sweeps, traceable Excel/JSON exports, and an optional local Gemma assistant.</p>
        <p>My role: scientific requirements, feature specification, iterative review — implementation substantially AI-assisted (Codex).</p>`,
        tags: ['macOS/Windows', 'ROI & 3D', 'Colocalization', 'Local AI'],
        links: [{ t: '◎ Open project', u: 'projects/organellescope.html', project: true }, { t: 'GitHub ↗', u: 'https://github.com/mansonmyr/OrganelleScope' }],
      },
      {
        h: 'MINUORA — AI-assisted learning workspace',
        meta: 'YTL AI LAB ILMUCODE JOM BINA HACKATHON 2026 · DEPLOYED',
        body: `<p>Personal learning workspace converting course info (e-learning platforms, PDF syllabi, screenshots, GitHub repos) into structured tasks, realistic schedules and trackable sessions. OCR via Tesseract.js, optional Gemini structuring, deterministic scheduling, missed-session recovery, Focus Mode, calendar export.</p>`,
        tags: ['Tesseract.js', 'Gemini', 'Scheduler', 'Deployed'],
        links: [{ t: '◎ Open project', u: 'projects/minuora.html', project: true }, { t: 'Live app ↗', u: 'https://minuora.netlify.app/signin' }, { t: 'GitHub ↗', u: 'https://github.com/mansonmyr/learnflow-ai' }],
      },
      {
        h: 'Won(da) Won — MYR/KRW travel app',
        meta: 'DEVPOST BUILD WITH AI HACKATHON 2026 · DEPLOYED',
        body: `<p>Helps Malaysian travelers monitor MYR–KRW exchange rates and coordinate currency-exchange decisions for Korea trips: rate visualizations, exchange-target simulations, regional news, collaborative Signal Rooms. Built with the Devpost Learn Skill Pack.</p>`,
        tags: ['Fintech', 'Visualization', 'Deployed'],
        links: [{ t: '◎ Open project', u: 'projects/wonda-won.html', project: true }, { t: 'Live app ↗', u: 'https://wondawon.netlify.app' }, { t: 'GitHub ↗', u: 'https://github.com/mansonmyr/Wonda_Won' }],
      },
      {
        h: 'Computer vision & automation',
        meta: 'BIOMEDICAL CV RESEARCH · 2026',
        body: `<ul>
        <li><b>Automated Cytosolic Microtubule Detection (YOLOv10)</b> — fluorescence microscopy object detection: LabelMe annotations → YOLO training/export → Gradio inference.</li>
        <li><b>Semi-automated Microtubule Quantification (Fiji/ImageJ macros)</b> — sum projection, filtering, Find Maxima, ROI generation, background correction; centrosomal/spindle-pole intensity, spindle length readouts.</li>
        <li><b>PCE & QILP</b> — predecessor tools for colocalization and line profiling, now merged into OrganelleScope.</li>
        </ul>
        <p><i>Development approach: domain expertise + scientific requirements + AI-assisted code generation + iterative review.</i></p>`,
        tags: ['YOLOv10', 'ImageJ macros', 'LabelMe', 'Gradio'],
        links: [{ t: '◎ CV project', u: 'projects/automated-cytosolic-microtubule.html', project: true }, { t: '◎ Fiji macros', u: 'projects/fiji-microtubule-quantification.html', project: true }, { t: '◎ PCE', u: 'projects/probabilistic-colocalization.html', project: true }, { t: '◎ QILP', u: 'projects/quick-if-line-profiler.html', project: true }],
      },
    ],
  },
  research: {
    label: 'RESEARCH ARCHIVE', title: 'Publications · Research',
    planetName: 'Publishing Nebula',
    hover: '<b>Publications</b><br>9 journal articles + 1 Springer book chapter. Full DOI list in the dossier.',
    slides: [
      {
        h: 'Publication explorer',
        meta: 'FILTER BY RESEARCH THEME',
        filter: true,
        body: `<p>Tap a theme chip — the matching publications appear below.</p><div class="pub-filter" id="pub-filter">
          <button class="slide-tag-chip active" data-theme="all">All · 11</button>
          <button class="slide-tag-chip" data-theme="ethics">Clinical ethics · 7</button>
          <button class="slide-tag-chip" data-theme="health">Health services · 3</button>
          <button class="slide-tag-chip" data-theme="bio">Bioinformatics · 1</button>
        </div><div id="pub-filter-list" class="pub-filter-list"></div>`,
        tags: ['Ethics', 'Microscopy', 'Health services'],
      },
      {
        h: '2026 publications',
        meta: '9 JOURNAL ARTICLES + 1 BOOK CHAPTER',
        body: `<ul>
        <li><b>BMJ Innovations</b> — Tele-nursing in postnatal & maternal-child healthcare: scoping review (Ooi et al.). <a href="https://doi.org/10.1136/bmjinnov-2026-001623" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Discover Global Society</b> — Umbrella review of ethical challenges in clinical trials in LMICs. <a href="https://doi.org/10.1007/s44282-026-00580-7" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Therapeutic Innovation & Regulatory Science</b> — Decentralized clinical trials: scoping review (Han, Ooi et al.). <a href="https://doi.org/10.1007/s43441-026-00949-5" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Springer book chapter</b> — Beyond Lockdowns: Equity, Trust & Social Justice in Malaysia's Pandemic Strategy. <a href="https://doi.org/10.1007/978-3-032-21218-4_6" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Malaysian J Medicine & Health Sciences</b> — Clinical-trial participation survey (accepted 16 Dec 2026 ✓).</li>
        </ul>`,
        tags: ['2026', 'Clinical ethics', 'Health services'],
      },
      {
        h: 'Earlier publications',
        meta: '2022 – 2025',
        body: `<ul>
        <li><b>Discover Global Society (2025)</b> — Bibliometric analysis of financial aspects of quality care for older people. <a href="https://doi.org/10.1007/s44282-025-00234-0" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Malaysian Journal of Music (2024)</b> — Financial challenges in music & dance-based interventions: systematic review. <a href="https://doi.org/10.37134//mjm.vol13.1.3.2024" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>J. Scientometric Research (2023)</b> — Financial aspects of elderly care: scientometric review. <a href="https://doi.org/10.5530/jscires.12.3.067" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>MEDS Clinical Medicine (2023)</b> — Unlocking the power of G-quadruplex for anti-HIV1 development. <a href="https://doi.org/10.23977/medsc.2023.040407" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>JMIR Formative Research (2022)</b> — Ethical issues in smartphone apps for HIV prevention in Malaysia (with Yale/UConn collaborators). <a href="https://doi.org/10.2196/42939" target="_blank" rel="noreferrer">DOI ↗</a></li>
        </ul>`,
        tags: ['Systematic reviews', 'Bibliometrics', 'Bioinformatics'],
      },
      {
        h: 'Conferences & service',
        meta: 'PRESENTING THE WORK',
        body: `<ul>
        <li><b>Oral presenter</b> — 22nd WHO SIDCER-FERCAP 2022, K-MEDI Hub, Daegu, Korea: ethical considerations in clinical trials in LMICs.</li>
        <li><b>Poster</b> — UMMC Research Carnival 2023.</li>
        <li><b>Conference Support Volunteer</b> — Int'l Conference on Cell Organization & Genome Integrity 2024, HKUST(GZ); bilingual delegate assistance.</li>
        </ul>`,
        tags: ['SIDCER-FERCAP', 'Daegu 2022'],
      },
    ],
  },
  education: {
    label: 'EDUCATION', title: 'Education · Training',
    planetName: 'Monash Academy',
    hover: '<b>Education & training</b><br>Monash MAI (current) · UM MHRE · Sunway BSc + certificates.',
    slides: [
      {
        h: 'Degrees',
        meta: '2018 – PRESENT',
        body: `<ul>
        <li><b>Master of Artificial Intelligence</b> — Monash University, 08/2026–Present. First-year: Python, computer architecture & networks, mathematical foundations for AI/DSAI, IT research methods. WAM 82 / GPA 3.5.</li>
        <li><b>Master of Health Research Ethics</b> — University of Malaya, 10/2021–09/2022. CGPA 3.61. Collaborative programme with Johns Hopkins Berman Institute of Bioethics. Full NIH Fogarty scholarship (R25TW010891).</li>
        <li><b>BSc (Hons) Medical Biotechnology</b> — Sunway University / Lancaster University, 03/2018–02/2021. Second Class Honours (Div One), CGPA 3.38.</li>
        </ul>`,
        tags: ['Monash MAI', 'UM MHRE', 'Sunway BSc'],
      },
      {
        h: 'Programmes & international schools',
        meta: 'ONGOING',
        body: `<ul>
        <li><b>GCI World 2026</b> — Matsuo-Iwasawa Laboratory, The University of Tokyo (09–12/2026).</li>
        <li><b>Kyunghee Virtual Winter School</b> (12/2026–01/2027) — listening & speaking.</li>
        <li><b>Hanyang International Summer School</b> (06–07/2026) — beginner Korean.</li>
        </ul>`,
        tags: ['UTokyo GCI', 'Kyunghee', 'Hanyang'],
      },
    ],
  },
  skills: {
    label: 'SKILL MATRIX', title: 'Skills · Instruments',
    planetName: 'Instrument Ring',
    hover: '<b>Technical skills</b><br>From MINFLUX super-resolution to Python & YOLOv10 pipelines.',
    slides: [
      {
        h: 'Instrument panel — skill-to-evidence map',
        meta: 'HOVER A SKILL TO SEE WHERE IT WAS USED',
        radar: true,
        body: `<p>Hover (or tap) a skill on the panel — the projects, roles and credentials it powered light up.</p><div id="radar-panel" class="radar-panel"></div>`,
        tags: ['Evidence map'],
      },
      {
        h: 'Laboratory & microscopy',
        meta: 'ESTABLISHED',
        body: `<p><b>Laboratory:</b> cell culture · immunostaining · Western blot · crosslinking Co-IP · sucrose gradient centrifugation · molecular cloning · PCR.</p>
        <p><b>Microscopy:</b> LSM980 Confocal & Airyscan (Zeiss) · Stellaris 8 (Leica) · Axio Observer 7 · STED (Abberior STEDyCON) · SIM (Zeiss Elyra 7) · STORM (Abbelight) · <b>MINFLUX</b> (Abberior) · Expansion Microscopy.</p>
        <p><b>Flow cytometry:</b> BD FACSymphony A1 · FlowJo · cell-cycle analysis. <b>Bioimage analysis:</b> Fiji/ImageJ · ZEN Blue.</p>`,
        tags: ['MINFLUX', 'STED', 'SIM', 'STORM', 'FlowJo'],
      },
      {
        h: 'Clinical & research methods',
        meta: 'ESTABLISHED',
        body: `<p>Systematic / scoping reviews · literature synthesis · qualitative research · participant recruitment & interviews · research ethics · TMF/eTMF quality control · Veeva Vault · GraphPad Prism · SPSS · Tableau · scientific writing & evidence synthesis.</p>
        <p><b>Bioinformatics:</b> GO & KEGG analysis · Clustal MSA · NCBI BLASTn · QGRS Mapper · TCGA.</p>`,
        tags: ['Veeva Vault', 'Prism', 'SPSS', 'Tableau'],
      },
      {
        h: 'AI & computing',
        meta: 'DEVELOPING',
        body: `<p>Python coursework & project workflows · SQL fundamentals · dataset annotation & preparation · object-detection experimentation (YOLOv10) · scientific requirements & functional validation · GitHub-based project work · scientific software prototyping.</p>`,
        tags: ['Python', 'SQL', 'YOLOv10', 'GitHub'],
      },
    ],
  },
  certifications: {
    label: 'CERTIFICATIONS', title: 'Certifications · Credentials',
    planetName: 'Algenubi · ε',
    hover: '<b>Certifications & credentials</b><br>Stanford, Google, IBM, CITI and more.',
    slides: [
      {
        h: 'Certifications & credentials',
        meta: '2021 – 2026 · VIEW CERTIFICATES IN-PAGE',
        body: `<ul>
        <li><b>Code in Place 2026</b> — Stanford University.</li>
        <li><b>Applied AI Foundations</b> — OpenAI · 2026.</li>
        <li><b>Google AI Professional</b> — Google Career Certificate · 2026.</li>
        <li><b>Python for ML & Data Science</b> — Udemy · June 2026.</li>
        <li><b>100 Days of Code: Python Pro Bootcamp</b> — Udemy · May 2026.</li>
        <li><b>Higher Education Course in AI</b> — ENEB · Feb 2026.</li>
        <li><b>M1 in SQL</b> — TalentLabs · Jan 2026.</li>
        <li><b>Python Basics for Data Science</b> — IBM · Jan 2026.</li>
        <li><b>TEFL Certificate</b> — MOHRSS China · Nov 2025.</li>
        <li><b>Social & Behavioral RCR</b> — CITI Program · 2023–2028.</li>
        <li><b>Clinical Research Associate</b> — CCRPS · 2021–2031.</li>
        </ul>
        <details class="dc-track">
          <summary><span class="dc-arrow">▸</span> <b>DataCamp — Associate AI Engineer for Developers</b> · Career Track · 9 courses · <span class="dc-done">COMPLETED</span></summary>
          <div class="dc-body">
            <p>Courses: OpenAI API · Prompt Engineering · Hugging Face · LLMOps · Responses API · Embeddings · Pinecone (vector database) · Software Engineering in Python · MCP (Model Context Protocol).</p>
            <p class="dc-sub">Sub-tracks also completed:</p>
            <ul>
              <li><b>Associate Python Developer</b> — Career Track</li>
              <li><b>AI Agent Fundamentals</b> — 3 courses + AI-agents cheat sheet</li>
              <li><b>Developing Applications with LangChain</b> — 3 courses (LLM apps, RAG, agentic systems)</li>
              <li><b>AI for Software Engineering</b> — 4 courses (AI-assisted coding, Copilot, Windsurf, Replit)</li>
              <li><b>GitHub Foundation</b> — 4 courses (Intro & Intermediate Git and GitHub)</li>
              <li><b>n8n Fundamentals</b> — workflow automation</li>
            </ul>
          </div>
        </details>
        `,
        tags: ['Stanford', 'Google', 'IBM', 'CITI'],
      },
    ],
  },
};

/* Leo constellation: sections as the Lion's stars (approx. sky shape, z for depth) */
const PLANETS = [
  { key: 'about',      name: 'Regulus · α',  color: 0xcfe4ff, radius: 0.42, pos: [0, -2.9, 0.4],   star: 1.0 },
  { key: 'experience', name: 'Denebola · β', color: 0xffd9e8, radius: 0.38, pos: [5.9, 1.7, -0.6], star: 0.9 },
  { key: 'projects',   name: 'Algieba · γ',  color: 0xffe3b8, radius: 0.36, pos: [-4.9, 0.8, 0.5], star: 0.8 },
  { key: 'research',   name: 'Zosma · δ',    color: 0xd9c9ff, radius: 0.34, pos: [4.4, 3.0, 0.8],  star: 0.75 },
  { key: 'education',  name: 'Chertan · θ',  color: 0xc2f0dd, radius: 0.32, pos: [1.7, 1.1, -0.3], star: 0.65 },
  { key: 'skills',     name: 'Rasalas · μ',  color: 0xffdfc2, radius: 0.30, pos: [-6.5, 3.4, 0.6], star: 0.6 },
  { key: 'certifications', name: 'Algenubi · ε', color: 0xc2e8ff, radius: 0.30, pos: [-5.7, 2.1, -0.5], star: 0.6 },
];

/* which station rises from each Leo star */
const STATION_TYPE = {
  about: 'home',
  experience: 'station',
  projects: 'observatory',
  research: 'spire',
  education: 'campus',
  skills: 'ringstation',
  certifications: 'beacon',
};

/* constellation lines (Sickle + body triangle) */
const LEO_LINES = [
  ['about', 'projects'],       // Regulus → Algieba
  ['projects', 'certifications'], // Algieba → Algenubi (sickle)
  ['certifications', 'skills'],   // Algenubi → Rasalas (sickle)
  ['about', 'education'],      // Regulus → Chertan
  ['education', 'experience'], // Chertan → Denebola
  ['education', 'research'],   // Chertan → Zosma (triangle)
  ['research', 'experience'],  // Zosma → Denebola (triangle)
];

/* ---------------- DOM refs ---------------- */
let canvas = document.getElementById('galaxy-canvas');
const stage = document.getElementById('galaxy-stage');
const resetBtn = document.getElementById('reset-view');
const tooltip = document.getElementById('holo-tooltip');
const tooltipTag = document.getElementById('tooltip-tag');
const tooltipBody = document.getElementById('tooltip-body');
const wizard = document.getElementById('wizard');
const wizardStage = document.getElementById('wizard-stage');
const wizardDots = document.getElementById('wizard-dots');
const wizardTitle = document.getElementById('wizard-title');
const wizardKicker = document.getElementById('wizard-kicker');
const cnGrid = document.getElementById('cn-grid');
const hudClock = document.getElementById('hud-clock');
const hudMode = document.getElementById('hud-mode');
const modeText = document.getElementById('mode-text');
const coach = document.getElementById('coach');
const travelStatus = document.getElementById('travel-status');
const tsTarget = document.getElementById('ts-target');
const tsFill = document.getElementById('ts-fill');
const dockFree = document.getElementById('dock-free');
const dockMenu = document.getElementById('dock-menu');
const menuBtn = document.getElementById('menu-btn');
const helpOverlay = document.getElementById('help-overlay');
const modeDot = document.getElementById('mode-dot');

/* focus-controls buttons are injected into index.html markup */
setInterval(() => {
  hudClock.textContent = new Date().toUTCString().slice(17, 25) + ' UTC';
}, 1000);

/* ---------------- Three.js scene ---------------- */
let renderer, scene, camera, controls, raycaster, pointer;
let planetMeshes = [], starField, hovered = null, leoLines = null, fallback = null;
let comet = null, asteroids = [], shootingStars = [], minorConstellations = [];
let sceneStarted = false, animId = null;
let focus = null;            // focused planet object or null
let fly = null;              // {t, dur, fromPos, fromTarget, toPos, toTarget, onDone}
let hudPanels = [];          // carousel of in-scene HUD panels
let hudCurrent = 0;          // carousel index (float, animated)
let stationPop = 0;          // 0..1 pop-up book progress for focused station
const clock = new THREE.Clock();

function makeGlowTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

/* --- pop-up book station builders: each part folds up from the surface --- */
function stationPart(geo, mat, pos, finalScale = 1, popDelay = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(...pos);
  m.userData.pop = { delay: popDelay, finalScale };
  return m;
}

function buildStation(type, color, R) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.55, emissive: color, emissiveIntensity: 0.28 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x141a33, roughness: 0.5, metalness: 0.7, emissive: color, emissiveIntensity: 0.10 });
  const glowMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.75 });
  const S = QUALITY.seg;

  const add = (geo, pos, scale = 1, delay = 0, m = mat) => g.add(stationPart(geo, m, pos, scale, delay));

  if (type === 'home') {
    add(new THREE.TorusGeometry(R * 1.45, R * 0.06, 12, 48), [0, R * 0.25, 0], 1, 0.0);
    g.children[0].rotation.x = Math.PI / 2.2;
    add(new THREE.CylinderGeometry(R * 0.10, R * 0.10, R * 0.9, S / 2), [0, R * 0.7, 0], 1, 0.15);
    add(new THREE.SphereGeometry(R * 0.22, S / 2, S / 2), [0, R * 1.2, 0], 1, 0.3);
    add(new THREE.BoxGeometry(R * 0.5, R * 0.05, R * 0.16), [R * 0.7, R * 0.45, 0], 1, 0.45, dark);
    add(new THREE.BoxGeometry(R * 0.5, R * 0.05, R * 0.16), [-R * 0.7, R * 0.45, 0], 1, 0.55, dark);
  } else if (type === 'station') {
    // classic orbital research station: ring + central tower + dishes
    add(new THREE.TorusGeometry(R * 1.7, R * 0.09, 12, 48), [0, R * 0.9, 0], 1, 0.0);
    g.children[0].rotation.x = Math.PI / 2;
    add(new THREE.CylinderGeometry(R * 0.13, R * 0.2, R * 1.5, S / 2), [0, R * 0.75, 0], 1, 0.2);
    add(new THREE.SphereGeometry(R * 0.3, S / 2, S / 2), [0, R * 1.6, 0], 1, 0.45);
    const dish = new THREE.Group();
    const dGeo = new THREE.SphereGeometry(R * 0.34, S / 2, S / 4, 0, Math.PI * 2, 0, Math.PI / 3);
    dish.add(new THREE.Mesh(dGeo, dark));
    dish.position.set(R * 0.95, R * 1.75, 0);
    dish.userData.pop = { delay: 0.6, finalScale: 1 };
    g.add(dish);
  } else if (type === 'observatory') {
    // microscopy observatory: dome + tube telescopes
    add(new THREE.SphereGeometry(R * 0.55, S / 2, S / 2, 0, Math.PI * 2, 0, Math.PI / 2), [0, 0, 0], 1, 0.0, dark);
    add(new THREE.TorusGeometry(R * 0.55, R * 0.045, 10, 40), [0, 0.01, 0], 1, 0.1);
    g.children[1].rotation.x = Math.PI / 2;
    const tube1 = stationPart(new THREE.CylinderGeometry(R * 0.10, R * 0.13, R * 0.9, S / 4), mat, [R * 0.25, R * 0.55, 0], 1, 0.3);
    tube1.rotation.z = -0.7; g.add(tube1);
    const tube2 = stationPart(new THREE.CylinderGeometry(R * 0.07, R * 0.10, R * 0.7, S / 4), dark, [-R * 0.3, R * 0.45, 0.1], 1, 0.45);
    tube2.rotation.z = 0.8; g.add(tube2);
    add(new THREE.BoxGeometry(R * 1.3, R * 0.05, R * 0.2), [0, R * 0.02, R * 0.75], 1, 0.6, dark);
  } else if (type === 'spire') {
    // publishing spire: stacked pages / books rising
    for (let i = 0; i < 4; i++) {
      const box = stationPart(
        new THREE.BoxGeometry(R * (0.85 - i * 0.16), R * 0.14, R * (0.6 - i * 0.1)),
        i % 2 ? dark : mat,
        [(i % 2 ? 0.08 : -0.06) * R, R * 0.15 + i * R * 0.3, 0], 1, 0.12 * i
      );
      box.rotation.y = i * 0.5;
      g.add(box);
    }
    add(new THREE.ConeGeometry(R * 0.12, R * 0.5, S / 4), [0, R * 1.45, 0], 1, 0.6, glowMat);
  } else if (type === 'campus') {
    // academy campus: central hall + colonnade + flag tower
    add(new THREE.BoxGeometry(R * 1.0, R * 0.35, R * 0.6), [0, R * 0.18, 0], 1, 0.0, dark);
    add(new THREE.ConeGeometry(R * 0.45, R * 0.35, 4), [0, R * 0.48, 0], 1, 0.15);
    for (let i = 0; i < 4; i++) {
      add(new THREE.CylinderGeometry(R * 0.05, R * 0.05, R * 0.4, 8), [-R * 0.6 + i * R * 0.4, R * 0.2, R * 0.5], 1, 0.3 + i * 0.1);
    }
    add(new THREE.CylinderGeometry(R * 0.03, R * 0.03, R * 0.8, 6), [R * 0.85, R * 0.4, 0], 1, 0.6);
    add(new THREE.BoxGeometry(R * 0.22, R * 0.14, R * 0.02), [R * 0.97, R * 0.72, 0], 1, 0.75, glowMat);
  } else if (type === 'ringstation') {
    // instrument ring: gyroscopes + tool arms
    add(new THREE.TorusGeometry(R * 1.2, R * 0.07, 10, 44), [0, R * 0.5, 0], 1, 0.0);
    g.children[0].rotation.x = Math.PI / 2.6;
    add(new THREE.TorusGeometry(R * 0.9, R * 0.05, 10, 40), [0, R * 0.9, 0], 1, 0.25);
    g.children[1].rotation.x = Math.PI / 1.8; g.children[1].rotation.y = 0.6;
    add(new THREE.SphereGeometry(R * 0.2, S / 2, S / 2), [0, R * 0.7, 0], 1, 0.45);
  } else if (type === 'beacon') {
    // comms beacon: antenna + pulsing rings
    add(new THREE.CylinderGeometry(R * 0.04, R * 0.09, R * 1.4, 6), [0, R * 0.7, 0], 1, 0.0);
    add(new THREE.SphereGeometry(R * 0.16, S / 2, S / 2), [0, R * 1.45, 0], 1, 0.3, glowMat);
    add(new THREE.TorusGeometry(R * 0.5, R * 0.02, 8, 36), [0, R * 1.7, 0], 1, 0.5);
    g.children[2].rotation.x = Math.PI / 2;
    add(new THREE.TorusGeometry(R * 0.75, R * 0.015, 8, 36), [0, R * 2.0, 0], 1, 0.7);
    g.children[3].rotation.x = Math.PI / 2;
  }
  return g;
}


/* ---------------- Interstellar elements: comet, asteroids, shooting stars ---------------- */
let cometBuilt = false;
function buildInterstellar() {
  if (cometBuilt) return;
  cometBuilt = true;

  // --- decorative minor constellations (Orion & Cassiopeia), slowly rotating ---
  const MINOR = [
    { name: 'Orion', fact: 'Orion — the Hunter. Its belt stars align within 1° of each other; the Orion Nebula inside it is a stellar nursery where new stars are born — much like new skills forming here.', stars: [[0,0],[0.9,0.35],[1.7,0.1],[2.6,0.5],[0.6,1.2],[1.4,1.7],[2.2,1.5]], pos: [-16, 6, -18] },
    { name: 'Cassiopeia', fact: 'Cassiopeia — the Queen. Its distinctive W shape circles the pole forever, never setting — a fitting emblem for a career that keeps circling back to learning.', stars: [[0,0],[0.8,0.5],[1.6,0.05],[2.4,0.6],[3.1,0.15]], pos: [17, -5, -22] },
  ];
  minorConstellations = [];
  MINOR.forEach(mc => {
    const grp = new THREE.Group();
    mc.stars.forEach(([x, y]) => {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeGlowTexture(), color: 0xcdd8f5, transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.55,
      }));
      s.scale.setScalar(1.4);
      s.position.set(x * 1.6, y * 1.6, 0);
      grp.add(s);
    });
    for (let i = 0; i < mc.stars.length - 1; i++) {
      const [x1, y1] = mc.stars[i]; const [x2, y2] = mc.stars[i + 1];
      const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x1 * 1.6, y1 * 1.6, 0), new THREE.Vector3(x2 * 1.6, y2 * 1.6, 0)]);
      grp.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0x9fb2dd, transparent: true, opacity: 0.3 })));
    }
    grp.position.set(...mc.pos);
    grp.userData = { name: mc.name, fact: mc.fact, baseRot: Math.random() * Math.PI };
    scene.add(grp);
    minorConstellations.push(grp);
  });

  // --- comet: icy nucleus + glowing coma + particle tail ---
  comet = new THREE.Group();
  const nucleus = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.22, 1),
    new THREE.MeshStandardMaterial({ color: 0xdff2ff, roughness: 0.9, metalness: 0.1, emissive: 0x9ad8ff, emissiveIntensity: 0.4 })
  );
  comet.add(nucleus);
  const coma = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(), color: 0xbfe8ff, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.75,
  }));
  coma.scale.setScalar(2.6);
  comet.add(coma);
  comet.userData.coma = coma;
  comet.userData.tailGroup = new THREE.Group();
  scene.add(comet.userData.tailGroup);
  comet.userData.path = {
    a: 11, b: 6.5, speed: 0.075, angle: Math.random() * Math.PI * 2,
    tilt: 0.45, yBase: 1.5,
  };
  scene.add(comet);

  // --- asteroid field: drifting rocky shards in a far ring ---
  asteroids = [];
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x8a90b8, roughness: 0.95, metalness: 0.05, emissive: 0x3a3f66, emissiveIntensity: 0.25 });
  for (let i = 0; i < 26; i++) {
    const rock = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.2 + Math.random() * 0.35, 0),
      rockMat
    );
    const ang = Math.random() * Math.PI * 2;
    const r = 9 + Math.random() * 8;
    rock.position.set(Math.cos(ang) * r, (Math.random() - 0.5) * 9, Math.sin(ang) * r);
    rock.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    rock.userData.spin = new THREE.Vector3((Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.4, (Math.random() - 0.5) * 0.4);
    rock.userData.orbit = { ang, r, speed: 0.008 + Math.random() * 0.02, yAmp: (Math.random() - 0.5) * 2 };
    rock.userData.y0 = rock.position.y;
    scene.add(rock);
    asteroids.push(rock);
  }
  shootingStars = [];
}

function spawnShootingStar() {
  const g = new THREE.Group();
  const head = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(), color: 0xffffff, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.95,
  }));
  head.scale.setScalar(1.1);
  g.add(head);
  const streak = new THREE.Mesh(
    new THREE.PlaneGeometry(6, 0.14),
    new THREE.MeshBasicMaterial({ color: 0xd8ecff, transparent: true, opacity: 0.7, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide })
  );
  g.add(streak);
  const fromLeft = Math.random() < 0.5;
  g.position.set(fromLeft ? -30 : 30, 8 + Math.random() * 14, -25 - Math.random() * 10);
  const dir = new THREE.Vector3(fromLeft ? 1 : -1, -(0.5 + Math.random() * 0.4), 0).normalize();
  g.userData.vel = dir.multiplyScalar(26 + Math.random() * 10);
  g.userData.life = 1.6 + Math.random() * 0.8;
  g.lookAt(g.position.clone().add(g.userData.vel));
  scene.add(g);
  shootingStars.push(g);
}


function buildScene() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: !isMobile, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, isMobile ? 1.5 : 2));
  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x141430);
  scene.fog = new THREE.FogExp2(0x141430, 0.012);
  camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 300);
  camera.position.set(0, 3, 14);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 6;
  controls.maxDistance = 40;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.35;

  scene.add(new THREE.AmbientLight(0xb8c8ff, 1.1));
  const sun = new THREE.PointLight(0xffffff, 2.0, 90); sun.position.set(10, 14, 12); scene.add(sun);
  const rim = new THREE.PointLight(0xd8c9ff, 1.2, 70); rim.position.set(-12, -6, -10); scene.add(rim);

  // soft pastel nebula backdrop (large sprites)
  const nebulas = [
    { color: 0xc9b8ff, pos: [-24, 14, -40], scale: 58 },  // lavender
    { color: 0xb8e8ff, pos: [30, -8, -48],  scale: 66 },  // baby blue
    { color: 0xffd9ec, pos: [6, 26, -55],   scale: 52 },  // rose
    { color: 0xd9fff0, pos: [-30, -18, -44],scale: 50 },  // mint
    { color: 0xffeccf, pos: [22, 18, -40],  scale: 44 },  // peach
  ];
  nebulas.forEach(n => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowTexture(), color: n.color, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.18,
    }));
    sprite.scale.set(n.scale, n.scale, 1);
    sprite.position.set(...n.pos);
    scene.add(sprite);
  });

  // Starfield (icy pastel points)
  const starGeo = new THREE.BufferGeometry();
  const starCount = QUALITY.stars;
  const pos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 45 + Math.random() * 90;
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
    pos[i * 3 + 2] = r * Math.cos(ph);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starField = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xf4f8ff, size: 0.4, sizeAttenuation: true, transparent: true, opacity: 0.9,
    map: makeGlowTexture(), depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(starField);

  // Section stars (Leo) + stations
  planetMeshes = [];
  PLANETS.forEach(p => {
    const group = new THREE.Group();
    // glowing star core
    const core = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius * 1.35, QUALITY.seg, QUALITY.seg),
      new THREE.MeshBasicMaterial({ color: p.color })
    );
    group.add(core);
    // soft halo sprite — subtle, palette-colored
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: makeGlowTexture(), color: p.color, transparent: true,
      depthWrite: false,
      opacity: 0.3 + p.star * 0.18,
    }));
    halo.scale.setScalar(2.2 + p.star * 1.6);
    halo.userData.baseOp = 0.3 + p.star * 0.18;
    group.add(halo);
    // twinkle cross (diffraction spikes) for the brightest stars
    if (p.star >= 0.75) {
      const spike = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeGlowTexture(), color: 0xffffff, transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.5,
      }));
      spike.scale.set(7 + p.star * 5, 0.28, 1);
      group.add(spike);
    }
    // pick raycast target = core (mesh)
    const mesh = core;
    const wire = halo; // reuse halo as hover-pulse object

    const station = buildStation(STATION_TYPE[p.key], p.color, Math.max(0.85, p.radius * 2.6));
    station.scale.set(1, 0.02, 1);
    station.visible = false;
    group.add(station);

    // floating name tag
    const tagC = document.createElement('canvas'); tagC.width = 512; tagC.height = 96;
    const tc = tagC.getContext('2d');
    tc.font = '700 40px "Space Mono", monospace';
    tc.textAlign = 'center';
    tc.fillStyle = 'rgba(22,26,52,0.6)';
    const tw = tc.measureText(p.name).width + 44;
    tc.fillRect(256 - tw / 2, 10, tw, 76);
    tc.strokeStyle = 'rgba(168,230,255,0.5)'; tc.lineWidth = 2;
    tc.strokeRect(256 - tw / 2, 10, tw, 76);
    tc.fillStyle = '#dfe9ff';
    tc.fillText(p.name, 256, 60);
    const tag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tagC), transparent: true, depthWrite: false }));
    tag.scale.set(3.4, 0.64, 1);
    tag.position.y = 1.35 + p.star * 0.5;
    group.add(tag);
    p.tagSprite = tag;

    group.position.set(...p.pos);
    group.userData = { planet: p };
    scene.add(group);
    planetMeshes.push({ group, mesh, wire, station, p, baseY: p.pos[1], phase: Math.random() * Math.PI * 2 });
  });

  // Constellation lines (Sickle + triangle), drawn star to star
  const lineMat = new THREE.LineBasicMaterial({ color: 0xe8f1ff, transparent: true, opacity: 0.5 });
  leoLines = new THREE.Group();
  LEO_LINES.forEach(([a, b]) => {
    const oa = planetMeshes.find(o => o.p.key === a);
    const ob = planetMeshes.find(o => o.p.key === b);
    if (!oa || !ob) return; // never let a stale key kill the scene
    const pa = oa.group.position;
    const pb = ob.group.position;
    const mid = pa.clone().lerp(pb, 0.5);
    // slight bow outward from constellation center for elegance
    const center = new THREE.Vector3(0, 0.5, 0);
    const bow = mid.clone().sub(center).normalize().multiplyScalar(0.25);
    const curve = new THREE.QuadraticBezierCurve3(pa, mid.add(bow), pb);
    const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(24));
    leoLines.add(new THREE.Line(geo, lineMat));
  });
  scene.add(leoLines);

  // Voices mini-star (3D)
  const voicesStar = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(), color: 0xffe9b8, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9,
  }));
  voicesStar.scale.setScalar(4.2);
  voicesStar.position.set(-10.5, -5.6, 2.5);
  voicesStar.userData.isVoices = true;
  scene.add(voicesStar);
  // label tag so visitors can find it
  const vTagC = document.createElement('canvas'); vTagC.width = 320; vTagC.height = 80;
  const vtc = vTagC.getContext('2d');
  vtc.font = '700 36px "Space Mono", monospace';
  vtc.textAlign = 'center';
  vtc.fillStyle = 'rgba(22,26,52,0.7)';
  const vw = vtc.measureText('Voices · ★').width + 40;
  vtc.fillRect(160 - vw / 2, 8, vw, 64);
  vtc.strokeStyle = 'rgba(255,233,184,0.7)'; vtc.lineWidth = 2; vtc.strokeRect(160 - vw / 2, 8, vw, 64);
  vtc.fillStyle = '#ffe9b8';
  vtc.fillText('Voices · ★', 160, 52);
  const vTag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(vTagC), transparent: true, depthWrite: false }));
  vTag.scale.set(3.2, 0.8, 1);
  vTag.position.set(-10.5, -4.4, 2.5);
  scene.add(vTag);
  planetMeshes.push({ group: (() => { const g = new THREE.Group(); g.position.copy(voicesStar.position); scene.add(g); return g; })(), mesh: voicesStar, wire: voicesStar, station: null, p: { key: 'voices', name: 'Voices', radius: 0.4, star: 0.5, color: 0xffe9b8, pos: [-10.5, -5.6, 2.5] }, baseY: -4.5, phase: 0 });
  MISSIONS.voices = { label: 'VOICES', title: 'Voices · What colleagues say', planetName: 'Voices', hover: '<b>Testimonials</b><br>What supervisors and collaborators say.', slides: VOICES.map(v => ({ h: '“' + v.q.slice(0, 60) + (v.q.length > 60 ? '…' : '') + '”', meta: v.role.toUpperCase(), body: `<p>“${v.q}”</p><p><b>— ${v.who}</b> · ${v.role}</p>`, tags: ['Reference'] })) };
  buildInterstellar();
  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2(-10, -10);
  // traveller ship starts near Regulus
  ship = buildShip();
  const homeObj = planetMeshes.find(o => o.p.key === 'about');
  const homePos = new THREE.Vector3(...homeObj.p.pos);
  ship.position.copy(homePos).add(new THREE.Vector3(0, homeObj.p.radius + 0.9, 0.4));
  shipStar = homeObj; // parked on Regulus from the start
  scene.add(ship);
  shipMarker = new THREE.Mesh(
    new THREE.RingGeometry(0.9, 1.05, 40),
    new THREE.MeshBasicMaterial({ color: 0xa8e6ff, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
  );
  shipMarker.rotation.x = -Math.PI / 2;
  scene.add(shipMarker);
  const tagCanvas = document.createElement('canvas'); tagCanvas.width = 256; tagCanvas.height = 80;
  const tctx = tagCanvas.getContext('2d');
  tctx.fillStyle = 'rgba(22,26,52,0.85)';
  tctx.beginPath(); tctx.moveTo(14,0); tctx.lineTo(242,0); tctx.lineTo(256,40); tctx.lineTo(242,80); tctx.lineTo(14,80); tctx.closePath(); tctx.fill();
  tctx.strokeStyle = 'rgba(168,230,255,0.8)'; tctx.lineWidth = 3; tctx.stroke();
  tctx.fillStyle = '#a8e6ff'; tctx.font = '700 34px "Space Mono", monospace';
  tctx.textAlign = 'center'; tctx.fillText('YOU', 128, 52);
  shipTag = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(tagCanvas), transparent: true, depthWrite: false }));
  shipTag.scale.set(2.2, 0.7, 1);
  scene.add(shipTag);
  shipBeam = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.02, 1, 10, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xa8e6ff, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, depthWrite: false })
  );
  scene.add(shipBeam);
  addEventListener('resize', onResize);
  onResize();
}

function onResize() {
  if (!renderer) return;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}

/* --- in-scene HUD dashboard panels (canvas-textured planes) --- */
const PANEL_W = 2.7, PANEL_H = 1.85, PANEL_AR = PANEL_W / PANEL_H;

function htmlToLines(html, maxChars) {
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = (div.textContent || '').replace(/\s+/g, ' ').trim();
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const w of words) {
    if ((line + ' ' + w).trim().length > maxChars) { lines.push(line.trim()); line = w; }
    else line += ' ' + w;
    if (lines.length >= 7) break;
  }
  if (line.trim() && lines.length < 7) lines.push(line.trim());
  return lines;
}

function drawPanelTexture(slide, mission, idx, total) {
  const W = 1024, H = Math.round(1024 / PANEL_AR);
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  // glass background
  const grad = x.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, 'rgba(16,22,52,0.96)');
  grad.addColorStop(1, 'rgba(8,10,28,0.94)');
  x.fillStyle = grad;
  roundRect(x, 0, 0, W, H, 28); x.fill();
  // holo border
  x.strokeStyle = 'rgba(110,231,255,0.65)'; x.lineWidth = 3;
  roundRect(x, 3, 3, W - 6, H - 6, 26); x.stroke();
  // corner brackets
  x.strokeStyle = '#6ee7ff'; x.lineWidth = 6;
  const B = 34, M = 14;
  [[M, M, 1, 1], [W - M, M, -1, 1], [M, H - M, 1, -1], [W - M, H - M, -1, -1]].forEach(([cx, cy, dx, dy]) => {
    x.beginPath();
    x.moveTo(cx + dx * B, cy); x.lineTo(cx, cy); x.lineTo(cx, cy + dy * B);
    x.stroke();
  });
  // header
  x.fillStyle = '#f0a6ff'; x.font = '600 22px "Space Mono", monospace';
  x.fillText(mission.label + '  ·  ' + (idx + 1) + '/' + total, 48, 66);
  x.fillStyle = '#6ee7ff'; x.font = '700 44px "Exo 2", sans-serif';
  const titleLines = wrap(x, slide.h, W - 96);
  titleLines.slice(0, 2).forEach((tl, i) => x.fillText(tl, 48, 122 + i * 46));
  let y = 122 + titleLines.slice(0, 2).length * 46 + 14;
  x.fillStyle = 'rgba(147,163,200,0.95)'; x.font = '400 21px "Space Mono", monospace';
  x.fillText(slide.meta, 48, y); y += 40;
  // body lines
  const lines = htmlToLines(slide.body, 74);
  x.fillStyle = '#dfe9ff'; x.font = '300 26px "Exo 2", sans-serif';
  lines.forEach(l => { x.fillText(l, 48, y); y += 36; });
  // tags
  if (slide.tags && y < H - 70) {
    let tx = 48;
    x.font = '400 20px "Space Mono", monospace';
    slide.tags.slice(0, 5).forEach(t => {
      const wTxt = x.measureText(t).width + 36;
      if (tx + wTxt > W - 48) return;
      x.strokeStyle = 'rgba(110,231,255,0.5)'; x.lineWidth = 2;
      roundRect(x, tx, H - 62, wTxt, 40, 20); x.stroke();
      x.fillStyle = '#6ee7ff';
      x.fillText(t, tx + 18, H - 35);
      tx += wTxt + 14;
    });
  }
  // footer
  x.fillStyle = 'rgba(147,163,200,0.7)'; x.font = '400 19px "Space Mono", monospace';
  x.fillText('◂ ▸ BROWSE  ·  FULL DOSSIER: BUTTON BELOW', 48, H - 14);
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

function wrap(x, text, maxW) {
  const words = String(text).split(' ');
  const lines = []; let line = '';
  words.forEach(w => {
    if (x.measureText(line + ' ' + w).width > maxW) { lines.push(line.trim()); line = w; }
    else line += ' ' + w;
  });
  if (line.trim()) lines.push(line.trim());
  return lines;
}

function roundRect(x, a, b, w, h, r) {
  x.beginPath();
  x.moveTo(a + r, b);
  x.arcTo(a + w, b, a + w, b + h, r);
  x.arcTo(a + w, b + h, a, b + h, r);
  x.arcTo(a, b + h, a, b, r);
  x.arcTo(a, b, a + w, b, r);
  x.closePath();
}

function spawnHudPanels(planetKey) {
  disposeHudPanels();
  const m = MISSIONS[planetKey];
  const slides = m.slides.slice(0, 5);
  hudPanels = slides.map((s, i) => {
    const tex = drawPanelTexture(s, m, i, slides.length);
    const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(PANEL_W, PANEL_H), mat);
    mesh.renderOrder = 10;
    scene.add(mesh);
    return mesh;
  });
  hudCurrent = 0;
}

function disposeHudPanels() {
  hudPanels.forEach(p => {
    scene.remove(p);
    p.geometry.dispose();
    if (p.material.map) p.material.map.dispose();
    p.material.dispose();
  });
  hudPanels = [];
}

/* --- focus (camera fly-in) --- */
function easeInOut(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }


/* ---------------- Traveller ship (detailed mini ship) ---------------- */
let ship = null, shipTrail = null, travel = null, shipMarker = null, shipTag = null, shipBeam = null, shipStar = null, patrol = null, focusFly = false;

function buildShip() {
  const g = new THREE.Group();
  const hullMat = new THREE.MeshStandardMaterial({ color: 0xf2f7ff, roughness: 0.22, metalness: 0.6, emissive: 0x9ab8e0, emissiveIntensity: 0.2 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xa795ff, roughness: 0.3, metalness: 0.55, emissive: 0xa795ff, emissiveIntensity: 0.55 });
  const finMat = new THREE.MeshStandardMaterial({ color: 0x7c5cff, roughness: 0.35, metalness: 0.5, emissive: 0x7c5cff, emissiveIntensity: 0.4 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x6ee7ff, roughness: 0.1, metalness: 0.2, emissive: 0x6ee7ff, emissiveIntensity: 0.8, transparent: true, opacity: 0.85 });
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xa8e6ff, transparent: true, opacity: 0.9 });
  const flameMat = new THREE.MeshBasicMaterial({ color: 0xffc7ec, transparent: true, opacity: 0.75 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.30, 1.5, 24), hullMat);
  body.rotation.x = Math.PI / 2;
  g.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.8, 24), accentMat);
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -1.12;
  g.add(nose);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff }));
  tip.position.z = -1.5; g.add(tip);
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 12, 0, Math.PI * 2, Math.PI * 0.35, Math.PI * 0.3), glassMat);
  cockpit.rotation.x = Math.PI / 2;
  cockpit.position.z = -0.35;
  cockpit.scale.set(1.02, 1.02, 0.6);
  g.add(cockpit);
  const stern = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.24, 0.28, 24), accentMat);
  stern.rotation.x = Math.PI / 2;
  stern.position.z = 0.86;
  g.add(stern);
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(0.55, -0.12);
  finShape.lineTo(0.55, 0.42);
  finShape.lineTo(0.08, 0.5);
  finShape.closePath();
  const finGeo = new THREE.ExtrudeGeometry(finShape, { depth: 0.05, bevelEnabled: false });
  for (let i = 0; i < 3; i++) {
    const fin = new THREE.Mesh(finGeo, finMat);
    fin.rotation.x = Math.PI / 2;
    fin.rotation.z = (i * 2 * Math.PI / 3) + Math.PI / 2;
    fin.position.z = 0.62;
    fin.position.x = Math.cos(i * 2 * Math.PI / 3) * 0.24;
    fin.position.y = Math.sin(i * 2 * Math.PI / 3) * 0.24;
    fin.rotation.y = -i * 2 * Math.PI / 3;
    g.add(fin);
  }
  const engGeo = new THREE.CylinderGeometry(0.10, 0.13, 0.3, 14);
  const engL = new THREE.Mesh(engGeo, hullMat); engL.rotation.x = Math.PI / 2; engL.position.set(-0.13, 0, 1.05); g.add(engL);
  const engR = new THREE.Mesh(engGeo, hullMat); engR.rotation.x = Math.PI / 2; engR.position.set(0.13, 0, 1.05); g.add(engR);
  const flL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.55, 12), flameMat);
  flL.rotation.x = -Math.PI / 2; flL.position.set(-0.13, 0, 1.4); g.add(flL);
  const flR = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.55, 12), flameMat);
  flR.rotation.x = -Math.PI / 2; flR.position.set(0.13, 0, 1.4); g.add(flR);
  g.userData.flames = [flL, flR];
  const egL = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture(), color: 0xa8e6ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8 }));
  egL.scale.setScalar(0.7); egL.position.set(-0.13, 0, 1.45); g.add(egL);
  const egR = new THREE.Sprite(new THREE.SpriteMaterial({ map: makeGlowTexture(), color: 0xa8e6ff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.8 }));
  egR.scale.setScalar(0.7); egR.position.set(0.13, 0, 1.45); g.add(egR);
  g.userData.engGlows = [egL, egR];

  shipTrail = [];
  const trailGroup = new THREE.Group();
  scene.add(trailGroup);
  g.userData.trailGroup = trailGroup;

  g.scale.setScalar(0.37);
  return g;
}

function shipArrive(obj) {
  shipStar = obj;
  const dc = document.getElementById('dest-compass');
  if (dc) dc.hidden = true;
  // park near the star, then trigger focus + auto-open the dossier
  const planetPos = obj.group.position.clone();
  const approach = planetPos.clone().add(new THREE.Vector3(1.6, 0.9, 1.6));
  ship.position.copy(approach);
  ship.lookAt(planetPos);
  travelStatus.hidden = true;
  markVisited(obj.p.key);
  focusPlanet(obj);
  openWizard(obj.p.key);
}

function travelTo(obj) {
  if (!ship || !obj) return;
  const from = ship.position.clone();
  const to = obj.group.position.clone().add(new THREE.Vector3(2.6, 1.3, 2.6));
  const mid = from.clone().lerp(to, 0.5);
  // arc the path gently outward from constellation center
  const center = new THREE.Vector3(0, 0.5, 0);
  mid.sub(center).multiplyScalar(1.25).add(center);
  mid.y += 1.2;
  travel = {
    t: 0, dur: reducedMotion ? 0.01 : 2.5,
    curve: new THREE.QuadraticBezierCurve3(from, mid, to),
    target: obj,
  };
  setMode('travelling');
  hideCoach();
  travelStatus.hidden = false;
  const dc = document.getElementById('dest-compass');
  if (dc) { dc.hidden = false; document.getElementById('dc-target').textContent = obj.p.name; }
  tsTarget.textContent = obj.p.name;
  tsFill.style.width = '0%';
  // camera follows the ship loosely
  fly = {
    t: 0, dur: reducedMotion ? 0.01 : 2.7,
    fromPos: camera.position.clone(),
    fromTarget: controls.target.clone(),
    toPos: to.clone().add(new THREE.Vector3(0, 1.6, 4.2)),
    toTarget: to.clone(),
    obj: null,
  };
}


/* ---------------- Journey tracker ---------------- */
const visited = new Set();
function markVisited(key) {
  visited.add(key);
  const jt = document.getElementById('jt-value');
  if (jt) jt.textContent = visited.size + ' / 7 stars visited';
  if (visited.size >= 7) setTimeout(showJourneyComplete, 1800);
}

function showJourneyComplete() {
  if (document.getElementById('journey-complete')) return;
  const overlay = document.createElement('div');
  overlay.id = 'journey-complete';
  overlay.className = 'jc-overlay';
  overlay.innerHTML = `
    <div class="jc-panel">
      <div class="jc-kicker">JOURNEY COMPLETE</div>
      <h2 class="jc-title">All 7 stars visited</h2>
      <svg viewBox="0 0 600 260" class="jc-path">
        <path d="M80 200 C 160 140, 220 90, 300 110 S 460 60, 520 80" fill="none" class="jc-route"/>
        <circle cx="80" cy="200" r="5" class="jc-stop"/><circle cx="180" cy="150" r="5" class="jc-stop"/>
        <circle cx="300" cy="110" r="5" class="jc-stop"/><circle cx="400" cy="85" r="5" class="jc-stop"/>
        <circle cx="520" cy="80" r="5" class="jc-stop"/>
        <text x="80" y="230" class="jc-year">2018</text>
        <text x="180" y="185" class="jc-year">2021</text>
        <text x="300" y="145" class="jc-year">2023</text>
        <text x="400" y="120" class="jc-year">2025</text>
        <text x="520" y="115" class="jc-year">2026</text>
        <text x="110" y="250" class="jc-milestone">BSc Biotech</text>
        <text x="215" y="205" class="jc-milestone">MHRE Ethics</text>
        <text x="330" y="165" class="jc-milestone">HKUST Research</text>
        <text x="425" y="140" class="jc-milestone">Software + AI</text>
        <text x="500" y="135" class="jc-milestone">Monash MAI</text>
      </svg>
      <p class="jc-copy">From medical biotechnology to research ethics, microscopy and applied AI — every stop on this route is documented above and in the full dossier.</p>
      <div class="jc-actions">
        <a class="dock-cta" href="assets/documents/CV_KaiHongOoi.pdf" download="CV_KaiHongOoi.pdf">Download the full CV</a>
        <button class="dock-chip" type="button" id="jc-close">Continue exploring</button>
      </div>
    </div>`;
  document.body.appendChild(overlay);
  document.getElementById('jc-close').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
}

/* ---------------- HUD state machine ---------------- */
function setMode(mode) {
  // mode: 'free' | 'travelling' | 'docked'
  hudMode.classList.remove('docked', 'travelling');
  if (mode === 'travelling') { hudMode.classList.add('travelling'); modeText.textContent = 'En route'; }
  else if (mode === 'docked') { hudMode.classList.add('docked'); modeText.textContent = 'Docked'; }
  else modeText.textContent = 'Free flight';
  dockFree.hidden = false; // chips always visible for star-hopping
}

function hideCoach() {
  if (coach && !coach.classList.contains('hidden')) coach.classList.add('hidden');
  try { localStorage.setItem('okh-coach-done', '1'); } catch {}
}

function focusPlanet(obj) {
  const planetPos = new THREE.Vector3(...obj.p.pos);
  const dir = camera.position.clone().sub(planetPos).normalize();
  if (dir.length() < 0.01) dir.set(0, 0.4, 1).normalize();
  const dist = 11 + obj.p.star * 1.5;
  fly = {
    t: 0, dur: reducedMotion ? 0.01 : 1.6,
    fromPos: camera.position.clone(),
    fromTarget: controls.target.clone(),
    toPos: planetPos.clone().add(dir.multiplyScalar(dist)).add(new THREE.Vector3(0, 1.2, 0)),
    toTarget: planetPos.clone(),
    obj,
  };
  focus = obj;
  controls.autoRotate = false;
  stationPop = 0;
  obj.station.visible = true;
  obj.wire.userData.wasOp = obj.wire.material.opacity;
  obj.wire.material.opacity = 0.15;
  obj.mesh.material.opacity = 0.25; obj.mesh.material.transparent = true;
  // DOM chrome
  hideTooltip();
  setMode('docked');
  travelStatus.hidden = true;
}

let focusObjWire = null;
function unfocus() {
  if (!focus) return;
  focusObjWire = focus.wire;
  const planetPos = new THREE.Vector3(...focus.p.pos);
  fly = {
    t: 0, dur: reducedMotion ? 0.01 : 1.2,
    fromPos: camera.position.clone(),
    fromTarget: controls.target.clone(),
    toPos: new THREE.Vector3(0, 5, 16),
    toTarget: new THREE.Vector3(0, 0, 0),
    obj: null,
  };
  if (focusObjWire) { focusObjWire.material.opacity = focusObjWire.userData.wasOp ?? 0.7; focusObjWire = null; }
  focus = null;
  disposeHudPanels();
  controls.autoRotate = !reducedMotion;
  setMode('free');
}

function animate() {
  try {
    animId = requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const dt = 0.016;

  // camera fly animation
  if (travel) {
    travel.t += dt / travel.dur;
    tsFill.style.width = Math.min(100, travel.t * 100).toFixed(0) + '%';
    const k = easeInOut(Math.min(1, travel.t));
    const prev = ship.position.clone();
    ship.position.copy(travel.curve.getPoint(k));
    const dirp = ship.position.clone().sub(prev);
    if (dirp.lengthSq() > 1e-6) {
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dirp.normalize());
      ship.quaternion.slerp(q, 0.14);
      const turn = prev.clone().sub(ship.position).cross(dirp).y || 0;
      const bankQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), THREE.MathUtils.clamp(turn * 6, -0.6, 0.6));
      ship.quaternion.multiply(bankQ);
    }
    // engine glow flicker
    if (ship.userData.engGlows) {
      const s = 1 + Math.sin(t * 22) * 0.25;
      ship.userData.engGlows.forEach(e => e.scale.setScalar(s));
    }
    // trail sprites
    if (!reducedMotion && Math.random() < 0.6 && ship.userData.trailGroup) {
      const spr = new THREE.Sprite(new THREE.SpriteMaterial({
        map: makeGlowTexture(), color: 0xa8e6ff, transparent: true,
        blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.7,
      }));
      spr.scale.setScalar(0.5);
      spr.position.copy(ship.position).add(new THREE.Vector3(0, 0, 1.6).applyQuaternion(ship.quaternion));
      spr.userData.life = 1;
      ship.userData.trailGroup.add(spr);
    }
    if (ship.userData.trailGroup) {
      [...ship.userData.trailGroup.children].forEach(spr => {
        spr.userData.life -= dt * 0.9;
        spr.material.opacity = Math.max(0, spr.userData.life * 0.65);
        spr.scale.setScalar(0.5 * (1 + (1 - spr.userData.life) * 1.6));
        if (spr.userData.life <= 0) { ship.userData.trailGroup.remove(spr); spr.material.dispose(); }
      });
    }
    if (travel.t >= 1) {
      const arrived = travel.target;
      travel = null;
      shipArrive(arrived);
    }
  } else if (ship && !travel && !focusFly) {
    // PLAYFUL PATROL: while docked and the dossier is open, the rocket does
    // a small patrol loop around its star every ~14s
    if (shipStar && !patrol) {
      patrol = { t: 0, next: 6 + Math.random() * 6 };
    }
    if (patrol && !focus && wizard.hidden) {
      patrol.next -= dt;
      if (patrol.next <= 0 && patrol.t === 0) {
        patrol.t = 0.0001;
        patrol.dur = 5.5;
        const c = shipStar.group.position;
        patrol.center = c.clone();
        patrol.r = shipStar.p.radius * 2.2 + 1.2;
        const startAngle = Math.random() * Math.PI * 2;
        patrol.a0 = startAngle;
      }
      if (patrol.t > 0) {
        patrol.t += dt / patrol.dur;
        const k = Math.min(1, patrol.t);
        const ang = patrol.a0 + k * Math.PI * 1.75;
        const yWave = Math.sin(k * Math.PI * 2) * 0.5;
        const target = new THREE.Vector3(
          patrol.center.x + Math.cos(ang) * patrol.r,
          patrol.center.y + yWave + 0.6,
          patrol.center.z + Math.sin(ang) * patrol.r
        );
        const prev = ship.position.clone();
        ship.position.lerp(target, 0.06);
        const dirp = ship.position.clone().sub(prev);
        if (dirp.lengthSq() > 1e-6) {
          const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), dirp.normalize());
          ship.quaternion.slerp(q, 0.12);
        }
        if (patrol.t >= 1) {
          patrol.t = 0;
          patrol.next = 9 + Math.random() * 8;
          // land again after the loop
          const landPos = patrol.center.clone().add(new THREE.Vector3(0.5, shipStar.p.radius * 1.35 + 0.7, 0.5));
          ship.position.copy(landPos);
          ship.rotation.set(0, 0, 0);
          ship.lookAt(landPos.clone().add(new THREE.Vector3(0, 1, 0)));
        }
        if (ship.userData.flames) {
          ship.userData.flames.forEach((f, i) => f.scale.set(1, 0.8 + Math.sin(t * 20 + i) * 0.2, 1));
        }
      }
    }
    // traveller visibility: marker ring, YOU tag, beam to current star, idle flames
    if (shipMarker) {
      shipMarker.position.set(ship.position.x, ship.position.y - 0.9 + Math.sin(t * 2) * 0.08, ship.position.z);
      shipMarker.rotation.z = t * 0.8;
    }
    if (shipTag) shipTag.position.set(ship.position.x, ship.position.y + 1.5, ship.position.z);
    if (shipBeam && shipStar) {
      const sp = ship.position, tp = shipStar.group.position;
      shipBeam.position.copy(sp.clone().lerp(tp, 0.5));
      shipBeam.scale.set(1, sp.distanceTo(tp), 1);
      shipBeam.lookAt(tp);
      shipBeam.rotateX(Math.PI / 2);
      shipBeam.material.opacity = 0.22 + Math.sin(t * 3) * 0.08;
    }
    if (ship.userData.flames && !travel) {
      ship.userData.flames.forEach((f, i) => f.scale.set(1, 0.55 + Math.sin(t * 18 + i) * 0.12, 1));
    }
    if (ship.userData.trailGroup) {
      [...ship.userData.trailGroup.children].forEach(spr => {
        spr.userData.life -= dt * 0.9;
        spr.material.opacity = Math.max(0, spr.userData.life * 0.65);
        spr.scale.setScalar(0.5 * (1 + (1 - spr.userData.life) * 1.6));
        if (spr.userData.life <= 0) { ship.userData.trailGroup.remove(spr); spr.material.dispose(); }
      });
    }
  }

  if (fly && fly.obj) focusFly = true; else if (!fly) focusFly = false;
  if (fly) {
    fly.t += dt / fly.dur;
    const k = easeInOut(Math.min(1, fly.t));
    camera.position.lerpVectors(fly.fromPos, fly.toPos, k);
    controls.target.lerpVectors(fly.fromTarget, fly.toTarget, k);
    if (fly.t >= 1) {
      fly = null;
      controls.enabled = true;
    }
    controls.enabled = false;
  } else {
    controls.enabled = true;
  }

  if (!reducedMotion) {
    planetMeshes.forEach(o => {
      o.mesh.rotation.y = t * 0.22 + o.phase;
      o.wire.scale.setScalar((2.2 + o.p.star * 1.6) * (1 + Math.sin(t * 1.6 + o.phase * 3) * 0.08));
      if (o.p.tagSprite) o.p.tagSprite.position.y = 1.35 + o.p.star * 0.5 + Math.sin(t * 1.2 + o.phase) * 0.08;
      if (o !== focus) o.group.position.y = o.baseY + Math.sin(t * 0.7 + o.phase) * 0.22;
    });
    if (starField) starField.rotation.y = t * 0.008;

    // comet swing along its tilted ellipse
    if (comet) {
      const P = comet.userData.path;
      P.angle += P.speed * dt;
      const cx = Math.cos(P.angle) * P.a;
      const cz = Math.sin(P.angle) * P.b;
      comet.position.set(cx, P.yBase + Math.sin(P.angle * 2) * 1.5, cz * P.tilt - 4);
      comet.userData.coma.material.opacity = 0.55 + Math.sin(t * 2.4) * 0.2;
      // tail particles stream behind the motion direction
      if (Math.random() < 0.75) {
        const spr = new THREE.Sprite(new THREE.SpriteMaterial({
          map: makeGlowTexture(), color: 0xaadcff, transparent: true,
          blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.6,
        }));
        spr.scale.setScalar(0.65);
        spr.position.copy(comet.position);
        spr.userData.life = 1;
        comet.userData.tailGroup.add(spr);
      }
      [...comet.userData.tailGroup.children].forEach(spr => {
        spr.userData.life -= dt * 0.55;
        spr.material.opacity = Math.max(0, spr.userData.life * 0.5);
        spr.scale.setScalar(0.5 + (1 - spr.userData.life) * 1.1);
        if (spr.userData.life <= 0) { comet.userData.tailGroup.remove(spr); spr.material.dispose(); }
      });
    }

    // asteroid drift + tumble
    asteroids.forEach(rock => {
      const o = rock.userData.orbit;
      o.ang += o.speed * dt;
      rock.position.set(Math.cos(o.ang) * o.r, o.y0 + Math.sin(t * 0.2 + o.r) * o.yAmp, Math.sin(o.ang) * o.r);
      rock.rotation.x += rock.userData.spin.x * dt;
      rock.rotation.y += rock.userData.spin.y * dt;
      rock.rotation.z += rock.userData.spin.z * dt;
    });

    // minor constellations slowly rotate
    minorConstellations.forEach(mc => { mc.rotation.y = mc.userData.baseRot + t * 0.012; });

    // shooting stars
    if (!reducedMotion && Math.random() < dt * 0.25 && shootingStars.length < 2) spawnShootingStar();
    shootingStars.forEach((s, i) => {
      s.position.addScaledVector(s.userData.vel, dt);
      s.userData.life -= dt;
      s.children.forEach(ch => { ch.material.opacity = Math.max(0, s.userData.life * 0.7); });
      if (s.userData.life <= 0) {
        scene.remove(s);
        s.children.forEach(ch => { ch.geometry && ch.geometry.dispose(); ch.material.dispose(); });
        shootingStars.splice(i, 1);
      }
    });
    if (hovered) hovered.wire.material.opacity = 0.75 + Math.sin(t * 5) * 0.15;
    if (focus) {
      focus.mesh.rotation.y = t * 0.06;
      // pop-up book: station parts rise with spring easing
      stationPop = Math.min(1, stationPop + dt * 1.4);
      if (focus.station.userData.targetRotY !== undefined) {
        const cur = focus.station.rotation.y;
        focus.station.rotation.y += (focus.station.userData.targetRotY - cur) * 0.05;
      }
      focus.station.children.forEach(part => {
        const pop = part.userData.pop || { delay: 0, finalScale: 1 };
        const local = Math.max(0, Math.min(1, (stationPop - pop.delay) / (1 - Math.min(pop.delay, 0.8))));
        const spring = 1 - Math.pow(1 - local, 3);
        const overshoot = local > 0.85 ? 1 + Math.sin((local - 0.85) / 0.15 * Math.PI) * 0.06 : 1;
        part.scale.setScalar(Math.max(0.001, pop.finalScale * spring * overshoot));
        part.position.y = (part.userData.baseY ?? (part.userData.baseY = part.position.y)) * spring;
      });
    }
  }
  controls.update();
  renderer.render(scene, camera);
  } catch (err) {
    cancelAnimationFrame(animId);
    modeText.textContent = 'Error: ' + (err.message || err).toString().slice(0, 50);
    console.error('galaxy animate error', err);
  }
}

function webglSupported() {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return false;
    // force a real render to catch contexts that init but fail
    gl.clear(gl.COLOR_BUFFER_BIT);
    return gl.getError() === gl.NO_ERROR || true; // context loss surfaces as null above
  } catch { return false; }
}

function swapCanvas() {
  // the current canvas node was burned by a WebGL attempt; replace it with a
  // fresh element so a 2D context can be claimed, and rebind all references
  try { renderer && renderer.dispose(); } catch {}
  const fresh = canvas.cloneNode(false);
  canvas.parentNode && canvas.parentNode.replaceChild(fresh, canvas);
  canvas = fresh;
}

function startScene() {
  if (!sceneStarted) {
    if (!webglSupported()) {
      // never touch WebGL on the shared canvas: go straight to 2D map
      startFallbackScene('WebGL unavailable');
      return;
    }
    try {
      buildScene();
      // force a first render: contexts lost right after creation fail here
      renderer.render(scene, camera);
      // if the context was lost during that render, bail to the 2D map
      if (renderer.getContext().isContextLost()) throw new Error('WebGL context lost');
    } catch (err) {
      console.error('galaxy build error', err);
      sceneStarted = false;
      swapCanvas();
      startFallbackScene(err.message);
      return;
    }
    // handle contexts lost later (tab switching, memory pressure)
    canvas.addEventListener('webglcontextlost', e => {
      e.preventDefault();
      cancelAnimationFrame(animId);
      sceneStarted = false;
      swapCanvas();
      startFallbackScene('WebGL context lost');
    }, { once: true });
    sceneStarted = true;
  }
  stage.prepend(canvas); // canvas above stage backdrop, below stage UI
  stage.hidden = false;
  document.body.style.overflow = 'hidden';
  clock.start();
  animate();
}

function stopScene() {
  unfocus();
  closeWizard();
  stage.hidden = true;
  document.body.style.overflow = '';
  if (animId) cancelAnimationFrame(animId);
  hideTooltip();
}

/* ---------------- Pointer / hover ---------------- */
function updatePointer(e) {
  const r = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
}

function hideTooltip() {
  tooltip.hidden = true;
  if (hovered) { hovered.wire.material.opacity = hovered.wire.userData.baseOp ?? (hovered.wire.userData.baseOp = hovered.wire.material.opacity); hovered.wire.material.opacity = hovered.wire.userData.baseOp; hovered = null; }
  if (renderer) renderer.domElement.style.cursor = 'grab';
}

function checkHover() {
  if (stage.hidden || !sceneStarted || focus) return;
  raycaster.setFromCamera(pointer, camera);
  // minor constellations: hover-only fun facts
  const minorSprites = minorConstellations.flatMap(g => g.children.filter(ch => ch.isSprite));
  const mHits = raycaster.intersectObjects(minorSprites, false);
  if (mHits.length) {
    const grp = mHits[0].object.parent;
    if (grp && grp.userData && grp.userData.fact) {
      tooltipTag.textContent = grp.userData.name.toUpperCase();
      tooltipBody.innerHTML = grp.userData.fact;
      tooltip.hidden = false;
      renderer.domElement.style.cursor = 'pointer';
      return;
    }
  } else if ((tooltipTag.textContent.startsWith('CASSIOPEIA') || tooltipTag.textContent.startsWith('ORION')) && !tooltip.hidden) {
    tooltip.hidden = true;
    renderer.domElement.style.cursor = 'grab';
  }
  const meshes = planetMeshes.map(o => o.mesh);
  const hits = raycaster.intersectObjects(meshes, false);
  if (hits.length) {
    const obj = planetMeshes.find(o => o.mesh === hits[0].object);
    if (obj !== hovered) {
      hideTooltip();
      hovered = obj;
      const m = MISSIONS[obj.p.key];
      tooltipTag.textContent = m.label;
      tooltipBody.innerHTML = `<b>${obj.p.name}</b>`;
      tooltip.hidden = false;
      renderer.domElement.style.cursor = 'pointer';
    }
    const v = obj.group.position.clone().project(camera);
    const sx = (v.x * 0.5 + 0.5) * innerWidth;
    const sy = (-v.y * 0.5 + 0.5) * innerHeight;
    tooltip.style.left = Math.max(130, Math.min(innerWidth - 130, sx)) + 'px';
    tooltip.style.top = Math.max(120, sy - obj.p.radius * 26) + 'px';
  } else if (hovered) {
    hideTooltip();
  }
}

/* ---------------- Wizard (full dossier flipper) ---------------- */
let slides = [], current = 0;



/* ---------------- Publications with themes (filter explorer) ---------------- */
const PUBLICATIONS = [
  { theme: 'ethics', j: 'MAL J MED & HEALTH SCI · ACCEPTED 16 DEC 2026', t: 'Knowledge, Attitude, Awareness, Barriers, and Willingness to Participate in Clinical Trials: A Quantitative Survey among Undergraduate Students in Malaysia', a: 'Lim, W.S., Ooi, K.H., Ooi, P.B., & Phan, C.W.', u: null, badge: 'NEW · ACCEPTED' },
  { theme: 'health', j: 'BMJ INNOVATIONS · 2026', t: 'Tele-nursing in postnatal & maternal-child healthcare: scoping review', a: 'Ooi, K.H., Marina, J.R., Che, C.C., Nik Farid, N.D., & Abdullah, N.A.', u: 'https://doi.org/10.1136/bmjinnov-2026-001623' },
  { theme: 'ethics', j: 'DISCOVER GLOBAL SOCIETY · 2026', t: 'Umbrella review of ethical challenges in clinical trials in LMICs', a: 'Ooi, K.H., Ooi, P.B., & Phan, C.W.', u: 'https://doi.org/10.1007/s44282-026-00580-7' },
  { theme: 'ethics', j: 'THER INNOV & REG SCI · 2026', t: 'Ethical challenges in decentralized clinical trials: scoping review', a: 'Han, L.J., Ooi, K.H., Krisna, V.B., & Phan, C.W.', u: 'https://doi.org/10.1007/s43441-026-00949-5' },
  { theme: 'ethics', j: 'SPRINGER · 2026', t: 'Beyond Lockdowns: Equity, Trust & Social Justice in Malaysia\u2019s Pandemic Strategy', a: 'Lee, J.SY., Gokilavanan, V., Ooi, K.H., & Tan, M.K.M.', u: 'https://doi.org/10.1007/978-3-032-21218-4_6' },
  { theme: 'health', j: 'MAL J MED & HEALTH SCI · 2026', t: 'Willingness to participate in clinical trials among undergraduates', a: 'Lim, W.S., Ooi, K.H., Ooi, P.B., & Phan, C.W.', u: null },
  { theme: 'health', j: 'DISCOVER GLOBAL SOCIETY · 2025', t: 'Bibliometric analysis: financial aspects of quality care for older people', a: 'Che Azmi, A., Ooi, K.H., Shahimi, S., & Ab. Aziz, N.', u: 'https://doi.org/10.1007/s44282-025-00234-0' },
  { theme: 'health', j: 'MAL J MUSIC · 2024', t: 'Financial challenges in music & dance-based interventions for older adults', a: 'Che Azmi, A., Ooi, K.H., Shahimi, S., & Ab. Aziz, N.', u: 'https://doi.org/10.37134//mjm.vol13.1.3.2024' },
  { theme: 'health', j: 'J SCIENTOMETRIC RES · 2023', t: 'Financial aspects of elderly care: scientometric review', a: 'Che Azmi, A., Ooi, K.H., Ab Aziz, N., Shahimi, S., & Lee, W.L.', u: 'https://doi.org/10.5530/jscires.12.3.067' },
  { theme: 'bio', j: 'MEDS CLIN MEDICINE · 2023', t: 'Unlocking the power of G-quadruplex for anti-HIV1 development', a: 'Ooi, K.H., & Qi, Y.', u: 'https://doi.org/10.23977/medsc.2023.040407' },
  { theme: 'ethics', j: 'JMIR FORMATIVE RESEARCH · 2022', t: 'Ethical issues in smartphone apps for HIV prevention in Malaysia', a: 'Khati, A., … Ooi, K.H., & Shrestha, R.', u: 'https://doi.org/10.2196/42939' },
];

function renderPubFilter() {
  const list = document.getElementById('pub-filter-list');
  const filterBox = document.getElementById('pub-filter');
  if (!list || !filterBox || filterBox.dataset.done) return;
  const render = theme => {
    const items = theme === 'all' ? PUBLICATIONS : PUBLICATIONS.filter(p => p.theme === theme);
    list.innerHTML = items.map(p => `
      <div class="pub-filter-item"><span class="pf-journal">${p.badge ? `<b class="pf-badge">${p.badge}</b> · ` : ''}${p.j}</span><div>${p.t}</div><p>${p.a}${p.u ? ` · <a href="${p.u}" target="_blank" rel="noreferrer">DOI ↗</a>` : ''}</p></div>`).join('');
  };
  render('all');
  filterBox.querySelectorAll('.slide-tag-chip').forEach(ch => {
    ch.addEventListener('click', () => {
      filterBox.querySelectorAll('.slide-tag-chip').forEach(c => c.classList.remove('active'));
      ch.classList.add('active');
      render(ch.dataset.theme);
    });
  });
  filterBox.dataset.done = '1';
}

/* ---------------- Skills radar panel (skill-to-evidence map) ---------------- */
const SKILL_EVIDENCE = [
  { skill: 'Python & AI', level: 2.6, evidence: ['Monash MAI (current)', 'YOLOv10 microtubule detection', 'MINUORA · Won(da) Won', 'Google AI Professional cert', 'IBM Python Basics cert'] },
  { skill: 'Microscopy', level: 4.9, evidence: ['Expansion Microscopy', 'Zeiss ZEN Blue', 'MINFLUX · STED · SIM · STORM'] },
  { skill: 'Image analysis', level: 4.1, evidence: ['Fiji/ImageJ macros', 'OrganelleScope', 'YOLOv10 prototype'] },
  { skill: 'Research ethics', level: 4.6, evidence: ['MHRE (UM/JHU)', 'SIDCER-FERCAP 2022', 'TMF/eTMF at Syneos', 'CITI RCR cert'] },
  { skill: 'Scientific writing', level: 4.4, evidence: ['10 publications', 'BMJ Innovations', 'Springer chapter'] },
  { skill: 'Wet-lab', level: 3.8, evidence: ['Cell culture · Immunostaining', 'Western blot · Co-IP', 'Molecular cloning · PCR', 'Sucrose gradient centrifugation', 'HKUST(GZ) · Sunway BSc'] },
  { skill: 'Statistical analysis', level: 3.2, evidence: ['GraphPad Prism · SPSS · Tableau', 'Quantitative survey study (UMMC)'] },
  { skill: 'Bioinformatics', level: 3.4, evidence: ['HIV-1 G-quadruplex BSc project', 'NCBI BLASTn · GO/KEGG'] },
];

function renderRadarPanel() {
  const panel = document.getElementById('radar-panel');
  if (!panel || panel.dataset.done) return;
  panel.dataset.done = '1';
  const size = 400, cx = size / 2, cy = size / 2, R = 92;
  const n = SKILL_EVIDENCE.length;
  const pt = (i, r) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  };
  let rings = '';
  [0.33, 0.66, 1].forEach(f => {
    const pts = SKILL_EVIDENCE.map((_, i) => pt(i, R * f).map(v => v.toFixed(1)).join(',')).join(' ');
    rings += `<polygon points="${pts}" class="radar-ring"/>`;
  });
  const axes = SKILL_EVIDENCE.map((_, i) => {
    const [x, y] = pt(i, R);
    return `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" class="radar-axis"/>`;
  }).join('');
  const polyPts = SKILL_EVIDENCE.map((s, i) => pt(i, R * (s.level / 5)).map(v => v.toFixed(1)).join(',')).join(' ');
  const dots = SKILL_EVIDENCE.map((s, i) => {
    const [x, y] = pt(i, R * (s.level / 5));
    return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="4" class="radar-dot" data-i="${i}"/>`;
  }).join('');
  const labels = SKILL_EVIDENCE.map((s, i) => {
    const [x, y] = pt(i, R + 26);
    const anchor = x < cx - 12 ? 'end' : (x > cx + 12 ? 'start' : 'middle');
    return `<text x="${x.toFixed(1)}" y="${(y + 4).toFixed(1)}" text-anchor="${anchor}" class="radar-label" data-i="${i}">${s.skill}</text>`;
  }).join('');
  panel.innerHTML = `
    <div class="radar-wrap">
      <svg viewBox="-50 0 ${size + 50} ${size}" class="radar-svg">
        ${rings}${axes}
        <polygon points="${polyPts}" class="radar-poly"/>
        ${dots}${labels}
      </svg>
      <div class="radar-evidence" id="radar-evidence">Hover a skill…</div>
    </div>`;
  const evBox = document.getElementById('radar-evidence');
  panel.querySelectorAll('[data-i]').forEach(el => {
    const show = () => {
      const s = SKILL_EVIDENCE[Number(el.dataset.i)];
      evBox.innerHTML = `<b>${s.skill}</b><ul>${s.evidence.map(e => `<li>${e}</li>`).join('')}</ul>`;
      panel.querySelectorAll('.radar-dot, .radar-label').forEach(d => d.classList.toggle('hot', d.dataset.i === el.dataset.i));
    };
    el.addEventListener('mouseenter', show);
    el.addEventListener('click', show);
  });
}
function openWizard(key) {
  const m = MISSIONS[key];
  if (!m) return;
  slides = m.slides; current = 0;
  wizardKicker.textContent = `${m.label} · ${PLANETS.find(p => p.key === key).name}`;
  wizardTitle.textContent = m.title;
  wizardStage.innerHTML = '<div class="wizard-track" id="wizard-track"></div>';
  const track = document.getElementById('wizard-track');
  slides.forEach((s, i) => {
    const div = document.createElement('section');
    div.className = 'wizard-slide';
    div.setAttribute('aria-hidden', i !== 0);
    let links = '';
    if (s.links) links = `<div class="slide-tags">${s.links.map(l =>
      l.embed || l.project || l.local
        ? `<button class="slide-btn" type="button" data-embed="${l.u}" data-project="${l.project || ''}" data-local="${l.local ? 'true' : ''}">${l.t}</button>`
        : `<a class="slide-btn" href="${l.u}"${l.dl ? ' download' : ' target="_blank" rel="noreferrer"'}>${l.t}</a>`).join('')}</div>`;
    div.innerHTML = `<h3>${s.h}</h3><div class="slide-meta">${s.meta}</div>${s.body}
      ${s.tags ? `<div class="slide-tags">${s.tags.map(t => `<span>${t}</span>`).join('')}</div>` : ''}${links}`;
    track.appendChild(div);
  });
  wizardDots.innerHTML = '';
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    b.addEventListener('click', () => goToSlide(i));
    wizardDots.appendChild(b);
  });
  wizard.hidden = false;
  goToSlide(0);
  requestAnimationFrame(() => { renderRadarPanel(); renderPubFilter(); });
}

function layoutSlides() {
  const track = document.getElementById('wizard-track');
  if (!track) return;
  const w = wizardStage.clientWidth;
  [...track.children].forEach((el, i) => {
    el.style.left = `${i * w}px`;
    el.style.width = `${w}px`;
    el.style.transform = 'none';
  });
}

function goToSlide(i) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  // rotate the 3D station to match the slide topic
  if (focus && focus.station) {
    const target = current * (Math.PI * 2 / Math.max(3, slides.length));
    focus.station.userData.targetRotY = target;
  }
  const track = document.getElementById('wizard-track');
  const w = wizardStage.clientWidth;
  layoutSlides();
  track.style.transform = `translateX(${-current * w}px)`;
  [...track.children].forEach((el, j) => {
    el.setAttribute('aria-hidden', j !== current);
    el.style.opacity = j === current ? '1' : '0.3';
    el.style.zIndex = j === current ? '2' : '1';
    el.style.visibility = Math.abs(j - current) <= 1 ? 'visible' : 'hidden';
  });
  [...wizardDots.children].forEach((b, j) => b.classList.toggle('active', j === current));
}

function closeWizard() { wizard.hidden = true; }

document.getElementById('wizard-next').addEventListener('click', () => goToSlide(current + 1));
document.getElementById('wizard-prev').addEventListener('click', () => goToSlide(current - 1));
document.getElementById('wizard-close').addEventListener('click', closeWizard);
document.getElementById('wizard-backdrop').addEventListener('click', closeWizard);

/* swipe support inside wizard */
let swipeX = null;
wizardStage.addEventListener('pointerdown', e => { swipeX = e.clientX; });
wizardStage.addEventListener('pointerup', e => {
  if (swipeX === null) return;
  const dx = e.clientX - swipeX;
  if (Math.abs(dx) > 60) goToSlide(current + (dx < 0 ? 1 : -1));
  swipeX = null;
});

/* keyboard */
addEventListener('keydown', e => {
  if (!wizard.hidden) {
    if (e.key === 'Escape') closeWizard();
    if (e.key === 'ArrowRight') goToSlide(current + 1);
    if (e.key === 'ArrowLeft') goToSlide(current - 1);
    return;
  }
  if (focus) {
    if (e.key === 'Escape') unfocus();
  }
});


/* ---------------- Embedded viewer (certificates, project pages) ---------------- */
const viewer = document.getElementById('viewer');
const viewerTitle = document.getElementById('viewer-title');
const viewerKicker = document.getElementById('viewer-kicker');
const viewerFrame = document.getElementById('viewer-frame');
const viewerFallback = document.getElementById('viewer-fallback');
const viewerLoading = document.getElementById('viewer-loading');
const viewerPanel = viewer.querySelector('.viewer-panel');

function openCertImage(url, title, anchorScreenPos) {
  // premium certificate display: framed image, zoom in/out, fit
  viewer.dataset.mode = 'cert';
  viewerTitle.textContent = title;
  viewerKicker.textContent = 'CERTIFICATE · VERIFIED COPY';
  viewerFallback.hidden = true;
  viewerLoading.classList.add('done');
  viewerFrame.src = 'about:blank';
  const body = document.getElementById('viewer-body');
  let cert = document.getElementById('cert-view');
  if (!cert) {
    cert = document.createElement('div');
    cert.id = 'cert-view';
    cert.className = 'cert-view';
    cert.innerHTML = `
      <div class="cert-stage" id="cert-stage"><img id="cert-img" alt="Certificate" draggable="false"></div>
      <div class="cert-controls">
        <button class="icon-btn" type="button" id="cert-zoom-out" aria-label="Zoom out">
          <svg viewBox="0 0 16 16"><path d="M3 8h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
        <button class="dock-chip" type="button" id="cert-fit">Fit</button>
        <button class="icon-btn" type="button" id="cert-zoom-in" aria-label="Zoom in">
          <svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
        </button>
      </div>`;
    body.appendChild(cert);
  }
  const img = cert.querySelector('#cert-img');
  img.src = url;
  let scale = 1;
  const stage = cert.querySelector('#cert-stage');
  const apply = () => { img.style.transform = `scale(${scale})`; };
  apply();
  cert.querySelector('#cert-zoom-in').onclick = () => { scale = Math.min(4, scale * 1.25); apply(); };
  cert.querySelector('#cert-zoom-out').onclick = () => { scale = Math.max(0.5, scale / 1.25); apply(); };
  cert.querySelector('#cert-fit').onclick = () => { scale = 1; apply(); };
  viewer.hidden = false;
  if (anchorScreenPos) {
    viewerPanel.style.setProperty('--sx', anchorScreenPos.x + 'px');
    viewerPanel.style.setProperty('--sy', anchorScreenPos.y + 'px');
    viewerPanel.classList.add('from-star');
  } else viewerPanel.classList.remove('from-star');
}

function openViewer(url, title, kicker, anchorScreenPos, isLocal) {
  viewerTitle.textContent = title;
  viewerKicker.textContent = kicker || 'EXTERNAL LINK';
  viewer.dataset.mode = 'iframe';
  const pvEl = document.getElementById('pv-content');
  if (pvEl) pvEl.innerHTML = '';
  viewerFallback.hidden = true;
  viewerLoading.classList.remove('done');
  viewer.hidden = false;
  // star-anchored pop-in
  if (anchorScreenPos) {
    viewerPanel.style.setProperty('--sx', anchorScreenPos.x + 'px');
    viewerPanel.style.setProperty('--sy', anchorScreenPos.y + 'px');
    viewerPanel.classList.add('from-star');
  } else {
    viewerPanel.classList.remove('from-star');
  }
  // hide after load (or show fallback if the frame fails ~ X-Frame-Options)
  let settled = false;
  const done = () => { viewerLoading.classList.add('done'); settled = true; };
  viewerFrame.onload = () => setTimeout(done, 350);
  viewerFrame.src = url;
  if (!isLocal) setTimeout(() => {
    if (!settled && viewer.dataset.mode === 'iframe' && !viewer.hidden) {
      // couldn't load (likely embedding blocked)
      viewerFallback.hidden = false;
      viewerLoading.classList.add('done');
    }
  }, 3800);
}

function closeViewer() {
  viewer.hidden = true;
  viewer.dataset.mode = '';
  viewerFrame.src = 'about:blank';
  const pv = document.getElementById('pv-content');
  if (pv) pv.innerHTML = '';
  const cert = document.getElementById('cert-view');
  if (cert) { cert.querySelector('#cert-img').src = ''; }
}

document.getElementById('viewer-close').addEventListener('click', closeViewer);
document.getElementById('viewer-backdrop').addEventListener('click', closeViewer);
document.getElementById('viewer-external').addEventListener('click', () => { if (viewerFrame.src && viewerFrame.src !== 'about:blank') open(viewerFrame.src, '_blank', 'noreferrer'); });
document.getElementById('viewer-open-external').addEventListener('click', () => { if (viewerFrame.src && viewerFrame.src !== 'about:blank') open(viewerFrame.src, '_blank', 'noreferrer'); });

// project pop-up: two-column layout built from the project page's own HTML
async function openProjectViewer(pageUrl, anchorScreenPos) {
  try {
    const res = await fetch(pageUrl);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const title = doc.querySelector('.detail-hero h1')?.textContent?.trim() || 'Project';
    const lede = doc.querySelector('.detail-lede')?.textContent?.trim() || '';
    const kicker = doc.querySelector('.detail-kicker')?.textContent?.trim() || 'Project';
    const actions = [...doc.querySelectorAll('.detail-actions a')].map(a =>
      `<a class="slide-btn" href="${a.href}" target="_blank" rel="noreferrer">${a.textContent.trim()}</a>`).join('');
    const fig = doc.querySelector('.project-figure')?.outerHTML || '';
    const sections = [...doc.querySelectorAll('.project-page > section:not(.detail-hero), .project-page section:not(.detail-hero)')]
      .map(s => `<section class="pv-section">${s.innerHTML}</section>`).join('');

    // build two-column content inside the viewer
    viewer.dataset.mode = 'project';
    viewerTitle.textContent = title;
    viewerKicker.textContent = kicker.toUpperCase();
    viewerFallback.hidden = true;
    viewerLoading.classList.add('done');
    viewerFrame.src = 'about:blank';
    // swap iframe for HTML content
    const body = document.getElementById('viewer-body');
    body.dataset.mode = 'project';
    let pv = document.getElementById('pv-content');
    if (!pv) {
      pv = document.createElement('div');
      pv.id = 'pv-content';
      pv.className = 'pv-content';
      body.appendChild(pv);
    }
    pv.innerHTML = `
      <div class="pv-left">
        <p class="pv-lede">${lede}</p>
        <div class="pv-actions">${actions}</div>
        <figure class="pv-figure">${fig.replace('<a ', '<a target="_blank" rel="noreferrer" ')}</figure>
      </div>
      <div class="pv-right">${sections}</div>`;
    viewer.hidden = false;
    if (anchorScreenPos) {
      viewerPanel.style.setProperty('--sx', anchorScreenPos.x + 'px');
      viewerPanel.style.setProperty('--sy', anchorScreenPos.y + 'px');
      viewerPanel.classList.add('from-star');
    } else viewerPanel.classList.remove('from-star');
  } catch (err) {
    openViewer(pageUrl, 'Project', 'PROJECT', null);
  }
}

// project content cleanup on close
viewer.addEventListener('transitionend', () => {});



// intercept clicks on embed/project/local-certificate buttons inside wizard slides
wizardStage.addEventListener('click', e => {
  const btn = e.target.closest('button[data-embed]');
  if (!btn) return;
  const url = btn.dataset.embed;
  const isProject = btn.dataset.project === 'true';
  const isLocal = btn.dataset.local === 'true';
  // anchor: current pointer position
  const anchor = { x: e.clientX, y: e.clientY };
  if (isProject) openProjectViewer(url, anchor);
  else if (isLocal) openCertImage(url, btn.textContent.trim().replace('◎ ', ''), anchor);
  else openViewer(url, btn.textContent.trim().replace('◎ ', ''), 'CERTIFICATE', anchor);
});

// keyboard
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !viewer.hidden) closeViewer();
});

/* ---------------- Docked behaviour: star-hop + reopen ---------------- */

/* ---------------- Voices star (testimonials) ---------------- */
const VOICES = [
  { q: 'His reliability, integrity, and sense of responsibility is excellent. He shows strong perseverance.', who: 'Dr. Phan Chia Wei', role: 'Supervisor · University of Malaya / Johns Hopkins Berman Institute' },
  { q: 'He communicates clearly and asks incisive questions that improve experimental design and data interpretation.', who: 'Prof. Zhen Liu, Ph.D.', role: 'Assistant Professor · HKUST(GZ), Division of Life Science' },
  { q: 'A team player with a positive, can-do attitude. I would not hesitate to hire him again if the opportunity arose.', who: 'Assoc. Prof. Dr. Anna A. Che Azmi', role: 'Project Lead · University of Malaya' },
  { q: 'He possesses the professional maturity to navigate complex research environments and consistently delivers high-quality work on schedule.', who: 'Dr. Marina J/P Jokim Robert', role: 'Senior Lecturer · Faculty of Medicine, Universiti Malaya' },
  { q: 'Kai Hong is highly intelligent, has excellent communication skills, and has shown himself as a meticulous professional.', who: 'Roman Shrestha, PhD', role: 'Assistant Professor · Yale/UConn InCHIP' },
  { q: 'He consistently demonstrated exceptional academic performance and a remarkable level of critical thinking and writing skills.', who: 'Assoc. Prof. Dr. Julia Patrick Engkasan', role: 'Head, MedHEU · Faculty of Medicine, Universiti Malaya' },
  { q: 'While Kai Hong works well on his own, he also exhibited excellent teamwork and good leadership skills working in groups.', who: 'Lim Wei Ling, PhD', role: 'Associate Professor · Sunway University' },
  { q: 'He challenges himself and strives his best to achieve the desired end results.', who: 'Tong Yuh Koon', role: 'Associate Professor & Head of Biological Sciences · Sunway University' },
  { q: 'One of the highest levels of productivity and quality in the team. He excelled in this role.', who: 'Syneos Health', role: 'TMF Operations · Clinical Research Organization' },
  { q: 'Manson managed to build a strong portfolio from scratch and showed strong problem-solving qualities.', who: 'Assoc. Prof. Dr. Zulkarnain', role: 'Project Lead · University of Malaya' },
];

function buildVoicesStar() {
  const el = document.createElement('button');
  el.type = 'button';
  el.className = 'dom-star voices-star';
  el.dataset.key = 'voices';
  el.setAttribute('aria-label', 'Voices — recommendations from supervisors and collaborators');
  el.innerHTML = `<span class="dom-glow"></span><span class="dom-core"></span><span class="dom-label">Voices · ★</span>`;
  el.style.setProperty('--star-c', '#ffe9b8');
  return el;
}

function openVoicesWizard() {
  const m = { label: 'VOICES', title: 'Voices · What colleagues say' };
  slides = VOICES.map(v => ({
    h: '“' + v.q.slice(0, 60) + (v.q.length > 60 ? '…' : '') + '”',
    meta: v.role.toUpperCase(),
    body: `<p style="font-size:17px;line-height:1.8;font-weight:300">“${v.q}”</p><p><b>— ${v.who}</b><br><span style="color:var(--ink-dim);font-size:12px">${v.role}</span></p><p style="font-size:12px;color:var(--ink-dim)"><i>Full recommendation letters available on request. Originals remain with the referee and are not published online.</i></p>`,
    tags: ['Reference'],
  }));
  current = 0;
  wizardKicker.textContent = 'VOICES · TESTIMONIALS';
  wizardTitle.textContent = m.title;
  wizardStage.innerHTML = '<div class="wizard-track" id="wizard-track"></div>';
  const track = document.getElementById('wizard-track');
  slides.forEach((s, i) => {
    const div = document.createElement('section');
    div.className = 'wizard-slide';
    div.setAttribute('aria-hidden', i !== 0);
    div.innerHTML = `<h3>${s.h}</h3><div class="slide-meta">${s.meta}</div>${s.body}`;
    track.appendChild(div);
  });
  wizardDots.innerHTML = '';
  slides.forEach((_, i) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', `Slide ${i + 1}`);
    b.addEventListener('click', () => goToSlide(i));
    wizardDots.appendChild(b);
  });
  wizard.hidden = false;
  goToSlide(0);
}

/* ---------------- Constellation quick-jump ---------------- */
PLANETS.forEach(p => {
  const b = document.createElement('button');
  b.textContent = p.name;
  b.addEventListener('click', () => {
    if (sceneStarted && ship) {
      const obj = planetMeshes.find(o => o.p.key === p.key);
      if (obj) { if (focus && focus !== obj) unfocus(); travelTo(obj); return; }
    }
    openWizard(p.key);
  });
  cnGrid.appendChild(b);
});
// Voices chip (testimonials)
const voicesChip = document.createElement('button');
voicesChip.textContent = 'Voices · ★';
voicesChip.addEventListener('click', () => openVoicesWizard());
cnGrid.appendChild(voicesChip);

/* ---------------- Canvas interactions ---------------- */
function onClick(e) {
  if (!sceneStarted || stage.hidden) return;
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const meshes = planetMeshes.map(o => o.mesh);
  const hits = raycaster.intersectObjects(meshes, false);
  if (hits.length) {
    const obj = planetMeshes.find(o => o.mesh === hits[0].object);
    if (obj.p.key === 'voices') {
      // testimonials mini-star: open directly
      openVoicesWizard();
      return;
    }
    if (focus === obj) {
      // docked at this star: re-open its dossier
      openWizard(obj.p.key);
    } else {
      // free or docked elsewhere: fly to the clicked star
      if (focus) unfocus();
      travelTo(obj);
    }
  }
}

/* ---------------- Focus-mode DOM controls ---------------- */

/* ---------------- Wire up buttons ---------------- */

/* ---- cockpit: overflow menu ---- */
function closeDockMenu() {
  dockMenu.hidden = true;
  menuBtn.setAttribute('aria-expanded', 'false');
}
menuBtn.addEventListener('click', e => {
  e.stopPropagation();
  const open = dockMenu.hidden;
  dockMenu.hidden = !open;
  menuBtn.setAttribute('aria-expanded', String(open));
});
dockMenu.addEventListener('click', e => e.stopPropagation());
document.addEventListener('click', closeDockMenu);
addEventListener('keydown', e => { if (e.key === 'Escape') closeDockMenu(); });

/* ---- cockpit: help overlay ---- */
const helpBtn = document.getElementById('help-btn');
const helpClose = document.getElementById('help-close');
helpBtn.addEventListener('click', () => { helpOverlay.hidden = false; });
helpClose.addEventListener('click', () => { helpOverlay.hidden = true; });
helpOverlay.addEventListener('click', e => { if (e.target === helpOverlay) helpOverlay.hidden = true; });

/* ---- keyboard: '?' toggles help ---- */
addEventListener('keydown', e => {
  if (e.key === '?' && wizard.hidden) {
    helpOverlay.hidden = !helpOverlay.hidden;
  } else if (e.key === 'Escape' && !helpOverlay.hidden) {
    helpOverlay.hidden = true;
  }
});

/* ---- one-time coach ---- */
let coachDone = false;
try { coachDone = !!localStorage.getItem('okh-coach-done'); } catch {}
if (coachDone) coach.classList.add('hidden');

resetBtn.addEventListener('click', () => { unfocus(); if (camera) { camera.position.set(0, 3, 14); controls.target.set(0, 0, 0); controls.update(); } });

/* The galaxy is the main page — launch immediately */
startScene();


/* ---------------- Contact composer (mailto) ---------------- */
const composeOpenBtn = document.getElementById('compose-open-btn');
const composerPanel = document.getElementById('composer-panel');
composeOpenBtn?.addEventListener('click', () => {
  composerPanel.hidden = !composerPanel.hidden;
  if (!composerPanel.hidden) document.getElementById('compose-name').focus();
});
document.getElementById('compose-send')?.addEventListener('click', () => {
  const name = document.getElementById('compose-name').value.trim();
  const from = document.getElementById('compose-from').value.trim();
  const msg = document.getElementById('compose-msg').value.trim();
  const subject = encodeURIComponent('Galaxy CV contact' + (name ? ' from ' + name : ''));
  const body = encodeURIComponent((msg || '(no message typed)') + (from ? '\n\nReply to: ' + from : ''));
  location.href = `mailto:mansonooi@yahoo.com?subject=${subject}&body=${body}`;
});

/* ---------------- Planet dragging (sandbox) ---------------- */
let dragObj = null, dragPlane = null, dragOffset = new THREE.Vector3(), downPos = null, downOnPlanet = null;

function beginDrag(obj) {
  dragObj = obj;
  controls.enabled = false;
  const camDir = new THREE.Vector3();
  camera.getWorldDirection(camDir);
  const normal = camDir.clone(); normal.y = 0;
  if (normal.lengthSq() < 0.001) normal.set(0, 0, 1);
  normal.normalize();
  dragPlane = new THREE.Plane().setFromNormalAndCoplanarPoint(normal, obj.group.position);
  const hit = new THREE.Vector3();
  raycaster.setFromCamera(pointer, camera);
  if (raycaster.ray.intersectPlane(dragPlane, hit)) dragOffset.copy(hit).sub(obj.group.position);
  obj.wire.material.opacity = 0.95;
  canvas.style.cursor = 'grabbing';
  hideTooltip();
}

function moveDrag() {
  if (!dragObj || !dragPlane) return;
  const hit = new THREE.Vector3();
  raycaster.setFromCamera(pointer, camera);
  if (raycaster.ray.intersectPlane(dragPlane, hit)) {
    const target = hit.sub(dragOffset);
    if (target.length() < 16) {
      dragObj.group.position.set(target.x, target.y, target.z);
      dragObj.baseY = target.y;
    }
  }
}

function endDrag() {
  if (!dragObj) return;
  dragObj.wire.material.opacity = dragObj.wire.userData.baseOp ?? 0.7;
  dragObj = null; dragPlane = null;
  canvas.style.cursor = 'grab';
}

canvas.addEventListener('pointermove', e => {
  if (!sceneStarted || stage.hidden) return;
  updatePointer(e);
  if (dragObj) { moveDrag(); return; }
  checkHover();
});
canvas.addEventListener('pointerdown', e => {
  if (!sceneStarted || stage.hidden) return;
  downPos = { x: e.clientX, y: e.clientY };
  if (focus) return; // docked: clicks allowed (star-hop / reopen), dragging disabled
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(planetMeshes.map(o => o.mesh), false);
  downOnPlanet = hits.length ? planetMeshes.find(o => o.mesh === hits[0].object) : null;
  if (downOnPlanet) {
    // delay drag engagement slightly so a quick click still opens the station
    setTimeout(() => { if (downPos && downOnPlanet) beginDrag(downOnPlanet); }, 150);
  }
});
canvas.addEventListener('pointerup', e => {
  const wasDrag = !!dragObj;
  endDrag();
  if (!downPos) return;
  const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  downPos = null; downOnPlanet = null;
  if (moved < 8 && !wasDrag) onClick(e);
});
canvas.addEventListener('pointerleave', () => { endDrag(); downPos = null; downOnPlanet = null; });

/* hint fade after first interaction */
let hinted = false;
canvas.addEventListener('pointerdown', () => {
}, { once: true });

/* ---------------- DOM constellation fallback (no WebGL) ----------------
   Canvas is fragile across environments; the DOM never fails to render.
   Stars are real elements: native hover intel, click-to-open, and drag. */
function startFallbackScene(reason) {
  modeText.textContent = 'Star map';
  stage.hidden = false;
  document.body.style.overflow = 'hidden';

  const layer = document.createElement('div');
  layer.id = 'dom-map';
  layer.className = 'dom-map';
  stage.appendChild(layer);

  // SVG for constellation lines (behind the stars)
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.classList.add('dom-lines');
  layer.appendChild(svg);
  const lineEls = LEO_LINES.map(() => {
    const l = document.createElementNS(svgNS, 'line');
    l.setAttribute('class', 'dom-line');
    svg.appendChild(l);
    return l;
  });

  // background stars
  const bgStars = [];
  for (let i = 0; i < 120; i++) {
    const s = document.createElement('i');
    s.className = 'dom-bg-star';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (Math.random() * 4).toFixed(2) + 's';
    layer.appendChild(s);
    bgStars.push(s);
  }

  // section stars
  const starEls = {};
  const layout = () => {
    // keep stars inside the safe area: below the HUD rail, above the dock
    const top = 96, bottom = innerHeight - 150;
    const left = 90, right = innerWidth - 90;
    const scale = Math.min((right - left) / 14, (bottom - top) / 7.2);
    return PLANETS.map(p => ({
      p,
      x: left + (innerWidth - 180) / 2 + p.pos[0] * scale,
      y: top + (bottom - top) / 2 - p.pos[1] * scale,
    }));
  };
  let positions = layout();

  PLANETS.forEach(p => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'dom-star';
    el.dataset.key = p.key;
    el.setAttribute('aria-label', MISSIONS[p.key].label + ' — ' + p.name);
    el.innerHTML = `<span class="dom-glow"></span><span class="dom-core"></span><span class="dom-label">${p.name}</span>`;
    el.style.setProperty('--star-c', '#' + p.color.toString(16).padStart(6, '0'));
    layer.appendChild(el);
    starEls[p.key] = el;

    el.addEventListener('mouseenter', () => {
      const m = MISSIONS[p.key];
      tooltipTag.textContent = m.label;
      tooltipBody.innerHTML = `<b>${p.name}</b>`;
      tooltip.hidden = false;
      const r = el.getBoundingClientRect();
      tooltip.style.left = Math.max(140, Math.min(innerWidth - 140, r.left + r.width / 2)) + 'px';
      tooltip.style.top = Math.max(130, r.top) + 'px';
    });
    el.addEventListener('mouseleave', hideTooltip);
    el.addEventListener('click', () => {
      hideTooltip();
      if (focus && focus.p.key === p.key) { openWizard(p.key); return; }
      if (focus) unfocus();
      openWizard(p.key); // map mode: open directly (no ship/3D to fly)
    });
    // drag to relocate
    let dragging = false, moved = false, sx = 0, sy = 0, ox = 0, oy = 0;
    const startDrag = e => {
      try { el.dataset.d = 'down'; } catch {}
      dragging = true; moved = false;
      sx = e.clientX; sy = e.clientY;
      ox = positions.find(q => q.p.key === p.key).x;
      oy = positions.find(q => q.p.key === p.key).y;
      if (el.setPointerCapture) { try { el.setPointerCapture(e.pointerId); } catch {} }
    };
    el.addEventListener('pointerdown', startDrag);
    el.addEventListener('mousedown', startDrag);
    el.addEventListener('touchstart', startDrag, { passive: true });
    const onDragMove = e => {
      try { if (dragging) el.dataset.d = 'move'; } catch {}
      if (!dragging) return;
      if (e.pointerType === undefined && e.buttons === 0) return;
      const dx = e.clientX - sx, dy = e.clientY - sy;
      if (Math.hypot(dx, dy) > 6) moved = true;
      const pos = positions.find(q => q.p.key === p.key);
      pos.x = Math.max(90, Math.min(innerWidth - 90, ox + dx));
      pos.y = Math.max(96, Math.min(innerHeight - 150, oy + dy));
      placeStar(p.key, pos.x, pos.y);
    };
    const onDragEnd = () => { dragging = false; };
    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('mousemove', onDragMove);
    window.addEventListener('pointerup', onDragEnd);
    window.addEventListener('mouseup', onDragEnd);
    // cleanup not critical: single fallback instance per page load
  });

  function placeStar(key, x, y) {
    const el = starEls[key];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    // update connected lines
    LEO_LINES.forEach(([a, b], i) => {
      if (a === key || b === key) {
        const pa = positions.find(q => q.p.key === a);
        const pb = positions.find(q => q.p.key === b);
        lineEls[i].setAttribute('x1', pa.x); lineEls[i].setAttribute('y1', pa.y);
        lineEls[i].setAttribute('x2', pb.x); lineEls[i].setAttribute('y2', pb.y);
      }
    });
  }

  function placeAll() {
    positions = layout();
    positions.forEach(({ p, x, y }) => {
      const el = starEls[p.key];
      el.style.left = x + 'px';
      el.style.top = y + 'px';
    });
    LEO_LINES.forEach(([a, b], i) => {
      const pa = positions.find(q => q.p.key === a);
      const pb = positions.find(q => q.p.key === b);
      lineEls[i].setAttribute('x1', pa.x); lineEls[i].setAttribute('y1', pa.y);
      lineEls[i].setAttribute('x2', pb.x); lineEls[i].setAttribute('y2', pb.y);
    });
  }
  placeAll();
  const onResize = () => placeAll();
  addEventListener('resize', onResize);

  // Voices mini-star (testimonials)
  const vEl = buildVoicesStar();
  vEl.style.left = '12%'; vEl.style.top = '78%';
  layer.appendChild(vEl);
  vEl.addEventListener('click', openVoicesWizard);

  fallback = { isDom: true,
    dispose() {
      layer.remove();
      removeEventListener('resize', onResize);
      fallback = null;
    } };
}

/* ---------------- Email panel (constellation nav) ---------------- */
const emailOpenBtn = document.getElementById('email-open-btn');
const emailPanel2 = document.getElementById('email-panel');
const emailInput = document.getElementById('contact-email');
const emailCopy = document.getElementById('email-copy');
const emailStatus = document.getElementById('email-copy-status');
emailOpenBtn?.addEventListener('click', () => {
  const willOpen = emailPanel2.hidden;
  emailPanel2.hidden = !willOpen;
  if (willOpen) { emailInput?.focus({ preventScroll: true }); emailInput?.select(); }
});
emailInput?.addEventListener('click', () => emailInput.select());
emailCopy?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailInput.value);
    emailStatus.textContent = 'Email address copied!';
  } catch {
    emailInput?.focus({ preventScroll: true }); emailInput?.select();
    emailStatus.textContent = 'The address is selected. Use your device\'s Copy command.';
  }
});
