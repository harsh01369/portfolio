"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ProofOfWorkPreviewConfig } from "@/data/proof-of-work-previews";
import ProofOfWorkVideo from "../proof-of-work-video";
import RedrockDemo from "./redrock-demo";

const SYS = 'system-ui, -apple-system, "Segoe UI", sans-serif';

const ROCK = "#FFFFFF";
const EMBER = "#A3A3A3";
const SAND = "#FFFFFF";
const INK = "#000000";

// Rock strata: the band that separates sections. Red Rock, so layers of canyon.
function Strata({ from }: { from: string; to: string }) {
  return <div aria-hidden="true" style={{ background: from }}><div className="mx-auto h-px max-w-[1100px] bg-white/15" /></div>;
}

const STEPS: { title: string; body: string; where: string }[] = [
  { title: "Check who is talking", body: "Verify the WhatsApp webhook signature, drop duplicate deliveries, match the number to one known user and one business.", where: "Replay the last webhook" },
  { title: "Label what it reads", body: "The owner's words are instructions. Emails, web pages and forwarded text are data. Data is never allowed to ask for anything.", where: "Email with a hidden instruction" },
  { title: "Route the intent", body: "Pick an intent and a confidence. Under the line, it asks a question instead of acting.", where: "Just say 'send'" },
  { title: "Check the rights", body: "The model sees a short list of tools for this user. There is no send tool in it.", where: "Same attack, other wording" },
  { title: "Act inside the walls", body: "Arguments are checked against a schema. Every query carries the business id. Sums are done by code, not by the model.", where: "Another business's customer" },
  { title: "Hold anything outbound", body: "A draft waits for a tap. The tap only counts for that exact text, once.", where: "Voice note: make an offer" },
  { title: "Count the cost", body: "Every step has a price. Each user has a daily limit. At the limit the model stops and the human taps still work.", where: "Heavy web research" },
  { title: "Write it down", body: "Who asked, what ran, who approved, what was refused. Refusals are logged too.", where: "Audit log tab" },
];

const MAP: { asked: string; plan: string[]; proof: string }[] = [
  {
    asked: "intent routing, tool use, long-term memory",
    plan: [
      "The router returns an intent and a confidence. Below 0.75 it asks a question.",
      "Each user gets a short, typed list of tools. Every argument is checked against a schema before anything runs.",
      "Memory is a table of facts. Each fact keeps its source and date, the owner can ask what is stored, and can have it deleted.",
    ],
    proof: "What do you know about Weber? Then: Forget Weber.",
  },
  {
    asked: "monitoring, error tracking, backups, recovery, and cost control per user",
    plan: [
      "One correlation id follows a message through every log line. Errors go to a tracker that alerts a phone.",
      "PostgreSQL backups every night, copied to a second place, and a restore drill every month. A backup nobody has restored is a guess.",
      "Every model call and tool has a price in units. Per user per day: a warning at 80 percent, a hard stop at the limit.",
    ],
    proof: "Heavy web research, twice. Watch the meter.",
  },
  {
    asked: "Test every change against real conversations and fix root causes, not symptoms",
    plan: [
      "Real conversations, names removed and with permission, become replay tests.",
      "Every change, human or AI written, must pass the replay set before it ships. A failing replay gets a root cause, not a patch.",
    ],
    proof: "Replay checks tab: twelve checks run live against this page's code.",
  },
  {
    asked: "per-user credentials and strict data isolation",
    plan: [
      "tenant_id on every table, and a PostgreSQL row level security policy so the database itself refuses a cross-business read, even if the app has a bug.",
      "WhatsApp, Google and IMAP tokens are stored encrypted with a key that lives outside the database, loaded by user id, and never placed in a prompt.",
    ],
    proof: "Show invoices for Hartmann Dental Lab (another business's customer).",
  },
  {
    asked: "Review and steer AI-generated code - decide what ships and what does not",
    plan: [
      "AI-written changes are reviewed like a new hire's: small, with tests first, against a checklist (permissions, SQL, secrets, prompts).",
      "I decide what ships. The replay set decides when I am wrong.",
    ],
    proof: "Replay checks tab.",
  },
  {
    asked: "protection against prompt injection, encrypted credential storage, no data leaks between users",
    plan: [
      "Text from third parties cannot reach the router and cannot call a tool. That holds even when the attack uses wording nobody has seen.",
      "The model's tool list has no send tool. Only a person's tap reaches it, and only for the exact text they saw.",
      "A tripwire logs known attack wording so you can see attempts. It is a smoke alarm, not the wall.",
    ],
    proof: "Two attacks: the obvious one, and one the tripwire does not recognise.",
  },
];

