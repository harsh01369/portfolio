import type { SolutionIndustryContent } from "@/data/solutions-config";
import Icon from "./icon";
import { tag, h2 } from "./ui";

export default function SolutionFeatures({ content }: { content: SolutionIndustryContent }) {
  return (
    <section className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className={tag}>what is included</p>
        <h2 className={h2}>What you get.</h2>
        <ul className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {content.features.map((f) => (
            <li key={f.title} className="bg-[#070909] p-6">
              <Icon name={f.icon} className="h-5 w-5 text-[var(--ink)]" />
              <h3 className="mt-4 text-lg font-medium text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">{f.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
