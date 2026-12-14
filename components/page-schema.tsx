const SITE = "https://www.harshkhetia.dev";

interface Props {
  type?: "WebPage" | "AboutPage" | "CollectionPage" | "ContactPage" | "Service";
  name: string;
  description: string;
  path: string;
}

/** Structured data for a page, plus its breadcrumb trail. */
export default function PageSchema({ type = "WebPage", name, description, path }: Props) {
  const url = `${SITE}${path}`;
  const owner = { "@type": "Person", name: "Harsh Khetia", url: SITE };
  const parts = path.split("/").filter(Boolean);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        name,
        description,
        url,
        ...(type === "Service" ? { provider: owner } : { author: owner }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE },
          ...parts.map((part, i) => ({
            "@type": "ListItem",
            position: i + 2,
            name: i === parts.length - 1 ? name : part.replace(/-/g, " "),
            item: `${SITE}/${parts.slice(0, i + 1).join("/")}`,
          })),
        ],
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
