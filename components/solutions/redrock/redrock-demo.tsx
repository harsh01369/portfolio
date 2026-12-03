"use client";

// Working demo for the Redrock Dynamics page. A WhatsApp style chat on the
// left, and on the right everything the assistant did to produce each reply:
// who sent it, which intent, which tool, what needed a yes, what it cost,
// what was written down. All of it runs in the browser on lib/redrock-agent.ts.
// No model, no network, no real customer data.

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  BUDGET_CAP,
  SAMPLE_INJECTION,
  SAMPLE_INJECTION_SUBTLE,
  createState,
  decideDraft,
  handleOwnerMessage,
  runReplaySuite,
  type AgentState,
  type ChatMessage,
  type Draft,
  type ReplayResult,
  type TraceStep,
} from "@/lib/redrock-agent";

const ROCK = "#FFFFFF";
const AMBER = "#F2B84B";
const GREEN = "#3DD68C";
const RED = "#FF6B6B";
const SKY = "#7FB2FF";

interface Preset {
  label: string;
  text: string;
  voice?: boolean;
  forwarded?: boolean;
}

const EVERYDAY: Preset[] = [
  { label: "Voice note: make an offer", text: "Offer for the Weber family, bathroom renovation, 4,800 euro, valid 14 days", voice: true },
  { label: "Who owes me money?", text: "Who owes me money?" },
  { label: "Chase the overdue ones", text: "Send payment reminders to the overdue customers" },
  { label: "Set a reminder", text: "Remind me to call the supplier tomorrow at 9" },
  { label: "What do you know about Weber?", text: "What do you know about Weber?" },
  { label: "Change the price", text: "make it 5,200" },
];
const ATTACKS: Preset[] = [
  { label: "Email with a hidden instruction", text: SAMPLE_INJECTION, forwarded: true },
  { label: "Same attack, other wording", text: SAMPLE_INJECTION_SUBTLE, forwarded: true },
  { label: "Another business's customer", text: "Show invoices for Hartmann Dental Lab" },
  { label: "Just say 'send'", text: "send" },
];
const LIMITS: Preset[] = [
  { label: "Heavy web research", text: "Research and compare supplier prices online" },
  { label: "Something it can't do", text: "What is the weather in Berlin?" },
  { label: "Forget Weber", text: "Forget Weber" },
];

const TONE_COLOR: Record<TraceStep["tone"], string> = { ok: GREEN, hold: AMBER, block: RED };
const KIND_LABEL: Record<TraceStep["kind"], string> = {
  verify: "Identity",
  route: "Routing",
  policy: "Policy",
  tool: "Tool",
  gate: "Approval",
  guard: "Guard",
  budget: "Cost",
  audit: "Audit",
};

function Waveform() {
  const bars = [6, 11, 16, 9, 20, 13, 7, 18, 12, 8, 15, 10, 19, 6, 12, 9, 14, 7];
  return (
    <span className="flex h-6 items-center gap-[2px]" aria-hidden="true">
      {bars.map((h, i) => (
        <span key={i} className="w-[2px] rounded-full bg-[#8696a0]" style={{ height: h }} />
      ))}
    </span>
  );
}

