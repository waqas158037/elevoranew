import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { CourseView } from "@/views/course";
import { courses, getCourse } from "@/data/courses";
import { getDepartment } from "@/data/departments";
import { images } from "@/data/images";
import { site } from "@/data/site";
import { breadcrumbLd } from "@/lib/structured-data";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => courses.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = getCourse((await params).slug);
  if (!c) return {};
  const department = getDepartment(c.department)?.name;
  const { src, width, height, alt } = images[c.image];
  return pageMeta({ title: c.title, description: `${c.summary} ${c.free ? "A free course from Elevora Global." : `A ${department} course from Elevora Global.`}`, path: `/courses/${c.slug}`, image: { url: src, width, height, alt } });
}

export default async function Page({ params }: Props) {
  const c = getCourse((await params).slug);
  if (!c) notFound();
  const department = getDepartment(c.department)!;
  return (
    <>
      <JsonLd
        data={{
          "@type": "Course",
          name: c.title,
          description: c.summary,
          url: `${site.url}/courses/${c.slug}`,
          image: site.url + images[c.image].src,
          provider: { "@type": "EducationalOrganization", "@id": `${site.url}/#organization`, name: site.name, url: site.url },
          ...(c.free && { isAccessibleForFree: true }),
          ...(c.price && { offers: { "@type": "Offer", price: c.price.amount, priceCurrency: c.price.currency, category: "Paid" } }),
        }}
      />
      <JsonLd data={breadcrumbLd([["Home", "/"], [department.name, `/${department.id}`], [c.title, `/courses/${c.slug}`]])} />
      <CourseView course={c} />
    </>
  );
}
