import "server-only";
import type { Metadata } from "next";
import type { PublicSite } from "@/lib/public-site";
import { publicSiteSeo } from "@/lib/seo";
import type { SitePage } from "@/lib/site-pages";

export function publicSubpageMetadata(project: PublicSite, page: SitePage): Metadata {
  const siteSeo = publicSiteSeo(project);
  const title = `${page.title} | ${project.business.businessName}`;
  const description = page.body ? page.body.replace(/\s+/g, " ").slice(0, 160) : undefined;
  const url = `${siteSeo.canonicalUrl}/pages/${page.slug}`;
  return {
    title: { absolute: title },
    description,
    robots: siteSeo.robots,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "website", ...(siteSeo.image ? { images: [{ url: siteSeo.image }] } : {}) },
  };
}
