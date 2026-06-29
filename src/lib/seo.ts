import { siteConfig } from "@/constants/site";
import { skillGroups } from "@/content/skills";
import { experience } from "@/content/experience";

/**
 * Person + ProfilePage JSON-LD for rich results. Kept in one place so the
 * structured data stays consistent with site config and content.
 */
export function buildPersonJsonLd() {
  const skills = Array.from(
    new Set(skillGroups.flatMap((g) => g.skills))
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    email: `mailto:${siteConfig.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: [siteConfig.social.github, siteConfig.social.linkedin],
    knowsAbout: skills,
    worksFor: experience.map((e) => ({
      "@type": "Organization",
      name: e.company,
    })),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "University of Mumbai",
    },
  };
}

export function buildWebsiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${siteConfig.name} — ${siteConfig.role}`,
    url: siteConfig.url,
    inLanguage: "en",
    author: { "@type": "Person", name: siteConfig.name },
  };
}
