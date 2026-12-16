import type { SolutionIndustryContent } from "@/data/solutions-config";
import { tag, h2 } from "./ui";

export default function SolutionProblem({ content }: { content: SolutionIndustryContent }) {
  return (
    <div>
      <p className={tag}>the problem</p>
      <h2 className={h2}>Does this sound familiar?</h2>
      <p className="mt-6 border-l border-[var(--ink)] pl-5 text-lg leading-relaxed text-white/80">{content.problemStory}</p>
      <ul className="mt-8 border-b border-white/10">
        {content.painPoints.map((point) => <li key={point} className="border-t border-white/10 py-3 text-[15px] leading-relaxed text-white/70">{point}</li>)}
      </ul>
    </div>
  );
}
