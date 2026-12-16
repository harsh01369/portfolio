"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useEffect, useState } from "react";

/** Counted on the real domain only, so local and preview visits stay out of the numbers. */
export default function Analytics() {
  const [live, setLive] = useState(false);
  useEffect(() => setLive(window.location.hostname.endsWith("harshkhetia.dev")), []);
  return live ? <GoogleAnalytics gaId="G-Z8FD4KW1PQ" /> : null;
}
