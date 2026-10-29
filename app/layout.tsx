import type { Metadata, Viewport } from "next";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "@fontsource-variable/hanken-grotesk";
import "./globals.css";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  // This is a redesign concept of someone else's live business site. Keep it
  // out of search results so it never competes with the real site. Remove
  // these two lines if/when the owner adopts the redesign.
  robots: { index: false, follow: false },
  openGraph: {
    title: "Marci Metzger Homes",
    description: "MARCI METZGER - THE RIDGE REALTY GROUP",
    type: "website",
    locale: "en_US",
    siteName: "Marci Metzger Homes",
    images: [{ url: site.images.hero.src, alt: "Marci Metzger Homes" }],
  },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#faf8f3" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
