import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";

const BASE_URL = "https://www.harshkhetia.dev";

// what search results have room for
function fit(text: string, max: number) {
  const t = text.trim();
  if (t.length <= max) return t;
  const sentences = t.split(/(?<=[.!?])\s+/);
  let out = "";
  for (const s of sentences) {
    if ((out + " " + s).trim().length > max) break;
    out += " " + s;
  }
  if (out.trim().length >= 70) return out.trim();
  const cut = t.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:-]+$/, "") + "…";
}

function pageTitle(title: string): Metadata["title"] {
  if (title.includes("Harsh Khetia")) return { absolute: fit(title, 65) };
  return `${title} | Harsh Khetia`.length <= 65 ? title : { absolute: fit(title, 65) };
}

const DEFAULT_IMAGE = {
  url: "/og-card.png",
  width: 1200,
  height: 630,
  alt: "Harsh Khetia, full-stack and AI engineer",
};

// each page's own share card, drawn by scripts/og_cards.py; the site card until there is one
function shareCard(path: string) {
  const name = path.replace(/^\//, "").replace(/\//g, "--");
  return name && existsSync(join(process.cwd(), "public", "og", `${name}.jpg`)) ? `/og/${name}.jpg` : null;
}

export function createMetadata({
  title,
  description,
  path = "",
  image,
}: {
  title: string;
  description: string;
  path?: string;
  image?: string;
}): Metadata {
  const url = `${BASE_URL}${path}`;
  const summary = fit(description.length < 70 ? `${description.replace(/[.\s]+$/, "")}. By Harsh Khetia, full stack and AI engineer.` : description, 160);
  // A page's openGraph replaces the one in the root layout, so every field
  // the preview card needs has to be set here too.
  const own = image ?? shareCard(path);
  const card = own ? { url: own, width: 1200, height: 630, alt: title } : DEFAULT_IMAGE;
  return {
    title: pageTitle(title),
    description: summary,
    openGraph: {
      type: "website",
      locale: "en_GB",
      siteName: "Harsh Khetia",
      title,
      description: summary,
      url,
      images: [card],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: summary,
      images: [card.url],
    },
    alternates: {
      canonical: url,
    },
  };
}

export function createJsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  };
}

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Harsh Khetia",
  url: BASE_URL,
  image: `${BASE_URL}/og-card.png`,
  jobTitle: "Full Stack Developer & AI Engineer",
  address: [
    { "@type": "PostalAddress", addressLocality: "Manchester", addressCountry: "GB" },
    { "@type": "PostalAddress", addressCountry: "IN" },
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "University Academy 92 (Lancaster University)",
  },
  knowsAbout: [
    "React", "Next.js", "TypeScript", "Node.js", "Python",
    "PostgreSQL", "MongoDB", "Express", "AI/ML Pipelines", "Payment Integration",
  ],
  sameAs: [
    "https://github.com/harsh01369",
    "https://linkedin.com/in/harsh-khetia111",
  ],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Harsh Khetia",
  url: BASE_URL,
  description:
    "Full Stack Developer and AI Engineer building scalable web applications, payment systems, and AI pipelines.",
  author: {
    "@type": "Person",
    name: "Harsh Khetia",
  },
};

export function blogPostJsonLd({
  title,
  description,
  date,
  slug,
  updatedOnly,
}: {
  updatedOnly?: boolean;
  title: string;
  description: string;
  date: string;
  slug: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    ...(updatedOnly ? {} : { datePublished: date }),
    dateModified: date,
    url: `${BASE_URL}/blog/${slug}`,
    mainEntityOfPage: `${BASE_URL}/blog/${slug}`,
    image: `${BASE_URL}/og-card.png`,
    author: {
      "@type": "Person",
      name: "Harsh Khetia",
      url: BASE_URL,
    },
    publisher: {
      "@type": "Person",
      name: "Harsh Khetia",
      url: BASE_URL,
    },
  };
}
