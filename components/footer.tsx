"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { personal } from "@/data/personal";
import HKLogo from "@/components/hk-logo";

const link = "inline-block py-1.5 transition hover:text-white";

export default function Footer() {
  const shop = usePathname().startsWith("/solutions");
  const pages = shop
    ? [["/solutions", "all services"], ["/projects", "my work"], ["/about", "about"], ["/contact", "contact"]]
    : [["/", "home"], ["/projects", "work"], ["/blog", "writing"], ["/experience", "experience"], ["/about", "about"], ["/contact", "contact"]];
  return (
    <footer className="border-t border-white/10 bg-[#050606] px-6 py-20 md:px-12">
      <div className="mx-auto max-w-6xl">
        <p className="max-w-3xl text-3xl font-medium leading-[1.05] tracking-[-0.03em] text-white md:text-5xl">{shop ? "Want this for your business?" : "Open to full stack and AI roles."}</p>
        <p className="mt-5">
          <a href={`mailto:${personal.email}`} className="text-xl text-teal-300 underline decoration-teal-300/40 underline-offset-8 transition hover:text-white md:text-2xl">{personal.email}</a>
        </p>
        <div className="mt-6 flex flex-wrap gap-x-10 gap-y-1 text-white/70">
          <p>Manchester, UK · <a href={`tel:${personal.phoneUK}`} className={link}>{personal.phoneUK}</a></p>
          <p>India · <a href={`tel:${personal.phoneIND}`} className={link}>{personal.phoneIND}</a></p>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-1 font-mono text-[11px] uppercase tracking-[0.16em] text-white/65">
          {pages.map(([href, label]) => <Link key={href} href={href} className={link}>{label}</Link>)}
          {!shop && (
            <>
              <a href={personal.github} target="_blank" rel="noopener noreferrer" className={link}>github</a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" className={link}>linkedin</a>
              <a href="/harsh-khetia-cv.pdf" className={link}>résumé</a>
            </>
          )}
        </div>
        <HKLogo className="mt-14 h-8 w-8" />
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-white/55">© {new Date().getFullYear()} Harsh Khetia · built with Next.js</p>
      </div>
    </footer>
  );
}