const WEEKS: { week: string; title: string; body: string }[] = [
  { week: "Week 1", title: "Read before touching", body: "Read the live system: logs, backups (do a real restore), where credentials sit, who can read whose data. Try a handful of attacks against the current build. Write down what I find." },
  { week: "Week 2", title: "Make failures visible", body: "Error tracking and alerts, a cost counter per user with a hard cap, and the first replay tests from real conversations." },
  { week: "Week 3", title: "Put the gates in", body: "Approval for anything outbound, tied to the exact text. Untrusted text kept away from the router. Row level security on every table." },
  { week: "Week 4", title: "Make it boring", body: "A written runbook, a monthly restore drill, a release checklist, and a short weekly note to Benjamin on what broke, what it cost and what I changed." },
];

export default function RedrockPage({ preview }: { preview: ProofOfWorkPreviewConfig }) {
  const fade = {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.6, ease: [0.32, 0.72, 0, 1] as [number, number, number, number] },
  };

  return (
    <div className="relative z-10" style={{ fontFamily: SYS }}>
      {/* 1. trailer */}
      <section className="px-4 pb-16 pt-14 sm:px-6" style={{ background: INK, color: SAND }}>
        <div className="mx-auto max-w-[1100px]">
          <p className="mb-4 text-sm" style={{ color: EMBER }}>
            For Redrock Dynamics, for the AI Agent Developer &amp; Operator role
          </p>
          <h1 className="max-w-3xl text-[clamp(2.2rem,5.4vw,4.2rem)] font-bold leading-[1.02] tracking-tight">
            How I would keep IMPULS safe to leave running.
          </h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed" style={{ color: SAND + "b3" }}>
            A one minute film of the plan, then the plan itself in your own words from the posting, then a working demo of the safety layer that you can try to break.
          </p>
          <div className="mt-9 flex justify-center">
            {preview.videoUrl ? <ProofOfWorkVideo src={preview.videoUrl} accentColor={ROCK} large /> : null}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#plan" className="rounded-none px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110" style={{ background: "#fff", color: "#000" }}>
              Read the plan
            </a>
            <a href="#demo" className="rounded-none border px-5 py-2.5 text-sm font-semibold transition hover:bg-white/10" style={{ borderColor: SAND + "44" }}>
              Try to break the demo
            </a>
          </div>
        </div>
      </section>

      <Strata from={INK} to={ROCK} />

      {/* 2. how a message becomes an action */}
      <section id="plan" className="px-4 py-20 sm:px-6" style={{ background: SAND, color: "#000000" }}>
        <div className="mx-auto max-w-[1100px]">
          <motion.h2 {...fade} className="max-w-2xl text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-tight">
            How one WhatsApp message becomes an action
          </motion.h2>
          <motion.p {...fade} className="mt-4 max-w-2xl text-[16px] leading-relaxed text-black/70">
            The model is one step of eight. The other seven are ordinary code, and they are what make it safe to leave running. Each step has a button in the demo below that shows it.
          </motion.p>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((s, i) => (
              <motion.li
                key={s.title}
                {...fade}
                transition={{ ...fade.transition, delay: (i % 4) * 0.06 }}
                className="rounded-sm bg-black/[0.04] p-5 ring-1 ring-black/5"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-none text-sm font-bold text-white" style={{ background: "#000" }}>
                  {i + 1}
                </div>
                <h3 className="text-[17px] font-semibold leading-snug">{s.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-black/70">{s.body}</p>
                <p className="mt-3 text-[12px] font-medium" style={{ color: "#000" }}>
                  In the demo: {s.where}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <Strata from={SAND} to="#000000" />

      {/* 3. their list mapped to the plan */}
      <section className="px-4 py-20 sm:px-6" style={{ background: "#0A0A0A", color: SAND }}>
        <div className="mx-auto max-w-[1100px]">
          <motion.h2 {...fade} className="max-w-2xl text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-tight">
            Your list from the posting, and what I would build for each line
          </motion.h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-relaxed" style={{ color: SAND + "99" }}>
            The left column is quoted from the role. The right column is the plan. The last line of each row says where to see the idea working in the demo.
          </p>
          <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {MAP.map((r) => (
              <motion.div key={r.asked} {...fade} className="grid gap-6 py-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
                <div>
                  <div className="text-[12px]" style={{ color: EMBER }}>
                    You wrote
                  </div>
                  <p className="mt-1 text-[19px] font-semibold leading-snug">“{r.asked}”</p>
                </div>
                <div>
                  <ul className="space-y-2.5 text-[15px] leading-relaxed" style={{ color: SAND + "d9" }}>
                    {r.plan.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-none" style={{ background: ROCK }} aria-hidden="true" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-[13px] font-medium" style={{ color: EMBER }}>
                    See it: {r.proof}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Strata from="#0A0A0A" to={ROCK} />

      {/* 4. what is already built, and what is not */}
      <section className="px-4 py-20 sm:px-6" style={{ background: SAND, color: "#000000" }}>
        <div className="mx-auto grid max-w-[1100px] gap-12 lg:grid-cols-2">
          <div>
            <motion.h2 {...fade} className="text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.08] tracking-tight">
              What I have already built that is close
            </motion.h2>
            <ul className="mt-6 space-y-4">
              <li className="rounded-sm bg-black/[0.04] p-5 ring-1 ring-black/5">
                <h3 className="text-[16px] font-semibold">HELEC, real-time AI support chat</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-black/70">
                  SvelteKit and Fastify with Socket.IO, a Groq model, PostgreSQL through Prisma, Zod validation on every endpoint, a ten message context window.{" "}
                  <Link href="/projects/helec" className="underline decoration-black/40 underline-offset-2">
                    Read more
                  </Link>
                </p>
              </li>
              <li className="rounded-sm bg-black/[0.04] p-5 ring-1 ring-black/5">
                <h3 className="text-[16px] font-semibold">ContentForge DM engine</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-black/70">
                  Answers Instagram direct messages through Meta webhooks, with a Groq model behind a conversation state machine and guardrails.{" "}
                  <Link href="/projects/contentforge" className="underline decoration-black/40 underline-offset-2">
                    Read more
                  </Link>
                </p>
              </li>
              <li className="rounded-sm bg-black/[0.04] p-5 ring-1 ring-black/5">
                <h3 className="text-[16px] font-semibold">Send safety in my own outreach tool</h3>
                <p className="mt-1 text-[14px] leading-relaxed text-black/70">
                  Every address is checked with an SMTP probe before a send, a suppression list is read first, and a message id check refuses to send the same email twice. The same ideas as the approval gate in the demo.
                </p>
              </li>
            </ul>
          </div>
          <div>
            <motion.h2 {...fade} className="text-[clamp(1.6rem,3vw,2.3rem)] font-bold leading-[1.08] tracking-tight">
              What I have not done yet
            </motion.h2>
            <p className="mt-3 text-[15px] text-black/65">You asked for an owner, so you should know the gaps before the first call.</p>
            <ul className="mt-6 space-y-4 text-[15px] leading-relaxed">
              {[
                "I have not run the Anthropic API in production. I have used Groq and OpenAI models behind real endpoints, so tool use and prompt design are familiar, and I would test the first Claude calls against your replay set before trusting them.",
                "I have not integrated the WhatsApp Cloud API. I would begin with its test number and the signature check from step one.",
                "I do not have an on-call history to point to. I would set up alerts and a written runbook in week one, so that being reachable is a process and not a hero.",
              ].map((t) => (
                <li key={t} className="flex gap-3 rounded-sm bg-black/[0.03] p-4 ring-1 ring-black/5">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-none bg-[#000000]" aria-hidden="true" />
                  <span className="text-black/80">{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <Strata from={SAND} to="#000000" />

      {/* 5. first month */}
      <section className="px-4 py-20 sm:px-6" style={{ background: "#0A0A0A", color: SAND }}>
        <div className="mx-auto max-w-[1100px]">
          <motion.h2 {...fade} className="max-w-2xl text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-tight">
            The first month
          </motion.h2>
          <p className="mt-3 max-w-xl text-[15px]" style={{ color: SAND + "99" }}>
            It depends on what the first live version already has. This is the order I would work in.
          </p>
          <ol className="mt-10 grid gap-4 md:grid-cols-4">
            {WEEKS.map((w, i) => (
              <motion.li key={w.week} {...fade} transition={{ ...fade.transition, delay: i * 0.07 }} className="rounded-sm p-5 ring-1 ring-white/10" style={{ background: "#000000" }}>
                <div className="text-[13px] font-semibold" style={{ color: i % 2 === 0 ? EMBER : "#7FB2FF" }}>
                  {w.week}
                </div>
                <h3 className="mt-1 text-[18px] font-semibold">{w.title}</h3>
                <p className="mt-2 text-[14px] leading-relaxed" style={{ color: SAND + "b3" }}>
                  {w.body}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <Strata from="#0A0A0A" to={ROCK} />

      {/* 6. the demo */}
      <section id="demo" className="px-4 py-20 sm:px-6" style={{ background: INK, color: SAND }}>
        <div className="mx-auto max-w-[1180px]">
          <motion.h2 {...fade} className="max-w-3xl text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.05] tracking-tight">
            Try to break it
          </motion.h2>
          <p className="mt-3 max-w-2xl text-[16px] leading-relaxed" style={{ color: SAND + "99" }}>
            A business owner's WhatsApp on the left. On the right, everything the assistant did to produce each reply. Start with the voice note, then try the attacks.
          </p>
          <div className="mt-8">
            <RedrockDemo />
          </div>
        </div>
      </section>

      <Strata from={INK} to={ROCK} />

      {/* 7. close */}
      <section className="px-4 py-16 sm:px-6" style={{ background: SAND, color: "#000000" }}>
        <div className="mx-auto max-w-[1100px]">
          <h2 className="max-w-2xl text-[clamp(1.5rem,2.8vw,2.1rem)] font-bold leading-tight tracking-tight">
            I would like to run this against your real conversations.
          </h2>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-black/70">
            If you tell me the three questions you least trust the assistant with, I will turn them into replay tests first and show you the result.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <Link href="/contact" className="rounded-none px-5 py-2.5 text-sm font-semibold transition hover:opacity-80" style={{ background: "#000", color: "#fff" }}>
              Get in touch
            </Link>
            {preview.jobPostingUrl ? (
              <a href={preview.jobPostingUrl} target="_blank" rel="noopener noreferrer" className="text-sm underline decoration-black/40 underline-offset-4">
                The posting
              </a>
            ) : null}
          </div>
          <p className="mt-10 border-t border-black/10 pt-6 text-xs leading-relaxed text-black/50">
            This page was built for Redrock Dynamics in response to the AI Agent Developer &amp; Operator posting and was not sent to anyone else. It is based on your public description of IMPULS and the posting, not on your code or your data. Everything in the demo is sample data.
          </p>
        </div>
      </section>
    </div>
  );
}
