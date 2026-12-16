import type { Metadata } from "next";
import { experiences } from "@/data/experience";
import PageHeader from "@/components/animated-page-header";
import TimelineItem from "@/components/timeline-item";
import { createMetadata } from "@/lib/metadata";
import PageSchema from "@/components/page-schema";

export const metadata: Metadata = createMetadata({
  title: "Experience",
  description:
    "Work experience and education. Full Stack Developer with experience at startups and e-commerce companies.",
  path: "/experience",
});

export default function ExperiencePage() {
  const work = experiences.filter((e) => e.type === "work");
  const education = experiences.filter((e) => e.type === "education");

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageSchema name="Experience" path="/experience" description="Work experience and education of Harsh Khetia." />
      <PageHeader label="experience" title="Where I have worked." description="Work first, then study." shape="network" />

      <ol className="border-b border-white/10">
        {work.map((exp) => <TimelineItem key={exp.title + exp.company} experience={exp} />)}
      </ol>

      <h2 className="mt-24 text-3xl font-medium tracking-[-0.03em] md:text-4xl">Education</h2>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {education.map((edu) => (
          <li key={edu.title} className="border border-white/10 bg-[#070909] p-6">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">{edu.period}</p>
            <h3 className="mt-3 text-lg font-medium">{edu.title}</h3>
            <p className="mt-1 text-sm text-teal-300">{edu.company}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
