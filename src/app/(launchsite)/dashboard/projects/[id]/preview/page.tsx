import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteRenderer } from "@/components/site-renderer";
import { getProject } from "@/lib/project-repository";

export const dynamic = "force-dynamic";

export default async function ProjectPreviewPage({ params, searchParams }: { params: Promise<{ id: string }>; searchParams?: Promise<{ page?: string | string[] }> }) {
  const { id } = await params;
  let project: Awaited<ReturnType<typeof getProject>> | undefined;
  try { project = await getProject(id); } catch (error) { if (error instanceof Error && error.message === "NOT_FOUND") notFound(); console.error("Unable to load website preview", { projectId: id, error }); }
  if (project === undefined) return <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8"><h1 className="text-3xl font-semibold">This preview is temporarily unavailable.</h1><p className="mt-4 text-slate-600">We couldn’t retrieve the saved project. Please try again shortly.</p></section>;
  if (!project) notFound();
  const { page } = (await searchParams) ?? {};
  const pages = project.siteSettings?.pages ?? [];
  const activePage = typeof page === "string" ? pages.find((item) => item.slug === page) : undefined;
  if (page && !activePage) notFound();
  const previewUrl = `/dashboard/projects/${project.id}/preview`;
  return <><div className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-5 py-3 backdrop-blur sm:px-8"><div className="mx-auto flex max-w-6xl items-center justify-between gap-4"><p className="truncate text-sm font-semibold text-slate-700">Previewing {project.business.businessName}{(project.isDemo || project.isUnassignedSample) && <span className="ml-2 rounded-full bg-lime-100 px-2 py-1 text-xs text-lime-800">{project.isUnassignedSample ? "Unassigned sample" : "Demo site"}</span>}</p><Link className="shrink-0 rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800" href={`/dashboard/projects/${project.id}`}>← Return to project</Link></div></div>{pages.length > 0 && <nav aria-label="Preview website pages" className="mx-auto flex max-w-6xl flex-wrap gap-2 bg-white px-5 py-3 text-sm">
    <Link className="rounded border px-3 py-2" href={previewUrl} aria-current={!activePage ? "page" : undefined}>Home</Link>
    {pages.map((item) => <Link className="break-all rounded border px-3 py-2" key={item.slug} href={`${previewUrl}?page=${encodeURIComponent(item.slug)}`} aria-current={activePage?.slug === item.slug ? "page" : undefined}>{item.title}</Link>)}
  </nav>}<SiteRenderer project={project} activePage={activePage} /></>;
}
