"use client";

import { useId, useState } from "react";
import { isSitePageSlug, maxSitePages, maxSitePageSlug, maxSitePageTitle, maxSitePageBody, sitePageSectionIds, type SitePage } from "@/lib/site-pages";
import type { SiteSectionId } from "@/lib/website-types";

const input = "mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm";
const button = "rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:opacity-45";
const starters = {
  About: ["about", "benefits"],
  Services: ["services"],
  Gallery: ["work"],
  FAQ: ["faq"],
  Contact: ["contact"],
  Custom: [],
} satisfies Record<string, SiteSectionId[]>;
const labels: Record<SiteSectionId, string> = {
  hero: "Main headline", services: "Services", about: "About", benefits: "Benefits",
  work: "Gallery", testimonials: "Testimonials", faq: "FAQ", contact: "Contact",
};
const slugOf = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 64).replace(/-$/, "");

export function SitePageEditor({
  pages, active, setActive, onChange,
}: {
  pages: SitePage[]; active: number | null; setActive: (index: number | null) => void; onChange: (pages: SitePage[]) => void;
}) {
  const starterId = useId();
  const [starter, setStarter] = useState<keyof typeof starters>("About");
  const [confirmRemoval, setConfirmRemoval] = useState<number | null>(null);
  const page = active === null ? undefined : pages[active];
  function add() {
    if (pages.length >= maxSitePages) return;
    const title = starter === "Custom" ? "New page" : starter;
    const base = slugOf(title);
    let slug = base;
    for (let i = 2; pages.some((p) => p.slug === slug); i += 1) slug = `${base}-${i}`;
    onChange([...pages, { title, slug, body: "", sections: [...starters[starter]] }]);
    setConfirmRemoval(null);
    setActive(pages.length);
  }
  function edit(index: number, next: SitePage) {
    onChange(pages.map((p, i) => i === index ? next : p));
  }
  function move(index: number, delta: -1 | 1) {
    const target = index + delta;
    if (target < 0 || target >= pages.length) return;
    const next = [...pages];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
    setConfirmRemoval(null);
    setActive(target);
  }
  function remove(index: number) {
    onChange(pages.filter((_, i) => i !== index));
    setConfirmRemoval(null);
    setActive(pages.length > 1 ? Math.min(index, pages.length - 2) : null);
  }
  const slugError = page && (!isSitePageSlug(page.slug)
    ? "Use lowercase letters, numbers, and single hyphens."
    : pages.some((p, i) => i !== active && p.slug === page.slug) ? "Another page already uses this address." : null);
  return (
    <section className="space-y-4" aria-labelledby="website-pages-heading">
      <div>
        <h2 className="font-semibold" id="website-pages-heading">Pages</h2>
        <p className="mt-1 text-sm text-slate-600">Add up to eight pages alongside Home. Save them as drafts, then publish them when ready.</p>
      </div>
      <div className="flex flex-wrap items-end gap-2">
        <label htmlFor={starterId} className="flex-1 text-sm font-medium">Start from
          <select id={starterId} className={input} value={starter} onChange={(event) => setStarter(event.target.value as keyof typeof starters)}>
            {Object.keys(starters).map((name) => <option key={name}>{name}</option>)}
          </select>
        </label>
        <button className={button} type="button" disabled={pages.length >= maxSitePages} onClick={add}>+ Add page</button>
      </div>
      {pages.length > 0 && (
        <ul aria-label="Draft page order" className="space-y-1">
          {pages.map((item, index) => <li key={index} className="min-w-0">
            <button
              aria-pressed={index === active}
              className={`w-full break-words rounded-lg border px-3 py-2 text-left text-sm ${index === active ? "border-slate-800 bg-slate-50" : "border-transparent"}`}
              onClick={() => { setActive(index); setConfirmRemoval(null); }}
              type="button"
            >{item.title || "Untitled page"}<span className="block break-all text-xs text-slate-500">/pages/{item.slug}</span></button>
          </li>)}
        </ul>
      )}
      {page && active !== null && (
        <div className="space-y-4 rounded-xl border border-slate-200 p-3">
          <label className="block text-sm font-medium">Page title<input className={input} maxLength={maxSitePageTitle} value={page.title} onChange={(e) => edit(active, { ...page, title: e.target.value })} /></label>
          <label className="block text-sm font-medium">Page address<input aria-invalid={!!slugError} className={input} autoCapitalize="none" spellCheck={false} maxLength={maxSitePageSlug} value={page.slug} onChange={(e) => edit(active, { ...page, slug: e.target.value })} /></label>
          {slugError && <p className="text-sm text-rose-700">{slugError}</p>}
          <label className="block text-sm font-medium">Page text<textarea className={`${input} min-h-28`} maxLength={maxSitePageBody} value={page.body} onChange={(e) => edit(active, { ...page, body: e.target.value })} placeholder="Write the introduction or the full page." /></label>
          <fieldset>
            <legend className="text-sm font-medium">Reuse website sections (optional)</legend>
            <p className="mt-1 text-xs text-slate-600">Sections use your existing website copy. You can also make a page with just your own text.</p>
            <div className="mt-2 grid gap-1 sm:grid-cols-2">
              {sitePageSectionIds.map((id) => (
                <label key={id} className="flex min-h-8 items-center gap-2 text-sm">
                  <input checked={page.sections.includes(id)} type="checkbox" onChange={() => edit(active, { ...page, sections: page.sections.includes(id) ? page.sections.filter((v) => v !== id) : [...page.sections, id] })} />{labels[id]}
                </label>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <button className={button} disabled={active === 0} type="button" onClick={() => move(active, -1)}>Move up</button>
            <button className={button} disabled={active === pages.length - 1} type="button" onClick={() => move(active, 1)}>Move down</button>
            {confirmRemoval === active ? <>
              <button className={`${button} text-rose-800`} type="button" onClick={() => remove(active)}>Confirm remove</button>
              <button className={button} type="button" onClick={() => setConfirmRemoval(null)}>Keep page</button>
            </> : <button className={`${button} text-rose-800`} type="button" onClick={() => setConfirmRemoval(active)}>Remove page</button>}
          </div>
          {confirmRemoval === active && <p role="status" className="text-xs text-slate-600">This removes the draft. A previously published copy stays live until you publish your updates.</p>}
        </div>
      )}
    </section>
  );
}
