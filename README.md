# akod-astro-seo-consent-kit

Lightweight, zero-dependency TypeScript utilities for **Astro** websites that combine:

1. **Connected JSON-LD `@graph` Entity Schema** (`Organization` -> `WebSite` -> `WebPage` -> `BreadcrumbList` -> `FAQPage`) for **Technical SEO & GEO (AI Search)**.
2. **Privacy-First Google Consent Mode v2 + Microsoft Clarity Consent API v2** inline bootstrap that runs synchronously before GTM, GA4, or Clarity set cookies.

Built and open-sourced by **[AKOD](https://akod.tech/en)** (Istanbul, Türkiye).

---

## Why This Exists
- **AI Search & Rich Results:** Disconnected `<script type="application/ld+json">` blocks fragment entity identity. Linking nodes via stable `@id` URIs inside a single server-rendered `@graph` makes pages unambiguous to both Googlebot and LLM crawlers. Read our full engineering guide: [Schema Markup & JSON-LD Guide for SEO & GEO](https://akod.tech/en/blog/schema-markup-json-ld-seo-geo-guide).
- **Privacy & Behavioral Analytics Without Signal Loss:** Running Google Consent Mode v2 and Microsoft Clarity `consentv2` from a single local-storage consent state keeps analytics compliant under KVKK & GDPR. Read our blueprint: [Server-Side Tracking, Consent Mode v2 & Meta CAPI Guide](https://akod.tech/en/blog/server-side-tracking-consent-mode-v2-meta-capi-guide).

> **Benchmark your site in 2 minutes (free, no signup):** Try the **[AKOD SEO, GEO & CRO Readiness Scorecard](https://akod.tech/en/tools/seo-geo-readiness-scorecard)**.

---

## Quick Start

### 1. Connected JSON-LD `@graph`
```ts
import { buildConnectedGraph } from "./src/jsonLdGraph";

const graph = buildConnectedGraph({
  siteUrl: "https://example.com",
  orgName: "Acme Corp",
  pageUrl: "https://example.com/services/technical-seo",
  pageTitle: "Technical SEO Services",
  description: "Crawlability, indexing, Core Web Vitals, and JSON-LD engineering.",
  inLanguage: "en-US",
  breadcrumbs: [
    { name: "Home", item: "https://example.com/" },
    { name: "Technical SEO" },
  ],
  faqs: [
    { question: "Why use @graph?", answer: "It links Organization, WebPage, and FAQ nodes via stable @id references." },
  ],
});
```

### 2. Consent Mode v2 + Microsoft Clarity Consent v2 Bootstrap
Render `buildConsentBootstrap()` in `<head>` **before** GTM and Clarity:

```astro
---
import { buildConsentBootstrap, syncConsentUpdate } from "./src/consentModeClarity";
---
<script is:inline set:html={buildConsentBootstrap("site_consent")} />
```

When a visitor updates cookie preferences in your banner, call `syncConsentUpdate(analyticsGranted, marketingGranted)` to synchronize both `gtag("consent", "update", ...)` and `window.clarity("consentv2", ...)`.

---

## License
MIT © [AKOD](https://akod.tech)
