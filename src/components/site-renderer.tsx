/* eslint-disable @next/next/no-img-element -- Project media is user-configured external media. */
import type React from "react";
import { defaultSiteSettings, type SiteSectionId } from "@/lib/website-types";
import { resolveSectionOrder } from "@/lib/launch-layouts";
import type { SitePage } from "@/lib/site-pages";
import type { PublicSite } from "@/lib/public-site";
import { borderColor, contrastRatio, readableForeground } from "@/lib/theme-colors";
import { PublicLeadForm } from "@/components/public-lead-form";
import { PublicAnalyticsTracker } from "@/components/public-analytics-tracker";

function safe(url: string) { try { const parsed = new URL(url); return parsed.protocol === "https:" || parsed.protocol === "http:" ? url : null; } catch { return null; } }

export function SiteRenderer({ project, trackAnalytics = false, pagesBase, activePage }: {
  project: Omit<PublicSite, "siteSettings"> & { siteSettings?: PublicSite["siteSettings"] };
  trackAnalytics?: boolean;
  pagesBase?: string;
  activePage?: SitePage;
}) {
  const settings = project.siteSettings ?? defaultSiteSettings;
  const design = settings.theme;
  const family = settings.layoutFamily;
  const editorial = family === "Editorial";
  const portfolio = family === "Portfolio";
  const directory = family === "Directory";
  const modernPreset = editorial || portfolio || directory;
  const ai = project.generatedContent;
  const content = ai ? { tagline: ai.tagline, hero: ai.hero, services: ai.services, about: ai.about, benefits: ai.benefits, faq: ai.faq, contact: ai.contact } : { tagline: project.content.tagline, hero: { headline: project.content.heroHeading, supportingText: project.content.heroDescription, primaryCTA: project.business.callToAction }, services: project.content.services, about: { heading: "About us", body: project.content.about }, benefits: project.content.benefits, faq: [], contact: { heading: "Ready when you are", body: project.content.contactPrompt } };
  const photo = project.workSamples.find((sample) => sample.mediaType === "IMAGE" && safe(sample.mediaUrl));
  const radius = design.buttonStyle === "Square" ? "0.125rem" : design.buttonStyle === "Soft" ? "0.75rem" : "9999px";
  const spacing = design.spacingDensity === "Compact" ? "3rem" : design.spacingDensity === "Spacious" ? "6rem" : "4rem";
  const fontClass = design.fontPair === "Classic" ? "font-serif" : design.fontPair === "Bold" ? "font-mono" : "font-sans";
  const on = (background: string, preferred = design.textColor) => readableForeground(background, preferred, design.autoContrast);
  const surface = (background: string): React.CSSProperties => ({ backgroundColor: background, color: on(background, design.bodyTextColor), borderColor: borderColor(background), "--heading-text": on(background, design.textColor), "--body-text": on(background, design.bodyTextColor), "--muted-text": on(background, design.mutedTextColor), "--primary-text": on(background, design.primaryColor) } as React.CSSProperties);
  const card = surface(design.cardColor);
  const page = surface(design.backgroundColor);
  const sectionSurface = surface(design.surfaceColor);
  const primaryText = readableForeground(design.primaryColor, "#ffffff", true);
  const accentText = readableForeground(design.accentColor, design.textColor, true);
  const primaryButton: React.CSSProperties = { backgroundColor: "var(--primary)", color: "var(--primary-foreground)", borderRadius: radius, boxShadow: contrastRatio(design.primaryColor, design.backgroundColor) < 3 ? "inset 0 0 0 1px var(--primary-foreground)" : undefined };
  const accentLabel: React.CSSProperties = { backgroundColor: "var(--accent)", color: "var(--accent-foreground)", borderRadius: radius };
  const sectionPadding = { paddingTop: spacing, paddingBottom: spacing };
  const heading = "font-semibold tracking-tight";
  const body = "leading-7";
  const muted = "text-sm font-semibold uppercase tracking-widest";
  const homeHidden = new Set(settings.hiddenSections);

  const order = activePage?.sections ?? resolveSectionOrder(settings);
  const pages = settings.pages ?? [];
  const publicNavigation = pagesBase !== undefined;
  const home = pagesBase?.replace(/\/$/, "") || "/";
  const contactLink = order.includes("contact") && (activePage || !homeHidden.has("contact"))
    ? "#contact"
    : activePage && publicNavigation && !homeHidden.has("contact") && resolveSectionOrder(settings).includes("contact")
      ? `${home}#contact`
      : undefined;
  const titleStyle = { color: "var(--heading-text)" };
  const bodyStyle = { color: "var(--body-text)" };
  const primaryStyle = { color: "var(--primary-text)" };
  const action = contactLink ? <a className="mt-8 inline-block px-5 py-3 text-sm font-semibold" href={contactLink} style={primaryButton}>{content.hero.primaryCTA}</a> : null;
  const subheading = (name: string) => activePage ? <h2 className="sr-only">{name}</h2> : null;
  const section: Record<SiteSectionId, React.ReactNode> = {
    hero: <section className="border-y" key="hero" style={page}><div className={`mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 ${design.heroStyle === "Visual" || settings.layoutFamily === "Showcase" && photo ? "lg:grid-cols-2 lg:items-center" : design.heroStyle === "Text Focus" ? "max-w-4xl" : "lg:grid-cols-[1.2fr_.8fr]"}`} style={{ ...page, ...sectionPadding }}><div><p className={muted} style={{ color: "var(--primary-text)" }}>{content.tagline}</p><h1 className={`mt-5 ${heading} ${design.heroStyle === "Visual" || settings.layoutFamily === "Showcase" ? "text-5xl sm:text-7xl" : "text-4xl sm:text-6xl"}`} style={{ color: "var(--heading-text)" }}>{content.hero.headline}</h1><p className={`mt-5 max-w-xl text-lg ${body}`} style={{ color: "var(--body-text)" }}>{content.hero.supportingText}</p>{action}</div>{design.heroStyle !== "Text Focus" && photo ? <img alt={photo.title} className="aspect-[4/3] w-full rounded-2xl object-cover shadow-xl" src={photo.mediaUrl} /> : design.heroStyle !== "Text Focus" ? <div className="rounded-2xl p-8" style={sectionSurface}><p className={muted} style={{ color: "var(--primary-text)" }}>Local expertise</p><p className="mt-6 text-2xl font-semibold" style={{ color: "var(--heading-text)" }}>Built around your needs.</p><p className={`mt-4 ${body}`} style={{ color: "var(--body-text)" }}>Serving {project.business.serviceArea} with care and clarity.</p></div> : null}</div></section>,
    services: <section className="mx-auto max-w-6xl px-5 sm:px-8" key="services" style={{ ...page, ...sectionPadding }}><p className={`inline-block px-3 py-1 ${muted}`} style={accentLabel}>What we do</p><h2 className={`mt-3 text-3xl ${heading}`} style={{ color: "var(--heading-text)" }}>Services designed around you.</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{content.services.map((item) => <article className="rounded-xl border p-5" key={item.name} style={card}><span className="mb-3 block h-1 w-10 rounded-full" style={{ backgroundColor: "var(--accent)" }} /><h3 className={heading} style={{ color: "var(--heading-text)" }}>{item.name}</h3><p className="mt-2 text-sm leading-6" style={{ color: "var(--body-text)" }}>{item.description}</p></article>)}</div></section>,
    about: <section className="border-y" key="about" style={sectionSurface}><div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-2" style={sectionPadding}><h2 className={`text-3xl ${heading}`} style={{ color: "var(--heading-text)" }}>{content.about.heading}</h2><p className={`text-lg ${body}`} style={{ color: "var(--body-text)" }}>{content.about.body}</p></div></section>,
    benefits: <section className="mx-auto max-w-6xl px-5 sm:px-8" key="benefits" style={{ ...page, ...sectionPadding }}><div className="rounded-2xl border p-8" style={sectionSurface}>{subheading("Why choose us")}<p aria-hidden={activePage ? true : undefined} className={muted} style={{ color: "var(--primary-text)" }}>Why choose us</p><div className="mt-6 grid gap-4 md:grid-cols-3">{content.benefits.map((item) => <p className={body} key={item} style={{ color: "var(--body-text)" }}>{item}</p>)}</div></div></section>,
    work: project.workSamples.length ? <section className="mx-auto max-w-6xl px-5 sm:px-8" key="work" style={{ ...page, ...sectionPadding }}><p className={muted} style={{ color: "var(--primary-text)" }}>Our work</p><h2 className={`mt-3 text-3xl ${heading}`} style={{ color: "var(--heading-text)" }}>A look at what we do.</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{project.workSamples.map((sample) => <article className="overflow-hidden rounded-xl border" key={sample.id} style={card}>{sample.mediaType === "IMAGE" && safe(sample.mediaUrl) ? <img alt={sample.title} className="aspect-[4/3] w-full object-cover" src={sample.mediaUrl} /> : sample.mediaType === "VIDEO" && safe(sample.mediaUrl) ? <video aria-label={sample.title} className="aspect-[4/3] w-full object-contain" controls playsInline preload="metadata" src={sample.mediaUrl} /> : <div className="aspect-[4/3]" style={sectionSurface} />}<div className="p-4"><h3 className={heading} style={{ color: "var(--heading-text)" }}>{sample.title}</h3>{sample.description && <p className="mt-1 text-sm" style={{ color: "var(--body-text)" }}>{sample.description}</p>}</div></article>)}</div></section> : null,
    testimonials: project.testimonials.length ? <section className="border-y" key="testimonials" style={sectionSurface}><div className="mx-auto max-w-6xl px-5 sm:px-8" style={sectionPadding}>{subheading("Customer feedback")}<p aria-hidden={activePage ? true : undefined} className={muted} style={{ color: "var(--primary-text)" }}>Customer feedback</p><div className="mt-7 grid gap-4 md:grid-cols-2">{project.testimonials.map((item) => <blockquote className="rounded-xl border p-6" key={item.id} style={card}><span className="text-3xl" style={{ color: "var(--accent)" }}>“</span><p className={body} style={{ color: "var(--body-text)" }}>{item.testimonialText}</p><footer className="mt-4 text-sm font-semibold" style={{ color: "var(--heading-text)" }}>{item.customerName}</footer></blockquote>)}</div></div></section> : null,
    faq: content.faq.length ? <section className="mx-auto max-w-6xl px-5 sm:px-8" key="faq" style={{ ...page, ...sectionPadding }}>{subheading("Questions, answered")}<p aria-hidden={activePage ? true : undefined} className={muted} style={{ color: "var(--primary-text)" }}>Questions, answered</p><div className="mt-7 grid gap-4 md:grid-cols-2">{content.faq.map((item) => <article className="rounded-xl border p-5" key={item.question} style={card}><h3 className={heading} style={{ color: "var(--heading-text)" }}>{item.question}</h3><p className={`mt-2 ${body}`} style={{ color: "var(--body-text)" }}>{item.answer}</p></article>)}</div></section> : null,
    contact: <section id="contact" key="contact" style={sectionSurface}><div className="mx-auto grid max-w-6xl gap-8 px-5 sm:px-8 lg:grid-cols-2" style={sectionPadding}><div><h2 className={`text-3xl ${heading}`} style={{ color: "var(--heading-text)" }}>{content.contact.heading}</h2><p className={`mt-4 ${body}`} style={{ color: "var(--body-text)" }}>{content.contact.body}</p></div><div className="rounded-xl border p-6" style={card}><p className="font-semibold" style={{ color: "var(--heading-text)" }}>{project.business.callToAction}</p><p className="mt-3 text-sm" style={{ color: "var(--body-text)" }}>{project.business.phone && <><a className="underline" href={`tel:${project.business.phone.replace(/[^+0-9]/g, "")}`}>{project.business.phone}</a><br /></>}{project.business.email && <><a className="underline" href={`mailto:${project.business.email}`}>{project.business.email}</a><br /></>}{project.business.serviceArea}</p><PublicLeadForm slug={project.publicSlug ?? ""} inputStyle={card} /></div></div></section>,
  };
  if (modernPreset) {
    const heroHeading = editorial ? "text-4xl sm:text-6xl lg:text-7xl font-serif font-normal" :
      portfolio ? "text-4xl sm:text-6xl lg:text-7xl font-semibold" : "text-3xl sm:text-5xl font-semibold";
    const heroFrame = editorial
      ? "mx-auto max-w-4xl px-5 text-center sm:px-8"
      : portfolio ? "mx-auto max-w-6xl px-5 sm:px-8" : "mx-auto max-w-6xl border-l-4 px-5 sm:px-8";
    section.hero = <section key="hero" className="border-y" style={directory ? sectionSurface : page}>
      <div className={heroFrame} style={directory ? { paddingTop: "2rem", paddingBottom: "2rem", borderLeftColor: design.primaryColor } : sectionPadding}>
        <p className={muted} style={primaryStyle}>{content.tagline}</p>
        <h1 className={`mt-4 tracking-tight ${heroHeading}`} style={titleStyle}>{content.hero.headline}</h1>
        <p className={`mt-5 max-w-2xl text-lg ${body} ${editorial ? "mx-auto" : ""}`} style={bodyStyle}>{content.hero.supportingText}</p>
        {action}
        {portfolio && photo && design.heroStyle !== "Text Focus" ? <img src={photo.mediaUrl} alt={photo.title} className="mt-8 aspect-video w-full rounded-xl object-cover" /> : null}
      </div>
    </section>;
    if (editorial) {
      section.about = <section key="about" className="border-y" style={sectionSurface}>
        <div className="mx-auto max-w-2xl px-5 sm:px-8" style={sectionPadding}>
          <h2 className="border-b pb-5 font-serif text-3xl tracking-tight sm:text-4xl" style={titleStyle}>{content.about.heading}</h2>
          <p className="mt-6 whitespace-pre-line text-lg leading-8" style={bodyStyle}>{content.about.body}</p>
        </div>
      </section>;
    }
    if (portfolio && project.workSamples.length) {
      section.work = <section key="work" className="mx-auto max-w-6xl px-5 sm:px-8" style={{ ...page, ...sectionPadding }}>
        <p className={muted} style={primaryStyle}>Our work</p>
        <h2 className={`mt-3 text-3xl ${heading}`} style={titleStyle}>Selected projects</h2>
        <div className="mt-8 grid gap-8">{project.workSamples.map((sample, index) => <article className="grid min-w-0 gap-5 overflow-hidden border-t pt-6 md:grid-cols-[3fr_2fr] md:items-center" key={sample.id} style={page}>
          <div className={index % 2 ? "min-w-0 md:order-2" : "min-w-0"}>
            {sample.mediaType === "IMAGE" && safe(sample.mediaUrl) ? <img alt={sample.title} className="aspect-[4/3] w-full rounded-lg object-cover" src={sample.mediaUrl} /> : sample.mediaType === "VIDEO" && safe(sample.mediaUrl) ? <video aria-label={sample.title} className="aspect-[4/3] w-full rounded-lg object-contain" controls playsInline preload="metadata" src={sample.mediaUrl} /> : null}
          </div>
          <div className="min-w-0 md:px-4">
            <h3 className={`text-2xl ${heading}`} style={titleStyle}>{sample.title}</h3>
            {sample.description && <p className={`mt-3 ${body}`} style={bodyStyle}>{sample.description}</p>}
          </div>
        </article>)}</div>
      </section>;
    }
    if (directory) {
      section.services = <section key="services" className="mx-auto max-w-6xl px-5 sm:px-8" style={{ ...page, ...sectionPadding }}>
        <p className={muted} style={primaryStyle}>What we do</p>
        <h2 className={`mt-3 text-3xl ${heading}`} style={titleStyle}>Service directory</h2>
        <ol className="mt-7 border-b" style={{ borderColor: borderColor(design.backgroundColor) }}>
          {content.services.map((item, index) => <li key={item.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 gap-y-2 border-t py-5 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,2fr)]" style={{ borderColor: borderColor(design.backgroundColor) }}>
            <span aria-hidden="true" className="font-mono text-sm" style={primaryStyle}>{String(index + 1).padStart(2, "0")}</span>
            <h3 className={heading} style={titleStyle}>{item.name}</h3>
            <p className={`col-start-2 md:col-start-3 ${body}`} style={bodyStyle}>{item.description}</p>
          </li>)}
        </ol>
      </section>;
    }
  }
  const tokens = { ...page, "--site-bg": design.backgroundColor, "--surface-bg": design.surfaceColor, "--card-bg": design.cardColor, "--primary": design.primaryColor, "--primary-foreground": primaryText, "--accent": design.accentColor, "--accent-foreground": accentText, "--heading-text": on(design.backgroundColor, design.textColor), "--body-text": on(design.backgroundColor, design.bodyTextColor), "--muted-text": on(design.backgroundColor, design.mutedTextColor), "--border-color": borderColor(design.backgroundColor) } as React.CSSProperties;
  const brand = design.logoUrl && safe(design.logoUrl)
    ? <img alt={`${project.business.businessName} logo`} className="h-10 max-w-48 object-contain" src={design.logoUrl} />
    : <span className="font-bold" style={titleStyle}>{project.business.businessName}</span>;
  const showNavigation = publicNavigation && pages.length > 0;
  return <article className={`overflow-hidden [overflow-wrap:anywhere] ${fontClass}`} style={tokens} data-site-layout={family.toLowerCase()}>
    {trackAnalytics && <PublicAnalyticsTracker slug={project.publicSlug ?? ""} />}
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8" style={page}>
      {showNavigation ? <a href={home}>{brand}</a> : brand}
      {showNavigation ? <nav aria-label="Site pages" className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold" style={primaryStyle}>
        <a href={home} aria-current={!activePage ? "page" : undefined} className="py-2 aria-[current=page]:underline">Home</a>
        {pages.map((sitePage) => <a key={sitePage.slug} href={`${home === "/" ? "" : home}/pages/${encodeURIComponent(sitePage.slug)}`} aria-current={activePage?.slug === sitePage.slug ? "page" : undefined} className="min-w-0 py-2 aria-[current=page]:underline">{sitePage.title}</a>)}
        {contactLink && <a className="py-2" href={contactLink}>Contact</a>}
      </nav> : contactLink ? <a className="font-semibold" href={contactLink} style={primaryStyle}>Contact</a> : null}
    </header>
    {!activePage && family === "Conversion" && <div className="px-5 py-3 text-center text-sm font-semibold" style={primaryButton}>Clear communication · Local service · {project.business.callToAction}</div>}
    {activePage && <section className="border-y" style={page}>
      <div className="mx-auto max-w-4xl px-5 sm:px-8" style={sectionPadding}>
        <h1 className={`text-4xl sm:text-5xl ${heading}`} style={titleStyle}>{activePage.title}</h1>
        {activePage.body.trim() && <p className={`mt-6 max-w-3xl whitespace-pre-wrap text-lg ${body}`} style={bodyStyle}>{activePage.body}</p>}
      </div>
    </section>}
    {order.map((id) => (activePage ? id === "hero" : homeHidden.has(id)) ? null : section[id])}
    <footer className="border-t px-5 py-7 text-center text-sm" style={page}>
      {design.logoUrl && safe(design.logoUrl) ? <img alt="" className="mx-auto mb-3 h-8 max-w-36 object-contain" src={design.logoUrl} /> : null}
      © {new Date().getFullYear()} {project.business.businessName}
    </footer>
  </article>;
}
