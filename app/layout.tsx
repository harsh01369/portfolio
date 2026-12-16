import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Analytics from "@/components/analytics";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import ScrollToTop from "@/components/scroll-to-top";
import { ChromeGate, MainFrame } from "@/components/chrome-gate";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const viewport = { themeColor: "#050606" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.harshkhetia.dev"),
  title: {
    default: "Harsh Khetia | Full Stack Developer",
    template: "%s | Harsh Khetia",
  },
  description:
    "Full Stack Developer and AI Engineer with experience building scalable web applications, payment systems, and AI pipelines. Working between Manchester, UK and India.",
  keywords: [
    "Harsh Khetia",
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Node.js",
  ],
  authors: [{ name: "Harsh Khetia" }],
  creator: "Harsh Khetia",
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: "https://www.harshkhetia.dev",
    siteName: "Harsh Khetia",
    title: "Harsh Khetia | Full Stack Developer",
    description:
      "Full Stack Developer and AI Engineer building scalable web applications, payment systems, and AI pipelines.",
    images: [
      {
        url: "/og-card.png",
        width: 1200,
        height: 630,
        alt: "Harsh Khetia, full-stack and AI engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Harsh Khetia | Full Stack Developer",
    description:
      "Full Stack Developer and AI Engineer building scalable web applications, payment systems, and AI pipelines.",
    images: ["/og-card.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-bg text-text-primary font-sans antialiased" suppressHydrationWarning>
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-white focus:px-4 focus:py-2 focus:text-black">Skip to content</a>
        <ChromeGate>
          <ScrollToTop />
          <Navbar />
        </ChromeGate>
        <MainFrame>{children}</MainFrame>
        <ChromeGate>
          <Footer />
        </ChromeGate>
      </body>
      <Analytics />
    </html>
  );
}
