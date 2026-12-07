import type { PublicSite } from "./public-site";
import { readSitePages } from "./site-pages";
import { defaultThemeSettings, layoutDefaultOrders, type SitePage } from "./website-types";

export const builderExample = {
  name: "Juniper & Kiln Studio",
  href: "/examples/juniper-kiln-studio",
  art: "/examples/juniper-kiln/stoneware.svg",
  artAlt: "Illustration of handmade stoneware on a terracotta studio shelf",
  description: "A fictional ceramics studio with an image-led homepage and separate Studio, Workshops, and FAQ pages.",
};

const pages: SitePage[] = [
  { slug: "studio", title: "Studio", body: "A little about the clay, the glazes, and the people who get their hands dirty. Explore the pieces we imagined for this Oklahoma studio.", sections: ["about", "work"] },
  { slug: "workshops", title: "Workshops", body: "Start with a lump of clay and leave with something to fire. These sample class descriptions show how a business can give its services a page of their own. No classes are available to book.", sections: ["services"] },
  { slug: "faq", title: "FAQ", body: "A few practical answers for first-time pottery students. This is a fictional studio and does not take orders or bookings.", sections: ["faq"] },
];
const services = [
  { name: "First time at the wheel", description: "Learn to center clay and throw a small bowl. This sample class is designed for complete beginners." },
  { name: "Make a breakfast set", description: "Roll and shape a small plate and cup by hand, then choose a glaze for each piece." },
  { name: "A closer look at glaze", description: "Compare matte and gloss finishes on test tiles and see how they change after firing." },
];
const about = "Juniper & Kiln is an imagined Tulsa studio for small-batch stoneware and slow afternoons at the wheel. Its palette comes from red clay, dry grasses, and the greens you see along the Arkansas River.";
const headline = "Stoneware for slow mornings.";
const tagline = "Small-batch ceramics · Tulsa, Oklahoma";

export function buildFeaturedExample(origin: string): PublicSite {
  return {
    allowIndexing: true,
    business: { businessName: builderExample.name, category: "Ceramics studio", description: builderExample.description, phone: "", email: "", serviceArea: "Tulsa, Oklahoma", callToAction: "Get in touch" },
    content: { tagline, heroHeading: headline, heroDescription: "Earthy glazes, soft edges, and pieces made to be used every day.", services, about, benefits: [], contactPrompt: "" },
    generatedContent: {
      businessName: builderExample.name, tagline,
      hero: { headline, supportingText: "Earthy glazes, soft edges, and pieces made to be used every day. Look around the studio or see what a first pottery class might feel like.", primaryCTA: "" },
      services, about: { heading: "Made slowly, used often.", body: about }, benefits: [],
      faq: [
        { question: "Do I need pottery experience?", answer: "No. The example wheel and hand-building classes are written for beginners." },
        { question: "What happens to my piece after class?", answer: "In a real studio, the piece would dry, be fired, glazed, and fired again before pickup. Allow a couple of weeks." },
        { question: "Can I buy something or book a class?", answer: "No. Juniper & Kiln is a fictional LaunchSite example, and the pieces are illustrations." },
      ],
      contact: { heading: "", body: "" },
      seo: { title: builderExample.name, description: builderExample.description },
    },
    siteSettings: {
      layoutFamily: "Portfolio", sectionOrder: layoutDefaultOrders.Portfolio, pages: readSitePages(pages),
      hiddenSections: ["services", "testimonials", "benefits", "faq", "contact"],
      theme: { ...defaultThemeSettings, primaryColor: "#36584e", accentColor: "#e6c0a9", backgroundColor: "#fbf4e9", surfaceColor: "#f4e4d5", cardColor: "#fffaf1", textColor: "#293933", bodyTextColor: "#3d4b40", mutedTextColor: "#4d5a4e", fontPair: "Classic", buttonStyle: "Soft", heroStyle: "Visual" },
    },
    workSamples: [
      { id: "stoneware", mediaType: "IMAGE", mediaUrl: new URL(builderExample.art, origin).href, title: "Riverbank Stoneware", description: "A collection of cups and vessels in rust, cream, and juniper green." },
      { id: "handbuilt", mediaType: "IMAGE", mediaUrl: new URL("/examples/juniper-kiln/handbuilt.svg", origin).href, title: "Hand-Built Breakfast Set", description: "A little irregular, by design: a shallow bowl, a small cup, and a clay spoon." },
    ],
    testimonials: [],
  };
}
