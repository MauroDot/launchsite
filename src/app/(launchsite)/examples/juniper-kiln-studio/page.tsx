import type { Metadata } from "next";
import { BuilderExampleNote } from "@/components/builder-example-feature";
import { SiteRenderer } from "@/components/site-renderer";
import { getAppUrl } from "@/lib/app-url";
import { builderExample, buildFeaturedExample } from "@/lib/featured-builder-example";

export const metadata: Metadata = {
  title: "Juniper & Kiln Studio | LaunchSite Example",
  description: builderExample.description,
  alternates: { canonical: builderExample.href },
};

export default function BuilderExampleHome() {
  return <><BuilderExampleNote /><SiteRenderer project={buildFeaturedExample(getAppUrl())} pagesBase={builderExample.href} /></>;
}
