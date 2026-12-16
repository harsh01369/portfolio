export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  image: string;
  images?: { src: string; alt: string }[];
  github?: string;
  live?: string;
  featured: boolean;
  /** Real, measured outcomes for this project (not activity counts). Shown as a short proof strip on the project card. */
  results?: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    slug: "number-and-verse",
    title: "Number & Verse",
    tagline: "A numerology forecast where code calculates and AI only explains",
    description:
      "A numerology forecast product with a free 2027 number and a waiting list. Code does every calculation, AI only explains it, and row level security guards each account.",
    longDescription: `A numerology forecast product. Forecasts are not open yet. The live site has a free 2027 number, worked out in your browser and never sent to a server, and a waiting list.

The rule I hold to: code does every calculation and AI only explains the result. The same name and date always give the same numbers, and the calculation is versioned.

Firebase handles sign-in. Postgres row level security decides what each account can read, and a test with two users against a real database confirms that one cannot read, change or delete the other's rows.

Payment is confirmed two ways, by the Stripe webhook and by a check when the buyer returns, so a delayed webhook or a closed tab does not lose a purchase.

Built with Next.js, TypeScript, Three.js, Neon Postgres, Firebase Auth, Stripe and Groq, and tested with Vitest and Playwright.`,
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Three.js",
      "Firebase Auth",
      "PostgreSQL",
      "Drizzle ORM",
      "Row-Level Security",
      "Stripe",
      "Groq LLM",
      "Vitest",
      "Playwright",
    ],
    features: [
      "Deterministic numerology core, separate from AI interpretation",
      "Row level security tested with two users against a real database",
      "Production startup guard refuses unsafe config (local mode, missing keys, HTTP)",
      "Dual payment confirmation: Stripe webhook + return-from-checkout verify",
      "231 tests across Vitest and Playwright",
      "Cinematic Three.js WebGL hero",
    ],
    image: "/images/projects/number-and-verse/thumbnail.png",
    images: [
      { src: "/images/projects/number-and-verse/hero.png", alt: "Number & Verse, platform overview and key metrics" },
    ],
    live: "https://numberandverse.com",
    featured: true,
  },
  {
    slug: "silentgreen",
    title: "SilentGreen",
    tagline: "Catches automations that report success and did nothing, without asking a model to grade a model",
    description:
      "A verification CLI for AI and automation pipelines, built on the premise that an LLM judge marking its own family's output is the wrong tool. Instead it checks whether every checkable fact in an answer (numbers, dates, emails, identifiers, quoted text) actually appears in the source material, and carries a clock so it can catch a scheduled workflow that silently stopped firing.",
    longDescription: `An automation can report success on every run while the work never happens. A field gets renamed upstream, a value arrives empty, and a customer receives "Hi {{ $json.firstName }}" while the log says 200.

SilentGreen asks a narrow question: does every number, date, email, link, identifier and quote in an AI answer appear in the material the model was given? That has a yes or no answer, so no second model is needed to grade the first.

Each result is proven, violated or unproven. If the workflow changes underneath a check, the check reports unproven until a person confirms it again.

It also notices a scheduled job that has stopped running, and it discounts nights and weekends so the alarm does not fire when nothing was due.

It only reads from the platforms it connects to, and keeps a plain JSON record of each result. 288 tests cover it, and a change cannot go in if it flags a correct answer as wrong.`,
    technologies: [
      "TypeScript",
      "Node.js",
      "n8n API",
      "LangSmith",
      "Langfuse",
      "OpenTelemetry",
      "GitHub Actions",
    ],
    features: [
      "Fact-grounding check: every number, date, email, and quote verified against the source",
      "Three verdicts (proven / violated / unproven), with no code path that turns silence into a pass",
      "Absence detection with a business-hours-aware clock for silently-stopped workflows",
      "Contracts bound to a semantic graph hash, go stale when the workflow changes",
      "Hash-chained, append-only evidence ledger in plain diffable JSON",
      "Read-only against every connected platform, no path to modify anything",
      "Auto-unpacks LangSmith, Langfuse, and OpenTelemetry GenAI trace exports",
      "288 tests, no change goes in if it flags a correct answer",
    ],
    image: "/images/projects/silentgreen/thumbnail.png",
    images: [
      { src: "/images/projects/silentgreen/hero.png", alt: "SilentGreen, verification overview and key metrics" },
    ],
    github: "https://github.com/harsh01369/silentgreen",
    live: "https://silentgreen.vercel.app/",
    results: [
      { label: "Finance Ops, UK", value: "Catches AI billing errors" },
      { label: "Fintech Ops, Singapore", value: "Verified fact vs. unproven claim" },
    ],
    featured: true,
  },
  {
    slug: "auditable",
    title: "Auditable",
    tagline: "WCAG accessibility audits where every AI finding is checked against the captured page",
    description:
      "An accessibility audit tool built around a number most scanners don't show you: a rule engine can fully decide only 4 of the 55 WCAG 2.2 Level A/AA success criteria. The rest need judgment, so this runs axe-core for what's mechanical, an AI pass for what isn't, and a separate verification stage that checks every AI claim against the actually-captured page before it's allowed into the report.",
    longDescription: `An accessibility checker built on one worry: a model can report problems that are not there.

First axe-core settles what a rule can decide. Then a model reads the rendered page and looks for what rules miss, such as alt text that exists but describes nothing, or a link called "Read more". Then every claim from the model is checked against the captured page. A claim is rejected if the rule it cites does not exist, the element it points to cannot be found, or the markup it quotes is not there. Rejections are counted and printed in the report.

On a test set written after the prompt was tuned, and run once, it caught 5 of 7 kinds of fault that rules alone cannot, with no false alarms on 6 decoys. On the set used for tuning it scores 88%, and the README shows both.

It refuses to audit a bot check page that it has been served in place of the site. Running it on its own sales page found a contrast fault in the report template.`,
    technologies: [
      "TypeScript",
      "Node.js",
      "Playwright",
      "axe-core",
      "Claude (Anthropic API)",
      "Groq LLM",
    ],
    features: [
      "Three-stage pipeline: axe-core rule engine, AI judgment pass, independent verification",
      "Every AI claim checked against the captured page before it reaches the report",
      "Measured accuracy on a held-out corpus (71%), not an asserted number",
      "Refuses to audit a page that is not the site itself (bot-check interstitials, cookie walls)",
      "Reports coverage for all 55 WCAG 2.2 A/AA criteria as failed/passed/not-established/needs-a-person",
      "Rejected AI claims are printed in the report, never silently dropped",
      "Found a 4.30:1 contrast fault in its own report template",
      "Evidence pack output: findings, coverage table, manual test plan, draft accessibility statement",
    ],
    image: "/images/projects/auditable/thumbnail.png",
    images: [
      { src: "/images/projects/auditable/hero.png", alt: "Auditable, audit overview and key metrics" },
    ],
    github: "https://github.com/harsh01369/auditable",
    live: "https://harsh01369.github.io/auditable/",
    featured: true,
  },
  {
    slug: "opportunity-intelligence-engine",
    title: "Opportunity Intelligence Engine",
    tagline:
      "Lead-discovery and cold-outreach engine: Maps scraping, SMTP verification, sequenced sending",
    description:
      "A cold-outreach pipeline that finds businesses through Google Maps, scans their sites for a usable contact email, verifies deliverability with a raw SMTP probe before anything sends, and runs a 3-touch Brevo sequence with a durable suppression list. Built to run daily, unattended, inside a strict sending cap.",
    longDescription: `A tool that finds businesses, checks their websites and sends a short note about what is broken.

It searches Google Maps, drops chains and hospital groups, opens each site in a headless browser and reads the contact address from the page as it renders.

Before anything is sent, the address is tested against the mail server. Addresses that cannot be confirmed are held for a person to look at. Anyone who opts out or bounces goes on a list that every send checks.

The hard part was unattended daily runs. Early versions rescanned the same dead domains after each restart, and left browsers running that overwrote each other's results. A record of misses and a lock file fixed both. One campaign scanned 966 practices and accepted 597 addresses.`,
    technologies: [
      "TypeScript",
      "Next.js",
      "Prisma",
      "PostgreSQL",
      "Playwright",
      "Python",
      "Brevo",
      "Groq LLM",
    ],
    features: [
      "Google Maps-based lead discovery with chain/hospital-system filtering",
      "Playwright-based site scanning for contact emails in the rendered page",
      "Raw SMTP RCPT TO verification before any address is queued",
      "3-touch sequenced outreach via Brevo with per-lead tracking links",
      "Durable suppression list checked on every send path",
      "PID-locked, idempotent daily runs with persistent no-match logging",
      "Free-mail-provider matching so small practices on Gmail still qualify",
    ],
    image: "/images/projects/opportunity-intelligence-engine/thumbnail.png",
    images: [
      { src: "/images/projects/opportunity-intelligence-engine/hero.png", alt: "Opportunity Intelligence Engine, pipeline overview and key metrics" },
      { src: "/images/projects/opportunity-intelligence-engine/architecture.png", alt: "How a lead goes from a map search to a safe send" },
    ],
    featured: true,
  },
  {
    slug: "previsit",
    title: "Pre-Visit",
    tagline: "Patient intake automation demo, including a hand-built frame-by-frame video renderer",
    description:
      "A Next.js demo site for an AI patient-intake product, pitched to independent medical practices through the Opportunity Intelligence Engine's own cold-outreach pipeline. Built alongside it: a frame-by-frame video rendering engine that screenshots HTML scene files through Puppeteer and stitches them with ffmpeg, with no timeline-editing software anywhere in the pipeline.",
    longDescription: `A demo of patient intake done before the visit: a chat that collects the details, a booking calendar, identity checks and a summary for the doctor. The data is made up.

The demo video is rendered from code. Each scene is a page with one function that draws any moment from a number between 0 and 1, so the same input always gives the same picture. A script captures the frames and ffmpeg joins them with the sound.

That made fixes cheap. Text that left too quickly, hard cuts and a closing line nobody could finish reading were each a change to one scene's timing, followed by a re-render.`,
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Puppeteer",
      "ffmpeg",
    ],
    features: [
      "Patient intake chat panel, booking calendar, and identity verification demo",
      "Frame-by-frame video renderer: pure renderFrame(progress) scenes, no timeline software",
      "Deterministic rendering: same progress value always produces identical pixels",
      "Crossfade assembly and ffprobe-driven audio trimming across 5 scenes",
      "Pacing driven entirely by per-scene duration windows, not fixed-time reveals",
      "Two-sided story: patient flow, then a cut to the doctor's queue view",
      "Demo site is the live link the cold-outreach campaign actually sends",
    ],
    image: "/images/projects/previsit/thumbnail.png",
    images: [
      { src: "/images/projects/previsit/hero.png", alt: "Pre-Visit, demo site overview and key metrics" },
    ],
    live: "https://previsit-pi.vercel.app",
    featured: true,
  },
  {
    slug: "bhairav-aaradhyaa",
    title: "Bhairav Aaradhyaa",
    tagline:
      "Multi-vertical spiritual tech platform: two deities, a documentary section, and a monetized AI reading engine",
    description:
      "A spiritual content platform for India and abroad, with forms, stotras, guides and films, two payment gateways and pages built for search.",
    longDescription: `A spiritual content platform I built and run: forms of Bhairava with mantras, stotras with transliteration, stories, guides and films, plus a second section for Shiva.

Visitors in India pay in rupees through Instamojo and others pay in pounds through Stripe, chosen automatically by location. Both payment webhooks are signature checked.

The site began as a React app that sent search engines an empty page. A build step with Puppeteer now renders each page to HTML.

Readers come back through web push and email, including reminders for sacred days worked out from a panchang calendar.

The backend is Express 5 and TypeScript with Prisma on Neon Postgres, Firebase sign-in and Brevo email.`,
    technologies: [
      "React 19",
      "TypeScript",
      "Express 5",
      "PostgreSQL",
      "Prisma 5",
      "Firebase Auth",
      "Stripe",
      "Instamojo",
      "Puppeteer",
      "Tailwind CSS",
      "Brevo",
      "Framer Motion",
      "Web Push (VAPID)",
      "GA4",
    ],
    features: [
      "Two parallel deity verticals: Bhairava and Shiva (27 stotra pages)",
      "Films section with documentary watch pages and a reusable launch-campaign template",
      "Life Purpose v2: new questionnaire, results dashboard, 4th-gen algorithm behind a switch",
      "First paid monetization tier: a premium personal reading, on top of one-time unlocks",
      "Web push via VAPID tied to a verified panchang (Hindu calendar) calculation",
      "UTM-style attribution across every push/email deep link, instrumented through GA4",
      "Dual payment processing with geo-based routing (Stripe + Instamojo)",
      "Puppeteer pre-rendering pipeline, SEO program now scaled to 112 VBT technique pages",
    ],
    image: "/images/projects/bhairav-aaradhyaa/thumbnail.png",
    images: [
      { src: "/images/projects/bhairav-aaradhyaa/hero.png", alt: "Bhairav Aaradhyaa, platform overview with key metrics" },
      { src: "/images/projects/bhairav-aaradhyaa/architecture.png", alt: "System architecture: frontend, backend, payments, and services" },
    ],
    live: "https://bhairavaaradhyaa.com",
    github: "https://github.com/harsh01369/bhairav-aaradhya-showcase",
    featured: true,
    results: [
      { label: "Search Growth Since Launch", value: "31x" },
      { label: "AI Feature Impressions (Nov)", value: "20,282" },
      { label: "New Users (4 weeks)", value: "580+" },
    ],
  },
  {
    slug: "eloquent-operator-console",
    title: "AI Operator Console",
    tagline: "Conversational UI and explainable step-trace viewer for regulated financial-services AI agents",
    description:
      "A prototype of the UI layer that sits on top of a financial-services AI agent: a three-panel console with the customer conversation on one side, live reasoning in the middle, and a scrubbable step-by-step trace on the other, built because most agent UIs either hide reasoning behind a black-box chat or dump a 200-line LangChain trace no compliance officer will ever read.",
    longDescription: `A front-end prototype for AI agents in banking and insurance, where a person has to be able to see why the agent did something.

It puts the conversation beside the reasoning. Every step shows its confidence, the policy section it used, the tools it called with their inputs and results, and what changed.

Five sample cases include a frozen account, a large overseas transfer and a disputed charge. Each can be replayed step by step and exported for a reviewer. The data is made up and there is no backend.`,
    technologies: [
      "React 19",
      "TypeScript",
      "Vite 6",
      "Tailwind CSS",
      "Framer Motion",
    ],
    features: [
      "Three-panel layout: conversation, live reasoning, scrubbable trace rail",
      "5 realistic regulated-finance scenarios (fraud, wire transfer, hardship, claims, chargebacks)",
      "Live trace replay with play/pause/step/reset controls",
      "Audit JSON export per trace for compliance review",
      "Per-step confidence score, cited SOP section, tool calls, and state diff",
      "Responsive across desktop, tablet (slide-in drawer), and mobile (tab switcher)",
    ],
    image: "/images/projects/eloquent-operator-console/thumbnail.png",
    images: [
      { src: "/images/projects/eloquent-operator-console/hero.png", alt: "AI Operator Console, overview and key metrics" },
      { src: "/images/projects/eloquent-operator-console/architecture.png", alt: "Conversation, step trace, replay and export" },
    ],
    featured: false,
  },
  {
    slug: "jyotisha-engine",
    title: "Jyotiṣa Cognitive Reasoning System",
    tagline: "Research-grade reasoning engine that keeps deterministic calculation strictly separate from AI interpretation",
    description:
      "A structured reasoning engine for Jyotiṣa (Vedic astrology) built on one non-negotiable rule: language models never compute longitude, varga, dasha, aspect, or yoga, and never become the authority for a rule. Chart facts come from a deterministic calculator against a local ephemeris; Jyotiṣa knowledge is tracked as editioned texts flowing through reviewed claims into executable rules.",
    longDescription: `A reasoning engine for Indian astrology that keeps two things apart: what the sky was doing, and what a text says it means.

Positions come from a local ephemeris and a named set of conventions, so the same birth data always gives the same chart.

Meaning comes only from rules drawn from edited source texts and reviewed. An answer may cite a published rule, and never a model's memory of what a text probably says. Where sources disagree, the disagreement is kept. It still answers with the language model switched off.`,
    technologies: [
      "Python",
      "pytest",
      "ruff",
    ],
    features: [
      "Deterministic calculation core: same input + profile always produces the same hashable result",
      "Source claim, interpretation, rule, and inference kept as distinct, separately-tracked types",
      "User-facing answers may only cite a published, versioned RuleSetRelease",
      "Contradiction between sources preserved as data, never silently resolved",
      "System must answer usefully with the LLM layer switched off",
      "Machine-readable schemas defining the calculator/knowledge contract",
    ],
    image: "/images/projects/jyotisha-engine/thumbnail.png",
    images: [
      { src: "/images/projects/jyotisha-engine/hero.png", alt: "Jyotisa Cognitive Reasoning System, overview and key metrics" },
      { src: "/images/projects/jyotisha-engine/architecture.png", alt: "Calculation and interpretation kept apart" },
    ],
    featured: false,
  },
  {
    slug: "contentforge",
    title: "ContentForge",
    tagline:
      "Multi-platform social media content engine for four platforms",
    description:
      "An automated content generation and publishing engine that produces social media assets from a single data source. Puppeteer renders HTML templates into optimised images for Instagram, Pinterest, Twitter/X, and Facebook. Includes a smart scheduler with queue management, platform-specific rate limiting, and AI-powered Instagram DM automation via Groq.",
    longDescription: `A content engine for a brand that posts to four platforms.

It reads the source content once, turns it into cards and carousels with Puppeteer, and publishes on a schedule. Instagram gets eight card types in four visual themes, Pinterest gets tall pins, and Twitter gets short threads with the link in a reply.

A queue tracks each post from draft to published and keeps within daily limits: 2 on Instagram, 9 on Pinterest and 4 on Twitter.

It also includes an assistant that answers Instagram messages from a knowledge base, running on Groq.`,
    technologies: [
      "Node.js",
      "Express 5",
      "Puppeteer",
      "React 19",
      "TypeScript",
      "Instagram Graph API",
      "Pinterest API v5",
      "Twitter API v2",
      "Groq LLM",
      "node-cron",
      "sharp",
    ],
    features: [
      "Content for four platforms from a single data source",
      "8 Instagram card types across 4 visual themes",
      "7-slide story carousel generation",
      "Platform-specific content extraction and formatting",
      "Smart scheduler with queue management and rate limiting",
      "Real-time SSE dashboard for generation progress",
      "AI-powered Instagram DM automation via Groq",
      "Cross-platform deduplication to avoid content overlap",
      "Auto-fill: scans output directories and queues unposted content",
    ],
    image: "/images/projects/contentforge/thumbnail.png",
    images: [
      { src: "/images/projects/contentforge/hero.png", alt: "ContentForge, content automation engine overview" },
      { src: "/images/projects/contentforge/architecture.png", alt: "Content pipeline: data source → extractors → render → schedule → publish" },
    ],
    github: "https://github.com/harsh01369/contentforge-showcase",
    featured: false,
  },
  {
    slug: "uwear",
    title: "UWEAR UK",
    tagline: "Full e-commerce ecosystem with storefront, backend, and admin dashboard",
    description:
      "An online store for a UK clothing brand. React 18 storefront with product catalog, cart, and Stripe checkout. Express + MongoDB backend handling orders, payments, and SendGrid emails. Separate admin dashboard with Chart.js analytics, order printing, real-time polling with audio notifications, and inventory management across 200+ products.",
    longDescription: `An online clothing store in three parts: the shop, the API and the owner's dashboard.

The shop has filters, size selection, a cart that works before and after sign-in, and checkout through Stripe. A confirmed payment creates the order, reduces stock and sends the email.

The dashboard checks for new orders every five seconds and plays a sound, and shows 30 days of sales, order status and low stock.

React, Express and MongoDB, deployed on Hostinger and Render.`,
    technologies: [
      "React 18",
      "Chakra UI",
      "Tailwind CSS",
      "Express",
      "MongoDB",
      "Mongoose",
      "Stripe",
      "SendGrid",
      "JWT",
      "Chart.js",
      "Bootstrap",
      "Multer",
    ],
    features: [
      "Dual cart system: localStorage for guests, server-sync for logged-in users",
      "Stripe checkout sessions with webhook-driven order confirmation",
      "Admin dashboard with Chart.js 30-day sales analytics",
      "Real-time order polling with audio notifications",
      "Order printing with formatted HTML templates",
      "SendGrid branded transactional emails",
      "Product image upload organised by serial number",
      "Low-stock alerts and inventory tracking across 200+ products",
    ],
    image: "/images/projects/uwear/thumbnail.png",
    images: [
      { src: "/images/projects/uwear/hero.png", alt: "UWEAR UK, e-commerce ecosystem overview" },
      { src: "/images/projects/uwear/architecture.png", alt: "Architecture: storefront, backend API, and admin dashboard" },
    ],
    github: "https://github.com/harsh01369/uwear-platform-showcase",
    featured: false,
  },
  {
    slug: "geobot",
    title: "GeoThreadBot",
    tagline: "7-stage AI pipeline that fetches, analyses, and publishes geopolitics news",
    description:
      "A Python pipeline that fetches news from 3 concurrent sources (Twitter, YouTube, RSS), detects 12+ languages, scores relevance with SpaCy and VADER, summarises with BART transformers, cross-verifies facts against credible sources, queues for human moderation, and publishes approved stories to Twitter/X.",
    longDescription: `A Python pipeline that turns geopolitics news into checked posts. It began as one file of 953 lines and is now 25 modules with 19 tests.

It collects from Twitter, YouTube and RSS at the same time, detects the language and translates, filters with SpaCy and VADER, and summarises with a BART model.

A story has to be supported by trusted outlets before it moves on, and then a person approves it. Publishing news with no human check was a risk I did not want to take.`,
    technologies: [
      "Python",
      "Flask",
      "TensorFlow",
      "Hugging Face BART",
      "SpaCy",
      "VADER",
      "Twitter API v2",
      "YouTube Data API",
      "SQLite",
      "NLTK",
      "deep-translator",
      "feedparser",
    ],
    features: [
      "7-stage automated pipeline with concurrent data fetching",
      "3 data sources running in parallel: Twitter, YouTube, RSS",
      "12+ language detection with automatic translation",
      "SpaCy + VADER NLP filtering with relevance scoring",
      "BART transformer summarisation with lazy loading",
      "Cross-source fact verification with confidence scoring",
      "Human moderation queue via Flask API",
      "Refactored from 953-line monolith to 25 modules across 8 packages",
      "19 unit tests with API mocking via pytest",
    ],
    image: "/images/projects/geobot/thumbnail.png",
    images: [
      { src: "/images/projects/geobot/hero.png", alt: "GeoThreadBot, AI news pipeline overview" },
      { src: "/images/projects/geobot/architecture.png", alt: "7-stage pipeline: fetch → NLP → summarise → verify → publish" },
    ],
    github: "https://github.com/harsh01369/AI-powered-Geo-politics-news-bot",
    featured: false,
  },
  {
    slug: "helec",
    title: "HELEC",
    tagline:
      "Real-time AI customer support chat powered by Groq LLM",
    description:
      "A customer support chat built as a pnpm monorepo. SvelteKit 2 frontend with a floating chat widget, Fastify 5 backend with Socket.IO for live messaging, and a Groq-hosted LLM generating contextual responses with a 10-message conversation window stored in PostgreSQL via Prisma.",
    longDescription: `A support chat for online shops: a widget in the corner that answers questions as they are asked.

The widget is SvelteKit and the server is Fastify with Socket.IO. Each reply is generated by a model on Groq using the last ten messages, which are stored in Postgres. Input is validated with Zod.

I chose SvelteKit here because its stores made the live connection simpler to manage than React effects. I still use React on other projects.`,
    technologies: [
      "SvelteKit 2",
      "Svelte 5",
      "Fastify 5",
      "Socket.IO",
      "Groq LLM",
      "PostgreSQL",
      "Prisma 6",
      "TypeScript",
      "Tailwind CSS",
      "DaisyUI",
      "Zod",
      "Docker Compose",
      "pnpm Monorepo",
    ],
    features: [
      "Floating chat widget with typing indicators and auto-scroll",
      "Groq-hosted LLM with 10-message context window",
      "Live two-way messaging over Socket.IO",
      "pnpm monorepo with shared TypeScript types",
      "Fastify 5 backend",
      "PostgreSQL conversation persistence with cascade deletes",
      "Zod input validation on all endpoints",
      "Docker Compose for local PostgreSQL",
      "300+ line system prompt for domain-specific responses",
    ],
    image: "/images/projects/helec/thumbnail.png",
    images: [
      { src: "/images/projects/helec/hero.png", alt: "HELEC, AI customer support chat overview" },
      { src: "/images/projects/helec/architecture.png", alt: "Real-time architecture: SvelteKit ↔ Socket.IO ↔ Fastify ↔ Groq" },
    ],
    github: "https://github.com/harsh01369/helec",
    featured: false,
  },
  {
    slug: "cybership",
    title: "CyberShip Carrier Service",
    tagline: "Carrier-agnostic shipping rate aggregator with Adapter pattern",
    description:
      "A TypeScript library that normalises shipping carrier APIs behind a single interface using the Adapter pattern. UPS OAuth 2.0 integration with token caching, Zod schema validation for type-safe requests, fault-tolerant parallel queries via Promise.allSettled, and 34 Vitest tests with nock HTTP mocking (98.5% statement coverage).",
    longDescription: `A TypeScript library that asks several shipping carriers for rates through one interface.

Each carrier has its own adapter. The UPS one handles sign-in, caches the token and refreshes it shortly before it expires, and converts units both ways.

Carriers are queried in parallel, so one failing does not block the others. Inputs are validated before any request goes out, and the tests cover token refresh and error paths with mocked responses.`,
    technologies: [
      "TypeScript",
      "Zod 4",
      "Vitest",
      "nock",
      "UPS OAuth 2.0",
      "Node.js Fetch",
    ],
    features: [
      "Adapter pattern with pluggable CarrierRegistry",
      "UPS OAuth 2.0 with smart token caching (60s expiry buffer)",
      "Zod schema validation for all inputs",
      "Fault-tolerant parallel queries via Promise.allSettled",
      "Unit conversion between imperial and metric systems",
      "Custom HttpClient with timeout, error recovery, and form encoding",
      "Typed CarrierError with codes: AUTH_FAILED, RATE_LIMIT, TIMEOUT",
      "34 tests with Vitest and nock HTTP mocking (98.5% statement coverage)",
    ],
    image: "/images/projects/cybership/thumbnail.png",
    images: [
      { src: "/images/projects/cybership/hero.png", alt: "CyberShip, shipping rate aggregator overview" },
      { src: "/images/projects/cybership/architecture.png", alt: "Adapter pattern: ShippingService → CarrierRegistry → Carrier adapters" },
    ],
    github: "https://github.com/harsh01369/cybership-carrier-service",
    featured: false,
  },
  {
    slug: "portfolio",
    title: "Portfolio Website",
    tagline: "This website, built with Next.js and Three.js",
    description:
      "A pre-rendered Next.js site with a scroll-driven particle field and films made in code. The text is in the HTML, so search engines and AI assistants can read it.",
    longDescription: `This website.

It is built with Next.js and pre-rendered, so the text is in the HTML before any script runs. The home page adds a particle field in Three.js that changes shape as you scroll, and a wall of films made in code, grouped by kind. Every other page shares the same dark design.

I check it the way a crawler sees it as well as the way a person does. An earlier version sent 60 pages out blank, and I wrote that up on the blog.`,
    technologies: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS 4",
      "MDX",
      "Framer Motion",
      "next/font",
    ],
    features: [
      "Every page pre-rendered, readable without JavaScript",
      "Particle field in Three.js that follows the scroll",
      "Playable films made in code, grouped by kind",
      "Structured data, sitemap and llms.txt",
    ],
    image: "/images/projects/portfolio/thumbnail.png",
    images: [
      { src: "/images/projects/portfolio/hero.png", alt: "Portfolio Website" },
    ],
    live: "https://harshkhetia.dev",
    featured: false,
  },
];
