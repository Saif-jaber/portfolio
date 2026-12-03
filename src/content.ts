export const PROFILE = {
  name: "Saif Gaber",
  role: "Full-Stack Web Developer",
  location: "Ajman, UAE",
  email: "saif.jaber.abed@gmail.com",
  phone: "+971 54 501 3662",
  github: "https://github.com/Saif-jaber",
  resume: "/Saif_Gaber_Resume.pdf"
};

export type Metric = { value: string; label: string };

export type Flagship = {
  slug: string;
  path: string;
  index: string;
  name: string;
  kicker: string;
  tagline: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  metrics: Metric[];
  live: string;
  repo?: string;
  bg: string;
  description: string;
  challenge: string;
  solution: string;
  highlights: string[];
};

export const FLAGSHIPS: Flagship[] = [
  {
    slug: "cortex",
    path: "/work/cortex",
    index: "01",
    name: "Cortex",
    kicker: "AI Knowledge Engine (RAG)",
    tagline: "Cited answers from your documents with multi-provider LLMs",
    summary: "End-to-end Retrieval-Augmented Generation engine that ingests PDFs, DOCX, and PPTX files with provider-agnostic AI integration, secure file storage, and real-time streaming.",
    role: "Full-Stack Developer",
    year: "2025",
    stack: ["React 19", "Node.js", "Express 5", "MongoDB", "Cloudflare R2", "OpenAI", "Anthropic", "Gemini", "Ollama"],
    metrics: [
      { value: "3", label: "LLM providers" },
      { value: "3", label: "File formats" },
      { value: "AES-256", label: "Encryption" }
    ],
    live: "https://cortex-hazel.vercel.app",
    bg: "#222831",
    description: "Cortex lets you upload documents and ask questions, getting cited answers from your own knowledge base. It supports both cloud and local models with secure credential management.",
    challenge: "Building a unified interface across three different LLM APIs (OpenAI, Anthropic, Gemini) with different request/response formats while maintaining security and performance.",
    solution: "Created a provider-agnostic abstraction layer with schema validation, live credential testing, AES-256-GCM encryption for API keys, and Server-Sent Events for streaming responses.",
    highlights: [
      "Multi-provider support (OpenAI, Anthropic, Gemini, Ollama)",
      "Direct uploads to Cloudflare R2 via signed URLs",
      "JWT auth with per-user data isolation",
      "Real-time streaming via SSE",
      "Text chunking with cosine similarity search"
    ]
  },
  {
    slug: "logiccv",
    path: "/work/logiccv",
    index: "02",
    name: "LogicCV",
    kicker: "AI Resume & Cover Letter Builder",
    tagline: "Chat-driven resume builder with ATS scoring",
    summary: "AI-powered resume and cover letter builder with live preview, ATS scoring rules, and structured LLM output with validation.",
    role: "Full-Stack Developer",
    year: "2025",
    stack: ["Next.js 16", "React 19", "TypeScript", "Vercel AI SDK", "Groq", "PostgreSQL", "Prisma 7", "Auth.js"],
    metrics: [
      { value: "ATS", label: "Scoring built-in" },
      { value: "PDF", label: "Export ready" },
      { value: "RBAC", label: "Admin panel" }
    ],
    live: "https://logiccv.onrender.com",
    bg: "#31363F",
    description: "A conversational resume builder where you chat with AI to build your resume, with real-time preview and built-in ATS optimization.",
    challenge: "Ensuring reliable structured output from LLMs without broken JSON, while maintaining a smooth chat experience with live preview updates.",
    solution: "Built a generation pipeline with Zod schema enforcement, retry with exponential backoff, rate limiting, and the Vercel AI SDK for type-safe streaming.",
    highlights: [
      "Chat-driven interface with live preview",
      "Custom ATS scoring rules",
      "Zod-validated structured output",
      "Auth.js v5 with role-based access control",
      "Client-side PDF export"
    ]
  },
  {
    slug: "chronos-steel",
    path: "/work/chronos-steel",
    index: "03",
    name: "Chronos & Steel",
    kicker: "Luxury Watch Marketplace",
    tagline: "Cinematic marketplace with seller tools",
    summary: "Full-stack watch marketplace with seller dashboards, URL-driven search, and direct image uploads to Cloudflare R2.",
    role: "Full-Stack Developer",
    year: "2025",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "PostgreSQL", "Prisma 7", "Cloudflare R2"],
    metrics: [
      { value: "30-day", label: "Revenue tracking" },
      { value: "SEO", label: "Shareable URLs" },
      { value: "R2", label: "Direct uploads" }
    ],
    live: "https://chronos-steel.onrender.com",
    bg: "#222831",
    description: "A luxury watch marketplace with cinematic presentation, powerful search, and comprehensive seller tools for managing listings and tracking sales.",
    challenge: "Building a marketplace with complex search/filtering that remains shareable and SEO-friendly, plus seller analytics.",
    solution: "Implemented URL-driven server-side search with full-text queries and facet counts, role-based auth with httpOnly sessions, and seller dashboard with revenue analytics.",
    highlights: [
      "Cinematic video-hero landing page",
      "URL-driven, shareable search with facets",
      "Seller dashboard with analytics",
      "Draft-to-publish workflow",
      "Presigned URL uploads to R2"
    ]
  },
  {
    slug: "gradex",
    path: "/work/gradex",
    index: "04",
    name: "Gradex",
    kicker: "GPA Tracker",
    tagline: "Credit-weighted GPA with analytics",
    summary: "Full-stack GPA tracker with secure API, real-time calculations, and visual analytics.",
    role: "Full-Stack Developer",
    year: "2025",
    stack: ["React", "Vite", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
    metrics: [
      { value: "Real-time", label: "Calculations" },
      { value: "JWT", label: "Secured" },
      { value: "Charts", label: "Visual analytics" }
    ],
    live: "https://gradex-frontend-cnsb.onrender.com",
    bg: "#31363F",
    description: "A clean GPA tracking app that recalculates weighted GPAs automatically with visual trends and secure per-user data.",
    challenge: "Ensuring accurate credit-weighted calculations with proper data isolation and security.",
    solution: "Built credit-weighted calculation engine with PostgreSQL, JWT auth, parameterized queries, rate limiting, and ownership middleware.",
    highlights: [
      "Credit-weighted GPA calculation",
      "JWT auth with bcrypt hashing",
      "SQL injection prevention",
      "SVG analytics and trend charts",
      "Per-user data isolation"
    ]
  }
];

