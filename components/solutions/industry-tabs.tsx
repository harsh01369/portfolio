"use client";

import { useEffect, useRef } from "react";
import { industries, type IndustrySlug } from "@/data/solutions-config";

interface Props { selected: IndustrySlug; onSelect: (slug: IndustrySlug) => void; }

export default function IndustryTabs({ selected, onSelect }: Props) {
  const row = useRef<HTMLDivElement>(null);
  // on a phone the row is wider than the screen: bring the chosen one into view without moving the page
  useEffect(() => {
    const el = row.current, on = el?.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (el && on) el.scrollLeft = on.offsetLeft - (el.clientWidth - on.offsetWidth) / 2;
  }, [selected]);

  return (
    <div ref={row} className="relative w-full overflow-x-auto" style={{ scrollbarWidth: "none" }}>
      <div className="flex min-w-max gap-1">
        {industries.map((ind) => (
          <button key={ind.slug} type="button" aria-pressed={ind.slug === selected} onClick={() => onSelect(ind.slug)}
            className={`whitespace-nowrap border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition ${ind.slug === selected ? "border-white bg-white text-black" : "border-transparent text-white/65 hover:border-white/25 hover:text-white"}`}>
            {ind.label}
          </button>
        ))}
      </div>
    </div>
  );
}