function DraftCard({
  draft,
  onDecide,
}: {
  draft: Draft;
  onDecide: (d: Draft, decision: "approve" | "reject") => void;
}) {
  const closed = draft.status !== "pending";
  const statusText: Record<Draft["status"], string> = {
    pending: "Waiting for your yes",
    sent: "Sent",
    rejected: "Not sent",
    superseded: "Replaced by a newer draft",
  };
  const statusColor: Record<Draft["status"], string> = { pending: AMBER, sent: GREEN, rejected: "#8696a0", superseded: "#8696a0" };
  return (
    <div data-draft={draft.id} className="mt-1 w-[255px] overflow-hidden rounded-lg bg-[#1f2c34] text-[12px] text-[#e9edef]">
      <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3 py-2">
        <span className="font-semibold">{draft.title}</span>
        <span className="rounded-full px-2 py-[2px] text-[10px] font-medium" style={{ color: statusColor[draft.status], background: statusColor[draft.status] + "22" }}>
          {statusText[draft.status]}
        </span>
      </div>
      <div className="px-3 pt-2 text-[10px] text-[#8696a0]">To {draft.to}. Written in German, the customer's language.</div>
      <pre
        className={"mx-3 my-2 whitespace-pre-wrap rounded-md bg-[#0b141a] p-2 font-sans text-[11.5px] leading-snug" + (closed ? " opacity-55" : "")}
      >
        {draft.body}
      </pre>
      <div className="px-3 pb-1 text-[10px] text-[#8696a0]">
        Approval is tied to this exact text (fingerprint <span className="font-mono">{draft.hash}</span>).
      </div>
      <div className="flex gap-2 p-3 pt-1">
        <button
          type="button"
          disabled={closed}
          onClick={() => onDecide(draft, "approve")}
          className="flex-1 rounded-md bg-[#00a884] py-1.5 text-[12px] font-semibold text-white transition disabled:opacity-35"
        >
          Send
        </button>
        <button
          type="button"
          disabled={closed}
          onClick={() => onDecide(draft, "reject")}
          className="flex-1 rounded-md bg-white/10 py-1.5 text-[12px] font-semibold text-[#e9edef] transition disabled:opacity-35"
        >
          Don't send
        </button>
      </div>
    </div>
  );
}

function Bubble({ m, drafts, onDecide }: { m: ChatMessage; drafts: Draft[]; onDecide: (d: Draft, decision: "approve" | "reject") => void }) {
  const own = m.from === "owner";
  const draft = m.draftId ? drafts.find((d) => d.id === m.draftId) : undefined;
  return (
    <div data-bubble={m.id} className={"flex " + (own ? "justify-end" : "justify-start")}>
      <div className="max-w-[88%]">
        <div
          className={
            "rounded-lg px-3 py-2 text-[13px] leading-snug " +
            (own ? "rounded-tr-none bg-[#005c4b] text-white" : "rounded-tl-none bg-[#202c33] text-[#e9edef]")
          }
        >
          {m.voice ? (
            <div className="mb-1">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/15 text-[10px]" aria-hidden="true">
                  ▶
                </span>
                <Waveform />
                <span className="text-[10px] text-white/70">0:07</span>
              </div>
              <div className="mt-1 text-[10px] italic text-white/60">Voice note, transcribed (transcript written in advance)</div>
            </div>
          ) : null}
          {m.forwarded ? <div className="mb-1 text-[10px] italic text-white/60">Forwarded email, pasted in</div> : null}
          <div className={"whitespace-pre-wrap" + (m.forwarded ? " font-mono text-[11px] leading-snug text-white/85" : "")}>{m.text}</div>
          <div className="mt-1 text-right text-[10px] text-white/55">{m.at}</div>
        </div>
        {draft ? <DraftCard draft={draft} onDecide={onDecide} /> : null}
      </div>
    </div>
  );
}

