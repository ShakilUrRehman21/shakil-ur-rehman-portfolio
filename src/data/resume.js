// Content taken from Shakil_Ur_Rehman_Full_Stack_Developer_Resume.pdf

export const summary =
  "Full Stack Developer building and deploying scalable web applications end-to-end with Next.js, React.js, TypeScript, Express.js, and PostgreSQL, from normalized RBAC schemas and REST APIs to interactive dashboards.";

export const openSource = [
  {
    project: "three.js",
    repo: "mrdoob/three.js",
    what: "Fixed WebGLRenderer disposal, BatchedMesh, SelectionBox, OBB, and USDZExporter bugs",
    totalPrs: 9,
    prs: [
      { n: 35846, url: "https://github.com/mrdoob/three.js/pull/35846" },
      { n: 35845, url: "https://github.com/mrdoob/three.js/pull/35845" },
      { n: 35411, url: "https://github.com/mrdoob/three.js/pull/35411" },
    ],
    color: "orchid",
  },
  {
    project: "Spring Boot",
    repo: "spring-projects/spring-boot",
    what: "Fixed concurrent zip class loading, MongoDB URI options, message basename parsing, and runtime hints",
    totalPrs: 7,
    prs: [
      { n: 52803, url: "https://github.com/spring-projects/spring-boot/pull/52803" },
      { n: 53003, url: "https://github.com/spring-projects/spring-boot/pull/53003" },
      { n: 52618, url: "https://github.com/spring-projects/spring-boot/pull/52618" },
    ],
    color: "mint",
  },
  {
    project: "React",
    repo: "react/react",
    what: "Fixed transition events returning undefined fields; added regression tests",
    prs: [{ n: 37985, url: "https://github.com/react/react/pull/37985" }],
    color: "cobalt",
  },
  {
    project: "Next.js",
    repo: "vercel/next.js",
    what: "Fixed create-next-app skipping setup commands for template-based projects",
    prs: [{ n: 99769, url: "https://github.com/vercel/next.js/pull/99769" }],
    color: "marigold",
  },
  {
    project: "Babylon.js",
    repo: "BabylonJS/Babylon.js",
    what: "Fixed glTFExporter buffer views and USDZ normal map decoding & opacity declarations",
    totalPrs: 3,
    prs: [
      { n: 19335, url: "https://github.com/BabylonJS/Babylon.js/pull/19335" },
      { n: 19165, url: "https://github.com/BabylonJS/Babylon.js/pull/19165" },
    ],
    color: "orchid",
  },
  {
    project: "Vite",
    repo: "vitejs/vite",
    what: "Fixed environment-level config merging in mergeConfig",
    prs: [{ n: 24229, url: "https://github.com/vitejs/vite/pull/24229" }],
    color: "marigold",
  },
  {
    project: "VS Code",
    repo: "microsoft/vscode",
    what: "Preserved custom toKey and re-keying on ResourceMap copy",
    prs: [{ n: 347344, url: "https://github.com/microsoft/vscode/pull/347344" }],
    color: "cobalt",
  },
  {
    project: "Supabase",
    repo: "supabase/supabase",
    what: "Fixed Studio vitest config to use local dirname and avoid Vite deprecation warning",
    prs: [{ n: 53210, url: "https://github.com/supabase/supabase/pull/53210" }],
    color: "mint",
  },
  {
    project: "GitHub Docs",
    repo: "github/docs",
    what: "Fixed JS syntax errors, Octokit imports, EOL runner versions, and Liquid tags in docs",
    totalPrs: 6,
    prs: [
      { n: 47109, url: "https://github.com/github/docs/pull/47109" },
      { n: 47108, url: "https://github.com/github/docs/pull/47108" },
    ],
    color: "cobalt",
  },
  {
    project: "freeCodeCamp",
    repo: "freeCodeCamp/freeCodeCamp",
    what: "Clarified JS data structures review and added for-loop number pattern tests",
    totalPrs: 2,
    prs: [
      { n: 71847, url: "https://github.com/freeCodeCamp/freeCodeCamp/pull/71847" },
    ],
    color: "mint",
  },
  {
    project: "React Docs",
    repo: "reactjs/react.dev",
    what: "Converted reference links to relative paths and updated React conference listings",
    totalPrs: 2,
    prs: [
      { n: 8712, url: "https://github.com/reactjs/react.dev/pull/8712" },
    ],
    color: "cobalt",
  },
];

export const experience = [
  {
    company: "Digilize Media",
    role: "Frontend Developer Intern",
    where: "New Delhi, India",
    when: "Nov 2025 – May 2026",
    color: "marigold",
    points: [
      "Developed and optimized 5+ responsive production web applications utilizing React.js, Next.js, and TypeScript, reducing average page load times by 25% via server-side rendering and asset optimization.",
      "Engineered 20+ high-fidelity, interactive UI components and complex 3D animations using Framer and Three.js, accelerating future development cycles by 30% through a reusable component architecture.",
    ],
  },
  {
    company: "Softpro India Computer Technologies Pvt. Ltd.",
    role: "Java Intern",
    where: "Remote",
    when: "Aug 2024 – Sep 2024",
    color: "cobalt",
    points: [
      "Developed Gyan Portal, a Spring Boot web app for assignment management, progress tracking, and student queries.",
      "Designed REST APIs for 500+ students and 50+ teachers; built during a 45-day industry training program.",
    ],
  },
];

export const education = {
  school: "Noida Institute of Engineering and Technology, Greater Noida",
  degree: "B.Tech in Computer Science and Engineering",
  when: "2021 – 2025",
  cgpa: "8.97",
};

export const certifications = [
  {
    name: "Databases and SQL for Data Science with Python (Honors)",
    by: "IBM, Coursera",
    year: "2023",
    url: "https://coursera.org/verify/SWULP6JT45JW",
  },
  {
    name: "Introduction to NoSQL Databases",
    by: "IBM, Coursera",
    year: "2023",
    url: "https://coursera.org/verify/F46XMHEM4ZFU",
  },
];

export const achievements = [
  { text: "1st prize, Debug-A-Palooza at Ebullience-24, NIET's annual technical fest", year: "2024" },
  { text: "580+ problems solved on LeetCode", url: "https://leetcode.com/u/shakilurehman/" },
  {
    text: "Completed Google Cloud Study Jam",
    year: "2023",
    url: "https://www.skills.google/public_profiles/711dd707-b43a-4026-b7e9-049fce439bbb",
  },
];

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Java", "Python", "SQL"], color: "cobalt" },
  { group: "Frontend", items: ["React.js", "Next.js (App Router)", "Tailwind CSS", "TanStack Query", "Recharts", "Framer"], color: "marigold" },
  { group: "Backend", items: ["Node.js", "Express.js", "Next.js Route Handlers", "Spring Boot", "REST APIs"], color: "mint" },
  { group: "Databases & auth", items: ["PostgreSQL", "Prisma", "Drizzle ORM", "JWT", "Clerk", "Zod"], color: "orchid" },
  { group: "Tools", items: ["Git", "GitHub", "AWS", "Vercel"], color: "cobalt" },
];
