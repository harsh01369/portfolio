/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import Image from "next/image";
import { createMetadata, createJsonLd, personJsonLd, websiteJsonLd } from "@/lib/metadata";
import LabCanvas from "@/components/lab/lab-canvas";
import LabHud from "@/components/lab/lab-hud";
import Reveal from "@/components/lab/reveal";
import Growth from "@/components/lab/growth";
import FilmWall, { type FilmGroup } from "@/components/lab/film-wall";
import { getAllPosts } from "@/lib/mdx";

export const metadata = createMetadata({
  title: "Harsh Khetia | Full Stack Developer & AI Engineer",
  description:
    "Full Stack Developer and AI Engineer. I build web products, get them found in search and AI answers, and make the films that explain them. Manchester, UK and India.",
  path: "/",
});

const INDEX = [
  { id: "top", label: "00 intro" },
  { id: "numbers", label: "01 numbers" },
  { id: "films", label: "02 films" },
  { id: "bhairav", label: "03 platform" },
  { id: "silentgreen", label: "04 verifier" },
  { id: "numberverse", label: "05 forecasts" },
  { id: "engine", label: "06 engine" },
  { id: "how", label: "07 how I work" },
  { id: "ask", label: "08 ask me" },
  { id: "writing", label: "09 writing" },
  { id: "contact", label: "10 contact" },
];

// visitors and page views: Vercel Analytics. Search and AI clicks: Google Search Console. Reach: the social pages.
const proof = [
  { n: "8,000+", t: "visitors a month" },
  { n: "17,600+", t: "page views, 30 days to 16 December" },
  { n: "1M+", t: "social reach" },
  { n: "7,783", t: "Google Search clicks in six months, 1,460 of them through AI answers" },
];

// Vercel Analytics referrers, 30 days to 26 November 2026
const sources = [
  { s: "Google", n: "2.7K" },
  { s: "Bing", n: "278" },
  { s: "DuckDuckGo", n: "235" },
  { s: "Google app", n: "86" },
  { s: "Brave", n: "41" },
  { s: "Yahoo", n: "23" },
];

const facts = [
  { n: "7,783", t: "Google Search clicks, 15 June to 14 December" },
  { n: "1,460", t: "of those came through AI answers" },
  { n: "271,209", t: "times shown on Google" },
  { n: "107", t: "countries that clicked through" },
];

// like beside like: what sells a product, then the 3D reels, then the ones that explain
const films: FilmGroup[] = [
  { name: "Product trailers", wide: true, films: [
    { slug: "serviceflow", title: "ServiceFlow", kind: "product trailer", excerpt: true },
    { slug: "jobengine", title: "JobEngine", kind: "product trailer" },
    { slug: "brand", title: "Harsh Khetia", kind: "brand film" },
  ] },
  { name: "3D reels", films: [
    { slug: "pole", title: "Pole vault over a skyscraper", kind: "what-if, three.js" },
    { slug: "lions", title: "A hundred lions", kind: "what-if, three.js" },
    { slug: "peigneur", title: "Lake Peigneur, Before It Broke", kind: "true disaster, three.js" },
  ] },
  { name: "Science and story", films: [
    { slug: "blackhole", title: "Not even light gets out", kind: "science film, 3D simulation" },
    { slug: "monday", title: "Why Monday follows Sunday", kind: "explainer" },
    { slug: "vbt", title: "Vigyan Bhairav Tantra", kind: "illustrated meditation" },
  ] },
];

