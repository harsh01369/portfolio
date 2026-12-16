"use client";

import { usePathname } from "next/navigation";

/** The shared menu, footer and room background are hidden on the home page, which draws its own frame. */
export function ChromeGate({ children }: { children: React.ReactNode }) {
  return usePathname() === "/" ? null : <>{children}</>;
}

export function MainFrame({ children }: { children: React.ReactNode }) {
  // the home page brings its own <main>
  return usePathname() === "/" ? <div id="content">{children}</div> : <main id="content" className="pt-16">{children}</main>;
}
