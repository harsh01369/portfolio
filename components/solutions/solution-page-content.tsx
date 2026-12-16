"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { type SolutionConfig, type IndustrySlug, industries } from "@/data/solutions-config";
import { getContentFor, getIndustryBySlug, isValidIndustrySlug } from "@/lib/solutions";
import IndustryTabs from "./industry-tabs";
import SolutionHero from "./solution-hero";
import SolutionProblem from "./solution-problem";
import SolutionFeatures from "./solution-features";
import ROICalculator from "./roi-calculator";
import SolutionHowItWorks from "./solution-how-it-works";
import SolutionProof from "./solution-proof";
import SolutionFAQ from "./solution-faq";
import PackageBuilder from "./package-builder";
import MockupSection from "./mockup-section";
import PageHeader from "@/components/animated-page-header";

interface Props { solution: SolutionConfig; initialIndustry: IndustrySlug | null; }

export default function SolutionPageContent({ solution, initialIndustry }: Props) {
  const router = useRouter();
  const [selectedIndustry, setSelectedIndustry] = useState<IndustrySlug | null>(initialIndustry);
  // Carried through from the outbound email link (see dental-cold-templates.ts
  // v3.3 / email-writer.ts) so a form submission can be traced back to which
  // lead and campaign it came from, instead of landing as an anonymous submit.
  const [{ leadId, campaign }, setTracking] = useState<{ leadId?: string; campaign?: string }>({});

  // The query string is read after mounting, not with useSearchParams(). That
  // hook makes Next.js leave the whole page out of the prerendered HTML, so
  // search engines and AI crawlers were receiving an empty page.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setTracking({ leadId: params.get("lead") || undefined, campaign: params.get("campaign") || undefined });
    const industryParam = params.get("industry");
    if (industryParam && isValidIndustrySlug(industryParam)) setSelectedIndustry(industryParam);
    else if (initialIndustry) setSelectedIndustry(initialIndustry);
  }, [initialIndustry]);

  function choose(slug: IndustrySlug) {
    setSelectedIndustry(slug);
    const tracking = new URLSearchParams();
    if (leadId) tracking.set("lead", leadId);
    if (campaign) tracking.set("campaign", campaign);
    const query = tracking.toString();
    router.replace(`/solutions/${solution.slug}/${slug}${query ? `?${query}` : ""}`, { scroll: false });
  }

  // No industry chosen yet, ask, instead of silently defaulting to one.
  if (!selectedIndustry) {
    return (
      <div className="solutions-theme mx-auto max-w-6xl px-6 py-16 sm:py-24">
        <PageHeader label={solution.title} title="What kind of business is it?" description="Pick yours and you will see an example made for it." shape="lattice" />
        <ul className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 md:grid-cols-4">
          {industries.map((ind) => (
            <li key={ind.slug} className="bg-[#070909]">
              <button type="button" onClick={() => choose(ind.slug)} className="block h-full w-full p-4 text-left text-base sm:p-6 sm:text-lg text-white/85 transition hover:bg-[#0c1212] hover:text-teal-200">{ind.label} →</button>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const industry = getIndustryBySlug(selectedIndustry)!;
  const content = getContentFor(solution.slug, selectedIndustry);

  return (
    <div className="solutions-theme" style={{ "--industry-accent": industry.accentColor, "--industry-accent-dark": industry.accentDark, "--industry-accent-light": industry.accentLight } as React.CSSProperties}>
      <div className="sticky top-16 z-30 border-b border-white/10 bg-[#050606]/95 backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-6 py-2"><IndustryTabs selected={selectedIndustry} onSelect={choose} /></div>
      </div>
      <div key={selectedIndustry}>
        <SolutionHero content={content} industry={industry} solution={solution} />
        <MockupSection industry={industry} solution={solution} />
        <section className="border-b border-white/10 py-20">
          <div className="mx-auto grid max-w-6xl items-start gap-14 px-6 lg:grid-cols-2">
            <SolutionProblem content={content} />
            <ROICalculator content={content} industry={industry} solution={solution} />
          </div>
        </section>
        <SolutionFeatures content={content} />
        <PackageBuilder industry={industry} leadId={leadId} campaign={campaign} />
        <SolutionHowItWorks />
        <SolutionFAQ content={content} />
        <SolutionProof content={content} />
      </div>
    </div>
  );
}