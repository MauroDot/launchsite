"use client";

import { useState } from "react";

const media = "https://maurointeractive.com/devlog/launchsite/media/launchsite-professional-emma.mp4";
const pill = "rounded-full border border-slate-300 bg-white px-4 py-2 text-center text-sm font-semibold text-slate-800 hover:border-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700";

export function LandingVideos() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="mt-6 max-w-lg">
      <div className="flex flex-wrap gap-2">
        <button aria-controls="launchsite-commercial" aria-expanded={expanded} className={pill} onClick={() => setExpanded(!expanded)} type="button">
          {expanded ? "Hide commercial" : "Watch the commercial"}
        </button>
        <a className={pill} href="https://maurointeractive.com/software/launchsite/tutorial/">Watch the tutorial</a>
      </div>
      <div hidden={!expanded} id="launchsite-commercial" className="mt-4">
        {expanded && (
          <>
            <video aria-label="Official LaunchSite commercial with Emma" className="aspect-video w-full rounded-xl bg-slate-950" controls playsInline preload="none">
              <source src={media} type="video/mp4" />
              <track kind="captions" label="English" src="/launchsite-commercial-en.vtt" srcLang="en" />
            </video>
            <a className="mt-2 inline-block text-sm font-semibold underline" href={media}>Open the commercial directly</a>
          </>
        )}
      </div>
    </div>
  );
}
