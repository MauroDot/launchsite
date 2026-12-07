import { siteSectionIds, type SitePage, type SiteSectionId } from "./website-types";

export type { SitePage } from "./website-types";
export const maxSitePages = 8;
export const maxSitePageSlug = 64;
export const maxSitePageTitle = 80;
export const maxSitePageBody = 4000;
export const sitePageSectionIds = siteSectionIds.filter((section) => section !== "hero");

export function isSitePageSlug(value: unknown): value is string {
  return typeof value === "string" && value.length <= maxSitePageSlug && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

type Validation = { ok: true; pages: SitePage[] } | { ok: false; message: string };

export function validateSitePages(value: unknown): Validation {
  if (value === undefined) return { ok: true, pages: [] };
  if (!Array.isArray(value) || value.length > maxSitePages) return { ok: false, message: `Use at most ${maxSitePages} additional pages.` };
  const pages: SitePage[] = [];
  const slugs = new Set<string>();
  for (const page of value) {
    if (!page || typeof page !== "object" || Array.isArray(page)) {
      return { ok: false, message: "A page has invalid content." };
    }
    const { slug, title, body, sections } = page as Record<string, unknown>;
    if (!isSitePageSlug(slug)) return { ok: false, message: "Page URLs need 1–64 lowercase letters, numbers, and single hyphens." };
    if (slugs.has(slug)) return { ok: false, message: "Each page needs a different URL." };
    if (typeof title !== "string" || title.length > maxSitePageTitle || !title.trim() ||
      Array.from(title).some((char) => { const code = char.charCodeAt(0); return code < 32 || (code >= 127 && code <= 159) || code === 8232 || code === 8233; })) {
      return { ok: false, message: "Each page needs a title of 1–80 characters on one line." };
    }
    if (typeof body !== "string" || body.length > maxSitePageBody ||
      Array.from(body).some((char) => char.charCodeAt(0) === 127 || (char.charCodeAt(0) < 32 && !"\n\r\t".includes(char)))) {
      return { ok: false, message: "Keep page text to 4,000 characters." };
    }
    if (!Array.isArray(sections) || sections.length > sitePageSectionIds.length ||
      ![...sections].every((section) => sitePageSectionIds.includes(section)) || new Set(sections).size !== sections.length) {
      return { ok: false, message: "Choose only supported sections, once each per page." };
    }
    if (!body.trim() && sections.length === 0) return { ok: false, message: "Add page text or at least one section to each page." };
    slugs.add(slug);
    pages.push({ slug, title: title.trim(), body: body.trim(), sections: [...sections] as SiteSectionId[] });
  }
  return { ok: true, pages };
}

/** Fail closed for malformed stored data and rebuild the allowed fields only. */
export function readSitePages(value: unknown): SitePage[] {
  const result = validateSitePages(value);
  return result.ok ? result.pages : [];
}

export function findPublishedSitePage(pages: unknown, slug: unknown): SitePage | undefined {
  return isSitePageSlug(slug) ? readSitePages(pages).find((page) => page.slug === slug) : undefined;
}
