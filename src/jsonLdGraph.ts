export type BreadcrumbItem = { name: string; item?: string };
export type FaqItem = { question: string; answer: string };

export type GraphInput = {
  siteUrl: string;
  orgName: string;
  pageUrl: string;
  pageTitle: string;
  description: string;
  inLanguage?: string;
  sameAs?: string[];
  breadcrumbs?: BreadcrumbItem[];
  faqs?: FaqItem[];
};

/**
 * Builds a single connected JSON-LD @graph linking Organization, WebSite,
 * WebPage, BreadcrumbList, and optional FAQPage via stable @id references.
 * Guide: https://akod.tech/en/blog/schema-markup-json-ld-seo-geo-guide
 */
export function buildConnectedGraph(input: GraphInput): Record<string, unknown> {
  const base = input.siteUrl.replace(/\/+$/, "");
  const orgId = `${base}/#organization`;
  const siteId = `${base}/#website`;
  const pageId = `${input.pageUrl}#webpage`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": orgId,
      name: input.orgName,
      url: base,
      ...(input.sameAs?.length ? { sameAs: input.sameAs } : {}),
    },
    {
      "@type": "WebSite",
      "@id": siteId,
      url: base,
      name: input.orgName,
      publisher: { "@id": orgId },
    },
    {
      "@type": "WebPage",
      "@id": pageId,
      url: input.pageUrl,
      name: input.pageTitle,
      description: input.description,
      inLanguage: input.inLanguage ?? "en-US",
      isPartOf: { "@id": siteId },
      about: { "@id": orgId },
    },
  ];

  if (input.breadcrumbs?.length) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${input.pageUrl}#breadcrumb`,
      itemListElement: input.breadcrumbs.map((b, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: b.name,
        ...(b.item ? { item: b.item } : {}),
      })),
    });
  }

  if (input.faqs?.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${input.pageUrl}#faq`,
      mainEntity: input.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
