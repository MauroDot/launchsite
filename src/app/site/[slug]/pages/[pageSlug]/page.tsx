import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteRenderer } from "@/components/site-renderer";
import { getPublicProject } from "@/lib/project-repository";
import { publicSubpageMetadata } from "@/lib/public-site-page-seo";
import { findPublishedSitePage, isSitePageSlug } from "@/lib/site-pages";

type Props = { params: Promise<{ slug: string; pageSlug: string }> };
export const dynamic = "force-dynamic";

async function resolvePage({ params }: Props) {
  const { slug, pageSlug } = await params;
  if (!isSitePageSlug(pageSlug)) return null;
  const project = await getPublicProject(slug);
  const page = findPublishedSitePage(project?.siteSettings.pages, pageSlug);
  return project && page ? { project, page, pagesBase: `/site/${slug}` } : null;
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const result = await resolvePage(props);
  return result ? publicSubpageMetadata(result.project, result.page) : {};
}

export default async function PublicSiteSubpage(props: Props) {
  const result = await resolvePage(props);
  if (!result) notFound();
  return <main className="public-site"><SiteRenderer project={result.project} activePage={result.page} pagesBase={result.pagesBase} trackAnalytics /></main>;
}
