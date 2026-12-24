import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { CtaBand, Photo, TextLink } from "@/components/ui";
import { coursesIn } from "@/data/courses";
import { departments, ebooksDepartment } from "@/data/departments";
import { ebooks } from "@/data/ebooks";

export function DepartmentsView() {
  const rows = [
    ...departments.map((d) => ({ href: `/${d.id}`, name: d.name, text: d.description, image: d.image, items: coursesIn(d.id).map((c) => ({ label: c.title, href: `/courses/${c.slug}` })) })),
    { href: ebooksDepartment.href, name: ebooksDepartment.name, text: ebooksDepartment.description, image: "e-books" as const, items: ebooks.filter((b) => b.kind === "collection").map((b) => ({ label: b.title, href: `/books/${b.slug}` })) },
  ];
  return (
    <>
      <PageHero title="Five departments, one direction.">
        <p>Each department looks at a different side of a person’s growth. Here is everything they teach.</p>
      </PageHero>
      <div className="wrap">
        {rows.map((r) => (
          <section key={r.href} className="grid gap-x-12 gap-y-7 border-b border-navy/20 py-14 last:border-0 lg:grid-cols-[1fr_1.1fr_1.1fr] lg:py-20">
            <Photo id={r.image} decorative position="50% 40%" sizes="(min-width: 1024px) 28vw, 92vw" className="aspect-[3/2] lg:aspect-[4/5]" />
            <div className="flex flex-col items-start">
              <h2 className="t-title">{r.name}</h2>
              <p className="t-lead mt-4 max-w-[34ch] text-navy/80">{r.text}</p>
              <TextLink href={r.href} className="mt-7">Explore Department</TextLink>
            </div>
            <ul className="lg:pt-2">
              {r.items.map((i) => (
                <li key={i.href} className="border-t border-navy/15 first:border-0">
                  <Link href={i.href} className="group block py-3 leading-snug"><span className="underline-draw">{i.label}</span></Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
