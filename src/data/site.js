
/**
 * Two switches only Ashish can set.
 *
 * CLASSPLUS_PROMOTED: month the SDE-1 role began. If emptied, both Classplus
 * roles show in order without claiming a changeover date.
 *
 * OPEN_TO_PROJECTS: turns on the "Work with me" section, its menu entry and the
 * "Discuss a project" button. Set it to false to hide all three, for example
 * when there is no time for outside work.
 */
const CLASSPLUS_PROMOTED = "Nov 2026";
const OPEN_TO_PROJECTS = true;

export const site = {
  name: "Ashish Prasad",
  openToProjects: OPEN_TO_PROJECTS,
  location: "Noida, India",
  currentRole: "SDE-1 @ Classplus",
  college: "IIITDM Jabalpur · 2026",
  headline: ["Software engineer —", "backend / AI / systems"],
  pitch:
    "I build reliable backend systems, AI-powered applications and real-time infrastructure — from architecture to deployment.",
  // runs around the round stamp on the portrait; about 35 characters fit
  stamp: "LivePulse · 250+ automated tests · ",
  strengths: [
    "APIs and data models that survive production traffic",
    "Concurrency, real-time systems and failure handling",
    "AI features: retrieval, LLM integration, evaluation",
  ],
  email: "akprasad07mm@gmail.com",
  resumeUrl: "/projects/AshishPrasad.pdf",
  profileImage: "/projects/profile.jpeg",
  // the same photo, cropped and printed in ink, red and paper for the hero
  portraitImage: "/projects/portrait.jpg",
  ticker: [
    "SDE-1 at Classplus",
    "Backend systems",
    "Real-time infrastructure",
    "AI applications",
    "Merged into Etherpad and Refine",
  ],
  social: {
    github: "https://github.com/AkprasadoP",
    linkedin: "https://www.linkedin.com/in/akprasad14/",
    x: "https://x.com/AshishKrPrasad3",
  },
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "notes", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "oss", label: "Open source" },
  ...(OPEN_TO_PROJECTS ? [{ id: "work-with-me", label: "Work with me" }] : []),
  { id: "stack", label: "Stack" },
  { id: "judge", label: "LeetCode" },
  { id: "experiments", label: "Lab" },
  { id: "contact", label: "Contact" },
].map((item, i) => ({
  ...item,
  href: `#${item.id}`,
  code: String(i).padStart(2, "0"),
}));

/** Shown only while OPEN_TO_PROJECTS is true. */
export const services = [
  {
    title: "Backend engineering",
    items: ["API development", "Integrations", "Authentication", "Bug fixes"],
    proof: "LivePulse",
  },
  {
    title: "AI integration",
    items: ["RAG pipelines", "LLM integrations", "AI workflows"],
    proof: "BlastRadius and GenRAG",
  },
  {
    title: "Reliability and deployment",
    items: ["Docker", "Debugging", "Deployments", "Database optimization"],
    proof: "LivePulse and BlastRadius",
  },
];

export const about = {
  education: "B.Tech Computer Science, IIITDM Jabalpur (2026)",
  foundations: ["Algorithms", "Data Structures", "Operating Systems", "DBMS"],
  interests: [
    "backend architecture",
    "AI systems",
    "security",
    "distributed systems",
  ],
  // Every number here traces back to a project or role below.
  stats: [
    { key: "tests", value: "250+", label: "automated tests", source: "LivePulse" },
    { key: "f1", value: "89%", label: "F1 score, phishing detection", source: "AI Talent Force" },
    { key: "llm", value: "−60%", label: "LLM inference usage", source: "AI Talent Force" },
    { key: "geo", value: "+45%", label: "faster geospatial queries", source: "BlueStack" },
  ],
};

export const stack = {
  languages: ["TypeScript", "JavaScript", "Python", "Kotlin", "C++", "SQL"],
  frontend: ["React", "Next.js", "Jetpack Compose", "Tailwind CSS", "SASS", "HTML", "CSS"],
  backend: ["Node.js", "Express", "Fastify", "WebSockets", "GraphQL", "FastAPI", "Django"],
  data: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  infra: ["Docker", "AWS", "Google Cloud", "Firebase", "Cloudinary", "Git"],
};

