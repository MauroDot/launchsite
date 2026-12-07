"use client";

import { layoutFamilies, layoutPresets, type LayoutFamily } from "@/lib/website-types";

const guideShapes: Record<LayoutFamily, [string, string, string]> = {
  Classic: ["w-2/3", "grid-cols-3", "h-3"],
  Conversion: ["w-4/5", "grid-cols-2", "h-3"],
  Showcase: ["w-full", "grid-cols-3", "h-5"],
  Editorial: ["mx-auto w-2/3", "mx-auto w-2/3 grid-cols-1", "h-1"],
  Portfolio: ["ml-auto w-4/5", "grid-cols-2", "h-5"],
  Directory: ["w-1/2", "grid-cols-1", "h-1.5"],
};

export function SiteLayoutPicker({ selected, onSelect }: { selected: LayoutFamily; onSelect: (layout: LayoutFamily) => void }) {
  return (
    <fieldset className="min-w-0">
      <legend className="font-semibold text-slate-950">Page layout</legend>
      <p className="mb-3 mt-1 text-sm text-slate-600">Change the arrangement without rewriting your copy or replacing your photos.</p>
      <div className="grid gap-2 sm:grid-cols-2">
        {layoutFamilies.map((layout) => {
          const [hero, rows, height] = guideShapes[layout];
          const active = selected === layout;
          return (
            <label key={layout} className={`cursor-pointer rounded-xl border p-3 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 ${active ? "border-slate-900 bg-slate-50 ring-1 ring-slate-900" : "border-slate-200 bg-white"}`}>
              <span aria-hidden="true" className="mb-3 block overflow-hidden rounded border border-slate-300 bg-white p-2">
                <span className={`mb-1.5 block h-3 rounded-sm bg-slate-700 ${hero}`} />
                <span className={`grid gap-1 ${rows}`}>
                  {[0, 1, 2].map((i) => <span key={i} className={`block rounded-sm bg-slate-200 ${height}`} />)}
                </span>
              </span>
              <input type="radio" name="launchsite-layout" className="mr-2" checked={active} onChange={() => onSelect(layout)} />
              <span className="text-sm font-semibold">{layout}</span>
              <span className="mt-1 block text-xs leading-5 text-slate-600">{layoutPresets[layout].description}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
