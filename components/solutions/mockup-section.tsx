"use client";

import { useState } from "react";
import type { IndustryConfig, SolutionConfig } from "@/data/solutions-config";
import MockupFrame from "./mockups/mockup-frame";
import DentalMockup from "./mockups/dental-mockup";
import TattooMockup from "./mockups/tattoo-mockup";
import TradesMockup from "./mockups/trades-mockup";
import SalonMockup from "./mockups/salon-mockup";
import PetCareMockup from "./mockups/pet-care-mockup";
import RestaurantMockup from "./mockups/restaurant-mockup";
import CafeMockup from "./mockups/cafe-mockup";
import FitnessMockup from "./mockups/fitness-mockup";
import PhotographyMockup from "./mockups/photography-mockup";
import MovingMockup from "./mockups/moving-mockup";
import AutomotiveMockup from "./mockups/automotive-mockup";
import MedSpaMockup from "./mockups/med-spa-mockup";
import LiveChatPanel from "./live-chat-panel";
import { tag, h2 } from "./ui";

const mockups: Record<string, React.ComponentType> = {
  medico: DentalMockup, tattoo: TattooMockup, trades: TradesMockup,
  salon: SalonMockup, "pet-care": PetCareMockup, restaurant: RestaurantMockup,
  cafe: CafeMockup, fitness: FitnessMockup, photography: PhotographyMockup,
  moving: MovingMockup, automotive: AutomotiveMockup, "med-spa": MedSpaMockup,
};

export default function MockupSection({ industry, solution }: { industry: IndustryConfig; solution: SolutionConfig }) {
  const [vp, setVp] = useState<"desktop" | "mobile">("desktop");
  const Comp = mockups[industry.slug];

  const label = industry.label.toLowerCase();
  const kind = industry.slug === "medico" ? industry.businessNoun : label.endsWith(industry.businessNoun) ? label : `${label} ${industry.businessNoun}`;

  return (
    <section id="mockup-section" className="scroll-mt-32 border-b border-white/10 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className={tag}>example site</p>
            <h2 className={h2}>A {kind} website, as an example.</h2>
            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/65">A made-up business, built to show the style. Its chat is live, so ask it something.</p>
          </div>
          <div className="flex gap-1">
            {(["desktop", "mobile"] as const).map((v) => (
              <button key={v} type="button" aria-pressed={vp === v} onClick={() => setVp(v)} className={`border px-3 py-2 font-mono text-[11px] uppercase tracking-wider transition ${vp === v ? "border-white bg-white text-black" : "border-white/25 text-white/70 hover:text-white"}`}>
                {v === "desktop" ? "Desktop" : "Phone"}
              </button>
            ))}
          </div>
        </div>
        <div className="demo-light relative mx-auto mt-8 max-w-4xl">
          <MockupFrame url={`your${industry.businessNoun}.com`} viewport={vp}>
            {Comp ? <Comp /> : <p className="p-16 text-center text-sm">An example is available on a call.</p>}
          </MockupFrame>
          <LiveChatPanel industry={industry} solutionSlug={solution.slug} />
        </div>
      </div>
    </section>
  );
}