export const experiments = [
  {
    id: "EXP-014",
    title: "Production AI Systems",
    status: "ACTIVE",
    note: "Routing, evaluation, and cost-aware inference in real products.",
  },
  {
    id: "EXP-013",
    title: "Backend Architecture",
    status: "ACTIVE",
    note: "APIs, data models, and failure modes that show up after deploy.",
  },
  {
    id: "EXP-012",
    title: "Security Engineering",
    status: "ACTIVE",
    note: "Phishing detection, threat signals, and practical defenses.",
  },
  {
    id: "EXP-011",
    title: "Distributed Systems",
    status: "ACTIVE",
    note: "Consistency, latency, and the parts that break under load.",
  },
];

export const experiences = [
  {
    id: "01",
    title: "SDE-1",
    company: "Classplus",
    location: "Noida, India",
    duration: CLASSPLUS_PROMOTED ? `${CLASSPLUS_PROMOTED} — Present` : "Current role",
    summary:
      "Backend and AI engineering on Classplus products, carried end to end: the API, the data behind it, the screens that use it, and the tests.",
    annotations: [
      { label: "Backend", value: "Node.js / TypeScript" },
      { label: "Data", value: "SQL / Redis" },
      { label: "AI", value: "assessment" },
    ],
    achievements: [
      {
        area: "Backend engineering",
        text: "Store and billing APIs in Node.js and TypeScript: delivery-tracking reports, limits on self-service course swaps, and monthly tax invoices protected against duplicates.",
      },
      {
        area: "AI engineering",
        text: "Building AI-assisted evaluation of handwritten subjective tests. A teacher approves every result, and long-running AI work happens in background workers that are safe to retry.",
      },
      {
        area: "Product engineering",
        text: "Built a content management system in React, TypeScript and Express to replace an older internal tool: spreadsheet import with review before publishing, media uploads, and personal accounts with a change history.",
      },
      {
        area: "Engineering practices",
        text: "Regression tests, code review, debugging, and design that keeps performance in mind.",
      },
    ],
    technologies: ["Node.js", "TypeScript", "React", "Express", "MySQL", "MongoDB", "Redis"],
  },
  {
    id: "02",
    title: "SDE Intern",
    company: "Classplus",
    location: "Noida, India",
    duration: CLASSPLUS_PROMOTED ? `May — ${CLASSPLUS_PROMOTED}` : "From May 2026",
    summary:
      "Feature work across backend services and an Android app, plus getting web apps and dashboards ready for deployment.",
    annotations: [
      { label: "Backend", value: "feeds / engagement" },
      { label: "Android", value: "Kotlin" },
      { label: "Infra", value: "Docker / Jenkins" },
    ],
    achievements: [
      {
        area: "Backend engineering",
        text: "Feed, personalization and engagement APIs (likes, comments, shares) for a social content app, using transactions and atomic counters to keep counts consistent.",
      },
      {
        area: "Android engineering",
        text: "Media features in a Kotlin Multiplatform (KMP) app, with the interface in Jetpack Compose.",
      },
      {
        area: "Infrastructure",
        text: "Hardened more than a dozen dashboards and web apps for deployment: sign-in, rate limiting, secret handling, Docker builds, health checks and Jenkins pipelines.",
      },
      {
        area: "Engineering practices",
        text: "Batched background jobs written to be safe to retry, with automated tests around them.",
      },
    ],
    technologies: ["Node.js", "TypeScript", "MySQL", "Redis", "Kotlin", "Jetpack Compose", "KMP", "Docker", "Jenkins"],
  },
  {
    id: "03",
    title: "Software Engineering Intern",
    company: "AI Talent Force",
    location: "Japan · Remote",
    duration: "Oct — Dec 2025",
    summary:
      "Worked on ATF CyberX, an AI-powered cybersecurity platform focused on email phishing detection and enterprise security automation.",
    annotations: [
      { label: "CyberX", value: "phishing detection" },
      { label: "F1", value: "89%" },
      { label: "Chrome", value: "MV3" },
      { label: "LLM inference", value: "−60%" },
    ],
    achievements: [
      {
        area: "Detection",
        text: "Built a hybrid phishing detection pipeline (heuristics, embeddings, then an LLM) that reached an 89% F1 score.",
      },
      {
        area: "Chrome extension",
        text: "Built a Manifest V3 extension with Gmail integration and real-time threat analysis.",
      },
      {
        area: "Cost control",
        text: "Routed emails to the LLM only when needed, cutting inference usage by 60% without losing accuracy.",
      },
    ],
    technologies: ["Python", "FastAPI", "Gemini LLM", "Chrome Extension"],
  },
  {
    id: "04",
    title: "Backend Developer Intern",
    company: "BlueStack",
    location: "Remote",
    duration: "May — Jul 2025",
    summary:
      "Focused on backend development and API optimization with modern technologies.",
    annotations: [
      { label: "APIs", value: "REST / GraphQL" },
      { label: "DB", value: "PostgreSQL" },
      { label: "Geospatial", value: "+45%" },
    ],
    achievements: [
      {
        area: "APIs",
        text: "Developed REST and GraphQL APIs with 45% faster geospatial query responses.",
      },
      {
        area: "Services",
        text: "Built modular microservices in Node.js and PostgreSQL with fault-tolerant design.",
      },
    ],
    technologies: ["Node.js", "GraphQL", "PostgreSQL", "Microservices"],
  },
];

