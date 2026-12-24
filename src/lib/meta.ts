import type { Metadata } from "next";

const shareImage = { url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Elevora Global. Learn. Grow. Become Better." };

export function pageMeta(p: { title: string; description: string; path: string; index?: boolean; image?: { url: string; width: number; height: number; alt: string } }): Metadata {
  return {
    title: p.title,
    description: p.description,
    alternates: { canonical: p.path },
    openGraph: { title: p.title, description: p.description, url: p.path, type: "website", siteName: "Elevora Global", locale: "en_GB", images: [p.image ?? shareImage] },
    ...(p.index === false && { robots: { index: false, follow: true } }),
  };
}
