"use client";

import { useEffect, useState } from "react";
import HKLogo from "@/components/hk-logo";

type Item = { id: string; label: string };

/** The frame around the lab: clock in India, cursor readout and an index that follows the scroll. */
export default function LabHud({ items }: { items: Item[] }) {
  const [time, setTime] = useState("--:--:--");
  const [xy, setXy] = useState({ x: 0.5, y: 0.5 });
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const tick = () => setTime(new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()));
    tick(); const id = setInterval(tick, 1000);
    const move = (e: Event) => setXy((e as CustomEvent).detail);
    window.addEventListener("lab-cursor", move);
    const els = items.map((i) => document.getElementById(i.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -45% 0px" });
    els.forEach((el) => io.observe(el));
    return () => { clearInterval(id); window.removeEventListener("lab-cursor", move); io.disconnect(); };
  }, [items]);

  return (
    <div className="pointer-events-none fixed inset-0 z-40 font-mono text-[11px] uppercase tracking-[0.14em] text-white/65">
      {/* a band behind the menu, so page text does not run through it */}
      <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#050606] from-55% to-transparent md:h-24" />
      <a href="#top" className="group pointer-events-auto absolute left-4 top-3 px-1 py-2 md:left-8 md:top-5"><HKLogo /></a>
      <span className="absolute left-20 top-7 hidden lg:inline">[ full stack · ai ]</span>
      <nav className="pointer-events-auto absolute right-4 top-3 flex items-center gap-3 max-[399px]:right-3 max-[399px]:gap-2 max-[399px]:tracking-[0.04em] md:right-8 md:top-5 md:gap-5" aria-label="Main">
        <a href="#films" className="hidden py-2 transition hover:text-white sm:inline">films</a>
        <a href="#work" className="hidden py-2 transition hover:text-white sm:inline">work</a>
        <a href="/blog" className="py-2 transition hover:text-white">writing</a>
        <a href="/experience" className="py-2 transition hover:text-white">experience</a>
        <a href="/harsh-khetia-cv.pdf" className="py-2 transition hover:text-white">résumé</a>
        <a href="#contact" className="border border-white/30 px-2 py-1.5 text-white/90 transition hover:border-teal-300 hover:text-teal-200">contact</a>
      </nav>
      <ol className={`absolute left-5 top-1/2 hidden -translate-y-1/2 gap-2 transition-opacity duration-500 lg:left-8 lg:flex lg:flex-col ${active === "films" ? "invisible opacity-0" : ""}`}>
        {items.map((i) => (
          <li key={i.id} className={`pointer-events-auto transition ${active === i.id ? "text-teal-300" : ""}`}>
            <a href={`#${i.id}`}>{active === i.id ? "▪ " : ""}{i.label}</a>
          </li>
        ))}
      </ol>
      <div className="absolute bottom-7 left-8 hidden lg:block">x {xy.x.toFixed(3)} · y {xy.y.toFixed(3)}</div>
      <div className="absolute bottom-7 right-8 hidden lg:block"><span className="mr-2 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />{time} IST · India</div>
    </div>
  );
}
