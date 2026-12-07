/* eslint-disable @typescript-eslint/no-require-imports -- Existing test harness loads TS via require. */
const assert = require("node:assert/strict");
const test = require("node:test");
const { createElement } = require("react");
const { renderToStaticMarkup } = require("react-dom/server");
const { SiteRenderer } = require("../src/components/site-renderer.tsx");
const { defaultSiteSettings } = require("../src/lib/website-types.ts");

const services = [{ name: "Mending", description: "Repair old books." }, { name: "Binding", description: "Make a new edition." }];
const storyPage = { slug: "our-story", title: "Our story", body: "Founded in 2017.\nA printing <script> shop.", sections: ["about", "work"] };
const fixture = {
  allowIndexing: true,
  publicSlug: "fixture",
  business: { businessName: "Ink + Paper", category: "Printer", callToAction: "Get in touch", serviceArea: "Tulsa", email: "", phone: "" },
  content: { tagline: "Built to last", heroHeading: "Independent print house", heroDescription: "Short runs welcome.", services, about: "A second life for an old press.", benefits: [], contactPrompt: "Ask us about a project." },
  workSamples: [{ id: "one", mediaType: "IMAGE", mediaUrl: "https://example.com/one.jpg", title: "A hand-stitched edition", description: "A limited run." }],
  testimonials: [],
};
function render(layoutFamily, props = {}, settings = {}) {
  return renderToStaticMarkup(createElement(SiteRenderer, {
    ...props,
    project: { ...fixture, siteSettings: { ...defaultSiteSettings, layoutFamily, ...settings } },
  }));
}

test("Classic preserves the original default home sections", () => {
  const html = render("Classic");
  assert.match(html, /Independent print house[\s\S]*Services designed around you\.[\s\S]*About us[\s\S]*A look at what we do\./);
});

test("Editorial displays the story first and a readable, centered intro", () => {
  const html = render("Editorial");
  assert.match(html, /text-center sm:px-8/);
  assert.match(html, /About us[\s\S]*A second life for an old press\.[\s\S]*Services designed around you\./);
  assert.match(html, /max-w-2xl px-5/);
});

test("Portfolio has a responsive project spread and widescreen hero image", () => {
  const html = render("Portfolio");
  assert.match(html, /aspect-video/);
  assert.match(html, /md:grid-cols-\[3fr_2fr\]/);
  assert.match(html, /Selected projects[\s\S]*A hand-stitched edition[\s\S]*Services designed around you\./);
});

test("Directory uses a compact hero and ordered service list", () => {
  const html = render("Directory");
  assert.match(html, /border-l-4/);
  assert.match(html, /Service directory[\s\S]*<ol[\s\S]*>01<\/span>[\s\S]*Mending[\s\S]*>02<\/span>[\s\S]*Binding[\s\S]*<\/ol>/);
});

test("hosted pages link back home, mark current page, and escape page copy", () => {
  const html = render("Classic", { pagesBase: "/site/fixture", activePage: storyPage }, { pages: [storyPage], hiddenSections: ["about", "work"] });
  assert.match(html, /href="\/site\/fixture\/pages\/our-story" aria-current="page"/);
  assert.match(html, /href="\/site\/fixture#contact"/);
  assert.match(html, /A printing &lt;script&gt; shop\./);
  assert.doesNotMatch(html, /Independent print house|Services designed around you/);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1);
  assert.match(html, /About us[\s\S]*A look at what we do\./);
});

test("custom domain and editor preview use clean paths and no public navigation respectively", () => {
  const custom = render("Classic", { pagesBase: "", activePage: storyPage }, { pages: [storyPage] });
  assert.match(custom, /href="\/pages\/our-story" aria-current="page"/);
  assert.match(custom, /href="\/#contact"/);
  const preview = render("Classic", { activePage: storyPage }, { pages: [storyPage] });
  assert.doesNotMatch(preview, /href="[^"]*\/pages\/|href="[^"]*#contact"/);
});
