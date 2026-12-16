/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { projects } from "@/data/projects";
import PageHeader from "@/components/animated-page-header";
import { createMetadata } from "@/lib/metadata";
import PageSchema from "@/components/page-schema";

export const metadata: Metadata = createMetadata({
  title: "Projects",
  description:
    "Five projects worth opening first, then the rest: web platforms, AI verification tools and content pipelines by Harsh Khetia.",
  path: "/projects",
});

// the five to open first, each with a picture of the real thing
const FIRST = [
  { slug: "bhairav-aaradhyaa", shot: "/images/lab/bhairav.jpg", alt: "Bhairav Aaradhyaa home page" },
  { slug: "silentgreen", shot: "/images/lab/silentgreen.jpg", alt: "SilentGreen home page" },
  { slug: "number-and-verse", shot: "/images/lab/numberverse.jpg", alt: "Number & Verse, the version being built" },
  { slug: "auditable", shot: "/images/lab/auditable.jpg", alt: "Auditable demo page" },
  { slug: "contentforge", shot: "/images/lab/contentforge.jpg", alt: "ContentForge pipeline diagram" },
];

const button = "inline-block px-3 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition";

export default function ProjectsPage() {
  const first = FIRST.map((f) => ({ ...f, project: projects.find((p) => p.slug === f.slug)! }));
  const rest = projects.filter((p) => !FIRST.some((f) => f.slug === p.slug));

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageSchema type="CollectionPage" name="Projects" path="/projects" description="Web applications, AI pipelines and e-commerce platforms built by Harsh Khetia." />
      <PageHeader label="work" title="Five to open first." description="The ones that show the most. The rest are listed underneath." shape="lattice" />

      <ol className="space-y-6">
        {first.map(({ project, shot, alt }, i) => (
          <li key={project.slug} className="grid border border-white/10 bg-[#070909] md:grid-cols-[1.25fr_1fr]">
            <Link href={`/projects/${project.slug}`} tabIndex={-1} aria-hidden="true" className={`group block overflow-hidden border-b border-white/10 md:border-b-0 ${i % 2 ? "md:order-2 md:border-l" : "md:border-r"}`}>
              <Image src={shot} alt={alt} width={960} height={540} priority={i === 0} sizes="(max-width: 768px) 92vw, 620px" className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.03]" />
            </Link>
            <div className="p-7 md:p-9">
              <p className="font-mono text-sm text-teal-300">0{i + 1}</p>
              <h2 className="mt-3 text-3xl font-medium leading-[1.05] tracking-[-0.03em] md:text-4xl">
                <Link href={`/projects/${project.slug}`} className="transition hover:text-teal-200">{project.title}</Link>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">{project.tagline}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.technologies.slice(0, 4).map((t) => <li key={t} className="border border-white/15 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-white/60">{t}</li>)}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/projects/${project.slug}`} className={`${button} bg-white text-black hover:bg-teal-300`}>+ how it is built</Link>
                {project.live && <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${button} border border-white/30 text-white/90 hover:border-teal-300 hover:text-teal-200`}>open ↗</a>}
              </div>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-24 text-3xl font-medium tracking-[-0.03em] md:text-4xl">Also built</h2>
      <ul className="mt-8 border-b border-white/10">
        {rest.map((p) => (
          <li key={p.slug} className="border-t border-white/10">
            <Link href={`/projects/${p.slug}`} className="group grid gap-1 py-5 md:grid-cols-[18rem_1fr_auto] md:items-baseline md:gap-8">
              <span className="text-lg text-white/90 transition group-hover:text-teal-200">{p.title}</span>
              <span className="text-sm leading-relaxed text-white/60">{p.tagline}</span>
              <span className="font-mono text-[11px] uppercase tracking-wider text-white/55">{p.technologies.slice(0, 2).join(" · ")}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
