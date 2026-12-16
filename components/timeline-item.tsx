import type { Experience } from "@/data/experience";

export default function TimelineItem({ experience }: { experience: Experience }) {
  return (
    <li className="grid gap-3 border-t border-white/10 py-9 md:grid-cols-[14rem_1fr] md:gap-8">
      <p className="font-mono text-[11px] uppercase tracking-wider text-white/60 md:pt-2">{experience.period}</p>
      <div>
        <h2 className="text-2xl font-medium tracking-[-0.02em]">{experience.title}</h2>
        <p className="mt-1 text-sm text-teal-300">{experience.company} · <span className="text-white/60">{experience.location}</span></p>
        <ul className="mt-4 max-w-2xl space-y-2">
          {experience.description.map((item) => <li key={item} className="text-[15px] leading-relaxed text-white/70">{item}</li>)}
        </ul>
        {experience.technologies && (
          <ul className="mt-5 flex flex-wrap gap-2">
            {experience.technologies.map((tech) => <li key={tech} className="border border-white/15 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white/60">{tech}</li>)}
          </ul>
        )}
      </div>
    </li>
  );
}
