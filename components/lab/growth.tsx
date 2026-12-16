"use client";

import { motion } from "framer-motion";

// Google Search Console, bhairavaaradhyaa.com, 15 June to 14 December 2026. The two ends are part months.
const MONTHS = [
  { m: "Jun", part: "from 15th", search: 158, ai: 1 },
  { m: "Jul", search: 444, ai: 5 },
  { m: "Aug", search: 725, ai: 57 },
  { m: "Sep", search: 1011, ai: 190 },
  { m: "Oct", search: 1479, ai: 248 },
  { m: "Nov", search: 2394, ai: 513 },
  { m: "Dec", part: "14 days", search: 1572, ai: 446 },
];
const TOP = 2394;

/** Clicks by month. Bars grow when they come into view; the numbers are written, not counted up. */
export default function Growth() {
  return (
    <motion.figure initial="flat" whileInView="up" viewport={{ once: true, margin: "0px 0px -15% 0px" }} className="lab-reveal">
      <figcaption className="mb-5 flex flex-wrap gap-6 font-mono text-[11px] uppercase tracking-[0.14em] text-white/70">
        <span><i className="mr-2 inline-block h-2.5 w-2.5 bg-white/80" />all Google Search clicks</span>
        <span><i className="mr-2 inline-block h-2.5 w-2.5 bg-teal-400" />of which through AI answers</span>
      </figcaption>
      <div className="grid h-64 grid-cols-7 items-end gap-2 border-b border-white/15 md:h-80 md:gap-5">
        {MONTHS.map((d, i) => (
          <div key={d.m} className="flex h-full flex-col items-center justify-end">
            <span className="mb-1 text-center font-mono text-[11px] text-white">{d.search.toLocaleString("en-US")}</span>
            <motion.span
              className={`relative block w-full max-w-14 origin-bottom bg-white/80 ${d.part ? "opacity-60" : ""}`}
              style={{ height: `${Math.max(0.8, (d.search / TOP) * 90)}%` }}
              variants={{ flat: { scaleY: 0 }, up: { scaleY: 1 } }}
              transition={{ duration: 1, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="absolute inset-x-0 bottom-0 bg-teal-400" style={{ height: `${(d.ai / d.search) * 100}%` }} />
            </motion.span>
          </div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2 md:gap-5">
        {MONTHS.map((d) => (
          <div key={`ai-${d.m}`} className="text-center font-mono text-[11px] text-teal-300">{d.ai.toLocaleString("en-US")}</div>
        ))}
      </div>
      <div className="mt-2 grid grid-cols-7 gap-2 md:gap-5">
        {MONTHS.map((d) => (
          <div key={d.m} className="text-center font-mono text-[11px] uppercase tracking-wider text-white/65">
            {d.m}
            {d.part && <span className="block text-[11px] normal-case text-white/60">{d.part}</span>}
          </div>
        ))}
      </div>
    </motion.figure>
  );
}