/**
 * Merged upstream contributions only — open or closed-unmerged PRs stay off
 * the page until they land. Star counts checked 2026-11-01.
 */
export const openSource = [
  {
    project: "Etherpad",
    repo: "ether/etherpad",
    stars: "18.6k",
    blurb: "Real-time collaborative document editor",
    pr: 8112,
    url: "https://github.com/ether/etherpad/pull/8112",
    merged: "Aug 2026",
    title: "Fix home and post-delete redirects behind a proxy URL prefix",
    problem:
      "Served under a prefix like /etherpad, the Home command resolved to the domain root and post-delete redirects hardcoded “/”.",
    fix: "One resolver for Home and every post-delete redirect, relative to the current pad URL — with regression tests for root, single- and nested-prefix deployments.",
    tags: ["TypeScript", "Vitest", "Playwright"],
  },
  {
    project: "Refine",
    repo: "refinedev/refine",
    stars: "36k",
    blurb: "React framework for internal tools and admin panels",
    pr: 7100,
    url: "https://github.com/refinedev/refine/pull/7100",
    merged: "Nov 2025",
    title: "Fix useModalForm failing to open when switching edit → create",
    problem:
      "handleShow captured a stale action because its useCallback was missing dependencies, so the modal silently stayed closed.",
    fix: "Completed the dependency list (action, setId, show) and added a test that reproduces the exact switch.",
    tags: ["React", "react-hook-form", "Jest"],
  },
];

export const leetcode = {
  handle: "akprasad14",
  profileUrl: "https://leetcode.com/u/akprasad14/",
  // Snapshot refreshed 2026-12-29 against live GraphQL. The section
  // revalidates in the browser via lib/leetcode-live.js; this is the
  // fallback every visitor sees when all live sources fail.
  rank: "251,587",
  location: "India · IIITDM Jabalpur · Software Engineer",
  solved: 471,
  acceptance: 63.18,
  submissions: 888,
  pastYearSubmissions: 409,
  activeDays: 89,
  maxStreak: 6,
  mostRecentBadge: "200 Days Badge 2025",
  languages: [
    { name: "C++", count: 460 },
    { name: "Python", count: 1 },
    { name: "MySQL", count: 1 },
  ],
  difficulty: [
    { level: "EASY", solved: 143, total: 958, color: "#00c2a8" },
    { level: "MED", solved: 266, total: 2098, color: "#ffc01e" },
    { level: "HARD", solved: 62, total: 962, color: "#ff375f" },
  ],
  skills: [
    {
      tier: "ADVANCED",
      entries: [
        { name: "Dynamic Programming", count: 75 },
        { name: "Backtracking", count: 15 },
        { name: "Union-Find", count: 11 },
      ],
    },
    {
      tier: "INTERMEDIATE",
      entries: [
        { name: "Hash Table", count: 97 },
        { name: "Math", count: 88 },
        { name: "Greedy", count: 53 },
      ],
    },
    {
      tier: "FUNDAMENTAL",
      entries: [
        { name: "Array", count: 296 },
        { name: "String", count: 105 },
        { name: "Sorting", count: 68 },
      ],
    },
  ],
  contest: {
    rating: 1698,
    globalRank: "128,004 / 887,132",
    attended: 3,
    topPct: "14.50%",
    gauge: { min: 1350, max: 2000 },
  },
  beats: [
    { value: 94.25, label: "rating" },
    { value: 96, label: "speed" },
    { value: 93.42, label: "submissions" },
  ],
  badges: [
    "50 Days Badge 2025",
    "100 Days Badge 2025",
    "200 Days Badge 2025",
  ],
};

/**
 * Case files, strongest first: the first three are the flagships. Optional `screenshot` per project: drop a 1280×720 PNG/JPG in
 * /public/projects/ (e.g. "/projects/atf-weather.png") and set the path here.
 * Without one, the card prints `fact` in poster type instead.
 */
