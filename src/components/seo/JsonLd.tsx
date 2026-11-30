import React from "react";
import { CONTACT_CONFIG, SITE_META } from "@/data/site";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getOrganizationSchema() {
  const sameAs = [CONTACT_CONFIG.instagramUrl, CONTACT_CONFIG.facebookUrl].filter(
    Boolean
  );

  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    name: "Annamar Construction",
    description: SITE_META.defaultDescription,
    url: SITE_META.baseUrl,
    slogan: SITE_META.tagline,
    image: `${SITE_META.baseUrl}${SITE_META.ogImage}`,
    founder: {
      "@type": "Person",
      name: SITE_META.ceoName,
      jobTitle: SITE_META.ceoTitle,
    },
  };

  if (CONTACT_CONFIG.phone) {
    schema.telephone = CONTACT_CONFIG.phone;
  }
  if (CONTACT_CONFIG.email) {
    schema.email = CONTACT_CONFIG.email;
  }
  if (CONTACT_CONFIG.address) {
    schema.address = {
      "@type": "PostalAddress",
      streetAddress: CONTACT_CONFIG.address,
    };
  }
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

export function getBreadcrumbSchema(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${SITE_META.baseUrl}${item.path}`,
    })),
  };
}
