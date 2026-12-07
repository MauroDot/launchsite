import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { SiteRenderer } from "@/components/site-renderer";
import { getPublicProjectByDomain } from "@/lib/project-repository";
import { publicSubpageMetadata } from "@/lib/public-site-page-seo";
import { findPublishedSitePage, isSitePageSlug } from "@/lib/site-pages";

type Props = { params: Promise<{ hostname: string; pageSlug: string }> };
export const dynamic = "force-dynamic";

async function resolvePage({ params }: Props) {
  const { hostname, pageSlug } = await params;
  const domain = hostname.toLowerCase().replace(/\.$/, "");
  const requestHost = (await headers()).get("host")?.split(":", 1)[0]?.toLowerCase().replace(/\.$/, "");
  if (!isSitePageSlug(pageSlug) || requestHost !== domain) return null;
  const project = await getPublicProjectByDomain(domain);
  const page = findPublishedSitePage(project?.siteSettings.pages, pageSlug);
  return project && page ? { project, page } : null;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const result = await resolvePage(props);
  return result ? publicSubpageMetadata(result.project, result.page) : {};
}

export default async function CustomDomainSubpage(props: Props) {
  const result = await resolvePage(props);
  if (!result) notFound();
  return <main className="public-site"><SiteRenderer project={result.project} activePage={result.page} pagesBase="" trackAnalytics /></main>;
}