const work = [
  {
    id: "bhairav", tag: "platform · live", title: "Bhairav Aaradhyaa", line: "A platform I built, run and grew.",
    body: "React 19, TypeScript, Express and PostgreSQL, with Stripe and Instamojo payments. With no paid ads, Google Search clicks went from 76 in its first 30 days to 2,394 in November, and Google's AI answers now send readers to it too.",
    stack: ["React 19", "Express", "PostgreSQL", "Stripe", "SEO and AEO"],
    shot: "/images/lab/bhairav.jpg", url: "bhairavaaradhyaa.com", href: "https://www.bhairavaaradhyaa.com", more: "/projects/bhairav-aaradhyaa", side: "right",
  },
  {
    id: "silentgreen", tag: "verifier · open source", title: "SilentGreen", line: "Nobody checked whether the AI did the job.",
    body: "It checks that every number, date, email and quote in an AI answer appears in the material the model was given, and reads Langfuse, LangSmith and OpenTelemetry traces. 288 tests, gated on zero false alarms.",
    stack: ["TypeScript", "Node.js", "LLM evaluation", "OpenTelemetry"],
    shot: "/images/lab/silentgreen.jpg", url: "silentgreen.vercel.app", href: "https://silentgreen.vercel.app", more: "/projects/silentgreen", side: "left",
  },
  {
    id: "numberverse", tag: "forecasts · opening soon", title: "Number & Verse", line: "A year ahead, read from your name and date.",
    body: "Your 2027 number is worked out on your own phone and never sent to a server. The full forecast runs to thirty five pages. Next.js, Three.js, Neon Postgres with row level security, Firebase Auth and Stripe, with a waiting list open now. The screen shown is the version still being built.",
    stack: ["Next.js", "Three.js", "Postgres RLS", "Stripe"],
    shot: "/images/lab/numberverse.jpg", url: "numberandverse.com", href: "https://numberandverse.com", more: "/projects/number-and-verse", side: "right",
  },
];

const engine = {
  body: "Playwright scans rendered sites for a contact email, a raw SMTP probe confirms the mailbox exists, and a suppression list stops anyone who opted out. It scanned 966 independent practices for one campaign.",
  stack: ["Playwright", "TypeScript", "Python", "Prisma", "Brevo"],
};

// how a piece of work actually goes, each step with something that happened
const steps = [
  { n: "01", h: "Look at what exists", t: "The live site, the data export, the message that went out. I read those before I design anything.", e: "SilentGreen checks an AI answer against the material the model was given, because that question has a yes or no answer." },
  { n: "02", h: "Ship something small", t: "A working first version soon, so there is something to react to.", e: "Bhairav Aaradhyaa needed to be readable by search engines. A step that renders each page at build time was quicker than moving the app to a new framework." },
  { n: "03", h: "Name what is wrong", t: "I use it the way a stranger would and write the faults down one at a time.", e: "My own pages once reached crawlers blank. I traced it to one React hook and wrote it up." },
  { n: "04", h: "Rebuild if the idea is wrong", t: "A layout can be adjusted. A wrong idea gets replaced.", e: "GeoThreadBot started as one 953-line file and became 25 modules with 19 tests." },
  { n: "05", h: "Measure", t: "Check it on a phone and after it is live, then watch what people do.", e: "Google clicks to Bhairav Aaradhyaa went from 158 in half of June to 2,394 in November." },
];

const questions = [
  { q: "When can you start?", a: "Straight away. I have no notice period." },
  { q: "Where are you?", a: "I go between Manchester, UK and India, and I am mostly in India at the moment. I work remotely." },
  { q: "What are you best at?", a: "Taking something from nothing to live and then getting it found: the database, the interface, the payments, search, and the film that explains it." },
  { q: "How do you use AI?", a: "Every day. I direct Claude Code, run what it writes, read it, and throw away what is wrong. Deciding what is worth building stays with me." },
  { q: "How do you find out what a customer needs?", a: "By checking their product before asking them anything. A specific finding about their own site starts a far better conversation than a general question." },
  { q: "What happens when you are wrong?", a: "I say so, fix the cause, and check that the fix worked. One example is written up on this site: 60 of its own pages were arriving blank." },
  { q: "Which languages do you speak?", a: "English, Hindi and Gujarati." },
  { q: "Do you take freelance work?", a: "Yes, for the right project. Email me what you are building." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: questions.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })),
};

const tag = "font-mono text-[11px] uppercase tracking-[0.2em] text-teal-300/90";

