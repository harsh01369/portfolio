"use client";

import type { SolutionIndustryContent, IndustryConfig, SolutionConfig } from "@/data/solutions-config";
import { getPricing } from "@/data/solutions-config";
import WhatsAppSimulator from "./whatsapp-simulator";
import BookingWidgetDemo from "./booking-widget-demo";
import { tag, primary, secondary } from "./ui";

interface Props { content: SolutionIndustryContent; industry: IndustryConfig; solution: SolutionConfig; }

// The two solutions that can be tried in the browser get their demo in the hero.
export default function SolutionHero({ content, industry, solution }: Props) {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  const demo = solution.slug === "ai-chatbot" ? "chat" : solution.slug === "booking-system" ? "booking" : null;
  const price = getPricing(solution.slug, industry.slug);
  const from = price.kind === "one-time" ? `From $${price.oneTimeLow?.toLocaleString()} once` : price.setup ? `$${price.setup} setup, then $${price.monthly} a month` : `$${price.monthly} a month`;

  return (
    <section className="border-b border-white/10">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 sm:py-24 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <p className={tag}>{solution.title} · {industry.label}</p>
          <h1 className="mt-4 text-balance text-4xl font-medium leading-[1.02] tracking-[-0.04em] text-white md:text-5xl">{content.heroHeadline.replace(/\n/g, " ")}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/70">{content.heroSubheadline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => scrollTo("contact-form")} className={primary}>Get started</button>
            <button type="button" onClick={() => scrollTo("mockup-section")} className={secondary}>See the site demo</button>
          </div>
          {demo && (
            <p className="mt-6 max-w-md text-sm leading-relaxed text-white/55">
              {demo === "chat"
                ? "The chat here runs in your browser so you can try it now. The real one connects to your WhatsApp, Instagram and Messenger accounts."
                : "The calendar here runs in your browser so you can try it now. The real one connects to your own calendar."}
            </p>
          )}
        </div>
        {demo ? (
          <div className="demo-light min-w-0">{demo === "chat" ? <WhatsAppSimulator industry={industry} solutionSlug={solution.slug} /> : <BookingWidgetDemo industry={industry} />}</div>
        ) : (
          <dl className="border border-white/10 bg-[#070909]">
            <div className="border-b border-white/10 p-6"><dt className={tag}>price</dt><dd className="mt-2 text-2xl font-medium tracking-tight">{from}</dd></div>
            <div className="border-b border-white/10 p-6"><dt className={tag}>time to build</dt><dd className="mt-2 text-2xl font-medium tracking-tight">About 14 days</dd></div>
            <div className="p-6"><dt className={tag}>included</dt><dd><ul className="mt-3 space-y-2 text-[15px] text-white/75">{content.features.slice(0, 4).map((f) => <li key={f.title}>{f.title}</li>)}</ul></dd></div>
          </dl>
        )}
      </div>
    </section>
  );
}
