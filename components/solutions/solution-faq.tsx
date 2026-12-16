import type { SolutionIndustryContent } from "@/data/solutions-config";
import { tag, h2 } from "./ui";

export default function SolutionFAQ({ content }: { content: SolutionIndustryContent }) {
  return (
    <section className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className={tag}>questions</p>
        <h2 className={h2}>Before you ask.</h2>
        <div className="mt-8 max-w-3xl border-b border-white/10">
          {content.faqs.map((faq) => (
            <details key={faq.question} name="faq" className="group border-t border-white/10">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg text-white/85 hover:text-white [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="font-mono text-[var(--ink)] transition group-open:rotate-45">+</span>
              </summary>
              <p className="pb-6 pr-10 text-[15px] leading-relaxed text-white/65">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
