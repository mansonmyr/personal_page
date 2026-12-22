/* ============================================================
   OOI KAI HONG — INTERGALACTIC CV · galaxy.js
   Three.js personal galaxy: hoverable/clickable planets,
   holographic tooltips, multi-slide mission-log wizard.
   ============================================================ */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
        <p><b>Base:</b> Malaysia, Earth, Sol System. 🌏</p>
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
        links: [{ t: 'Project page ↗', u: 'projects/organellescope.html' }, { t: 'GitHub ↗', u: 'https://github.com/mansonmyr/OrganelleScope' }],
      },
      {
        h: 'MINUORA — AI-assisted learning workspace',
        meta: 'YTL AI LAB ILMUCODE JOM BINA HACKATHON 2026 · DEPLOYED',
        body: `<p>Personal learning workspace converting course info (e-learning platforms, PDF syllabi, screenshots, GitHub repos) into structured tasks, realistic schedules and trackable sessions. OCR via Tesseract.js, optional Gemini structuring, deterministic scheduling, missed-session recovery, Focus Mode, calendar export.</p>`,
        tags: ['Tesseract.js', 'Gemini', 'Scheduler', 'Deployed'],
        links: [{ t: 'Project page ↗', u: 'projects/minuora.html' }, { t: 'Live app ↗', u: 'https://minuora.netlify.app/signin' }, { t: 'GitHub ↗', u: 'https://github.com/mansonmyr/learnflow-ai' }],
      },
      {
        h: 'Won(da) Won — MYR/KRW travel app',
        meta: 'DEVPOST BUILD WITH AI HACKATHON 2026 · DEPLOYED',
        body: `<p>Helps Malaysian travelers monitor MYR–KRW exchange rates and coordinate currency-exchange decisions for Korea trips: rate visualizations, exchange-target simulations, regional news, collaborative Signal Rooms. Built with the Devpost Learn Skill Pack.</p>`,
        tags: ['Fintech', 'Visualization', 'Deployed'],
        links: [{ t: 'Project page ↗', u: 'projects/wonda-won.html' }, { t: 'Live app ↗', u: 'https://wondawon.netlify.app' }, { t: 'GitHub ↗', u: 'https://github.com/mansonmyr/Wonda_Won' }],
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
        links: [{ t: 'CV project ↗', u: 'projects/automated-cytosolic-microtubule.html' }, { t: 'Fiji macros ↗', u: 'projects/fiji-microtubule-quantification.html' }, { t: 'PCE ↗', u: 'projects/probabilistic-colocalization.html' }, { t: 'QILP ↗', u: 'projects/quick-if-line-profiler.html' }],
      },
    ],
  },
  research: {
    label: 'RESEARCH ARCHIVE', title: 'Publications · Research',
    planetName: 'Publishing Nebula',
    hover: '<b>Publications</b><br>9 journal articles + 1 Springer book chapter. Click a DOI on the page below.',
    slides: [
      {
        h: '2026 publications',
        meta: '9 JOURNAL ARTICLES + 1 BOOK CHAPTER (FULL RECORD BELOW ON PAGE)',
        body: `<ul>
        <li><b>BMJ Innovations</b> — Tele-nursing in postnatal & maternal-child healthcare: scoping review (Ooi et al.). <a href="https://doi.org/10.1136/bmjinnov-2026-001623" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Discover Global Society</b> — Umbrella review of ethical challenges in clinical trials in LMICs. <a href="https://doi.org/10.1007/s44282-026-00580-7" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Therapeutic Innovation & Regulatory Science</b> — Decentralized clinical trials: scoping review (Han, Ooi et al.). <a href="https://doi.org/10.1007/s43441-026-00949-5" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Springer book chapter</b> — Beyond Lockdowns: Equity, Trust & Social Justice in Malaysia's Pandemic Strategy. <a href="https://doi.org/10.1007/978-3-032-21218-4_6" target="_blank" rel="noreferrer">DOI ↗</a></li>
        <li><b>Malaysian J Medicine & Health Sciences</b> — Clinical-trial participation survey (under review).</li>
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
      {
        h: 'Certifications',
        meta: '2021 – 2026',
        body: `<ul>
        <li>Applied AI Foundations — OpenAI (2026)</li>
        <li>Google AI Professional — Google Career Certificate (2026)</li>
        <li>Code in Place 2026 — Stanford University <a href="https://codeinplace.stanford.edu/cip6/certificate/1r3auj" target="_blank" rel="noreferrer">↗</a></li>
        <li>Python for ML & Data Science; 100 Days of Code — Udemy (2026) <a href="https://www.udemy.com/certificate/UC-db310a9c-894b-4d5f-813c-1e81deb2a524/" target="_blank" rel="noreferrer">↗</a></li>
        <li>Higher Education Course in AI — ENEB (2026) · M1 in SQL — TalentLabs (2026) <a href="https://www.talentlabs.org/certificate/4_pXTTysTZOiuXL4d-5rlw" target="_blank" rel="noreferrer">↗</a></li>
        <li>Python Basics for Data Science — IBM (2026)</li>
        <li>TEFL — MOHRSS China (2025) · CITI Social/Behavioral RCR (2023–2028) · Clinical Research Associate — CCRPS (2021–2031)</li>
        </ul>`,
        tags: ['Stanford', 'Google', 'IBM', 'CITI'],
      },
    ],
  },
  skills: {
    label: 'SKILL MATRIX', title: 'Skills · Instruments',
    planetName: 'Instrument Ring',
    hover: '<b>Technical skills</b><br>From MINFLUX super-resolution to Python & YOLOv10 pipelines.',
    slides: [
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
  contact: {
    label: 'TRANSMISSION', title: 'Contact · Open a channel',
    planetName: 'Beacon',
    hover: '<b>Contact</b><br>Email, LinkedIn, GitHub — and the CV dossier for download.',
    slides: [
      {
        h: 'Open a channel',
        meta: 'MALAYSIA · EARTH · SOL SYSTEM',
        body: `<p>Interested in opportunities connecting biomedical research, quantitative imaging, AI, scientific software, clinical research, or applied technical problem-solving.</p>
        <p><b>Email:</b> mansonooi@yahoo.com</p>
        <p><b>Languages:</b> EN · 中文 · BM · 粤 · 한국어 (beginner)</p>`,
        tags: ['Email', 'LinkedIn', 'GitHub'],
        links: [
          { t: '⤓ CV (PDF)', u: 'assets/documents/CV_KaiHongOoi.pdf', dl: true },
          { t: 'LinkedIn ↗', u: 'https://www.linkedin.com/in/mk-990801' },
          { t: 'GitHub ↗', u: 'https://github.com/mansonmyr' },
        ],
      },
    ],
  },
};

const PLANETS = [
  { key: 'about',      name: 'OKH Prime',        color: 0x7c5cff, radius: 1.55, pos: [0, 0.2, 0],           ring: false },
  { key: 'experience', name: 'HKUST Station',    color: 0x6ee7ff, radius: 1.0,  pos: [-5.5, 1.2, -2.5],     ring: false },
  { key: 'projects',   name: 'OrganelleScope',   color: 0x6ee7a0, radius: 1.15, pos: [5.6, -0.8, -1.5],     ring: true },
  { key: 'research',   name: 'Publishing Nebula',color: 0xf0a6ff, radius: 1.05, pos: [-4.2, -2.2, 3.0],     ring: false },
  { key: 'education',  name: 'Monash Academy',   color: 0xffc46e, radius: 0.9,  pos: [4.3, 2.4, 2.8],       ring: true },
  { key: 'skills',     name: 'Instrument Ring',  color: 0xa78bfa, radius: 0.8,  pos: [-1.8, 3.0, -5.0],     ring: false },
  { key: 'contact',    name: 'Beacon',           color: 0xff8fb0, radius: 0.75, pos: [1.6, -3.2, 4.6],      ring: false },
];

/* ---------------- DOM refs ---------------- */
const canvas = document.getElementById('galaxy-canvas');
const stage = document.getElementById('galaxy-stage');
const enterBtn = document.getElementById('enter-galaxy');
const exitBtn = document.getElementById('exit-galaxy');
const resetBtn = document.getElementById('reset-view');
const tooltip = document.getElementById('holo-tooltip');
const tooltipTag = document.getElementById('tooltip-tag');
const tooltipBody = document.getElementById('tooltip-body');
const wizard = document.getElementById('wizard');
const wizardPanel = wizard.querySelector('.wizard-panel');
const wizardStage = document.getElementById('wizard-stage');
const wizardDots = document.getElementById('wizard-dots');
const wizardTitle = document.getElementById('wizard-title');
const wizardKicker = document.getElementById('wizard-kicker');
const wizardCounter = document.getElementById('wizard-counter');
const cnGrid = document.getElementById('cn-grid');
const hint = document.getElementById('stage-hint');
const hudClock = document.getElementById('hud-clock');

/* ---------------- Clock ---------------- */
setInterval(() => {
  const d = new Date();
  hudClock.textContent = d.toUTCString().slice(17, 25) + ' UTC';
}, 1000);

/* ---------------- Three.js scene ---------------- */
let renderer, scene, camera, controls, raycaster, pointer;
let planetMeshes = [], starField, hovered = null;
let sceneStarted = false, animId = null;
const clock = new THREE.Clock();

function buildScene() {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050510, 0.02);
  camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, 0.1, 300);
  camera.position.set(0, 4, 15);

  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 6;
  controls.maxDistance = 45;
  controls.autoRotate = !reducedMotion;
  controls.autoRotateSpeed = 0.6;

  scene.add(new THREE.AmbientLight(0x8888ff, 0.7));
  const sun = new THREE.PointLight(0xffffff, 2.2, 80); sun.position.set(8, 12, 10); scene.add(sun);
  const rim = new THREE.PointLight(0x6ee7ff, 1.4, 60); rim.position.set(-10, -6, -8); scene.add(rim);

  // Starfield
  const starGeo = new THREE.BufferGeometry();
  const starCount = 2600;
  const pos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const r = 40 + Math.random() * 90;
    const th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
    pos[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th) * 0.6;
    pos[i * 3 + 2] = r * Math.cos(ph);
  }
  starGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  starField = new THREE.Points(starGeo, new THREE.PointsMaterial({
    color: 0xbfd8ff, size: 0.35, sizeAttenuation: true,
    transparent: true, opacity: 0.85,
    map: makeGlowTexture(), depthWrite: false, blending: THREE.AdditiveBlending,
  }));
  scene.add(starField);

  // Central glow star (home world)
  const homeGlow = new THREE.Sprite(new THREE.SpriteMaterial({
    map: makeGlowTexture(), color: 0x7c5cff, transparent: true,
    blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0.9,
  }));
  homeGlow.scale.set(9, 9, 1);
  homeGlow.position.set(...PLANETS[0].pos);
  scene.add(homeGlow);

  // Planets
  planetMeshes = [];
  PLANETS.forEach(p => {
    const group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({
      color: p.color, roughness: 0.4, metalness: 0.25,
      emissive: p.color, emissiveIntensity: 0.35,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.radius, 48, 48), mat);
    group.add(mesh);
    // holo wireframe shell
    const wire = new THREE.Mesh(
      new THREE.SphereGeometry(p.radius * 1.22, 24, 24),
      new THREE.MeshBasicMaterial({ color: p.color, wireframe: true, transparent: true, opacity: 0.14 })
    );
    group.add(wire);
    if (p.ring) {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(p.radius * 1.5, p.radius * 2.1, 64),
        new THREE.MeshBasicMaterial({ color: p.color, transparent: true, opacity: 0.3, side: THREE.DoubleSide })
      );
      ring.rotation.x = Math.PI / 2.4;
      group.add(ring);
    }
    // orbit line
    const orbit = new THREE.EllipseCurve(0, 0, Math.hypot(p.pos[0], p.pos[2]), Math.hypot(p.pos[0], p.pos[2])).getPoints(90);
    const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbit.map(v => new THREE.Vector3(v.x, p.pos[1] * 0.15, v.y)));
    scene.add(new THREE.LineLoop(orbitGeo, new THREE.LineBasicMaterial({ color: p.color, transparent: true, opacity: 0.10 })));

    group.position.set(...p.pos);
    group.userData = { planet: p };
    scene.add(group);
    planetMeshes.push({ group, mesh, wire, p, baseY: p.pos[1], phase: Math.random() * Math.PI * 2 });
  });

  raycaster = new THREE.Raycaster();
  pointer = new THREE.Vector2(-10, -10);
  addEventListener('resize', onResize);
  onResize();
}

let glowTex = null;
function makeGlowTexture() {
  if (glowTex) return glowTex;
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.35, 'rgba(255,255,255,.45)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 64, 64);
  glowTex = new THREE.CanvasTexture(c);
  return glowTex;
}

function onResize() {
  if (!renderer) return;
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}

function animate() {
  animId = requestAnimationFrame(animate);
  const t = clock.getElapsedTime();
  if (!reducedMotion) {
    planetMeshes.forEach(o => {
      o.mesh.rotation.y = t * 0.25 + o.phase;
      o.wire.rotation.y = -t * 0.1;
      o.group.position.y = o.baseY + Math.sin(t * 0.7 + o.phase) * 0.25;
    });
    if (starField) starField.rotation.y = t * 0.008;
  }
  if (hovered && !reducedMotion) {
    // pulse the hovered planet's wireframe
    hovered.wire.material.opacity = 0.25 + Math.sin(t * 5) * 0.12;
  }
  controls.update();
  renderer.render(scene, camera);
}

function startScene() {
  if (!sceneStarted) {
    try { buildScene(); } catch (err) {
      console.error('galaxy build error', err);
      startFallbackScene(err.message);
      return;
    }
    sceneStarted = true;
  }
  stage.hidden = false;
  document.body.style.overflow = 'hidden';
  clock.start();
  animate();
}

function stopScene() {
  stage.hidden = true;
  document.body.style.overflow = '';
  if (animId) cancelAnimationFrame(animId);
  hideTooltip();
  closeWizard();
}

/* ---------------- Pointer / hover ---------------- */
function updatePointer(e) {
  const r = canvas.getBoundingClientRect();
  pointer.x = ((e.clientX - r.left) / r.width) * 2 - 1;
  pointer.y = -((e.clientY - r.top) / r.height) * 2 + 1;
}

function hideTooltip() {
  tooltip.hidden = true;
  if (hovered) { hovered.wire.material.opacity = 0.14; hovered = null; }
  if (renderer) renderer.domElement.style.cursor = 'grab';
}

function checkHover() {
  if (stage.hidden || !sceneStarted) return;
  raycaster.setFromCamera(pointer, camera);
  const meshes = planetMeshes.map(o => o.mesh);
  const hits = raycaster.intersectObjects(meshes, false);
  if (hits.length) {
    const obj = planetMeshes.find(o => o.mesh === hits[0].object);
    if (obj !== hovered) {
      hideTooltip();
      hovered = obj;
      const m = MISSIONS[obj.p.key];
      tooltipTag.textContent = `${m.label} · ${obj.p.name}`;
      tooltipBody.innerHTML = m.hover;
      tooltip.hidden = false;
      renderer.domElement.style.cursor = 'pointer';
    }
    // position tooltip above the planet's screen position
    const v = obj.group.position.clone().project(camera);
    const sx = (v.x * 0.5 + 0.5) * innerWidth;
    const sy = (-v.y * 0.5 + 0.5) * innerHeight;
    tooltip.style.left = Math.max(130, Math.min(innerWidth - 130, sx)) + 'px';
    tooltip.style.top = Math.max(120, sy - obj.p.radius * 26) + 'px';
  } else if (hovered) {
    hideTooltip();
  }
}

/* ---------------- Wizard ---------------- */
let slides = [], current = 0;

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
      `<a class="slide-btn" href="${l.u}"${l.dl ? ' download' : ' target="_blank" rel="noreferrer"'}>${l.t}</a>`).join('')}</div>`;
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
  positionSlides();
  goToSlide(0);
}

function positionSlides() {
  const track = document.getElementById('wizard-track');
  if (!track) return;
  const w = wizardStage.clientWidth;
  [...track.children].forEach((el, i) => {
    el.style.transform = `rotateY(${i % 2 === 0 ? '' : '-'}${i * 0}deg) translateZ(0)`;
    el.style.left = `${i * w}px`; el.style.width = `${w}px`;
  });
  track.style.width = `${w * slides.length}px`;
}

function goToSlide(i) {
  current = Math.max(0, Math.min(slides.length - 1, i));
  const track = document.getElementById('wizard-track');
  const w = wizardStage.clientWidth;
  // 3D flip: rotate track like turning pages
  track.style.transform = `translateX(${-current * w}px) rotateY(${-current * 4}deg)`;
  [...track.children].forEach((el, j) => {
    el.setAttribute('aria-hidden', j !== current);
    el.style.opacity = j === current ? '1' : '0.25';
  });
  [...wizardDots.children].forEach((b, j) => b.classList.toggle('active', j === current));
  wizardCounter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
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
  if (wizard.hidden) return;
  if (e.key === 'Escape') closeWizard();
  if (e.key === 'ArrowRight') goToSlide(current + 1);
  if (e.key === 'ArrowLeft') goToSlide(current - 1);
});

/* ---------------- Constellation quick-jump ---------------- */
PLANETS.forEach(p => {
  const b = document.createElement('button');
  b.textContent = p.name;
  b.addEventListener('click', () => openWizard(p.key));
  cnGrid.appendChild(b);
});

/* ---------------- Canvas interactions ---------------- */
let downPos = null;
function onClick(e) {
  if (!sceneStarted || stage.hidden) return;
  updatePointer(e);
  raycaster.setFromCamera(pointer, camera);
  const meshes = planetMeshes.map(o => o.mesh);
  const hits = raycaster.intersectObjects(meshes, false);
  if (hits.length) {
    const obj = planetMeshes.find(o => o.mesh === hits[0].object);
    openWizard(obj.p.key);
  }
}

/* ---------------- Wire up buttons ---------------- */
enterBtn.addEventListener('click', startScene);
exitBtn.addEventListener('click', stopScene);
resetBtn.addEventListener('click', () => {
  if (camera) { camera.position.set(0, 4, 15); controls.target.set(0, 0, 0); controls.update(); }
});

canvas.addEventListener('pointermove', e => {
  if (!sceneStarted || stage.hidden) return;
  updatePointer(e);
  checkHover();
});
canvas.addEventListener('pointerdown', e => { downPos = { x: e.clientX, y: e.clientY }; });
canvas.addEventListener('pointerup', e => {
  if (!downPos) return;
  const moved = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
  downPos = null;
  if (moved < 8) onClick(e); // treat as tap/click, not drag
});

/* hint fade after first interaction */
let hinted = false;
canvas.addEventListener('pointerdown', () => {
  if (!hinted) { hinted = true; hint.style.opacity = '0.5'; }
}, { once: true });

/* ---------------- Email (deep-space section) ---------------- */
const emailReveal = document.getElementById('email-reveal');
const emailPanel = document.getElementById('email-panel');
const emailInput = document.getElementById('contact-email');
const emailCopy = document.getElementById('email-copy');
const emailStatus = document.getElementById('email-copy-status');
emailReveal?.addEventListener('click', () => {
  const expanded = emailReveal.getAttribute('aria-expanded') !== 'true';
  emailReveal.setAttribute('aria-expanded', String(expanded));
  emailPanel.hidden = !expanded;
  if (expanded) { emailInput.focus({ preventScroll: true }); emailInput.select(); }
});
emailInput?.addEventListener('click', () => emailInput.select());
emailCopy?.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(emailInput.value);
    emailStatus.textContent = 'Email address copied!';
  } catch {
    emailInput.focus({ preventScroll: true }); emailInput.select();
    emailStatus.textContent = 'The address is selected. Use your device\'s Copy command.';
  }
});

