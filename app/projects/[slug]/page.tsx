import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { createMetadata, createJsonLd } from "@/lib/metadata";
import ImageGallery from "@/components/image-gallery";

// these hero pictures show the real thing; the others are only title cards, so they are left out
const REAL = ["bhairav-aaradhyaa", "number-and-verse", "silentgreen", "previsit", "auditable", "portfolio"];

const tag = "font-mono text-[11px] uppercase tracking-[0.2em] text-teal-300/90";
const button = "inline-block px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) return {};
    return createMetadata({
      title: project.title,
      description: project.description,
      path: `/projects/${project.slug}`,
    });
  });
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: "WebApplication",
    author: { "@type": "Person", name: "Harsh Khetia" },
  };

  const currentIndex = projects.findIndex((p) => p.slug === slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  const shots = (project.images ?? []).filter((i) => REAL.includes(project.slug) || !i.src.endsWith("hero.png"));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={createJsonLd(jsonLd)}
      />

      <article className="mx-auto max-w-5xl px-6 py-16 sm:py-24">
        <Link href="/projects" className={`${tag} inline-block py-2 hover:text-white`}>← all work</Link>

        <header className="mt-6 border-b border-white/10 pb-10">
          <h1 className="max-w-4xl text-4xl font-medium leading-[1] tracking-[-0.04em] text-white md:text-6xl">{project.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70">{project.tagline}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {project.live && (
              <a href={project.live} target="_blank" rel="noopener noreferrer" className={`${button} bg-white text-black hover:bg-teal-300`}>Open the live site ↗</a>
            )}
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className={`${button} border border-white/30 text-white/90 hover:border-teal-300 hover:text-teal-200`}>Source on GitHub ↗</a>
            )}
          </div>
        </header>

        {shots.length > 0 && <div className="mt-10"><ImageGallery images={shots} /></div>}

        <div className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-white/75 sm:text-lg">
          {project.longDescription.split("\n\n").map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <section>
            <h2 className={tag}>what it does</h2>
            <ul className="mt-4 border-b border-white/10">
              {project.features.map((feature) => <li key={feature} className="border-t border-white/10 py-3 text-[15px] leading-relaxed text-white/75">{feature}</li>)}
            </ul>
          </section>
          <section>
            <h2 className={tag}>built with</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((tech) => <li key={tech} className="border border-white/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-white/65">{tech}</li>)}
            </ul>
          </section>
        </div>

        <div className="mt-20 border-t border-white/10 pt-8">
          <p className={tag}>next</p>
          <Link href={`/projects/${nextProject.slug}`} className="group mt-3 inline-block text-3xl font-medium tracking-[-0.03em] text-white transition hover:text-teal-200 md:text-4xl">
            {nextProject.title} →
          </Link>
        </div>
      </article>
    </>
  );
}
