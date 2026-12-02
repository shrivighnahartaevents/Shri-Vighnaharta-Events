import { faq, mainNavigation, services, siteConfig } from "@/data/site-config";

export const publicPaths = [
  ...mainNavigation.map(({ href }) => href),
  ...services.map(({ slug }) => `/services/${slug}`),
  "/privacy-policy",
  "/terms-and-conditions",
];

export function pageHead(
  title: string,
  description: string,
  path: string,
  image?: string,
  index = true,
) {
  const fullTitle = `${title} | ${siteConfig.name}`;
  const canonical = siteConfig.origin ? new URL(path, siteConfig.origin).href : undefined;
  const preview = image && siteConfig.origin ? new URL(image, siteConfig.origin).href : undefined;

  return {
    meta: [
      { title: fullTitle },
      { name: "description", content: description },
      { property: "og:title", content: fullTitle },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: siteConfig.name },
      { name: "twitter:card", content: preview ? "summary_large_image" : "summary" },
      { name: "twitter:title", content: fullTitle },
      { name: "twitter:description", content: description },
      ...(canonical ? [{ property: "og:url", content: canonical }] : []),
      ...(preview
        ? [
            { property: "og:image", content: preview },
            { name: "twitter:image", content: preview },
          ]
        : []),
      ...(index ? [] : [{ name: "robots", content: "noindex" }]),
    ],
    links: canonical ? [{ rel: "canonical", href: canonical }] : [],
  };
}

export const businessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: siteConfig.name,
  url: siteConfig.origin || undefined,
  telephone: siteConfig.phoneDisplay,
  address: siteConfig.address || undefined,
  email: siteConfig.email || undefined,
  sameAs: [
    ...siteConfig.socialLinks.map(({ href }) => href),
    ...(siteConfig.googleBusinessUrl ? [siteConfig.googleBusinessUrl] : []),
  ],
};

export const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map(([name, text]) => ({
    "@type": "Question",
    name,
    acceptedAnswer: { "@type": "Answer", text },
  })),
};
