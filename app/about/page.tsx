import type { Metadata } from "next";
import { skills } from "@/data/skills";
import { experiences } from "@/data/experience";
import AnimatedPageHeader from "@/components/animated-page-header";
import { createMetadata } from "@/lib/metadata";
import PageSchema from "@/components/page-schema";

export const metadata: Metadata = createMetadata({
  title: "About",
  description:
    "Full Stack Developer and AI Engineer working between Manchester, UK and India. BSc (Hons) Computer Science from Lancaster University. 10+ projects shipped including dual-payment platforms, AI news pipelines, and content automation engines.",
  path: "/about",
});

export default function AboutPage() {
  const education = experiences.filter((e) => e.type === "education");

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageSchema type="AboutPage" name="About" path="/about" description="Harsh Khetia, full stack developer and AI engineer." />
      <AnimatedPageHeader
        label="about"
        title="I like finishing the whole thing."
        shape="sphere"
        description="Full stack and AI engineer. I build products from the database to the person using them."
      />

      {/* Bio */}
      <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-white/75">
        <p>
          I am a full stack developer and AI engineer, working between Manchester, UK and India. I studied computer science at University Academy 92 (Lancaster University).
        </p>
        <p>
          The biggest thing I run is <a href="/projects/bhairav-aaradhyaa" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">Bhairav Aaradhyaa</a>, a content platform with two payment gateways. I built the pages, the payments and the build step that lets search engines read every page, and I run the social publishing through <a href="/projects/contentforge" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">ContentForge</a>.
        </p>
        <p>
          Much of my AI work is about checking AI. <a href="/projects/silentgreen" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">SilentGreen</a> tests whether the facts in an answer appear in what the model was given. <a href="/projects/auditable" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">Auditable</a> checks every accessibility fault a model reports against the page itself.
        </p>
        <p>
          I am building <a href="/projects/number-and-verse" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">Number & Verse</a>, a forecast product with a waiting list open. Earlier I built the <a href="/projects/uwear" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">UWEAR UK</a> online store, the <a href="/projects/geobot" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">GeoThreadBot</a> news pipeline, a <a href="/projects/helec" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">support chat</a> and a <a href="/projects/cybership" className="text-teal-300 underline decoration-teal-300/40 underline-offset-4 transition hover:text-white">shipping rate library</a>.
        </p>
        <p>
          I am looking for a full stack or AI role where I can own a feature from the database to the person using it.
        </p>
      </div>

      {/* Skills */}
      <section className="mt-24">
        <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">What I work with</h2>
        <dl className="mt-8 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.name} className="bg-[#070909] p-6">
              <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-teal-300/90">{s.name}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-white/75">{s.skills.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Education */}
      <section className="mt-24">
        <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">Education</h2>
        <ul className="mt-8 border-b border-white/10">
          {education.map((edu) => (
            <li key={edu.title} className="grid gap-2 border-t border-white/10 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">{edu.period}</p>
              <div>
                <h3 className="text-xl font-medium">{edu.title}</h3>
                <p className="mt-1 text-sm text-teal-300">{edu.company} · {edu.location}</p>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-white/65">{edu.description[0]}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Certifications */}
      <section className="mt-24">
        <h2 className="text-3xl font-medium tracking-[-0.03em] md:text-4xl">Certificate</h2>
        <a href="/Harsh_Khetia_Certificate.pdf" target="_blank" rel="noopener noreferrer" className="group mt-8 block border border-white/10 bg-[#070909] p-6 transition hover:bg-[#0c1212]">
          <h3 className="text-xl font-medium group-hover:text-teal-200">Generative AI Mastermind ↗</h3>
          <p className="mt-1 text-sm text-teal-300">Outskill</p>
          <p className="mt-3 text-[15px] leading-relaxed text-white/65">A short course on generative AI, prompting and how large language models are applied.</p>
        </a>
      </section>
    </div>
  );
}
