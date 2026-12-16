"use client";

import type { SolutionIndustryContent } from "@/data/solutions-config";
import { tag, h2, primary, secondary } from "./ui";

export default function SolutionProof({ content }: { content: SolutionIndustryContent }) {
  return (
    <section className="py-20">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <p className={tag}>who builds it</p>
          <h2 className={h2}>Harsh Khetia, one developer.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/70">Not an agency, so you talk to the person building it, from the first call to the finished site.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })} className={primary}>Get started</button>
            <a href="/projects" className={secondary}>See my other work</a>
          </div>
        </div>
        <div className="self-end border-l border-[var(--ink)] pl-6">
          <p className="text-xl font-medium text-white">{content.proofStat}</p>
          <p className="mt-2 text-[15px] leading-relaxed text-white/65">{content.proofDescription}</p>
        </div>
      </div>
    </section>
  );
}
