"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const LabScene = dynamic(() => import("./lab-scene"), { ssr: false });

/** The particle field, mounted after the page has painted so the text is never waiting on it. */
export default function LabCanvas() {
  const [ready, setReady] = useState(false);
  // the words come first: three.js is fetched and started once the page has loaded and is idle
  const [start, setStart] = useState(false);
  useEffect(() => {
    let timer = 0;
    const go = () => { timer = window.setTimeout(() => setStart(true), window.innerWidth < 768 ? 1200 : 150); };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go, { once: true });
    return () => { window.removeEventListener("load", go); window.clearTimeout(timer); };
  }, []);
  return (
    <div className={`pointer-events-none fixed inset-0 transition-opacity duration-1000 ${ready ? "opacity-100 max-xl:opacity-40" : "opacity-0"}`}>
      {start && <LabScene onReady={() => setReady(true)} />}
    </div>
  );
}
