import fs from 'node:fs';
import path from 'node:path';
import PDFDocument from 'pdfkit';

const outDir = path.resolve('public');
fs.mkdirSync(outDir, { recursive: true });

const doc = new PDFDocument({ size: 'A4', margins: { top: 42, bottom: 42, left: 48, right: 48 } });
const stream = fs.createWriteStream(path.join(outDir, 'Saif_Gaber_Resume.pdf'));
doc.pipe(stream);

const INK = '#222831';
const MUTED = '#31363F';
const RULE = '#76ABAE';
const ACCENT = '#222831';
const PAGE_W = 595.28;
const LEFT = 48;
const RIGHT = PAGE_W - 48;
const CONTENT_W = RIGHT - LEFT;

const name = 'SAIF GABER';
const contactLine = 'Ajman, UAE   ·   +971 54 501 3662   ·   saif.jaber.abed@gmail.com   ·   github.com/Saif-jaber';

function heading(text) {
  doc.moveDown(0.6);
  doc.font('Helvetica-Bold').fontSize(8.5).fillColor(ACCENT).text(text.toUpperCase(), LEFT, doc.y, { characterSpacing: 1.2 });
  doc.moveDown(0.25);
  doc.strokeColor(RULE).lineWidth(0.7).moveTo(LEFT, doc.y).lineTo(RIGHT, doc.y).stroke();
  doc.moveDown(0.45);
}

function bullet(text, options = {}) {
  const startY = doc.y;
  doc.font('Helvetica').fontSize(9).fillColor(INK);
  doc.text('•', LEFT + 2, startY + 0.5, { width: 10 });
  doc.text(text, LEFT + 14, startY, { width: CONTENT_W - 14, lineGap: 1.2, ...options });
  doc.moveDown(0.18);
}

function project(title, meta, description) {
  doc.font('Helvetica-Bold').fontSize(9.6).fillColor(INK).text(title, LEFT, doc.y, { continued: true });
  doc.font('Helvetica').fontSize(8.4).fillColor(MUTED).text(`   ${meta}`);
  doc.moveDown(0.12);
  doc.font('Helvetica').fontSize(8.8).fillColor(INK).text(description, LEFT, doc.y, { width: CONTENT_W, lineGap: 1.3 });
  doc.moveDown(0.5);
}

doc.font('Helvetica-Bold').fontSize(26).fillColor(INK).text(name, LEFT, 44, { characterSpacing: 1 });
doc.moveDown(0.15);
doc.font('Helvetica').fontSize(10).fillColor(ACCENT).text('Full-Stack Web Developer', LEFT, doc.y, { characterSpacing: 0.6 });
doc.moveDown(0.2);
doc.font('Helvetica').fontSize(8.5).fillColor(MUTED).text(contactLine, LEFT, doc.y);
doc.moveDown(0.5);
doc.strokeColor(RULE).lineWidth(1).moveTo(LEFT, doc.y).lineTo(RIGHT, doc.y).stroke();
doc.moveDown(0.2);
doc.font('Helvetica').fontSize(9).fillColor(INK).text(
  'Full-stack web developer who designs, builds, and deploys complete applications with React, Next.js (App Router), Node.js, Express, TypeScript, and PostgreSQL. Built and launched four live projects, including a Retrieval-Augmented Generation (RAG) knowledge engine and an LLM-powered resume builder. Experienced in REST API design, JWT and session authentication, file-upload workflows, and integrating LLM APIs (OpenAI, Anthropic, Gemini, Groq) with validated structured output.',
  LEFT, doc.y, { width: CONTENT_W, lineGap: 1.4 }
);

heading('Technical Skills');
const skills = [
  ['Languages', 'TypeScript, JavaScript (ES6+), SQL, HTML5, CSS3'],
  ['Frontend', 'React, Next.js (App Router), Tailwind CSS, shadcn/ui, Vite, responsive design'],
  ['Backend & APIs', 'Node.js, Express.js, RESTful APIs, JWT authentication, Auth.js, Server-Sent Events (SSE)'],
  ['Databases & ORMs', 'PostgreSQL, Prisma ORM, MongoDB'],
  ['AI & LLM', 'RAG, embeddings, vector similarity search, Vercel AI SDK, OpenAI, Anthropic, Gemini, Groq, Ollama, Zod'],
  ['Tools & Deployment', 'Git, GitHub, Vercel, Render, Cloudflare R2, Postman, n8n']
];
skills.forEach(([label, value]) => {
  const y = doc.y;
  doc.font('Helvetica-Bold').fontSize(8.8).fillColor(INK).text(`${label}:`, LEFT, y, { width: 92 });
  doc.font('Helvetica').fontSize(8.8).fillColor(INK).text(value, LEFT + 92, y, { width: CONTENT_W - 92, lineGap: 1.3 });
  doc.moveDown(0.2);
});

