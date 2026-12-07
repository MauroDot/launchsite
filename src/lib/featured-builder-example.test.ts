import assert from "node:assert/strict";
import { test } from "node:test";
import { buildFeaturedExample, builderExample } from "./featured-builder-example";
import { findPublishedSitePage } from "./site-pages";

test("featured example showcases Portfolio and three published pages with no contact or transactions", () => {
  const origin = "https://example.test";
  const example = buildFeaturedExample(origin);
  assert.equal(example.siteSettings.layoutFamily, "Portfolio");
  assert.deepEqual(example.siteSettings.pages?.map(({slug, sections}) => [slug, sections]), [
    ["studio", ["about", "work"]], ["workshops", ["services"]], ["faq", ["faq"]],
  ]);
  assert.ok(example.siteSettings.hiddenSections.includes("contact"));
  assert.equal(example.business.phone, "");
  assert.equal(example.business.email, "");
  assert.equal(example.publicSlug, undefined);
  assert.equal(example.workSamples.length, 2);
  assert.equal(example.workSamples[0].mediaUrl, origin + builderExample.art);
  assert.equal(findPublishedSitePage(example.siteSettings.pages, "missing"), undefined);
});
