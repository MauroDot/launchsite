import assert from "node:assert/strict";
import test from "node:test";
import { findPublishedSitePage, isSitePageSlug, readSitePages, validateSitePages } from "./site-pages";

const page = { title: "Portfolio", slug: "portfolio", body: "", sections: ["work"] };
test("page validation canonicalizes plain text and projects only public fields", () => {
  assert.deepEqual(readSitePages([{ ...page, body: " Example.\n\nAnother line. ", privateNote: "private" }]),
    [{ ...page, body: "Example.\n\nAnother line." }]);
  assert.ok(validateSitePages([{ ...page, sections: [] as string[], body: "Text-only" }]).ok);
  assert.deepEqual(readSitePages(undefined), []);
  assert.deepEqual(findPublishedSitePage([page], "portfolio"), page);
  assert.equal(findPublishedSitePage([page], "other"), undefined);
});

test("page bounds, duplicate slugs and sections, reserved path characters, and invalid body are rejected", () => {
  for (const value of [
    null, [null], [{ ...page, sections: [] }], [{ ...page, sections: ["work", "work"] }], [{ ...page, sections: ["bogus"] }], [{ ...page, sections: ["hero"] }],
    [{ ...page, sections: [null] }], [{ ...page, sections: Array(1) }], [{ ...page, body: "a".repeat(4001) }], [{ ...page, body: "a\0" }],
    [{ ...page, title: "\nNew" }], [{ ...page, title: "a".repeat(81) }], [page, page],
    Array.from({ length: 9 }, (_, i) => ({ ...page, slug: `page-${i}` })),
  ]) assert.equal(validateSitePages(value).ok, false);
  for (const slug of ["", "-", "A", "leading-", "two--hyphens", "..", "two/path", "%2f", "space ", "a".repeat(65)]) {
    assert.equal(isSitePageSlug(slug), false);
    assert.equal(findPublishedSitePage([page], slug), undefined);
  }
});
