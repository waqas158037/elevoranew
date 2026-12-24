import type { MetadataRoute } from "next";
import { courses } from "@/data/courses";
import { departments } from "@/data/departments";
import { ebooks } from "@/data/ebooks";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/departments", "/courses", "/e-books", "/contact",
    ...departments.map((d) => `/${d.id}`),
    ...courses.map((c) => `/courses/${c.slug}`),
    ...ebooks.map((b) => `/books/${b.slug}`),
  ];
  return paths.map((p) => ({ url: site.url + p }));
}