/* ---------------- 2D fallback scene (no WebGL) ---------------- */
let fallback = null;
function startFallbackScene(reason) {
  const ctx = canvas.getContext('2d');
  if (!ctx) { hint.textContent = 'WEBGL UNAVAILABLE — use the QUICK JUMP buttons below to open each mission log.'; hint.style.color = '#ff8fb0'; stage.hidden = false; return; }
  stage.hidden = false;
  stage.prepend(canvas); // canvas above the stage backdrop, below stage UI
  document.body.style.overflow = 'hidden';
  hint.textContent = '2D STELLAR MAP MODE (WebGL unavailable on this device) · HOVER / TAP A WORLD TO OPEN ITS MISSION LOG';
  const w = () => innerWidth, h = () => innerHeight;
  // scale planet positions (designed for ~1280x720 view) into any viewport
  const layout = () => {
    const sx = Math.min(w() / 1280, 1.6), sy = Math.min(h() / 720, 1.6), s = Math.min(sx, sy);
    return PLANETS.map(p => ({
      ...p,
      x: w() / 2 + p.pos[0] * s * 62,
      y: h() / 2 + p.pos[1] * s * 62,
      r: p.radius * s * 9 + 7,
      glow: 0, tw: Math.random() * Math.PI * 2,
    }));
  };
  let worlds = layout();
  let stars = Array.from({ length: 220 }, () => ({
    x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.3, a: Math.random(),
  }));
  let raf = null, t0 = performance.now();

  function draw(now) {
    const t = (now - t0) / 1000;
    ctx.clearRect(0, 0, w(), h());
    stars.forEach(s => {
      s.a += (Math.random() - 0.5) * 0.04;
      s.a = Math.max(0.1, Math.min(0.95, s.a));
      ctx.beginPath(); ctx.arc(s.x * w(), s.y * h(), s.r, 0, 7);
      ctx.fillStyle = `rgba(191,216,255,${s.a})`; ctx.fill();
    });
    worlds.forEach(o => {
      const hover = fallback && fallback.hoveredKey === o.key;
      o.glow += (hover ? 1 : 0) * 0.1 - (hover ? 0 : 1) * 0.05;
      o.glow = Math.max(0, Math.min(1, o.glow));
      const bob = reducedMotion ? 0 : Math.sin(t * 0.8 + o.tw) * 5;
      // halo
      const g = ctx.createRadialGradient(o.x, o.y + bob, o.r * 0.5, o.x, o.y + bob, o.r * (2.6 + o.glow));
      const c = `#${o.color.toString(16).padStart(6, '0')}`;
      g.addColorStop(0, c + '55'); g.addColorStop(1, c + '00');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(o.x, o.y + bob, o.r * (2.6 + o.glow), 0, 7); ctx.fill();
      // body
      ctx.beginPath(); ctx.arc(o.x, o.y + bob, o.r, 0, 7);
      ctx.fillStyle = c; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
      // ring
      if (o.ring) {
        ctx.beginPath(); ctx.ellipse(o.x, o.y + bob, o.r * 2, o.r * 0.7, -0.5, 0, 7);
        ctx.strokeStyle = c + '88'; ctx.lineWidth = 2; ctx.stroke();
      }
      // label
      ctx.font = '10px "Space Mono", monospace';
      ctx.fillStyle = hover ? '#6ee7ff' : 'rgba(147,163,200,.8)';
      ctx.textAlign = 'center';
      ctx.fillText(o.name.toUpperCase(), o.x, o.y + bob + o.r + 18);
    });
    raf = requestAnimationFrame(draw);
  }
  raf = requestAnimationFrame(draw);

  const pick = e => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left, y = e.clientY - rect.top;
    let best = null;
    worlds.forEach(o => {
      const d = Math.hypot(x - o.x, y - o.y);
      if (d < o.r + 22) best = o;
    });
    return best;
  };
  const onMove = e => {
    const hit = pick(e);
    fallback = fallback || { hoveredKey: null };
    fallback.hoveredKey = hit ? hit.key : null;
    if (hit) {
      const m = MISSIONS[hit.key];
      tooltipTag.textContent = `${m.label} · ${hit.name}`;
      tooltipBody.innerHTML = m.hover;
      tooltip.hidden = false;
      tooltip.style.left = Math.max(140, Math.min(innerWidth - 140, hit.x)) + 'px';
      tooltip.style.top = Math.max(120, hit.y - hit.r - 24) + 'px';
      canvas.style.cursor = 'pointer';
    } else { hideTooltip(); canvas.style.cursor = 'default'; }
  };
  const onLeave = () => { fallback && (fallback.hoveredKey = null); hideTooltip(); };
  const onPick = e => {
    const hit = pick(e);
    if (hit) openWizard(hit.key);
  };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onPick);
  const onResize = () => { worlds = layout(); };
  addEventListener('resize', onResize);

  fallback = { hoveredKey: null,
    dispose() {
      cancelAnimationFrame(raf);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerleave', onLeave);
      canvas.removeEventListener('click', onPick);
      removeEventListener('resize', onResize);
      fallback = null;
    } };
}

