export type Skill = {
  name: string;
  icon: string; // key into the icon map used by SkillsSnapshot
  description: string;
  level: number; // 0-100 proficiency
};

export type SkillCategory = {
  key: string;
  label: string;
  icon: string;
  skills: Skill[];
};

export const coreStack = [
  "React",
  "Next.js",
  "Node.js",
  "TypeScript",
  "MongoDB",
];

export const skillCategories: SkillCategory[] = [
  {
    key: "frontend",
    label: "Frontend",
    icon: "Code2",
    skills: [
      {
        name: "React",
        icon: "Atom",
        description: "Building fast, component-driven UIs.",
        level: 92,
      },
      {
        name: "Next.js",
        icon: "Triangle",
        description: "Full-stack React framework with SSR/SSG.",
        level: 88,
      },
      {
        name: "TypeScript",
        icon: "FileCode2",
        description: "Type-safe, scalable application code.",
        level: 85,
      },
      {
        name: "JavaScript",
        icon: "FileCode",
        description: "Modern ES6+ for interactive web apps.",
        level: 92,
      },
      {
        name: "Tailwind CSS",
        icon: "Paintbrush",
        description: "Utility-first, responsive styling.",
        level: 90,
      },
      {
        name: "HTML5",
        icon: "Code2",
        description: "Semantic, accessible markup.",
        level: 95,
      },
      {
        name: "CSS3",
        icon: "Palette",
        description: "Modern layouts, animations & responsiveness.",
        level: 90,
      },
    ],
  },
  {
    key: "backend",
    label: "Backend",
    icon: "Server",
    skills: [
      {
        name: "Node.js",
        icon: "Server",
        description: "Scalable server-side JavaScript runtime.",
        level: 87,
      },
      {
        name: "Express.js",
        icon: "Route",
        description: "Minimal, flexible REST API framework.",
        level: 86,
      },
      {
        name: "REST APIs",
        icon: "Network",
        description: "Designing clean, predictable endpoints.",
        level: 88,
      },
      {
        name: "JWT",
        icon: "KeyRound",
        description: "Secure, stateless user authentication.",
        level: 82,
      },
      {
        name: "Authentication",
        icon: "ShieldCheck",
        description: "Session, token & role-based access control.",
        level: 84,
      },
      {
        name: "API Design",
        icon: "Blocks",
        description: "Structuring maintainable backend services.",
        level: 82,
      },
    ],
  },
  {
    key: "database",
    label: "Database",
    icon: "Database",
    skills: [
      {
        name: "MongoDB",
        icon: "Database",
        description: "Flexible NoSQL data modeling & queries.",
        level: 86,
      },
      {
        name: "Mongoose",
        icon: "Component",
        description: "Schema-based ODM for MongoDB.",
        level: 83,
      },
      {
        name: "Database Design",
        icon: "Table2",
        description: "Structuring efficient, scalable data models.",
        level: 80,
      },
    ],
  },
  {
    key: "state-data",
    label: "State & Data",
    icon: "RefreshCw",
    skills: [
      {
        name: "Redux Toolkit",
        icon: "Boxes",
        description: "Predictable, centralized app state.",
        level: 82,
      },
      {
        name: "TanStack Query",
        icon: "RefreshCw",
        description: "Async data fetching, caching & sync.",
        level: 84,
      },
      {
        name: "Axios",
        icon: "ArrowLeftRight",
        description: "Promise-based HTTP client for APIs.",
        level: 88,
      },
      {
        name: "React Hook Form",
        icon: "ClipboardList",
        description: "Performant, flexible form handling.",
        level: 82,
      },
      {
        name: "Zod",
        icon: "CheckCircle2",
        description: "Schema validation with static typing.",
        level: 78,
      },
    ],
  },
  {
    key: "tools-devops",
    label: "Tools & DevOps",
    icon: "Wrench",
    skills: [
      {
        name: "Git",
        icon: "GitBranch",
        description: "Version control & collaborative workflows.",
        level: 90,
      },
      {
        name: "GitHub",
        icon: "Github",
        description: "Repository hosting, PRs & CI workflows.",
        level: 90,
      },
      {
        name: "Postman",
        icon: "Send",
        description: "API testing & documentation.",
        level: 86,
      },
      {
        name: "Vercel",
        icon: "Rocket",
        description: "Deploying & hosting frontend apps.",
        level: 84,
      },
      {
        name: "Render",
        icon: "Cloud",
        description: "Deploying & hosting backend services.",
        level: 80,
      },
      {
        name: "Cloudinary",
        icon: "Image",
        description: "Media storage, optimization & delivery.",
        level: 78,
      },
      {
        name: "npm",
        icon: "Package",
        description: "Dependency & package management.",
        level: 88,
      },
    ],
  },
  {
    key: "ai-emerging",
    label: "AI & Emerging Tech",
    icon: "Brain",
    skills: [
      {
        name: "Python",
        icon: "Terminal",
        description: "Scripting & AI/ML fundamentals.",
        level: 72,
      },
      {
        name: "AI Fundamentals",
        icon: "Brain",
        description: "Core concepts behind modern AI systems.",
        level: 68,
      },
      {
        name: "AI Engineering",
        icon: "Cpu",
        description: "Applying AI models into real products.",
        level: 64,
      },
      {
        name: "LLM Concepts",
        icon: "Sparkles",
        description: "Prompting, embeddings & LLM workflows.",
        level: 66,
      },
    ],
  },
];
