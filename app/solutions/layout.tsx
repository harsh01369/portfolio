import type { Metadata } from "next";

/** Sales pages for small businesses. They stay reachable for links already sent, but search engines are asked to leave them out. */
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
