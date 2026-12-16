import Link from "next/link";
import { solutions, getPricing } from "@/data/solutions-config";
import Icon from "@/components/solutions/icon";
import PageSchema from "@/components/page-schema";
import PageHeader from "@/components/animated-page-header";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Websites and tools for local businesses",
  description: "Websites, online booking, a chat that answers after hours and speed fixes for local businesses, each with a working example.",
  path: "/solutions",
});

export default function SolutionsCatalog() {
  return (
    <div className="solutions-theme mx-auto max-w-6xl px-6 py-16 sm:py-24">
      <PageSchema type="CollectionPage" name="Solutions" path="/solutions" description="AI chatbots, booking systems, speed work and website rebuilds for local businesses." />
      <PageHeader label="for local businesses" title="See it working before you decide." description="Five things I build for small businesses. Each one has an example you can try for your kind of business." shape="ring" />
      <ul className="grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
        {solutions.map((s, i) => {
          // the cheaper of the two price tiers, so "from" is true
          const p = getPricing(s.slug, "cafe");
          const from = p.kind === "one-time" ? `from $${p.oneTimeLow?.toLocaleString()} once` : p.setup ? `$${p.setup} setup, then from $${p.monthly} a month` : `from $${p.monthly} a month`;
          return (
            <li key={s.slug} className={`bg-[#070909] ${i === 0 ? "md:col-span-2" : ""}`}>
              <Link href={`/solutions/${s.slug}`} className="group block h-full p-7 transition hover:bg-[#0c1212] md:p-9">
                <Icon name={s.icon} className="h-6 w-6 text-[var(--ink)]" />
                <h2 className="mt-5 text-2xl font-medium tracking-[-0.02em] text-white transition group-hover:text-teal-200 md:text-3xl">{s.title}</h2>
                <p className="mt-2 text-white/80">{s.tagline}</p>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/60">{s.description}</p>
                <p className="mt-6 flex flex-wrap justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.16em]">
                  <span className="text-white/60">{from}</span><span className="text-teal-300">try the example →</span>
                </p>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
