"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { saveSiteContentAction } from "@/app/actions/projects";
import { SiteRenderer } from "@/components/site-renderer";
import { BrandingDesignPanel } from "@/components/branding-design-panel";
import { SiteLayoutPicker } from "@/components/site-layout-picker";
import { SitePageEditor } from "@/components/site-page-editor";
import { createEditableContentFromDeterministic } from "@/lib/generate-site-content";
import { defaultSiteSettings, layoutDefaultOrders, type LayoutFamily, type PersistedWebsiteProject, type SiteSectionId, type SiteSettings, type StructuredWebsiteContent } from "@/lib/website-types";

const input = "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm";
const button = "rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium disabled:opacity-40";
const sections: Record<SiteSectionId, string> = { hero: "Hero", services: "Services", about: "About", benefits: "Benefits", work: "Work / Gallery", testimonials: "Testimonials", faq: "FAQ", contact: "Contact" };
const panels = ["Content", "Design", "Pages"] as const;

function Field({ label, value, onChange, multiline = false }: { label: string; value: string; onChange: (value: string) => void; multiline?: boolean }) {
  return <label className="mt-2 block text-sm font-medium">{label}{multiline
    ? <textarea className={`${input} min-h-24`} value={value} onChange={(event) => onChange(event.target.value)} />
    : <input className={input} value={value} onChange={(event) => onChange(event.target.value)} />}</label>;
}

