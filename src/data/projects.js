// Single source of truth for every project shown on the site.
// domain → one of: cobalt (systems), marigold (motion), orchid (AI), mint (real-time)

export const DOMAINS = {
  cobalt: { label: "Backend & systems", hex: "rgb(var(--cobalt))" },
  marigold: { label: "Motion & design", hex: "rgb(var(--marigold))" },
  orchid: { label: "Generative AI", hex: "rgb(var(--orchid))" },
  mint: { label: "Real-time", hex: "rgb(var(--mint))" },
};

export const projects = [
  {
    id: "enterprisebrain",
    title: "Enterprise Brain",
    subtitle: "Permission-aware RAG & citation engine",
    category: "ai",
    domain: "orchid",
    badge: "Grounded Enterprise RAG",
    image: "/enterprise-brain.png",
    liveUrl: "https://enterprise-brain-sooty.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21/enterprise-brain",
    tags: ["Next.js 15", "FastAPI", "SQLAlchemy", "PostgreSQL", "Gemini API", "BM25 + Vector"],
    featured: true,
    metric: { from: "0", to: "29/31", unit: "benchmark", note: "grounded answers with 0 permission leaks and 100% refusal on unanswerable queries" },
    bullets: [
      "Enforced SQL-level document ACLs before scoring (Everyone, Specific people, Only me), returning 404 to unauthorized users.",
      "Combined BM25 keyword relevance and vector similarity with reciprocal rank fusion and strict passage-citation validation.",
      "Built an automated 31-question answer-quality benchmark and 50-test pytest suite with CI Docker build verification.",
    ],
    summary:
      "Permission-aware knowledge assistant where every claim links to the exact source passage and unauthorized or uncovered queries are declined.",
    highlights: [
      "Hybrid BM25 + vector retrieval fused via reciprocal rank fusion with model-tagged embeddings",
      "Automated citation validator that renumbers sources and rejects uncited LLM claims",
      "Offline fallback quoting matching sentences verbatim when no Gemini API key is configured",
    ],
  },
  {
    id: "queryopt",
    title: "QueryOpt",
    subtitle: "SQL optimizer & relational execution lab",
    category: "systems",
    domain: "cobalt",
    badge: "Query Optimizer & Visualizer",
    image: "/queryopt.png",
    liveUrl: "https://queryopt.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21/queryopt",
    tags: ["Python", "FastAPI", "React", "TypeScript", "React Flow", "DuckDB"],
    featured: true,
    metric: { from: "1", to: "3.6x", unit: "speedup", note: "cost-based join reordering vs. heuristic baseline (W3)" },
    bullets: [
      "Built a multi-dialect SQL optimizer across 8 dialects with semantic-equivalent rewrites verified against MySQL and DuckDB.",
      "Implemented Naive, Rule-Based, and System R Cost-Based optimizers with HyperLogLog and equi-depth histogram stats on a Volcano engine.",
      "Visualized physical plan DAGs in React Flow with operator cost/cardinality inspection and a 357-test automated suite.",
    ],
    summary:
      "Multi-dialect SQL optimizer and relational research engine with Volcano iterator execution, System R cost-based join enumeration, and interactive plan DAGs.",
    highlights: [
      "Semantic-equivalent SQL rewrites across 8 dialects verified against real MySQL and DuckDB suites",
      "Pluggable Naive, Rule-Based, and Cost-Based optimizers with HyperLogLog and equi-depth histograms",
      "357 automated tests covering AST rewrites, cardinality estimation, and Volcano iterator operators",
    ],
  },
  {
    id: "foodwise",
    title: "FoodWise",
    subtitle: "Household kitchen & expiry intelligence",
    category: "systems",
    domain: "mint",
    badge: "Kitchen & Expiry Platform",
    image: "/foodwise.png",
    liveUrl: "https://foodwise-web-kzps.onrender.com/",
    githubUrl: "https://github.com/ShakilUrRehman21/foodwise",
    tags: ["Next.js 15", "Spring Boot 3.5", "Java 21", "PostgreSQL", "Tesseract OCR", "Docker"],
    featured: true,
    bullets: [
      "Engineered row-locked PostgreSQL inventory transactions and an append-only event ledger across 206 Indian grocery items.",
      "Built an offline receipt-scanning pipeline with Tesseract 5 OCR, Indian retailer parsers, and mandatory line-item review.",
      "Implemented expiry triage and 83 readiness-ranked recipes that deduct soonest-expiring stock first when cooked.",
    ],
    summary:
      "Kitchen inventory and waste-reduction platform for Indian households with Tesseract receipt OCR, expiry triage, and readiness-ranked recipe suggestions.",
    highlights: [
      "Row-locked inventory transactions with an append-only event ledger across 206 seeded Indian grocery items",
      "Receipt scanning pipeline using local Tesseract 5 OCR, Indian retailer parsers, and mandatory review",
      "83 seeded recipes ranked by expiring-ingredient readiness, Jain diet filters, and shared kitchen lists",
    ],
  },
  {
    id: "modui",
    title: "ModUI",
    subtitle: "Zero-dependency React 19 UI primitives",
    category: "systems",
    domain: "marigold",
    badge: "47+ Interactive Primitives",
    image: "/modui.png",
    liveUrl: "https://modui-six.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21/modui",
    tags: ["React 19", "TypeScript", "CSS Custom Properties", "Web Audio API", "Vitest"],
    summary:
      "Library of 47+ zero-dependency React 19 UI primitives built with pure CSS custom properties, spring physics, and synthesized Web Audio haptics.",
    highlights: [
      "Copy-paste .tsx and .css component pairs with zero Tailwind or runtime styling dependencies",
      "GPU-composited 3D perspective cards, HTML5 Canvas vector grids, and kinetic SVG text morphs",
      "Synthesized Web Audio API oscillator haptics with full keyboard navigation and reduced-motion support",
    ],
  },
  {
    id: "crashledger",
    title: "CrashLedger",
    subtitle: "SRE incident lifecycle platform",
    category: "systems",
    domain: "cobalt",
    badge: "Failure Intelligence Engine",
    image: "/crashledger.png",
    liveUrl: "https://crash-ledger.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21/crash-ledger",
    tags: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "Clerk", "Zod"],
    featured: true,
    metric: { from: "190 ms", to: "1.4 ms", unit: "p50", note: "SQL aggregate and partial index, 321K seeded incidents" },
    bullets: [
      "Modeled incidents as a state machine (open → investigating → resolved → archived) that rejects invalid moves.",
      "Designed a 10-table PostgreSQL schema with owner, admin, engineer, and viewer RBAC checks across API routes.",
      "Load-tested on 321K seeded incidents; an SQL aggregate and partial index cut p50 latency from 190 ms to 1.4 ms.",
    ],
    summary:
      "Operational failure analytics platform enforcing automated post-mortems, tracking recurring component risks, and calculating production MTTR.",
    highlights: [
      "Automated 5-Whys root cause analysis workflow enforcing preventative ownership",
      "Component risk scoring calculating vulnerability hotspots across system services",
      "Real-time Mean Time To Resolution (MTTR) calculation across rolling time windows",
    ],
  },
  {
    id: "milkmart",
    title: "MilkMart Platform",
    subtitle: "Cold-chain dairy commerce system",
    category: "systems",
    domain: "cobalt",
    badge: "Cold-Chain Commerce",
    image: "/milkmart.png",
    liveUrl: "https://milkmart-platform.onrender.com/",
    githubUrl: "https://github.com/ShakilUrRehman21/MilkMart_Platform",
    tags: ["Django 5", "Python 3", "Razorpay Gateway", "Docker"],
    summary:
      "Perishable dairy fulfillment engine featuring early-morning slot routing, dual payment resilience (Razorpay + instant fallback), and dynamic AJAX carts.",
    highlights: [
      "Robust Django ORM modeling for inventory, orders, and subscriptions",
      "Integrated Razorpay payment signature verification",
      "Real-time AJAX shopping cart and delivery route planning",
    ],
  },
  {
    id: "framershowcase",
    title: "Framer Components Lab",
    subtitle: "WebGL shaders & motion systems",
    category: "systems",
    domain: "marigold",
    badge: "10 Live Smart Components",
    image: "/framer.png",
    liveUrl: "https://framer-showcase-two.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21",
    framerUrl: "https://www.framer.com/@shakil-ur-rehman/",
    tags: ["Three.js", "GLSL Shaders", "Framer Motion", "60 FPS"],
    summary:
      "Curated suite of 10 production-grade WebGL canvas shaders, noise displacement typography, and spring physics micro-interaction components.",
    highlights: [
      "Hardware-accelerated GLSL fragment shader distortions",
      "Zero-layout-shift micro-interactions with Framer Motion spring physics",
      "Live interactive responsive canvas previewing viewport states",
    ],
  },
  {
    id: "repolens",
    title: "RepoLens",
    subtitle: "AI code diagnostics & AST analysis",
    category: "ai",
    domain: "orchid",
    badge: "Groq LPU & AST Diagnostics",
    image: "/repolens.png",
    liveUrl: "https://repo-lens-sooty.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21/repo-lens",
    tags: ["Next.js 14", "TypeScript", "PostgreSQL", "Drizzle ORM", "Groq", "Clerk", "Recharts"],
    featured: true,
    metric: { from: "9", to: "430", unit: "req/s", note: "dashboard API throughput after four indexes, 2M seeded rows, 20 users" },
    bullets: [
      "Architected a SaaS that audits GitHub repos via a 5-stage LLM pipeline and computes a weighted 0–100 quality score.",
      "Developed the analytics dashboard: Recharts score trends, issue breakdowns, Markdown export, and shareable links.",
      "Load-tested dashboard APIs on 2M seeded rows; four indexes raised throughput from 9 to 430 req/s (20 users).",
    ],
    summary:
      "High-throughput code intelligence scanning GitHub repositories to diagnose architecture flaws, security vulnerabilities, and technical debt.",
    highlights: [
      "Deep AST parse trees for structural anti-pattern detection",
      "Sub-second analysis powered by Groq LPU hardware acceleration",
      "Automated GitHub Webhook actions for instantaneous PR review feedback",
    ],
  },
  {
    id: "prepmaster",
    title: "PrepMaster Studio",
    subtitle: "Technical & behavioral mock studio",
    category: "ai",
    domain: "orchid",
    badge: "AI Mock Interview Studio",
    image: "/prepmaster.png",
    liveUrl: "https://prep-master-studio.vercel.app/",
    githubUrl: "https://github.com/ShakilUrRehman21/PrepMaster_Studio",
    tags: ["Next.js 15", "Web Speech", "STAR Rubric", "Gemini 1.5"],
    summary:
      "Voice-driven mock interview studio with continuous speech-to-text, live waveform telemetry, and structured STAR rubric diagnostic scorecards.",
    highlights: [
      "Live audio stream capture with Web Audio API waveform visualization",
      "Evaluation calibrated against rigorous STAR frameworks",
      "Instant score breakdown with personalized refinement plans",
    ],
  },
];

