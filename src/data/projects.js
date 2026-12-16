export const projectsData = [
  // TIER A - SELECTED WORK
  {
    id: 5,
    slug: 'ai-news-intelligence',
    title: 'AI News Intelligence',
    summary: 'Live tech-news app that groups coverage into events and writes AI briefs, running on Cloudflare\'s free tier.',
    category: 'Full-Stack',
    featured: true,
    status: 'Live',
    tier: 'A',
    tech: ['Next.js', 'TypeScript', 'Cloudflare Workers', 'Hono', 'D1', 'KV', 'Gemini AI'],
    github: 'https://github.com/Digvijay-Bhota/ai-news-intelligence',
    link: 'https://frontend.ai-news-intelligence.workers.dev/',
    primaryImage: '',
    secondaryImages: [],
    emoji: '📰',
    color: '#f59e0b',
    problem: 'The same tech story is covered by many outlets. Readers need one view of what happened, what changed and where sources differ, and the whole pipeline has to fit inside free-tier limits.',
    approach: 'An hourly cron Worker fetches RSS feeds, removes duplicates, enriches articles with Google Gemini and clusters them into events. A Next.js frontend Worker calls the backend over a service binding with signed requests, so browsers never reach it directly.',
    architectureDiagramDef: `Browser
↓
Next.js frontend Worker
↓  signed requests
Hono API Worker
↓
D1 + KV

Hourly cron:
RSS feeds → dedupe → Gemini
→ events and briefs`,
    keyDecisions: [
      'Precomputed the event list views into KV after each hourly run, so public event pages do not scan the database.',
      'Capped external fetches and database operations per cron run below platform limits, carrying any backlog to the next run.',
      'Rate-limited read routes in memory to avoid database writes on every read, while write routes stay database-backed.',
      'Ranked the For You feed in the browser, so the ranking profile is never uploaded.'
    ],
    challenges: [
      { label: 'Free-Tier AI Limits', solution: 'A model router puts a rate-limited Gemini model on cooldown and defers work instead of failing the run.' },
      { label: 'Failing News Feeds', solution: 'A per-source circuit breaker backs off from feeds that keep failing, for example with HTTP 403.' },
      { label: 'Cache Write Quota', solution: 'Requests are now served uncached when a KV write fails, and writes on the request path were reduced.' }
    ],
    metrics: [],
    lessonLearned: 'Free-tier limits are design inputs: fetches, queries and cache writes need a budget from the start.'
  },
  {
    id: 9,
    slug: 'typeflow',
    title: 'TypeFlow',
    summary: 'Typing practice and certification platform with server-side scoring, verifiable certificates and Razorpay billing.',
    category: 'Full-Stack',
    featured: true,
    status: 'Pre-launch',
    tier: 'A',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'PostgreSQL', 'Prisma', 'Supabase', 'Redis', 'Razorpay'],
    github: 'https://github.com/Digvijay-Bhota/typeflow',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '⌨️',
    color: '#14b8a6',
    problem: 'A typing certificate is only useful if the score is hard to fake and anyone can check it.',
    approach: 'Built a Next.js app with English, Hindi and code typing. The typing engine runs in the browser, and the server calculates the score from the submitted keystroke trace before a certificate can be issued.',
    architectureDiagramDef: `Browser typing engine
↓  keystroke trace
Next.js server (scoring)
↓
Prisma → PostgreSQL

External:
- Supabase Auth and Storage
- Redis (rate limits)
- Razorpay (payments and webhooks)`,
    keyDecisions: [
      'Calculated WPM on the server instead of trusting the number reported by the browser.',
      'Kept application tables server-only, with row-level security enabled and public API access revoked.',
      'Added a guard that stops preview and local environments from using production infrastructure.'
    ],
    challenges: [
      { label: 'Repeated Payment Webhooks', solution: 'Subscription events are tracked by provider event ID, so a redelivered webhook is skipped.' },
      { label: 'Hindi Names on Certificates', solution: 'Embedded a subset of a Devanagari font so names render correctly in the certificate PDF.' },
      { label: 'Certificate Verification', solution: 'Each certificate carries a QR code linking to a public verification page.' }
    ],
    metrics: [],
    lessonLearned: 'With payments and certificates, every step has to be safe to repeat and possible to verify.'
  },
  {
    id: 1,
    slug: 'chopal-orchard',
    title: 'Chopal Orchard',
    summary: 'Premium e-commerce platform for an apple orchard with batch traceability and B2B integration.',
    category: 'Full-Stack',
    featured: true,
    status: 'Production',
    tier: 'A',
    tech: ['Next.js 14', 'PostgreSQL', 'Prisma', 'Redis', 'Razorpay', 'Tailwind CSS'],
    github: 'https://github.com/Digvijay-Bhota/chopal-orchard-website-complete',
    link: 'https://chopal-orchard-website-complete.vercel.app',
    primaryImage: '',
    secondaryImages: [],
    emoji: '🍎',
    color: '#ef4444',
    problem: 'The orchard needed a direct-to-consumer sales channel capable of handling high-traffic seasonal orders, secure payments, and a batch traceability system to verify apple origins.',
    approach: 'Built a full-stack Next.js 14 application with server-side rendering for SEO. Integrated PostgreSQL via Prisma for robust inventory management and Upstash Redis for caching external APIs to prevent rate limits.',
    architectureDiagramDef: `Client
↓
Next.js Application
↓
API Routes
↓
Prisma
↓
PostgreSQL

External integrations:
- Upstash Redis
- Razorpay
- Cloudinary
- Notifications`,
    keyDecisions: [
      'Implemented Upstash Redis to cache OpenWeatherMap API responses, preventing free-tier rate limits during high traffic.',
      'Used Next.js API Routes coupled with Prisma to eliminate the need for a separate Node backend.',
      'Secured payments via Razorpay with server-side webhook verification to prevent client-side tampering.'
    ],
    challenges: [
      { label: 'High-Traffic API Limits', solution: 'Added Redis caching layer with TTL to serve weather/proxy data without hitting external APIs constantly.' },
      { label: 'Payment Verification', solution: 'Implemented robust server-side Razorpay webhook handlers to ensure transactional integrity.' }
    ],
    metrics: [],
    lessonLearned: 'Caching is critical even for seemingly simple third-party API integrations when traffic spikes are expected.'
  },
  {
    id: 2,
    slug: 'chanshal-camping',
    title: 'Chanshal Camping & Trekking',
    summary: 'Full-stack property and booking management platform for camping and trekking adventures.',
    category: 'Full-Stack',
    featured: true,
    status: 'Active',
    tier: 'A',
    tech: ['React 19', 'Node.js', 'Express', 'PostgreSQL', 'Vite', 'Razorpay'],
    github: 'https://github.com/Digvijay-Bhota/chanshal-camping-and-trekking',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '🏕️',
    color: '#10b981',
    problem: 'Managing camping inventory and tracking capacity availability on specific dates required a robust backend rather than generic booking software.',
    approach: 'Developed a decoupled architecture with a React/Vite frontend and a Node.js/Express backend. Designed a custom PostgreSQL schema to track availability and capacity on a per-date basis.',
    architectureDiagramDef: `React Client
↓
Express API
↓
PostgreSQL

External:
- Razorpay`,
    keyDecisions: [
      'Separated frontend and backend architectures (deployed to Vercel and Render respectively) to allow independent scaling.',
      'Designed PostgreSQL schema specifically to handle complex availability logic and prevent overbooking.',
      'Implemented JWT-based authentication for the admin dashboard to secure inventory operations.'
    ],
    challenges: [
      { label: 'Capacity Management', solution: 'Modeled database relationships to accurately reflect date-specific camp availability and capacity.' }
    ],
    metrics: [],
    lessonLearned: 'Database modeling is the foundation of a booking system; getting the schema right prevents race conditions and overbooking.'
  },
  {
    id: 3,
    slug: 'documind',
    title: 'DocuMind (AI Doc Scanner)',
    summary: 'AI-powered document scanner that extracts text from images/PDFs and generates structured summaries.',
    category: 'AI / ML',
    featured: true,
    status: 'Completed',
    tier: 'A',
    tech: ['React', 'Express', 'PostgreSQL', 'Tesseract.js', 'Gemini AI', 'JWT'],
    github: 'https://github.com/Digvijay-Bhota/ai-doc-scanner',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '📄',
    color: '#3b82f6',
    problem: 'Users needed a seamless way to extract actionable insights and structured summaries from static images and large PDF documents.',
    approach: 'Built a multi-modal processing pipeline in Node.js. It routes images to Tesseract.js for OCR and documents to pdf-parse, then pipes the extracted text to Google Gemini AI for structured summarization.',
    architectureDiagramDef: `React Client
↓
Express API
↓
OCR / PDF Processing
↓
Gemini
↓
PostgreSQL`,
    keyDecisions: [
      'Used server-side OCR (Tesseract.js) to offload heavy processing from the client browser.',
      'Integrated Google Gemini AI for reliable structured output and sentiment analysis.',
      'Secured the API with Helmet, Express Rate Limiting, and JWT authentication.'
    ],
    challenges: [
      { label: 'Multi-format Parsing', solution: 'Abstracted the parsing logic to handle images (OCR) and PDFs differently before sending a unified text stream to the LLM.' }
    ],
    metrics: [],
    lessonLearned: 'Building robust AI pipelines requires strong error handling for when external LLMs or OCR engines fail to process obscure inputs.'
  },

  // TIER B - ENGINEERING INFRASTRUCTURE
  {
    id: 4,
    slug: 'codeforge-ai',
    title: 'CodeForge AI',
    summary: 'AI coding agent for GitHub tasks, with human approval and review before anything is published.',
    category: 'Backend / Infrastructure',
    featured: false,
    status: 'Local MVP',
    tier: 'B',
    tech: ['FastAPI', 'Python', 'PostgreSQL', 'Redis', 'React', 'TypeScript', 'Docker'],
    github: 'https://github.com/Digvijay-Bhota/codeforge-ai',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '🤖',
    color: '#8b5cf6',
    problem: 'An agent that can change a repository is risky unless a person controls what runs and what gets published.',
    approach: 'Built a FastAPI service with a GitHub App integration, a background worker and a React review console. Tasks are planned, wait for approval, and generated changes pass a review gate before publication. It runs locally with Docker Compose.',
    architectureDiagramDef: `GitHub / React console
↓
FastAPI API
↓
PostgreSQL + Redis queue
↓
Worker: plan → approval →
execute → review → publish`,
    keyDecisions: [
      'Scoped each GitHub token to one repository with only the permissions that operation needs.',
      'Delivered GitHub side effects through a durable outbox, so retries do not create duplicates.',
      'Kept test execution disabled by default, with Docker and gVisor sandboxes as opt-in executors.'
    ],
    challenges: [
      { label: 'Lost or Stuck Jobs', solution: 'The worker recovers jobs that were lost from the queue or ran out of retries.' }
    ],
    metrics: [],
    lessonLearned: 'With coding agents, much of the work is in the controls around the model: approvals, permissions and safe retries.'
  },

  // TIER C - SUPPORTING PROJECTS
  {
    id: 6,
    slug: 'amazon-project',
    title: 'Amazon Project',
    summary: 'Interactive frontend e-commerce clone focusing on Vanilla JS DOM manipulation.',
    category: 'Frontend',
    featured: false,
    status: 'Learning',
    tier: 'C',
    tech: ['JavaScript', 'HTML5', 'CSS3'],
    github: 'https://github.com/Digvijay-Bhota/amazon-project',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '🛒',
    color: '#f97316',
    problem: 'Practicing pure JavaScript DOM manipulation, state management, and HTML generation without relying on modern frameworks.',
    approach: 'Built an interactive cart and checkout flow using Vanilla JavaScript. Focused on cleanly saving data, generating dynamic HTML, and managing interactive UI states.',
    architectureDiagramDef: '',
    keyDecisions: [],
    challenges: [],
    metrics: [],
    lessonLearned: 'Building complex UIs without React highlights exactly why modern component-based frameworks were invented.'
  },
  {
    id: 7,
    slug: 'airbnb-clone',
    title: 'Airbnb Clone',
    summary: 'Frontend clone of Airbnb built to practice complex UI components and date picking.',
    category: 'Frontend',
    featured: false,
    status: 'Learning',
    tier: 'C',
    tech: ['React', 'Material UI', 'react-date-range'],
    github: 'https://github.com/Digvijay-Bhota/airbnb-clone',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '🏠',
    color: '#ec4899',
    problem: 'Learning to integrate advanced UI component libraries and manage complex date-range states.',
    approach: 'Developed a responsive frontend using React and Material UI, integrating react-date-range for the booking experience.',
    architectureDiagramDef: '',
    keyDecisions: [],
    challenges: [],
    metrics: [],
    lessonLearned: 'Material UI drastically speeds up development but requires careful custom styling to avoid looking generic.'
  },
  {
    id: 8,
    slug: 'todo-app',
    title: 'Todo App',
    summary: 'Minimalist task management application focusing on fast interactions.',
    category: 'Frontend',
    featured: false,
    status: 'Learning',
    tier: 'C',
    tech: ['React 19', 'Vite', 'Supabase', 'Framer Motion'],
    github: 'https://github.com/Digvijay-Bhota/todo-app',
    link: '',
    primaryImage: '',
    secondaryImages: [],
    emoji: '✅',
    color: '#06b6d4',
    problem: 'Needed a playground for testing React 19 features, Vite tooling, and Supabase integration.',
    approach: 'Built a highly interactive list with Framer Motion for fluid animations and Supabase for persistent data storage.',
    architectureDiagramDef: '',
    keyDecisions: [],
    challenges: [],
    metrics: [],
    lessonLearned: 'Supabase provides an incredibly fast path from frontend prototyping to a real persistent database.'
  }
];

export function getProjectBySlug(slug) {
  return projectsData.find(p => p.slug === slug);
}
