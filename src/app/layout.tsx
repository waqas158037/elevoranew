import type { Metadata, Viewport } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { site } from "@/data/site";
import { Shell } from "@/components/shell";
import { JsonLd } from "@/components/json-ld";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.tagline.replace(/\.$/, "")}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_GB" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#18283b" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${manrope.variable} ${inter.variable}`}>
      <body>
        <JsonLd
          data={{
            "@type": "EducationalOrganization",
            "@id": `${site.url}/#organization`,
            name: site.name,
            slogan: site.tagline,
            description: site.description,
            url: site.url,
            ...(site.logo && { logo: site.url + site.logo }),
            ...(site.contact.email && { email: site.contact.email }),
            ...(site.contact.phone && { telephone: site.contact.phone }),
            ...(site.social.length && { sameAs: site.social.map((s) => s.href) }),
          }}
        />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