export const getProject = (id) => projects.find((p) => p.id === id);

// Long-form case study content, keyed by project id
export const caseStudies = {
  enterprisebrain: {
    title: "Enterprise Brain – Permission-Aware RAG & Citation Engine",
    category: "Grounded Enterprise Knowledge Assistant",
    badges: ["Next.js 15", "React 19", "FastAPI", "SQLAlchemy 2", "PostgreSQL", "Gemini API"],
    overview:
      "Permission-aware document Q&A platform where every generated claim links to the exact source passage it came from. Access rules are enforced in SQL before scoring so restricted documents are never leaked.",
    role: "Full Stack & AI Systems Engineer",
    impact:
      "Achieved 29/31 on the answer-quality benchmark with 0 permission leaks and 100% refusal on unanswerable queries, backed by 50 automated backend tests.",
    keyChallenges: [
      "Enforcing document ACLs (Everyone, Specific people, Only me) at the SQL retrieval layer before ranking.",
      "Preventing LLM hallucinations by validating every citation against retrieved passages and rejecting uncited claims.",
      "Supporting full offline operation with verbatim sentence quoting when no Gemini API key is configured.",
    ],
    highlights: [
      "Hybrid BM25 + vector similarity search fused with reciprocal rank fusion and model-tagged embeddings.",
      "Relevance gate that declines out-of-scope questions instead of guessing.",
      "Automated 31-question evaluation benchmark runnable directly from the admin UI or CLI.",
    ],
  },
  queryopt: {
    title: "QueryOpt – SQL Optimizer & Relational Execution Lab",
    category: "Multi-Dialect SQL Optimization & Volcano Execution Engine",
    badges: ["Python", "FastAPI", "React", "TypeScript", "React Flow", "DuckDB", "MySQL"],
    overview:
      "An interactive SQL optimization studio and modular relational database research engine. Users paste queries across 8 SQL dialects to get guaranteed-equivalent rewrites, index advice, and interactive physical plan DAGs.",
    role: "Systems & Full Stack Engineer",
    impact:
      "Built a 357-test optimizer and Volcano execution suite with semantic equivalence proofs on MySQL and DuckDB, demonstrating up to 3.6x cost-based join speedups.",
    keyChallenges: [
      "Separating guaranteed-equivalent automatic rewrites from data-dependent suggestions so query semantics never change.",
      "Implementing System R dynamic programming join enumeration with HyperLogLog and equi-depth histogram statistics.",
      "Verifying learned neural cardinality estimators and LLM-guided plans against the engine oracle.",
    ],
    highlights: [
      "Supports PostgreSQL, MySQL, SQLite, SQL Server, Oracle, BigQuery, Snowflake, and DuckDB.",
      "Interactive React Flow plan DAG inspecting estimated vs. actual rows, Q-error, and applied rewrite rules.",
      "Pluggable Naive, Rule-Based, Cost-Based, Adaptive, and Learned optimizers on one Volcano iterator engine.",
    ],
  },
  foodwise: {
    title: "FoodWise – Household Kitchen & Expiry Intelligence",
    category: "Full-Stack Inventory, Receipt OCR & Recipe Readiness Platform",
    badges: ["Next.js 15", "React 19", "Spring Boot 3.5", "Java 21", "PostgreSQL 16", "Tesseract 5"],
    overview:
      "Kitchen companion for Indian households that tracks fridge, freezer, and pantry batches, triages expiring food, scans grocery receipts with local Tesseract OCR, and ranks recipes by what needs to be used first.",
    role: "Full Stack Engineer",
    impact:
      "Engineered row-locked inventory transactions with an append-only event ledger, 206 seeded Indian grocery items, 83 recipes, and multi-kitchen RBAC.",
    keyChallenges: [
      "Building an offline receipt-scanning pipeline (grayscale, deskew, denoise, Tesseract OCR) tailored to Blinkit, Zepto, D-Mart, and kirana bills.",
      "Preventing concurrent inventory race conditions using row-locked PostgreSQL transactions and Flyway migrations.",
      "Deducting soonest-expiring stock first when marking recipes as cooked.",
    ],
    highlights: [
      "Expiry triage (Fresh, Use soon, Today, Expired) with deduplicated morning digest scheduling.",
      "83 Indian recipes scored by expiring-ingredient readiness, with Jain diet filters and serving scaling.",
      "Shared kitchen shopping lists, leftover reuse ideas, and monthly spend vs. waste analytics.",
    ],
  },
  modui: {
    title: "ModUI – Zero-Dependency React 19 UI Primitives",
    category: "Spring-Physics Motion & Web Audio Haptics Library",
    badges: ["React 19", "TypeScript", "CSS Custom Properties", "Web Audio API", "HTML5 Canvas", "Vitest"],
    overview:
      "Open-source catalog of 47+ self-contained React 19 UI primitives built strictly with standard CSS custom properties, spring cubic-beziers, and real-time synthesized Web Audio haptics.",
    role: "Creator & Frontend Architect",
    impact:
      "Shipped 47+ copy-pasteable .tsx + .css primitives with 49 prerendered routes, Vitest test coverage, and zero runtime styling dependencies.",
    keyChallenges: [
      "Achieving 60fps pointer-tracked 3D perspective cards, canvas vector grids, and pixel-mosaic reveals using only GPU-composited properties.",
      "Synthesizing crisp tactile audio feedback via native Web Audio API oscillators without external audio files or AudioContext leaks.",
      "Ensuring full keyboard navigation, visible focus rings, and prefers-reduced-motion compliance across every primitive.",
    ],
    highlights: [
      "Zero Tailwind, Emotion, or styled-components lock-in—every primitive is an isolated .tsx + .css pair.",
      "Includes magnetic vector grids, liquid SVG text morphs, prismatic border beams, and calligraphic signature pads.",
      "Verified with Vitest component tests, TypeScript strict checks, and oxlint static analysis.",
    ],
  },
  framershowcase: {
    title: "Framer Interactive & WebGL Components Lab",
    category: "WebGL, 3D Shaders, Kinetic Typography & Motion Systems",
    badges: ["Three.js", "WebGL", "GLSL Shaders", "Framer Motion", "Spring Physics", "Canvas 2D", "Tailwind CSS"],
    overview:
      "Curated suite of 10 production-grade WebGL, Three.js shaders, Perlin noise typography, and spring physics Framer smart components. Featuring an architectural light-mode showcase, live multi-device viewport simulator (Desktop, Tablet, Mobile), and hot reload.",
    role: "Creative Technologist & Frontend Motion Architect",
    impact:
      "Engineered 10 high-performance smart components with smooth 60 FPS frame budgets, hardware-accelerated vertex displacement, dynamic audio-reactive and cursor-reactive animations, fully published and interactive live.",
    keyChallenges: [
      "Optimizing Three.js rendering pipelines & Simplex noise shaders to guarantee steady 60 FPS on mobile and low-power devices.",
      "Building seamless Framer Smart Component property controls allowing zero-code tuning directly in the Framer canvas.",
      "Implementing Perlin noise particle dispersion (Pixel-Burst & Ghost Text) with responsive Canvas 2D math and zero memory leaks.",
    ],
    highlights: [
      "10 standalone production components: Scroll Bloom, Cascade Drift, Ghost Text, Quantum Mesh, Ocean Scroll Shader, Pixel-Burst Slider, Chat Popup, Bookscape Gallery, Spinning Text, and Smart AI Support.",
      "Live device preview simulator supporting Desktop (1200px), Tablet (768px), and Mobile (390px) viewports with live reload.",
      "Zero cumulative layout shift (CLS) architecture and strict sub-50KB individual bundle optimizations.",
    ],
  },
  repolens: {
    title: "RepoLens – AI Code Intelligence & 360° Repo Diagnostics",
    category: "Automated Architectural Audits & AST Vulnerability Scanner",
    badges: ["Next.js 14", "Groq LPU", "Neon PostgreSQL", "Drizzle ORM", "Clerk", "GitHub Webhooks"],
    overview:
      "Modern, production-grade code intelligence SaaS scanning repositories with high-throughput LPU-accelerated AI models to identify architectural flaws, detect security vulnerabilities, calculate technical debt indexes, and post automated AI code reviews on GitHub Pull Requests.",
    role: "Lead Full Stack & AI Pipeline Architect",
    impact:
      "Constructed an automated 5-stage AST code audit pipeline achieving <2s full repository scans, automated PR reviews via GitHub Webhooks, and interactive Recharts risk dashboards.",
    keyChallenges: [
      "Building a multi-stage parser (AST, Security, Scalability, Code Smells, Tech Debt Index) that processes multi-file repositories within strict token limits.",
      "Safely parsing and scoring non-deterministic LLM JSON payloads with weighted algorithmic normalization.",
      "Securing webhook-driven PR bot actions with HMAC SHA-256 verification and zero source code retention.",
    ],
    highlights: [
      "Ultra-fast Groq LPU inference completing 360° repository audits in 1.8 seconds.",
      "Automated GitHub PR bot commenting actionable code diff recommendations directly on pull requests.",
      "Electric lime interactive dashboard featuring radial score gauges, debt matrices, and public shareable inspection links.",
    ],
  },
  crashledger: {
    title: "CrashLedger – Operational Failure & Incident Intelligence",
    category: "High-Availability SRE Incident Lifecycle Platform",
    badges: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "Clerk Auth", "Recharts"],
    overview:
      "Enterprise incident management platform that enforces root cause analysis (RCA), tracks operational failure risk scores, and calculates automated MTTR/MTBF metrics across multi-tenant workspaces.",
    role: "Full Stack Engineer & Database Architect",
    impact:
      "Architected a strict 4-stage incident lifecycle engine (open → investigating → resolved → archived), automated recurring pattern detection, and designed a normalized 10-table PostgreSQL schema.",
    keyChallenges: [
      "Enforcing strict database state machine transitions to prevent closing incidents without documented root cause analysis.",
      "Calculating rolling MTTR (Mean Time to Resolution) and MTBF metrics across high-velocity microservices.",
      "Designing multi-tenant workspace isolation with role-based access control (owner, admin, engineer, viewer).",
    ],
    highlights: [
      "Automated failure recurrence algorithm that flags chronic component breakdowns before outages spread.",
      "Chronological incident event timeline logging detection, acknowledgment, mitigation, and resolution steps.",
      "Interactive analytics dashboard with flame orange UI telemetry and risk distribution charts.",
    ],
  },
  prepmaster: {
    title: "PrepMaster Studio – AI Technical Mock Interview",
    category: "AI Technical & Behavioral Mock Interview Studio",
    badges: ["Next.js 15", "Gemini 1.5 Flash", "Speech-to-Text", "Neon Postgres", "Drizzle ORM"],
    overview:
      "Executive-grade mock interview simulation room calibrating questions by seniority, tech stack, and STAR-method rubrics with instant diagnostic scorecards.",
    role: "Full Stack AI Engineer",
    impact:
      "Built a realistic interview simulation combining real-time speech recognition, synthetic text-to-speech narration, and automated Gemini evaluation rubrics.",
    keyChallenges: [
      "Synchronizing continuous browser Web Speech recognition with live waveform visualization.",
      "Engineering low-temperature Gemini prompt templates for objective STAR-method scoring.",
      "Designing a private client-side webcam proctoring simulation with zero video data egress.",
    ],
    highlights: [
      "Role and seniority calibration spanning frontend, backend, system design, and leadership tracks.",
      "Executive diagnostic scorecards with candidate transcription, benchmark answers, and feedback notes.",
      "Persistent Neon PostgreSQL interview archive with search and technology filtering.",
    ],
  },
  milkmart: {
    title: "MilkMart Platform – Cold-Chain Dairy E-Commerce",
    category: "Cold-Chain Dairy E-Commerce & Order Management System",
    badges: ["Django", "Python 3", "PostgreSQL", "Razorpay", "WhiteNoise", "Docker"],
    overview:
      "Full-featured farm-fresh dairy e-commerce web platform engineered with Django, featuring morning cold-chain delivery management and resilient payments.",
    role: "Backend & Full Stack Engineer",
    impact:
      "Developed an organic e-commerce ecosystem with automated category filtering, dynamic cart calculations, multi-stage order tracking, and production-ready cloud deployment.",
    keyChallenges: [
      "Architecting a multi-state order fulfillment pipeline (Accepted -> Packed -> Out for Delivery -> Delivered).",
      "Implementing dual-mode checkout ensuring zero transaction drop-off with Razorpay and instant demo checkout.",
      "Configuring 12-factor production deployment with WhiteNoise asset compression and Gunicorn WSGI.",
    ],
    highlights: [
      "Dynamic AJAX-driven cart with free-delivery progress threshold calculations.",
      "Customer dashboard with interactive order tracking stepper and multi-address management.",
      "Full administrative portal for inventory, discount codes, and delivery schedules.",
    ],
  },
};

export const contact = {
  name: "Shakil Ur Rehman",
  email: "rehmanshakil21@gmail.com",
  phone: "+91 8750250416",
  linkedin: "https://linkedin.com/in/shakilurrehman21",
  github: "https://github.com/ShakilUrRehman21",
  leetcode: "https://leetcode.com/u/shakilurehman/",
  framer: "https://www.framer.com/@shakil-ur-rehman/",
  resumePdf: "/Shakil_Ur_Rehman_Resume.pdf",
};
