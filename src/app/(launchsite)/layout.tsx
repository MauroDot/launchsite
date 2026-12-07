import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export const metadata: Metadata = {
  applicationName: "LaunchSite",
  manifest: "/launchsite.webmanifest",
  icons: {
    icon: [
      { url: "/launchsite-icons/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/launchsite-icons/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/launchsite-icons/icon-180.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function ApplicationLayout({ children }: { children: React.ReactNode }) {
  return <div className="page-shell flex min-h-screen flex-col"><SiteHeader /><main className="flex-1">{children}</main><SiteFooter /></div>;
}