export const projects = [
  {
    id: "livepulse",
    name: "LivePulse",
    kind: "Distributed real-time infrastructure",
    title: "LivePulse: distributed real-time infrastructure",
    description:
      "A live-classroom backend that stays correct when a whole class answers at once. PostgreSQL row locks pick the first correct answer, retries are idempotent, Redis carries events between WebSocket instances, and clients recover their state after a dropped connection. Covered by 250+ tests.",
    tags: ["TypeScript", "Fastify", "PostgreSQL", "Redis", "WebSockets"],
    demoUrl: "https://livepulse-five.vercel.app/",
    githubUrl: "https://github.com/AkprasadoP/LivePulse",
    deepDive: "livepulse-deep-dive",
    screenshot: "/projects/livepulse.jpg",
  },
  {
    id: "blastradius",
    name: "BlastRadius",
    kind: "AI-powered code review and PR compliance",
    fact: { value: "AST + LLM", label: "does the PR do what the ticket asked?" },
    title: "BlastRadius: AI-powered code review and PR compliance",
    description:
      "A self-hosted GitHub App that checks a pull request against its Linear ticket. It walks the TypeScript syntax tree to find which files depend on the change, asks an LLM whether that impact fits the ticket, and comments on the PR when it is confident enough.",
    tags: ["TypeScript", "ts-morph", "GitHub App", "Linear API", "Gemini API", "Docker"],
    githubUrl: "https://github.com/AkprasadoP/BlastRadius",
    note: "Reads TypeScript repositories for now.",
  },
  {
    id: "genrag",
    name: "GenRAG",
    kind: "AI document intelligence",
    fact: { value: "1,400+", label: "text chunks searched" },
    title: "GenRAG: AI document intelligence",
    description:
      "Question answering over PDFs, built without a RAG framework or a vector database. It ingests and chunks a document, embeds 1,400+ passages with Sentence-BERT, retrieves the closest ones by meaning, and has Gemini answer from them.",
    tags: ["Python", "Sentence-BERT", "Gemini API", "RAG"],
    githubUrl: "https://github.com/AkprasadoP/GenRAG",
  },
  {
    id: "atf-weather",
    name: "ATF Weather",
    kind: "Bilingual AI weather companion (天気アシスタント)",
    title: "ATF 天気アシスタント",
    description:
      "AI weather companion blending forecasts, fashion, and travel advice. Bilingual (JP/EN) with voice recognition and AI-powered generation.",
    tags: ["React", "TypeScript", "Node.js", "Gemini AI"],
    demoUrl: "https://my-aitf.vercel.app/",
    screenshot: "/projects/atf-weather.jpg",
    githubUrl: "https://github.com/AkprasadoP/atf-weather-assistant",
  },
  {
    id: "cyberx",
    name: "CyberX",
    kind: "AI cybersecurity platform",
    fact: { value: "89% F1", label: "phishing detection" },
    title: "CyberX — AI Cybersecurity",
    description:
      "AI-assisted platform protecting against phishing emails and deepfake voice attacks with hybrid detection pipeline and Chrome extension.",
    tags: ["Python", "FastAPI", "React", "Gemini LLM"],
    // cyberx-atf.duckdns.org stopped responding (checked 2026-11-01)
    demoUrl: null,
    githubUrl: "https://github.com/AkprasadoP/atf-cyberx",
    note: "Live demo is offline for now.",
  },
  {
    id: "iiitdmj",
    name: "IIITDMJ",
    kind: "University website and academic system",
    fact: { value: "Redis", label: "caching in front of PostgreSQL" },
    title: "University Website – IIITDMJ",
    description:
      "Full-stack academic system managing workflows built over a scalable architecture with efficient caching layers.",
    tags: ["React", "Node.js", "PostgreSQL", "Redis"],
    demoUrl: null,
    githubUrl: "https://github.com/AkprasadoP/IIITDMJ-Website-V2.1",
    note: "Live demo is offline for now.",
  },
  {
    id: "alphaio",
    name: "Alphaio",
    kind: "Real-time social platform",
    fact: { value: "Live chat", label: "over Socket.io" },
    title: "ALPHAIO – Real-Time Social",
    description:
      "Full-featured social platform with real-time chat, post interactions, authentication, and responsive UI.",
    tags: ["MongoDB", "Express", "React", "Socket.io"],
    // alphaio.onrender.com returns 404 (checked 2026-11-01)
    demoUrl: null,
    githubUrl: "https://github.com/AkprasadoP/alphaio",
    note: "Live demo is offline for now.",
  },
];
