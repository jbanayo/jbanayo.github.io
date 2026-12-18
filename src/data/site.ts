export const site = {
  name: 'Julius Noel Banayo',
  nameJa: 'バナヨ ジュリアス ノエル',
  shortName: 'Julius Banayo',
  tagline: 'Rehabilitation Science Researcher, Biomedical Engineer & AI-Native Product Builder',
  description:
    'Designing assistive hardware, researching fundamental rehabilitation sciences, building AI-native software products, and creating indie games.',
  url: 'https://jbanayo.github.io',
  location: 'Japan / Philippines',
  affiliation: 'Gunma University (Lee Lab) × Maebashi Institute of Technology (Odagaki Lab)',
  links: {
    github: 'https://github.com/jbanayo',
    linkedin: 'https://www.linkedin.com/in/julius-noel/',
    email: 'juliusnoel.banayo@gmail.com',
    scholar: '',
    orcid: 'https://orcid.org/0009-0003-8633-7340',
    itch: 'https://itch.io', // TODO: update with your exact itch.io profile/game URL once public
  },
  nav: [
    { label: 'About', href: '/' },
    { label: 'Projects', href: '/projects' },
    { label: 'Research', href: '/research' },
  ],
};

export const interests = [
  {
    kicker: '01 / RESEARCH & HEALTH',
    title: 'Rehabilitation Science & Assistive Hardware',
    detail:
      'Connecting human function evaluation (ICF), robotics, and clinical empathy to design practical devices that support patients and therapists.',
  },
  {
    kicker: '02 / SOFTWARE & AI',
    title: 'AI-Native Product Building & Agent Orchestration',
    detail:
      'Shipping production web apps with AI coding agents, LLM evaluation loops, agentic QA practices, and clear product scoping.',
  },
  {
    kicker: '03 / OPEN SOURCE',
    title: 'Cross-Disciplinary Collaboration',
    detail:
      'Working across engineers, clinicians, researchers, and founders—translating messy real-world workflows into working systems.',
  },
  {
    kicker: '04 / CREATIVE TECH',
    title: 'Indie Game Development (Unity / itch.io)',
    detail:
      'Designing tactile, cozy 3D experiences inspired by real robotics labs—combining physics interaction, autonomous AI behavior, and humor.',
  },
];

export const outreachTopics = [
  {
    id: 'research',
    label: 'Rehabilitation Research / PhD',
    prompt:
      'Tell me a bit about your lab, clinical focus, or research idea—I will follow up directly.',
  },
  {
    id: 'hardware',
    label: 'Assistive Hardware / Patents',
    prompt:
      'Share what device, robotics challenge, or prototype collaboration you have in mind.',
  },
  {
    id: 'software',
    label: 'Software, AI Agents & Product',
    prompt:
      'Let me know what product, AI workflow, or engineering role you want to discuss.',
  },
  {
    id: 'game',
    label: 'Indie Game / Playtesting (itch.io)',
    prompt:
      'Interested in playtesting 1st Month Intern, game dev feedback, or creative collaboration? Drop your contact below.',
  },
  {
    id: 'hello',
    label: 'Just Saying Hi / Networking',
    prompt:
      'Leave your contact and a quick line about what you are working on—always glad to connect.',
  },
];

export const education = [
  {
    period: '2026 – Present',
    degree: 'PhD in Fundamental Rehabilitation Sciences',
    institution: 'Gunma University, Japan',
    focus:
      'Rehabilitation sciences, mobility, human function evaluation (ICF framework), and translational assistive technologies.',
  },
  {
    period: '2024 – 2025',
    degree: 'MSc in Project Management',
    institution: 'La Salle Campus Barcelona (URL), Spain',
    focus:
      'Bridging engineering execution with market viability, stakeholder communication, economics, and structured delivery.',
  },
  {
    period: '2013 – 2018',
    degree: 'BS in Electronics Engineering',
    institution: 'De La Salle University – Dasmariñas, Philippines',
    focus:
      'Hardware systems, embedded electronics, control systems, and biomedical instrumentation.',
  },
];

export const bycOverview = {
  company: 'BYC Ventures',
  period: '2026',
  role: 'Product Manager & AI-Native Builder',
  summary:
    'Product Manager & AI-Native Builder across BYC’s AI, blockchain, and partner products—shipping production software with coding agents, LLM evaluation loops, and agentic QA systems.',
  highlights: [
    { metric: '2 prod releases', label: 'BYC Halo shipped (~364 commits, 49 merged PRs with AI agents)' },
    { metric: '0.342 → 0.918', label: 'Lumen Beacon AI eval score (~2.7× lift on a 79-question benchmark)' },
    { metric: '6 products · 17 QA', label: 'Agentic QA run reports & ISO 2859-inspired human audit sampling' },
    { metric: '~241 commits', label: 'Agent-readable product docs repo (15+ products) & redesigned Hub' },
    { metric: '14 Labs · 7 boards', label: 'BYC Labs ideas (9 authored), automated roadmap triage & Plane reset' },
  ],
};