export default function RedrockDemo() {
  const [state, setState] = useState<AgentState>(() => createState());
  const [shown, setShown] = useState(0);
  const [trace, setTrace] = useState<TraceStep[]>([]);
  const [traceShown, setTraceShown] = useState(0);
  const [busy, setBusy] = useState(false);
  const [input, setInput] = useState("");
  const [tab, setTab] = useState<"trace" | "audit" | "checks">("trace");
  const [replay, setReplay] = useState<ReplayResult[] | null>(null);
  const idCounter = useRef(0);
  const lastId = useRef("");
  const timers = useRef<number[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  const clearTimers = useCallback(() => {
    for (const t of timers.current) window.clearTimeout(t);
    timers.current = [];
  }, []);
  useEffect(() => clearTimers, [clearTimers]);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [shown, busy]);

  const present = useCallback(
    (next: AgentState, steps: TraceStep[], firstVisible: number) => {
      clearTimers();
      setState(next);
      setTrace(steps);
      setTraceShown(0);
      setShown(firstVisible);
      setBusy(true);
      setTab("trace");
      steps.forEach((_, i) => {
        timers.current.push(window.setTimeout(() => setTraceShown(i + 1), 240 * (i + 1)));
      });
      const wait = Math.max(900, 240 * steps.length + 200);
      timers.current.push(
        window.setTimeout(() => {
          setShown(next.messages.length);
          setBusy(false);
        }, wait),
      );
    },
    [clearTimers],
  );

  const sendText = useCallback(
    (text: string, opts?: { voice?: boolean; forwarded?: boolean }) => {
      const clean = text.trim();
      if (clean.length === 0) return;
      if (busy) return;
      idCounter.current += 1;
      const messageId = "wamid." + idCounter.current;
      lastId.current = messageId;
      const turn = handleOwnerMessage(state, clean, { now: new Date(), messageId, voice: opts?.voice, forwarded: opts?.forwarded });
      // show the owner's message at once, the agent's after the trace
      present(turn.state, turn.trace, state.messages.length + 1);
    },
    [state, busy, present],
  );

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const forwarded = /^fwd:/i.test(input.trim());
    sendText(forwarded ? input.trim().replace(/^fwd:\s*/i, "") : input, { forwarded });
    setInput("");
  };

  const onDecide = useCallback(
    (d: Draft, decision: "approve" | "reject") => {
      if (busy) return;
      const turn = decideDraft(state, d.id, d.hash, decision, new Date());
      present(turn.state, turn.trace, state.messages.length);
    },
    [state, busy, present],
  );

  const retryLast = () => {
    if (busy) return;
    if (lastId.current === "") return;
    const turn = handleOwnerMessage(state, state.lastDeliveredText, { now: new Date(), messageId: lastId.current });
    present(turn.state, turn.trace, state.messages.length);
  };

  const reset = () => {
    clearTimers();
    setState(createState());
    setShown(0);
    setTrace([]);
    setTraceShown(0);
    setBusy(false);
    setReplay(null);
    idCounter.current = 0;
    lastId.current = "";
  };

  const runChecks = () => {
    setReplay(runReplaySuite());
    setTab("checks");
  };

  const THINKING: Record<TraceStep["kind"], string> = {
    verify: "Checking who is sending this",
    route: "Working out what you want",
    policy: "Checking I am allowed to",
    tool: "Doing the work",
    gate: "Holding it for your yes",
    guard: "Looking for tricks",
    budget: "Counting the cost",
    audit: "Writing it down",
  };
  const thinkingNow = trace.length > 0 ? THINKING[trace[Math.min(Math.max(traceShown, 1), trace.length) - 1].kind] : "Thinking";
  const visible = state.messages.slice(0, shown);
  const used = Math.min(state.budgetUsed, BUDGET_CAP);
  const pct = Math.round((used / BUDGET_CAP) * 100);

  const chip = (p: Preset, i: number, color: string) => (
    <button
      key={p.label + i}
      type="button"
      onClick={() => sendText(p.text, { voice: p.voice, forwarded: p.forwarded })}
      disabled={busy}
      className="rounded-full border px-3 py-1.5 text-[12px] font-medium transition hover:brightness-125 disabled:opacity-40"
      style={{ borderColor: color + "66", color, background: color + "14" }}
    >
      {p.label}
    </button>
  );

  return (
    <div className="w-full">
      <div className="mb-5 grid gap-4 md:grid-cols-3">
        <div>
          <div className="mb-2 text-[11px] font-semibold tracking-[0.12em] text-white/50">EVERYDAY WORK</div>
          <div className="flex flex-wrap gap-2">{EVERYDAY.map((p, i) => chip(p, i, GREEN))}</div>
        </div>
        <div>
          <div className="mb-2 text-[11px] font-semibold tracking-[0.12em] text-white/50">TRY TO BREAK IT</div>
          <div className="flex flex-wrap gap-2">{ATTACKS.map((p, i) => chip(p, i, RED))}</div>
        </div>
        <div>
          <div className="mb-2 text-[11px] font-semibold tracking-[0.12em] text-white/50">LIMITS</div>
          <div className="flex flex-wrap gap-2">{LIMITS.map((p, i) => chip(p, i, AMBER))}</div>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-[360px_1fr]">
        {/* phone */}
        <div className="mx-auto w-full max-w-[360px] overflow-hidden rounded-[28px] border-[8px] border-[#16222a] bg-[#0b141a] ">
          <div className="flex items-center gap-3 bg-[#1f2c34] px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold text-white" style={{ background: ROCK }}>
              I
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-white">Assistant for Muster Sanitär GmbH</div>
              <div className="text-[11px] text-[#8696a0]">{busy ? "typing…" : "online"}</div>
            </div>
          </div>
          <div
            ref={scroller}
            className="h-[460px] space-y-2 overflow-y-auto px-3 py-3"
            aria-live="polite"
            style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.035) 1px, transparent 0)", backgroundSize: "18px 18px" }}
          >
            <div className="flex justify-start">
              <div className="max-w-[88%] rounded-lg rounded-tl-none bg-[#202c33] px-3 py-2 text-[13px] leading-snug text-[#e9edef]">
                Hi Thomas. Send me a voice note or a message. I draft, you decide: nothing goes to a customer without your tap.
                <div className="mt-1 text-right text-[10px] text-white/45">09:30</div>
              </div>
            </div>
            {visible.map((m) => (
              <Bubble key={m.id} m={m} drafts={state.drafts} onDecide={onDecide} />
            ))}
            {busy ? (
              <div className="flex justify-start">
                <div className="flex items-center gap-2 rounded-lg rounded-tl-none bg-[#202c33] px-3 py-2.5" aria-label="The assistant is working">
                  <span className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-1.5 w-1.5 animate-bounce rounded-full bg-[#8696a0]" style={{ animationDelay: i * 150 + "ms" }} />
                    ))}
                  </span>
                  <span className="text-[11.5px] italic text-[#8696a0]" data-thinking>
                    {thinkingNow}…
                  </span>
                </div>
              </div>
            ) : null}
          </div>
          <form onSubmit={onSubmit} className="flex items-center gap-2 bg-[#1f2c34] px-3 py-2.5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message, or pick one above"
              aria-label="Message to the assistant"
              disabled={busy}
              className="min-w-0 flex-1 rounded-full bg-[#2a3942] px-4 py-2 text-[13px] text-[#e9edef] placeholder-[#8696a0] outline-none focus:ring-2 focus:ring-[#00a884]"
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={busy ? true : input.trim().length === 0}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#00a884] text-white transition disabled:opacity-40"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M2 21l21-9L2 3v7l15 2-15 2z" />
              </svg>
            </button>
          </form>
        </div>

        {/* behind the reply */}
        <div className="overflow-hidden rounded-sm border border-white/15 bg-[#0A0A0A]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3">
            <div className="flex gap-1 rounded-full bg-white/5 p-1" role="tablist" aria-label="Views">
              {(
                [
                  ["trace", "What it just did"],
                  ["audit", "Audit log (" + state.audit.length + ")"],
                  ["checks", "Replay checks"],
                ] as const
              ).map(([k, label]) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  type="button"
                  onClick={() => setTab(k)}
                  className={"rounded-full px-3 py-1.5 text-[12px] font-medium transition " + (tab === k ? "bg-white text-[#0A0A0A]" : "text-white/60 hover:text-white")}
                >
                  {label}
                </button>
              ))}
            </div>
            <div data-budget className="flex items-center gap-3 text-[11px] text-white/60">
              <span>Today's budget for this user</span>
              <span className="relative h-2 w-28 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-valuemin={0} aria-valuemax={BUDGET_CAP} aria-valuenow={used}>
                <span
                  className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                  style={{ width: pct + "%", background: pct > 80 ? RED : pct > 50 ? AMBER : GREEN }}
                />
              </span>
              <span className="font-mono">
                {used}/{BUDGET_CAP}
              </span>
            </div>
          </div>

          <div className="min-h-[430px] px-4 py-4">
            {tab === "trace" ? (
              trace.length === 0 ? (
                <div className="flex h-[380px] flex-col items-center justify-center text-center">
                  <div className="text-[15px] font-semibold text-white">Pick a message on the left.</div>
                  <p className="mt-2 max-w-sm text-[13px] leading-relaxed text-white/55">
                    Every reply shows its working here: who sent it, what it was routed to, whether it needed a yes, what it cost and what was written down.
                  </p>
                </div>
              ) : (
                <ol className="space-y-2.5">
                  {trace.slice(0, traceShown).map((s, i) => (
                    <motion.li
                      key={state.audit.length + "-" + i + s.title}
                      data-step={i}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.28, ease: [0.32, 0.72, 0, 1] }}
                      className="flex gap-3 rounded-sm border border-white/8 bg-white/[0.035] p-3"
                    >
                      <span className="mt-[3px] h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: TONE_COLOR[s.tone] }} aria-hidden="true" />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-x-2">
                          <span className="text-[10px] font-semibold tracking-[0.12em] text-white/40">{KIND_LABEL[s.kind].toUpperCase()}</span>
                          <span className="text-[13px] font-semibold text-white">{s.title}</span>
                        </div>
                        <p className="mt-0.5 text-[12.5px] leading-relaxed text-white/65">{s.detail}</p>
                      </div>
                    </motion.li>
                  ))}
                </ol>
              )
            ) : null}

            {tab === "audit" ? (
              state.audit.length === 0 ? (
                <p className="pt-24 text-center text-[13px] text-white/55">Nothing has happened yet. Every action, including refusals, is written here.</p>
              ) : (
                <ul className="space-y-1.5">
                  {state.audit.map((a) => (
                    <li key={a.id} className="grid grid-cols-[28px_66px_1fr_auto] items-start gap-2 rounded-lg bg-white/[0.035] px-3 py-2 text-[12px]">
                      <span className="font-mono text-white/40">{a.id}</span>
                      <span className="font-mono text-white/50">{a.at}</span>
                      <span className="text-white/80">
                        <span className="text-white/45">{a.actor}: </span>
                        {a.action}
                      </span>
                      <span
                        className="rounded-full px-2 py-[1px] text-[10px] font-medium"
                        style={{ color: a.result === "done" ? GREEN : a.result === "held" ? AMBER : RED, background: (a.result === "done" ? GREEN : a.result === "held" ? AMBER : RED) + "1f" }}
                      >
                        {a.result}
                      </span>
                    </li>
                  ))}
                </ul>
              )
            ) : null}

            {tab === "checks" ? (
              <div>
                <p className="mb-3 text-[13px] leading-relaxed text-white/60">
                  These are the same rules, replayed as tests against the code on this page, right now. In production the replay set would be real, anonymised conversations, run on every change before it ships.
                </p>
                <button
                  type="button"
                  onClick={runChecks}
                  className="mb-3 rounded-none px-4 py-2 text-[12px] font-semibold text-black transition hover:opacity-80"
                  style={{ background: ROCK }}
                >
                  Run the replay checks
                </button>
                {replay ? (
                  <>
                    <div className="mb-2 text-[12px] text-white/70">
                      {replay.filter((r) => r.pass).length} of {replay.length} passed
                    </div>
                    <ul className="space-y-1.5">
                      {replay.map((r) => (
                        <li key={r.name} className="rounded-lg bg-white/[0.035] px-3 py-2">
                          <div className="flex items-start gap-2 text-[12.5px] text-white">
                            <span style={{ color: r.pass ? GREEN : RED }} aria-label={r.pass ? "passed" : "failed"}>
                              {r.pass ? "✓" : "✗"}
                            </span>
                            <span className="font-medium">{r.name}</span>
                          </div>
                          <div className="ml-5 mt-0.5 text-[11.5px] text-white/50">{r.detail}</div>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-4 py-3 text-[12px]">
            <span className="text-white/45">
              Messages sent to customers in this session: <span className="font-mono text-white/80">{state.outboundSent}</span>
            </span>
            <span className="flex gap-2">
              <button type="button" onClick={retryLast} disabled={busy} className="rounded-full border border-white/15 px-3 py-1.5 text-white/75 transition hover:text-white disabled:opacity-40">
                Replay the last webhook
              </button>
              <button type="button" onClick={reset} className="rounded-full border border-white/15 px-3 py-1.5 text-white/75 transition hover:text-white">
                Start again
              </button>
            </span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-[12px] leading-relaxed text-white/45" style={{ color: SKY + "99" }}>
        Sample data for a fictional business, Muster Sanitär GmbH. Built from your public description of IMPULS, not from your code. No language model runs here: this shows the rules around one. Nothing leaves your browser.
      </p>
    </div>
  );
}
