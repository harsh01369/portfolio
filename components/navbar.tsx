"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import HKLogo from "@/components/hk-logo";

// the same frame as the home page: mark on the left, small caps menu on the right
const links = [
  { href: "/#films", label: "Films" },
  { href: "/projects", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/experience", label: "Experience" },
  { href: "/about", label: "About" },
];
// someone reading about a website for their shop does not want a résumé
const business = [
  { href: "/solutions", label: "All services" },
  { href: "/projects", label: "My work" },
  { href: "/about", label: "About" },
];
const item = "font-mono text-[11px] uppercase tracking-[0.14em] transition";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => setOpen(false), [pathname]);
  const shop = pathname.startsWith("/solutions");
  const menu = shop ? business : links;
  const tone = (href: string) => (pathname.startsWith(href) ? "text-teal-300" : "text-white/70 hover:text-white");

  return (
    <nav aria-label="Main" className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#050606]/90 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between px-4 md:px-8">
        <Link href="/" className="group flex items-center gap-3 py-2">
          <HKLogo />
          <span className={`${item} hidden text-white sm:inline`}>Harsh Khetia</span>
        </Link>
        <div className="flex items-center gap-5">
          {menu.map((l) => (
            <Link key={l.href} href={l.href} className={`${item} hidden py-3 md:inline ${tone(l.href)}`}>{l.label}</Link>
          ))}
          {!shop && <a href="/harsh-khetia-cv.pdf" className={`${item} py-3 text-white/70 hover:text-white`}>Résumé</a>}
          <Link href="/contact" className={`${item} border border-white/30 px-3 py-2 hover:border-teal-300 hover:text-teal-200 ${pathname === "/contact" ? "text-teal-300" : "text-white/90"}`}>Contact</Link>
          <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`${item} py-3 text-white/70 md:hidden`}>{open ? "Close" : "Menu"}</button>
        </div>
      </div>
      {open && (
        <ul className="border-t border-white/10 px-5 py-2 md:hidden">
          {menu.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className={`${item} block py-3 ${tone(l.href)}`}>{l.label}</Link></li>
          ))}
        </ul>
      )}
    </nav>
  );
}