export function SiteContentEditor({ project }: { project: PersistedWebsiteProject }) {
  const router = useRouter();
  const [content, setContent] = useState<StructuredWebsiteContent>(() => project.generatedContent ?? createEditableContentFromDeterministic(project));
  const [settings, setSettings] = useState<SiteSettings>(project.siteSettings ?? defaultSiteSettings);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [panel, setPanel] = useState<(typeof panels)[number]>("Content");
  const [pageIndex, setPageIndex] = useState<number | null>(null);
  const pages = settings.pages ?? [];
  const activePage = pageIndex === null ? undefined : pages[pageIndex];
  const previewProject = useMemo(() => ({ ...project, generatedContent: content, siteSettings: settings }), [project, content, settings]);
  const editSection = <K extends keyof StructuredWebsiteContent>(key: K, value: StructuredWebsiteContent[K]) => setContent((old) => ({ ...old, [key]: value }));
  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const result = await saveSiteContentAction(project.id, content, settings);
      setMessage(result.ok ? { ok: true, text: "Website edits saved. To make changes to additional pages public, publish your saved pages above." } : { ok: false, text: result.error });
      if (result.ok) router.refresh();
    } catch {
      setMessage({ ok: false, text: "Couldn’t reach LaunchSite. Your edits are still open here; try saving again." });
    } finally { setSaving(false); }
  };
  const toggle = (section: SiteSectionId) => setSettings((old) => ({ ...old, hiddenSections: old.hiddenSections.includes(section) ? old.hiddenSections.filter((item) => item !== section) : [...old.hiddenSections, section] }));
  const chooseLayout = (layoutFamily: LayoutFamily) => setSettings((old) => ({
    ...old, layoutFamily, sectionOrder: old.sectionOrderMode === "custom" ? old.sectionOrder : [...layoutDefaultOrders[layoutFamily]],
  }));
  const useRecommended = () => setSettings((old) => ({ ...old, sectionOrderMode: undefined, sectionOrder: [...layoutDefaultOrders[old.layoutFamily]] }));
  const move = (index: number, offset: -1 | 1) => setSettings((old) => {
    const target = index + offset;
    if (target < 0 || target >= old.sectionOrder.length) return old;
    const sectionOrder = [...old.sectionOrder];
    [sectionOrder[index], sectionOrder[target]] = [sectionOrder[target], sectionOrder[index]];
    return { ...old, sectionOrder, sectionOrderMode: "custom" };
  });
  const copyControls = (
    <div className="space-y-6">
      <section><h2 className="font-semibold">Hero</h2>
        <Field label="Main headline" value={content.hero.headline} onChange={(value) => editSection("hero", { ...content.hero, headline: value })} />
        <Field label="Supporting text" multiline value={content.hero.supportingText} onChange={(value) => editSection("hero", { ...content.hero, supportingText: value })} />
        <Field label="Primary button" value={content.hero.primaryCTA} onChange={(value) => editSection("hero", { ...content.hero, primaryCTA: value })} />
        <Field label="Secondary button (optional)" value={content.hero.secondaryCTA ?? ""} onChange={(value) => editSection("hero", { ...content.hero, secondaryCTA: value.trim() ? value : null })} />
      </section>
      <section><h2 className="font-semibold">Services</h2>
        {content.services.map((service, index) => <div className="mt-3 rounded border p-3" key={index}>
          <Field label={`Service ${index + 1} name`} value={service.name} onChange={(value) => editSection("services", content.services.map((item, i) => i === index ? { ...item, name: value } : item))} />
          <Field label="Service description" multiline value={service.description} onChange={(value) => editSection("services", content.services.map((item, i) => i === index ? { ...item, description: value } : item))} />
        </div>)}
      </section>
      <section><h2 className="font-semibold">About</h2>
        <Field label="About heading" value={content.about.heading} onChange={(value) => editSection("about", { ...content.about, heading: value })} />
        <Field label="About text" multiline value={content.about.body} onChange={(value) => editSection("about", { ...content.about, body: value })} />
      </section>
      <section><h2 className="font-semibold">FAQ</h2>
        {content.faq.map((faq, index) => <div className="mt-3 rounded border p-3" key={index}>
          <Field label={`Question ${index + 1}`} value={faq.question} onChange={(value) => editSection("faq", content.faq.map((item, i) => i === index ? { ...item, question: value } : item))} />
          <Field label="Answer" multiline value={faq.answer} onChange={(value) => editSection("faq", content.faq.map((item, i) => i === index ? { ...item, answer: value } : item))} />
          <button aria-label={`Remove question ${index + 1}`} className="mt-2 text-sm text-rose-700 disabled:opacity-40" disabled={content.faq.length <= 2} onClick={() => editSection("faq", content.faq.filter((_, i) => i !== index))} type="button">Remove</button>
        </div>)}
        <button className="mt-3 text-sm font-semibold" onClick={() => editSection("faq", [...content.faq, { question: "", answer: "" }])} type="button">+ Add FAQ</button>
      </section>
      <section><h2 className="font-semibold">Contact and search listing</h2>
        <Field label="Contact heading" value={content.contact.heading} onChange={(value) => editSection("contact", { ...content.contact, heading: value })} />
        <Field label="Contact text" multiline value={content.contact.body} onChange={(value) => editSection("contact", { ...content.contact, body: value })} />
        <Field label="SEO title" value={content.seo.title} onChange={(value) => editSection("seo", { ...content.seo, title: value })} />
        <Field label="Meta description" multiline value={content.seo.description} onChange={(value) => editSection("seo", { ...content.seo, description: value })} />
      </section>
    </div>
  );
  const designControls = <div className="space-y-6">
    <SiteLayoutPicker selected={settings.layoutFamily} onSelect={chooseLayout} />
    <section>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-semibold">Home sections</h2>
        <button className={button} type="button" onClick={useRecommended}>Use recommended order</button>
      </div>
      <p className="mt-1 text-xs text-slate-600">Your custom order stays put when you switch layouts.</p>
      {settings.sectionOrder.map((section, index) => <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2" key={section}>
        <label className="flex flex-1 items-center gap-2 text-sm"><input checked={!settings.hiddenSections.includes(section)} onChange={() => toggle(section)} type="checkbox" />{sections[section]}</label>
        <button aria-label={`Move ${sections[section]} up`} disabled={index === 0} className={button} onClick={() => move(index, -1)} type="button">Up</button>
        <button aria-label={`Move ${sections[section]} down`} disabled={index === settings.sectionOrder.length - 1} className={button} onClick={() => move(index, 1)} type="button">Down</button>
      </div>)}
    </section>
    <BrandingDesignPanel onChange={setSettings} settings={settings} />
  </div>;

  return (
    <div className="mx-auto max-w-7xl px-5 py-8">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-3xl font-semibold">Edit website</h1>
          <p className="mt-1 text-sm text-slate-600">{project.isPublished ? "Saved Home edits still go live right away. Added pages stay in draft until you publish them." : "Save your edits, then publish when you are ready."}</p>
        </div>
        <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white disabled:opacity-50" disabled={saving} onClick={save} type="button">{saving ? "Saving…" : "Save website"}</button>
      </div>
      {message && <p role={message.ok ? "status" : "alert"} className={`mb-4 text-sm font-medium ${message.ok ? "text-emerald-800" : "text-rose-800"}`}>{message.text}</p>}
      <button aria-pressed={preview} className={`mb-4 lg:hidden ${button}`} onClick={() => setPreview(!preview)} type="button">{preview ? "Back to editing" : "Preview website"}</button>
      <div className="lg:grid lg:grid-cols-[minmax(19rem,25rem)_minmax(0,1fr)] lg:gap-6">
        <aside className={`${preview ? "hidden lg:block" : "block"} min-w-0 rounded-xl border p-4 lg:max-h-[85vh] lg:overflow-y-auto`}>
          <nav aria-label="Website editor panels" className="mb-4 flex flex-wrap gap-1">
            {panels.map((name) => <button aria-pressed={panel === name} className={`${button} ${panel === name ? "bg-slate-900 text-white" : ""}`} key={name} type="button" onClick={() => { setPanel(name); if (name !== "Pages") setPageIndex(null); }}>{name}{name === "Pages" && pages.length ? ` (${pages.length})` : ""}</button>)}
          </nav>
          {panel === "Content" && copyControls}
          {panel === "Design" && designControls}
          {panel === "Pages" && <SitePageEditor pages={pages} active={pageIndex} setActive={setPageIndex} onChange={(next) => setSettings((old) => ({ ...old, pages: next }))} />}
        </aside>
        <section aria-label="Website preview" className={`${preview ? "block" : "hidden lg:block"} min-w-0 overflow-hidden rounded-xl border`}>
          <div className="border-b bg-slate-50 p-3">
            <label className="flex flex-wrap items-center gap-2 text-sm font-semibold">Preview page
              <select className="max-w-full rounded border border-slate-300 bg-white px-2 py-1.5" value={pageIndex ?? "home"} onChange={(event) => setPageIndex(event.target.value === "home" ? null : Number(event.target.value))}>
                <option value="home">Home</option>
                {pages.map((page, index) => <option key={index} value={index}>{page.title || "Untitled page"}</option>)}
              </select>
            </label>
          </div>
          <SiteRenderer project={previewProject} activePage={activePage} />
        </section>
      </div>
    </div>
  );
}
