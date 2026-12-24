import { site } from "@/data/site";

export const breadcrumbLd = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: site.url + (path === "/" ? "" : path),
  })),
});
