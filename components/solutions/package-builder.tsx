"use client";

// Replaces the old static "one flat price" card and the separate contact form
// with a single interactive flow: pick modules (mix, match, or just one),
// watch the price update live with the bundle discount applied, then submit
// the request with exactly what was picked already attached. A lead landing
// here is self-qualified before Harsh ever sees it, not a generic "call me".

import { useState, useMemo } from "react";
import type { IndustryConfig, ModuleSlug } from "@/data/solutions-config";
import { packageModules, bonusModule, getBundleDiscountPct } from "@/data/solutions-config";
import Icon, { IconName } from "./icon";
import { tag, h2, primary } from "./ui";

const MODULE_ICONS: Record<ModuleSlug, IconName> = {
  website: "mobile",
  "ai-receptionist": "chat",
  "smart-booking": "calendar",
  "speed-optimization": "route",
};

export default function PackageBuilder({ industry, leadId, campaign }: { industry: IndustryConfig; leadId?: string; campaign?: string }) {
  const tier = industry.tier;
  const [selected, setSelected] = useState<Set<ModuleSlug>>(new Set());
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [form, setForm] = useState({ businessName: "", email: "", phone: "", website: "", message: "" });

  function toggle(slug: ModuleSlug) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(slug) ? next.delete(slug) : next.add(slug);
      return next;
    });
  }

  const summary = useMemo(() => {
    const chosen = packageModules.filter((m) => selected.has(m.slug));
    const discountPct = getBundleDiscountPct(chosen.length);
    const rawOneTime = chosen.reduce((sum, m) => sum + (m.oneTimeFrom?.[tier] ?? 0) + (m.setup?.[tier] ?? 0), 0);
    const rawMonthly = chosen.reduce((sum, m) => sum + (m.monthly?.[tier] ?? 0), 0);
    const discountMult = (100 - discountPct) / 100;
    const hasWebsite = selected.has("website");
    return {
      chosen,
      discountPct,
      oneTime: Math.round(rawOneTime * discountMult),
      monthly: Math.round(rawMonthly * discountMult),
      unlockedBonus: chosen.length >= 4,
      hasWebsite,
    };
  }, [selected, tier]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (summary.chosen.length === 0) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/solution-contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          need: summary.chosen.map((m) => m.name).join(" + "),
          industry: industry.slug,
          solution: "package-builder",
          modules: summary.chosen.map((m) => m.slug),
          estimate: { oneTime: summary.oneTime, monthly: summary.monthly, discountPct: summary.discountPct, bonusUnlocked: summary.unlockedBonus },
          leadId,
          campaign,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      setForm({ businessName: "", email: "", phone: "", website: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputCls = "mt-1.5 w-full border border-white/20 bg-[#050606] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-teal-300 focus:outline-none";
  const field = (id: keyof typeof form, label: string, type: string, placeholder: string, required = false) => (
    <label className="block text-sm text-white/75">
      {label}
      <input id={id} type={type} required={required} value={form[id]} onChange={(e) => setForm({ ...form, [id]: e.target.value })} className={inputCls} placeholder={placeholder} />
    </label>
  );

  return (
    <section id="contact-form" className="scroll-mt-32 border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className={tag}>your package</p>
        <h2 className={h2}>Pick only what you need.</h2>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">Take one, or several at a lower price together. All four adds review requests at no extra cost.</p>

        <div className="mt-10 grid items-start gap-10 lg:grid-cols-2">
          <div>
            <div className="grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2">
              {packageModules.map((m) => {
                const chosen = selected.has(m.slug);
                const price = m.setup ? `$${m.setup[tier]} setup + $${m.monthly![tier]}/mo` : m.monthly ? `$${m.monthly[tier]}/mo` : `from $${m.oneTimeFrom![tier].toLocaleString()} once`;
                return (
                  <button key={m.slug} type="button" aria-pressed={chosen} onClick={() => toggle(m.slug)} className={`flex flex-col p-5 text-left transition ${chosen ? "bg-[#0e1d1b]" : "bg-[#070909] hover:bg-[#0c1212]"}`}>
                    <span className="flex items-center justify-between">
                      <Icon name={MODULE_ICONS[m.slug]} className="h-5 w-5 text-[var(--ink)]" />
                      <span className={`flex h-5 w-5 items-center justify-center border ${chosen ? "border-teal-300 bg-teal-300" : "border-white/30"}`}>{chosen && <Icon name="check" className="h-3 w-3 text-black" />}</span>
                    </span>
                    <span className="mt-4 block text-base font-medium text-white">{m.name}</span>
                    <span className="mt-1 block grow text-sm leading-relaxed text-white/60">{m.description}</span>
                    <span className="mt-3 block font-mono text-xs text-[var(--ink)]">{price}</span>
                  </button>
                );
              })}
            </div>
            <p className={`mt-3 border border-dashed p-4 text-sm leading-relaxed ${summary.unlockedBonus ? "border-teal-300 text-white" : "border-white/20 text-white/60"}`}>
              <span className="font-medium">{bonusModule.name}</span>: {summary.unlockedBonus ? "added free." : `free with all four (otherwise $${bonusModule.monthly[tier]}/mo).`} {bonusModule.description}
            </p>
          </div>

          <div>
            {summary.chosen.length > 0 && (
              <div className="mb-4 border border-teal-300/50 p-5">
                <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
                  {summary.chosen.length} chosen{summary.discountPct > 0 ? ` · ${summary.discountPct}% off together` : ""}
                </p>
                <p className="mt-2 text-2xl font-medium tracking-tight">
                  {summary.oneTime > 0 && `$${summary.oneTime.toLocaleString()} once`}
                  {summary.oneTime > 0 && summary.monthly > 0 && " + "}
                  {summary.monthly > 0 && `$${summary.monthly}/mo`}
                </p>
                {summary.hasWebsite && <p className="mt-1 text-xs text-white/55">A starting estimate. The website scope is agreed on the free call.</p>}
              </div>
            )}
            {status === "sent" ? (
              <p role="status" className="border border-white/10 bg-[#070909] p-8 text-lg text-white">Sent. I will look at your business and get back to you within 24 hours.</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 border border-white/10 bg-[#070909] p-6 sm:p-8">
                <div className="grid gap-4 sm:grid-cols-2">{field("businessName", "Business name", "text", "Your business", true)}{field("email", "Email", "email", "you@business.com", true)}</div>
                <div className="grid gap-4 sm:grid-cols-2">{field("phone", "Phone (optional)", "tel", "Your number")}{field("website", "Website (optional)", "url", "https://")}</div>
                <label className="block text-sm text-white/75">
                  Anything else? (optional)
                  <textarea id="message" rows={3} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className={`${inputCls} resize-none`} placeholder="What bothers you most about the current setup?" />
                </label>
                <button type="submit" disabled={status === "sending" || summary.chosen.length === 0} className={`${primary} w-full`}>
                  {status === "sending" ? "Sending..." : summary.chosen.length > 0 ? "Send my request" : "Pick something first"}
                </button>
                {status === "error" && <p role="alert" className="text-sm text-red-400">That did not send. Please email hello@harshkhetia.dev.</p>}
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}