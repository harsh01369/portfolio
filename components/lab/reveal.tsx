"use client";

import { motion } from "framer-motion";

/**
 * Lines rise out of a mask as they enter the view. The text is in the page either way.
 * The mask is what gets watched: the line itself starts fully clipped, so the browser
 * would never report it as being in view.
 */
export default function Reveal({ children, delay = 0, as = "div", className = "" }: { children: React.ReactNode; delay?: number; as?: "div" | "p" | "h2" | "h1" | "li"; className?: string }) {
  const M = motion[as];
  return (
    <motion.div className="lab-reveal overflow-hidden pb-[0.08em]" initial="below" whileInView="shown" viewport={{ once: true, margin: "0px 0px -6% 0px" }}>
      <M className={className} variants={{ below: { y: "110%", opacity: 0 }, shown: { y: 0, opacity: 1 } }} transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </M>
    </motion.div>
  );
}
