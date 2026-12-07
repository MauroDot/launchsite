/* eslint-disable @next/next/no-img-element -- Same-origin, fixed-size showcase illustration. */
import Link from "next/link";
import { builderExample } from "@/lib/featured-builder-example";

export function BuilderExampleFeature() {
  return <section aria-labelledby="builder-example-title" className="overflow-hidden rounded-3xl border border-emerald-900/15 bg-[#f4f6ee]">
    <div className="grid sm:grid-cols-[1.3fr_1fr] sm:items-stretch">
      <div className="p-6 sm:p-8 lg:p-10">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-800">New features available</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950" id="builder-example-title">Six layouts. More than one page.</h2>
        <p className="mt-3 max-w-lg leading-7 text-slate-700">Take a look around {builderExample.name}, a fictional ceramics studio. The Portfolio layout leads with the work, and Studio, Workshops, and FAQ each have their own page.</p>
        <Link className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-emerald-950 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800" href={builderExample.href}>Explore the multi-page example <span aria-hidden="true">→</span></Link>
      </div>
      <img alt={builderExample.artAlt} className="block aspect-[2/1] h-full w-full object-cover sm:aspect-auto" height={600} src={builderExample.art} width={1050} />
    </div>
  </section>;
}

export function BuilderExampleNote() {
  return <aside aria-label="About this example" className="border-y border-emerald-900/15 bg-emerald-50 px-5 py-3 text-sm text-emerald-950">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-5 gap-y-2 sm:px-3">
      <span><strong>LaunchSite example</strong> · Fictional business. Bookings and purchases are unavailable.</span>
      <Link className="font-semibold underline underline-offset-4" href="/examples">All examples</Link>
    </div>
  </aside>;
}