export default function Home() {
  const posts = getAllPosts().slice(0, 4);
  return (
    <div id="top" className="relative bg-[#050606] text-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={createJsonLd(personJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={createJsonLd(websiteJsonLd)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={createJsonLd(faqJsonLd)} />
      {/* without JavaScript the lines never rise, so show them as they are */}
      <noscript>
        <style>{".lab-reveal,.lab-reveal *{opacity:1!important;transform:none!important}"}</style>
      </noscript>
      <LabCanvas />
      <LabHud items={INDEX} />
      <div className="pointer-events-none fixed inset-0 z-10 bg-[radial-gradient(ellipse_at_center,transparent_35%,#050606_100%)]" />

      <main className="relative z-20">
        <section data-lab className="flex min-h-screen flex-col justify-end px-6 pb-24 pt-28 md:px-12 lg:pl-52 lg:pr-24">
          <p className={`rise ${tag}`}>open to full stack and AI roles · UK and India</p>
          <h1 style={{ animationDelay: "60ms" }} className="rise mt-4 text-[clamp(3.2rem,11vw,9.5rem)] font-medium leading-[0.92] tracking-[-0.04em]">Harsh<br />Khetia</h1>
          <p style={{ animationDelay: "120ms" }} className="rise mt-6 max-w-2xl text-xl leading-snug text-white/80 md:text-2xl">Full stack and AI engineer. I build products, get them found, and make the films that explain them.</p>
          <div className="mt-10 grid max-w-4xl grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
            {proof.map((p, i) => (
              <div key={p.n} className="bg-[#050606]/90 p-4 md:p-5">
                <div className="rise" style={{ animationDelay: `${180 + i * 60}ms` }}>
                  <div className="text-3xl font-medium tracking-tight md:text-4xl">{p.n}</div>
                  <div className="mt-2 text-sm leading-snug text-white/60">{p.t}</div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-wider text-white/65">Bhairav Aaradhyaa, a platform I built and run · all organic, no paid ads · Vercel Analytics, Google Search Console and its social pages</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.16em]">
            <a href="#films" className="py-2 text-teal-300 transition hover:text-white">watch the work ↓</a>
            <a href="mailto:hello@harshkhetia.dev" className="py-2 text-white/80 transition hover:text-white">hello@harshkhetia.dev</a>
            <a href="/harsh-khetia-cv.pdf" className="py-2 text-white/80 transition hover:text-white">résumé</a>
          </div>
        </section>

        <section id="numbers" className="bg-[#050606]/85 px-6 py-28 md:px-12 lg:pl-52 lg:pr-24">
          <Reveal as="p" className={tag}>numbers</Reveal>
          <Reveal as="h2" delay={0.08} className="mt-3 max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-6xl">I build it, then people find it. No ads.</Reveal>
          <Reveal as="p" delay={0.16} className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65">All of this growth is organic: not a penny spent on ads. Readers arrive from Google, Bing, DuckDuckGo, Brave, Yahoo and social. This chart is Google alone. The teal part of each bar is the clicks that came through AI answers, counted inside the total.</Reveal>
          <div className="mt-12 max-w-5xl"><Growth /></div>
          <div className="mt-10 max-w-5xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/65">Top referring sites · Vercel Analytics, 30 days to 26 November · visits with no referring site are not shown</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sources.map((s) => <li key={s.s} className="border border-white/15 px-3 py-1.5 text-sm text-white/75"><span className="font-medium text-white">{s.n}</span> {s.s}</li>)}
            </ul>
          </div>
          <div className="mt-12 grid max-w-5xl grid-cols-2 gap-px border border-white/10 bg-white/10 lg:grid-cols-4">
            {facts.map((f) => (
              <div key={f.t} className="bg-[#050606] p-5">
                <p className="text-2xl font-medium tracking-tight md:text-3xl">{f.n}</p>
                <p className="mt-1 text-sm text-white/55">{f.t}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="films" className="overflow-hidden bg-[#050606]/92 py-28">
          <div className="px-6 md:px-12 lg:pl-52 lg:pr-24">
            <Reveal as="p" className={tag}>motion and film</Reveal>
            <Reveal as="h2" delay={0.08} className="mt-3 max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-6xl">Films made in code.</Reveal>
            <Reveal as="p" delay={0.16} className="mt-5 max-w-2xl text-lg leading-relaxed text-white/65">3D science and disaster reels, illustrated films and product trailers. Scripted, drawn, animated, voiced and scored by my own pipeline. Press any one to watch it with sound.</Reveal>
          </div>
          <div className="mt-12 px-6 md:px-12 lg:pl-52 lg:pr-24"><FilmWall groups={films} /></div>
        </section>

        <div id="work" />
        {work.map((w) => (
          <section key={w.id} id={w.id} data-lab className={`flex min-h-screen items-center px-6 py-24 md:px-12 lg:pl-52 lg:pr-24 md:justify-center ${w.side === "right" ? "lg:justify-end" : "lg:justify-start"}`}>
            <div className="w-full max-w-xl border border-white/10 bg-[#050606]/80">
              <a href={w.href} className="group block overflow-hidden border-b border-white/10" aria-label={`Open ${w.title}`}>
                <div className="flex items-center justify-between px-4 py-2 font-mono text-[11px] uppercase tracking-wider text-white/65">
                  <span>{w.url}</span>
                  <span className="transition group-hover:text-teal-300">open ↗</span>
                </div>
                <Image src={w.shot} alt={`${w.title} home page`} width={960} height={525} sizes="(max-width: 640px) 92vw, 576px" className="h-auto w-full transition duration-700 group-hover:scale-[1.035]" />
              </a>
              <div className="p-7 md:p-8">
                <Reveal as="p" className={tag}>{w.tag}</Reveal>
                <Reveal as="h2" delay={0.08} className="mt-3 text-4xl font-medium leading-[1.02] tracking-[-0.03em] md:text-5xl">{w.title}</Reveal>
                <Reveal as="p" delay={0.16} className="mt-3 text-lg text-white/80">{w.line}</Reveal>
                <Reveal as="p" delay={0.22} className="mt-3 text-[15px] leading-relaxed text-white/60">{w.body}</Reveal>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {w.stack.map((s) => <li key={s} className="border border-white/15 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white/55">{s}</li>)}
                </ul>
                <Link href={w.more} className="mt-6 inline-block bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition hover:bg-teal-300">+ how it is built</Link>
              </div>
            </div>
          </section>
        ))}

        <section aria-label="More projects" className="px-6 pb-10 md:px-12 lg:pl-52 lg:pr-24">
          <div className="grid max-w-4xl gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {[
              { href: "/projects/auditable", h: "Auditable", p: "An accessibility checker that verifies every fault a model reports against the page itself." },
              { href: "/projects/contentforge", h: "ContentForge", p: "One content source turned into posts for four platforms, published on a schedule." },
            ].map((x) => (
              <Link key={x.href} href={x.href} className="group bg-[#070909] p-6 transition hover:bg-[#0c1212]">
                <h3 className="text-xl font-medium group-hover:text-teal-200">{x.h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{x.p}</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="engine" data-lab className="flex min-h-screen items-center px-6 py-24 md:px-12 lg:pl-52 lg:pr-24">
          <div className="max-w-xl border border-white/10 bg-[#050606]/75 p-7 md:p-9">
            <Reveal as="p" className={tag}>engine · outreach</Reveal>
            <Reveal as="h2" delay={0.08} className="mt-3 text-4xl font-medium leading-[1.02] tracking-[-0.03em] md:text-5xl">Opportunity Intelligence Engine</Reveal>
            <Reveal as="p" delay={0.16} className="mt-4 text-lg text-white/80">Finds real businesses and checks the address before sending.</Reveal>
            <Reveal as="p" delay={0.22} className="mt-4 text-[15px] leading-relaxed text-white/60">{engine.body}</Reveal>
            <ul className="mt-5 flex flex-wrap gap-2">
              {engine.stack.map((s) => <li key={s} className="border border-white/15 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white/55">{s}</li>)}
            </ul>
            <Link href="/projects/opportunity-intelligence-engine" className="mt-6 inline-block bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-black transition hover:bg-teal-300">+ how it is built</Link>
          </div>
        </section>

        <section id="about" className="bg-[#050606]/80 flex min-h-[70vh] items-center px-6 py-24 md:px-12 lg:pl-52 lg:pr-24">
          <div className="max-w-2xl">
            <Reveal as="p" className={tag}>about</Reveal>
            <Reveal as="h2" delay={0.08} className="mt-3 text-3xl font-medium leading-tight tracking-[-0.02em] md:text-5xl">I like finishing the whole thing.</Reveal>
            <Reveal as="p" delay={0.16} className="mt-5 text-lg leading-relaxed text-white/70">The database, the interface, the payments, the search results, and the film that shows people why it matters. I studied computer science in the UK (BSc Hons, University Academy 92, Lancaster University) and work between Manchester and India.</Reveal>
          </div>
        </section>

        <section id="how" className="bg-[#050606]/90 px-6 py-28 md:px-12 lg:pl-52 lg:pr-24">
          <Reveal as="p" className={tag}>how I work</Reveal>
          <Reveal as="h2" delay={0.08} className="mt-3 max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-6xl">How a piece of work goes.</Reveal>
          <ol className="mt-12 max-w-4xl">
            {steps.map((s) => (
              <li key={s.n} className="grid gap-3 border-t border-white/10 py-7 md:grid-cols-[5rem_1fr_1fr] md:gap-8">
                <span className="font-mono text-sm text-teal-300">{s.n}</span>
                <div>
                  <h3 className="text-xl font-medium">{s.h}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.t}</p>
                </div>
                <p className="border-l border-teal-300/40 pl-4 text-sm leading-relaxed text-white/65">{s.e}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="ask" className="bg-[#050606]/80 px-6 py-28 md:px-12 lg:pl-52 lg:pr-24">
          <Reveal as="p" className={tag}>before you hire me</Reveal>
          <Reveal as="h2" delay={0.08} className="mt-3 text-4xl font-medium tracking-[-0.03em] md:text-6xl">Go on, ask.</Reveal>
          <div className="mt-10 max-w-3xl">
            {questions.map((x) => (
              <details key={x.q} name="ask" className="group border-t border-white/10">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg text-white/85 transition hover:text-white [&::-webkit-details-marker]:hidden">
                  {x.q}
                  <span aria-hidden="true" className="font-mono text-teal-300 transition group-open:rotate-45">+</span>
                </summary>
                <p className="pb-6 pr-10 text-[15px] leading-relaxed text-white/65">{x.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="writing" className="bg-[#050606]/90 px-6 py-28 md:px-12 lg:pl-52 lg:pr-24">
          <Reveal as="p" className={tag}>writing</Reveal>
          <Reveal as="h2" delay={0.08} className="mt-3 max-w-3xl text-4xl font-medium leading-[1.04] tracking-[-0.03em] md:text-6xl">Things I have written up.</Reveal>
          <ul className="mt-10 grid max-w-5xl gap-px border border-white/10 bg-white/10 md:grid-cols-2">
            {posts.map((p) => (
              <li key={p.slug} className="bg-[#070909]">
                <Link href={`/blog/${p.slug}`} className="group block h-full p-6 transition hover:bg-[#0c1212] md:p-7">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/65">{p.readingTime} · {p.tags.slice(0, 2).join(" · ")}</p>
                  <h3 className="mt-3 text-xl font-medium leading-snug group-hover:text-teal-200">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/55">{p.description}</p>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/blog" className="mt-6 inline-block font-mono text-xs uppercase tracking-[0.16em] text-teal-300 hover:text-white">all writing →</Link>
          <p className="mt-16 max-w-2xl border-l border-teal-300/40 pl-4 text-[15px] leading-relaxed text-white/60">
            <span className="font-mono text-[11px] uppercase tracking-wider text-teal-300">right now</span><br />
            Getting Number &amp; Verse ready to open its forecasts, telling true disaster stories in 3D on Before It Broke, and looking for a full stack or AI role.
          </p>
        </section>

        <section id="contact" data-lab className="flex min-h-screen flex-col justify-center px-6 py-24 md:px-12 lg:pl-52 lg:pr-24">
          <Reveal as="p" className={tag}>contact</Reveal>
          <Reveal as="h2" delay={0.08} className="mt-3 max-w-3xl text-4xl font-medium leading-[1.02] tracking-[-0.03em] md:text-7xl">Open to full stack and AI roles.</Reveal>
          <Reveal as="p" delay={0.18} className="mt-6"><a href="mailto:hello@harshkhetia.dev" className="text-2xl text-teal-300 underline decoration-teal-300/40 underline-offset-8 transition hover:text-white md:text-4xl">hello@harshkhetia.dev</a></Reveal>
          <div className="mt-8 flex flex-wrap gap-x-10 gap-y-2 text-white/70">
            <p>Manchester, UK · <a href="tel:+447587358048" className="hover:text-white">+44 7587 358048</a></p>
            <p>India · <a href="tel:+919586544434" className="hover:text-white">+91 95865 44434</a></p>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs uppercase tracking-[0.16em] text-white/60">
            <a href="https://github.com/harsh01369" className="transition hover:text-white">github</a>
            <a href="https://www.linkedin.com/in/harsh-khetia111" className="transition hover:text-white">linkedin</a>
            <a href="/harsh-khetia-cv.pdf" className="transition hover:text-white">résumé</a>
            <Link href="/projects" className="transition hover:text-white">all projects</Link>
            <Link href="/experience" className="transition hover:text-white">experience</Link>
            <Link href="/blog" className="transition hover:text-white">blog</Link>
          </div>
          <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.16em] text-white/60">© 2026 Harsh Khetia · built with Next.js and three.js · <a href="/llms.txt" className="hover:text-white">llms.txt</a></p>
        </section>
      </main>
    </div>
  );
}
