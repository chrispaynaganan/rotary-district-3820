import type { Metadata, Viewport } from "next";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { site } from "@/data/site";
import "./globals.css";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
  robots: site.isPreview ? { index: false, follow: false } : undefined,
  openGraph: { title: site.name, description: site.description, images: ["/photos/volunteers.jpg"], type: "website" },
};

export const viewport: Viewport = { themeColor: "#ffffff", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-PH">
      <body>
        <a href="#main" className="sr-only z-50 bg-white p-4 font-sans text-royal focus:not-sr-only focus:fixed">
          Skip to content
        </a>
        {site.isPreview && (
          <p className="no-print bg-navy px-5 py-2 text-center font-sans text-xs text-white">
            Design preview, not an official District 3820 site. Club details need confirming, and events and stories are samples.
          </p>
        )}
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
