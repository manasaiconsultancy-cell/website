import { SITE_CONFIG } from "@/lib/site-config";

/**
 * Organization / ProfessionalService schema.
 * Include in the root layout for site-wide structured data.
 */
 export function OrganizationSchema() {
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressCountry: SITE_CONFIG.address.country,
  };
  if (SITE_CONFIG.address.street) address.streetAddress = SITE_CONFIG.address.street;
  if (SITE_CONFIG.address.city) address.addressLocality = SITE_CONFIG.address.city;
  if (SITE_CONFIG.address.state) address.addressRegion = SITE_CONFIG.address.state;
  if (SITE_CONFIG.address.zip) address.postalCode = SITE_CONFIG.address.zip;

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    logo: `${SITE_CONFIG.url}/logo.png`,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    address,
    sameAs: Object.values(SITE_CONFIG.social).filter(Boolean),
    serviceType: SITE_CONFIG.services,
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
    knowsAbout: SITE_CONFIG.expertise,
  };

  if (SITE_CONFIG.phone) schema.telephone = SITE_CONFIG.phone;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * WebSite schema with search action.
 * Helps search engines understand site structure.
 */
export function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Service schema — use on individual service pages.
 */
export function ServiceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url,
    provider: {
      "@type": "ProfessionalService",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    areaServed: {
      "@type": "Country",
      name: "United States",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * FAQ schema — use on the FAQ page.
 * Helps content appear in FAQ rich results and AI answers.
 */
export function FAQSchema({
  questions,
}: {
  questions: { question: string; answer: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Article/BlogPosting schema — use on blog post pages.
 */
export function ArticleSchema({
  title,
  description,
  url,
  datePublished,
  dateModified,
  authorName,
  image,
}: {
  title: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified?: string;
  authorName: string;
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    url,
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      "@type": "Person",
      name: authorName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
      ...(image && { logo: { "@type": "ImageObject", url: `${SITE_CONFIG.url}/logo.png` } }),
    },
    ...(image && { image }),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