/* ---------------- Hero background preview ---------------- */
// Subtle starfield on the hero (2D canvas, cheap) — the full 3D scene loads on demand.
(function heroStars() {
  const ctx = canvas.getContext('2d');
  let stars = [];
  function init() {
    canvas.width = innerWidth; canvas.height = innerHeight;
    stars = Array.from({ length: Math.min(500, innerWidth / 2) }, () => ({
      x: Math.random() * canvas.width, y: Math.random() * canvas.height,
      r: Math.random() * 1.4 + 0.2, a: Math.random(),
      dx: (Math.random() - 0.5) * 0.08, dy: (Math.random() - 0.5) * 0.08,
      hue: Math.random() < 0.2 ? 'rgba(167,139,250,' : 'rgba(191,216,255,',
    }));
  }
  let raf;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += (Math.random() - 0.5) * 0.03;
      s.a = Math.max(0.15, Math.min(1, s.a));
      s.x = (s.x + s.dx + canvas.width) % canvas.width;
      s.y = (s.y + s.dy + canvas.height) % canvas.height;
      ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 7);
      ctx.fillStyle = s.hue + s.a + ')'; ctx.fill();
    });
    raf = requestAnimationFrame(draw);
  }
  if (reducedMotion) { init(); draw(); cancelAnimationFrame(raf); }
  else { init(); draw(); }
  addEventListener('resize', () => { if (!sceneStarted) init(); });
})();