export const bycProducts = [
  {
    name: 'BYC Halo',
    subtitle: 'Partner Portal',
    role: 'Product Manager & Builder',
    logo: '/images/byc/logo-byc.png',
    images: [
      { src: '/images/byc/halo-partner-dashboard.png', alt: 'BYC Halo partner dashboard' },
      { src: '/images/byc/halo-admin-product-metrics.png', alt: 'BYC Halo admin product metrics' },
    ],
    summary:
      'Partner accreditation, courses, auto-filled certificates, and co-selling portal for BYC deals.',
    bullets: [
      'Authored the revamp brief shifting the model so deals flow from BYC to partners, with progressive dashboard activation, an editable BYC product catalog, and granular partner visibility controls.',
      'Built both the admin and partner portals end to end with AI coding agents (~364 commits, 49 merged PRs across two apps): deal listings & activity logs, "view as partner" preview, transactional visibility audit logs, onboarding guides, team roles, accreditation/certificates, notifications, and metrics.',
      'Shipped v3.0 and v3.1 to production plus Cycle 4 staging release (Agentic QA batch passing 15/16 stories); wrote and ran ~59 user stories across five cycles plus full BD launch collateral (release notes, admin guide, Partner Accreditation Agreement v1.0, and the first 5-lesson partner course).',
    ],
    tags: ['Partner Portal', 'AI-Assisted Dev', 'Production Release'],
  },
  {
    name: 'Lumen Beacon',
    subtitle: 'AI Business Analytics',
    role: 'Product Manager',
    logo: '/images/byc/logo-lumen.png',
    images: [
      { src: '/images/byc/beacon-dashboard.png', alt: 'Lumen Beacon AI analytics dashboard' },
      { src: '/images/byc/beacon-guided-tour.png', alt: 'Lumen Beacon 8-step guided tour' },
    ],
    summary:
      'Conversational business analytics platform where companies query their own numbers and receive verified answers with charts.',
    bullets: [
      'Led the product from Alpha PRDs and rebranding (Solomon → Beacon) through its invite-only Early Access release, framing 72 product rulings and 10 counsel-reviewed legal/policy drafts.',
      'Built an architecture → test → evals → gate loop on a frozen 79-question benchmark, lifting answer-quality scores ~2.7× from 0.342 → 0.620 → 0.918 before Early Access code freeze.',
      'Merged 6 PRs into the live web app with AI coding agents (Lumen design-system restyle, 8-step guided tour + progress API, unified Settings rebuild) and planned post-release epics covering card & QR Ph payments, Extensions (mini-apps), and Workspace + Flows.',
    ],
    tags: ['AI Analytics', 'LLM Evals (~2.7×)', 'Early Access Release'],
  },
  {
    name: 'Prismo',
    subtitle: 'Blockchain Identity (Prismo Passport & Prismo Chain)',
    role: 'Co-Owner',
    logo: '/images/byc/logo-prismo.png',
    images: [
      { src: '/images/byc/prismo-machine-passport.png', alt: 'Prismo 3D machine Passport prototype' },
      { src: '/images/byc/prismo-passport-intro.png', alt: 'Prismo Passport onboarding interface' },
    ],
    summary:
      'Public blockchain ecosystem featuring a self-owned identity account and verified surveys.',
    bullets: [
      'Authored Passport, Pulse, and Prismo AI requirements, secured 17 key product rulings, reset the inherited backlog into a focused 30-story epic, and shipped a live Passport "walking skeleton" on test.',
      'Refocused the roadmap around data ownership, proposed splitting the ecosystem into Prismo Chain and Prismo Passport, and built ~10 interactive prototypes—including the 3D "machine Passport" boot prototype (v11, scoped for dev).',
      'Planned and ran three development cycles with build-order handoffs, demo scripts, and Agentic QA batches, plus shipped a mobile hero film and Simple-mode prototype for the Prismo website.',
    ],
    tags: ['Blockchain Identity', '3D Prototyping', 'Product Strategy'],
  },
  {
    name: 'Lumen Platform & Core',
    subtitle: 'Developer Platform & APIs',
    role: 'Owner',
    logo: '/images/byc/logo-lumen.png',
    images: [],
    summary:
      'Core developer infrastructure covering developer portal, wallet APIs, keys, gas, and platform migrations.',
    bullets: [
      'Authored the approved Azure-to-AWS migration comms plan, benchmarked wallet APIs against competitors, and delivered a 71-issue risk- and impact-scored platform audit across the developer portal, wallets, keys, and gas.',
      'Planned and ran Cycles 1–4 (and drafted Cycle 5), securing key rulings on public SDKs, phone login, and API key lifetimes, and designing a grouped AI & Blockchain split with a unified user balance (2 epics, 16 stories).',
      'Scoped an OCR proof of concept for per-field extraction with confidence scores (13-story epic, 47 engineering handoffs reviewed), delivered Lumen 2.5 release notes/changelogs, and executed archived backlog resets.',
    ],
    tags: ['Developer Platform', 'APIs & Wallets', 'OCR POC'],
  },
  {
    name: 'BYC Admin Portal',
    subtitle: 'Unified Internal Operations',
    role: 'Concept & Prototype Lead',
    logo: '/images/byc/logo-byc.png',
    images: [],
    summary:
      'Single internal admin surface unifying operations across BYC’s product suite.',
    bullets: [
      'Conceived the unified portal, built an interactive multi-product switcher prototype, and secured sign-off to establish it as a standalone product alongside Halo Admin.',
      'Authored the initial 18-story sprint plus 4 follow-on epics (~25 stories) covering RBAC access levels (member, product admin, full admin), in-app & email notifications, and product metrics.',
    ],
    tags: ['Internal Tools', 'RBAC & Metrics', 'Platform Scope'],
  },
  {
    name: 'Time Chamber',
    subtitle: 'Self-Serve AI Evaluation',
    role: 'Product Owner',
    logo: '/images/byc/logo-byc.png',
    images: [],
    summary:
      'Internal evaluation platform designed to make AI benchmarking self-serve across the team.',
    bullets: [
      'Authored the proposal turning ~1 day of manual single-person benchmarking into a self-serve workflow anyone on the team can trigger, plus the VM run-log protocol.',
      'Synced the 2-epic backlog (17 items) and executed Tier-0 QA verification (6,018/6,020 unit tests and 436/437 E2E tests passed, with 8 findings filed).',
    ],
    tags: ['AI Evals', 'Self-Serve', 'QA Verification'],
  },
];

