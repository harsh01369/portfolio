"use client";

import { useState } from "react";
import type { SolutionIndustryContent, IndustryConfig, SolutionConfig } from "@/data/solutions-config";
import { getPricing } from "@/data/solutions-config";
import { tag, h2, primary } from "./ui";

export default function ROICalculator({ content, industry, solution }: { content: SolutionIndustryContent; industry: IndustryConfig; solution: SolutionConfig }) {
  const [missed, setMissed] = useState(content.roiDefaults.missedPerWeek);
  const [avg, setAvg] = useState(content.roiDefaults.avgValue);
  const monthly = missed * avg * 4.33;
  const priced = getPricing(solution.slug, industry.slug);
  const once = priced.kind === "one-time";
  const cost = once ? (priced.oneTimeLow ?? 0) : (priced.monthly ?? 0);
  const visits = Math.max(1, Math.ceil(cost / avg));
  const weeks = Math.ceil(cost / (missed * avg));

  const slider = (label: string, value: string, v: number, min: number, max: number, step: number, set: (n: number) => void) => (
    <label className="block">
      <span className="flex justify-between gap-4 text-sm text-white/70"><span>{label}</span><span className="font-medium text-white">{value}</span></span>
      <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-3 w-full accent-teal-400" />
    </label>
  );

  return (
    <div>
      <p className={tag}>your numbers</p>
      <h2 className={h2}>What might be slipping away?</h2>
      <p className="mt-4 text-[15px] leading-relaxed text-white/65">Move the sliders to match your business. This is a rough sum, not a promise.</p>
      <div className="mt-8 space-y-6">
        {slider("Missed customers a week", String(missed), missed, 1, 30, 1, setMissed)}
        {slider(`Average value ${content.roiDefaults.label}`, `$${avg}`, avg, 10, 500, 5, setAvg)}
      </div>
      <div className="mt-8 border border-white/10 bg-[#070909] p-6">
        <dl>
          <div className="flex items-baseline justify-between gap-4"><dt className="text-sm text-white/65">At stake each month</dt><dd className="text-3xl font-medium tracking-tight">${Math.round(monthly).toLocaleString()}</dd></div>
          <div className="mt-3 flex items-baseline justify-between gap-4"><dt className="text-sm text-white/65">{once ? "One-time price from" : "Monthly price"}</dt><dd className="text-lg text-white/85">${cost.toLocaleString()}</dd></div>
        </dl>
        <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/75">
          {once
            ? `On these numbers, the one-time price is about ${weeks === 1 ? "a week" : `${weeks} weeks`} of what is at stake.`
            : `At your average value, ${visits === 1 ? "one recovered customer covers" : `${visits} recovered customers cover`} the monthly price.`}
        </p>
        <button type="button" onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })} className={`${primary} mt-5 w-full`}>Get started</button>
      </div>
    </div>
  );
}
