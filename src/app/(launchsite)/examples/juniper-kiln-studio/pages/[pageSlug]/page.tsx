import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BuilderExampleNote } from "@/components/builder-example-feature";
import { SiteRenderer } from "@/components/site-renderer";
import { getAppUrl } from "@/lib/app-url";
import { builderExample, buildFeaturedExample } from "@/lib/featured-builder-example";
import { findPublishedSitePage } from "@/lib/site-pages";

type Props = { params: Promise<{ pageSlug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return buildFeaturedExample(getAppUrl()).siteSettings.pages?.map(({ slug }) => ({ pageSlug: slug })) ?? [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pageSlug } = await params;
  const page = findPublishedSitePage(buildFeaturedExample(getAppUrl()).siteSettings.pages, pageSlug);
  if (!page) return {};
  return { title: `${page.title} | ${builderExample.name}`, description: page.body.slice(0, 160), alternates: { canonical: `${builderExample.href}/pages/${page.slug}` } };
}

export default async function BuilderExamplePage({ params }: Props) {
  const project = buildFeaturedExample(getAppUrl());
  const page = findPublishedSitePage(project.siteSettings.pages, (await params).pageSlug);
  if (!page) notFound();
  return <><BuilderExampleNote /><SiteRenderer project={project} pagesBase={builderExample.href} activePage={page} /></>;
}