export const bycPractices = [
  {
    name: 'Agent-Readable Product Docs & Hub',
    detail:
      'Founded a central product-docs repo (~241 commits across 15+ products) with dated indexes and source-of-truth precedence rules for humans and AI agents, plus a links-first redesign of the BYC Product Hub with search, product groups, and recorded refreshes.',
  },
  {
    name: 'Agentic QA & Scouter',
    detail:
      'Founded the QA repo (64 commits, 17 merged run reports across 6 products) with AI test-runner agents that post to Plane, output uncertainty-prioritized manual test lists (High/Medium/Low), apply ISO 2859-inspired audit sampling, and shaped Scouter (dedicated server QA orchestrator).',
  },
  {
    name: 'BYC Labs & Automated Roadmap Intake',
    detail:
      'Set up BYC Labs (14 ideas on the shelf, 9 authored—including Tapat agentic procurement prototype, Mind Palace status board, and Prismodex field device concept) and built the /product-intel triage pipeline turning Teams, meetings, and Plane intake into engineering epics across 7 projects.',
  },
  {
    name: 'Prototype → Stories → Backlog → AI-Assisted Build',
    detail:
      'Standardized alignment on 10+ clickable/3D prototypes before writing acceptance-criteria epics into Plane (550+ stale items archived/cleared), feeding directly into page-by-page AI-agent builds with mocked APIs, accessibility scans, and reviewed PRs.',
  },
];

export const startupSoftwareProjects = [
  {
    name: 'Robomap (Barcelona)',
    year: '2024',
    role: 'Full-Stack Engineer',
    description:
      'Built an end-to-end data ingestion and full-stack application that reads industrial PLC logs, collates records locally, and syncs structured telemetry to the cloud—deployed to initial paying customers.',
    tags: ['Full-Stack', 'PLC Telemetry', 'Cloud Sync'],
  },
  {
    name: 'BigMail (Paris)',
    year: '2024',
    role: 'Full-Stack Engineer',
    description:
      'Contributed full-stack web features and third-party API integrations in a fast-moving early-stage startup environment alongside international product teams.',
    tags: ['Full-Stack', 'APIs', 'Early-Stage Startup'],
  },
];