heading('Experience');
const expY = doc.y;
doc.font('Helvetica-Bold').fontSize(9.6).fillColor(INK).text('Full-Stack Developer and Software Engineer', LEFT, expY, { width: CONTENT_W - 110 });
doc.font('Helvetica').fontSize(8.4).fillColor(MUTED).text('2025 – Present', LEFT, expY, { width: CONTENT_W, align: 'right' });
doc.font('Helvetica-Oblique').fontSize(8.6).fillColor(MUTED).text('Independent Development', LEFT, doc.y, { width: CONTENT_W });
doc.moveDown(0.25);
bullet('Design and ship full-stack web applications with React, Next.js (App Router), Node.js, and Express, prioritizing SEO, component modularity, and performance.');
bullet('Model relational schemas and build type-safe data access layers using Prisma ORM and PostgreSQL.');
bullet('Integrate multiple LLM providers behind schema-validated interfaces to power retrieval, generation, and workflow automation features.');
bullet('Deploy applications to Vercel and Render using Git-based workflows and CLI tooling.');

doc.addPage();
heading('Selected Projects');
project(
  'Cortex: AI Knowledge Engine (RAG)',
  'React 19, Node.js, Express 5, MongoDB, Cloudflare R2, OpenAI, Anthropic, Gemini, Ollama',
  'End-to-end RAG engine that ingests PDF, DOCX, and PPTX files and serves cited answers using chunking, embeddings, and cosine similarity with keyword fallback. Provider-agnostic AI layer across three API protocols with live credential validation and AES-256-GCM key encryption. Secure uploads to Cloudflare R2 via signed URLs, JWT auth, per-user isolation, and SSE streaming.'
);
project(
  'LogicCV: AI Resume and Cover Letter Builder',
  'Next.js 16, React 19, TypeScript, Vercel AI SDK, Groq, PostgreSQL, Prisma 7, Auth.js',
  'Chat-driven resume builder with custom ATS scoring and live side-by-side preview. LLM pipeline on Groq with Zod schema enforcement, retry with backoff, and rate-limit handling. Multi-tenant platform with Auth.js v5, role-based access control, admin metrics, and client-side PDF export.'
);
project(
  'Chronos & Steel: Luxury Watch Marketplace',
  'Next.js 16, React 19, TypeScript, Tailwind CSS 4, PostgreSQL, Prisma 7, Cloudflare R2',
  'Cinematic marketplace with URL-driven server-side search, facet counts, and shareable filtered results. Customer and seller roles with httpOnly cookie sessions, seller dashboard (30-day revenue, AOV, daily chart), draft-to-publish listings, and presigned R2 uploads.'
);
project(
  'Gradex: GPA Tracker',
  'React, Vite, Node.js, Express, PostgreSQL, Tailwind CSS',
  'Credit-weighted GPA tracker that recalculates semester and overall GPAs on grade changes. Secure REST API with JWT, bcrypt, parameterized queries, rate limiting, and ownership middleware. Responsive dark UI with custom SVG GPA gauges and trend charts.'
);

heading('Focus Areas');
doc.font('Helvetica').fontSize(9).fillColor(INK).text(
  'Full-stack product development · AI and LLM integration · Retrieval-Augmented Generation · Secure authentication and file workflows · Workflow automation with n8n',
  LEFT, doc.y, { width: CONTENT_W, lineGap: 1.4 }
);

doc.moveDown(1);
doc.font('Helvetica').fontSize(8).fillColor(MUTED).text('Live project links and references available on request.', LEFT, doc.y, { width: CONTENT_W, align: 'center' });

doc.end();
stream.on('finish', () => console.log('Resume written to public/Saif_Gaber_Resume.pdf'));
