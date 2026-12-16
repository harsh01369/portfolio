import { tag, h2 } from "./ui";

const steps = [
  { n: "01", title: "A free look", desc: "I go through your website and listings and tell you what I find. No charge." },
  { n: "02", title: "I build it", desc: "A site and tools made for your business, usually within about 14 days." },
  { n: "03", title: "You see what happens", desc: "Bookings and enquiries are recorded from the first day, so you can judge it." },
];

export default function SolutionHowItWorks() {
  return (
    <section className="border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className={tag}>how it goes</p>
        <h2 className={h2}>Three steps.</h2>
        <ol className="mt-10 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-white/15 pt-5">
              <p className="font-mono text-sm text-[var(--ink)]">{s.n}</p>
              <h3 className="mt-3 text-xl font-medium text-white">{s.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-white/65">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