export const openSourceProjects = [
  {
    name: 'practice-japanese',
    repo: 'https://github.com/jbanayo/practice-japanese',
    category: 'Open Source Tool',
    status: 'Public',
    description:
      'Interactive practice tool built to support daily Japanese language study while living and researching in Japan.',
    tags: ['Language', 'Python', 'Open Source'],
  },
  {
    name: 'investment-dashboard',
    repo: 'https://github.com/jbanayo/investment-dashboard',
    category: 'Data & Analytics',
    status: 'Public',
    description:
      'Personal analytics dashboard for tracking portfolio allocations, macro metrics, and long-term financial decisions.',
    tags: ['Data Viz', 'Python', 'Open Source'],
  },
  {
    name: 'AI-companion',
    repo: 'https://github.com/jbanayo/AI-companion',
    category: 'AI Experiment',
    status: 'Public',
    description:
      'Exploratory project testing practical human-centered AI workflows and everyday productivity assistants.',
    tags: ['AI', 'Swift', 'Open Source'],
  },
  {
    name: 'ENGAGE EU — AI & Upskilling Collaboration',
    repo: 'https://github.com/jbanayo',
    category: 'International Collaboration',
    status: '2024',
    description:
      'Cross-country collaboration focused on AI skills, human upskilling, and responsible adoption across organizations.',
    tags: ['AI Skills', 'International', 'Collaboration'],
  },
];

export const gameProjects = [
  {
    name: "It's My 1st Month as an Intern, So I'm Told to Clean the Mess for Now...",
    shortName: '1st Month Intern (Pick Me Up)',
    nameJa: '『インターン1ヶ月目なので、とりあえずこの散らかりを片付けろと言われました…』',
    platform: 'itch.io · Unity 3D',
    status: 'In Active Development (Beta)',
    itchUrl: '', // TODO: paste your exact itch.io game URL when live
    logo: '/images/games/game-icon-en.png',
    images: [
      {
        src: '/images/games/01-hero-messy-lab-day.png',
        alt: 'In-game screenshot of the 3D mechatronics and robotics lab with scattered parts and utility cart',
      },
      {
        src: '/images/games/02-tactile-sorting-ghost-en.png',
        alt: 'First-person gameplay holding pliers with green 3D placement preview ghost in the Pliers tray',
      },
      {
        src: '/images/games/03-supervisor-cat-mischief.png',
        alt: 'In-game screenshot of the autonomous orange Supervisor Cat in the robotics lab',
      },
      {
        src: '/images/games/07-cozy-night-atmosphere.png',
        alt: 'Nighttime lab lighting with the rolling utility cart loaded and the cat napping on the cat tower',
      },
    ],
    summary:
      'A cozy, tactile first-person 3D organizing game set inside a cluttered 16m × 16m Mechatronics & Robotics Lab—where you sort 300 real-world tools, microcontrollers, and actuators into bins while outsmarting your supervisor’s mischievous cat.',
    bullets: [
      '300 interactive physics items across 17 robotics & electronics types (pliers, wrenches, microcontrollers, servos, stepper motors, linear actuators, calipers) with 3D ghost placement previews and a rolling 2-drawer utility cart.',
      'Autonomous 28-bone Supervisor Cat AI with a 20-second physical mischief wind-up (stalking, gaze lock, progressive test-taps), cat-cafe companionship system (♥ 0–5), mid-air treat catching, and counterplay via treats or CO₂ fire extinguishers.',
      'Built in Unity 6 with day/night lab lighting, movable potted plants, coffee focus boosts, and narrative inbox quests like tracking down a senior researcher’s missing conference USB drive.',
    ],
    tags: ['Unity 6', 'Indie Game', 'itch.io', '3D Physics', 'Cat AI'],
  },
];

export const researchItems = [
  {
    year: '2026 – Present',
    type: 'Doctoral Research',
    title: 'Fundamental Rehabilitation Sciences (Gunma University)',
    venue: 'Gunma University (Lee Lab) × Maebashi Institute of Technology (Odagaki Lab)',
    summary:
      'Investigating mechanisms of function, mobility, and recovery grounded in the WHO International Classification of Functioning, Disability and Health (ICF), connecting engineering methods with clinical rehabilitation.',
    links: [],
  },
  {
    year: '2018 – 2024',
    type: 'Translational R&D & Clinical Trial Record',
    title: 'TAYÔ / LLMo: Lower Limb Mobilization Assistive Powered Table',
    venue:
      'DLSU Evelyn D. Ang Institute of Biomedical Engineering and Health Technologies (EDA-IBEHT) & DLSMHSI, supported by DOST–PCHRD',
    summary:
      'Multidisciplinary rehabilitation robotics research spanning concept development, prototyping, safety testing, clinical research activity, value engineering, and intellectual property protection.',
    links: [
      { label: 'ISRCTN Trial Record', href: 'https://www.isrctn.com/pdf/ISRCTN12604075' },
      { label: 'EDA-IBEHT Project Page', href: 'https://www.eda-ibeht.com/projects/tayo/' },
      {
        label: 'IPOPHL Patent Gazette',
        href: 'https://onlineservices.ipophil.gov.ph/patgazette/IPASJournal/V29N52_INV_2nd.pdf',
      },
    ],
  },
];