export const CAPABILITIES: { title: string; items: string[] }[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js (App Router)", "TypeScript", "Tailwind CSS", "shadcn/ui", "Vite", "Responsive Design"]
  },
  {
    title: "Backend",
    items: ["Node.js", "Express.js", "RESTful APIs", "JWT Auth", "Auth.js", "Server-Sent Events"]
  },
  {
    title: "Data & Storage",
    items: ["PostgreSQL", "Prisma ORM", "MongoDB", "Cloudflare R2", "SQL Optimization"]
  },
  {
    title: "AI & Automation",
    items: ["RAG", "Embeddings", "Vector Search", "Vercel AI SDK", "OpenAI", "Anthropic", "Gemini", "Groq", "Ollama", "n8n"]
  },
  {
    title: "Tools & DevOps",
    items: ["Git", "GitHub", "Vercel", "Render", "Postman", "Zod Validation"]
  }
];

export const PATH: { when: string; what: string; detail: string }[] = [
  {
    when: "2025 – Present",
    what: "Full-Stack Developer & Software Engineer",
    detail: "Building and shipping production web applications with modern stack, AI integrations, and end-to-end deployment"
  }
];

export const STATS: Metric[] = [
  { value: "4", label: "Live projects" },
  { value: "3", label: "LLM providers" },
  { value: "10+", label: "Technologies" }
];
