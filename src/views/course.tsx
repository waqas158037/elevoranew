import Link from "next/link";
import { Breadcrumbs, Button, FaqList, Pending, Photo } from "@/components/ui";
import { CourseCard } from "@/components/course-card";
import { ClinicalNote } from "@/components/clinical-note";
import { coursesIn, type Course } from "@/data/courses";
import { getDepartment } from "@/data/departments";
import { courseFaqs } from "@/lib/course-faq";
import { formatPrice } from "@/lib/format";

export function CourseView({ course: c }: { course: Course }) {
  const department = getDepartment(c.department)!;
  const siblings = coursesIn(c.department);
  const at = siblings.indexOf(c);
  const related = [1, 2, 3].map((n) => siblings[(at + n) % siblings.length]).filter((x, i, all) => x !== c && all.indexOf(x) === i);
  const enquire = `/contact?course=${c.slug}`;

  const facts: [string, React.ReactNode][] = [
    ["Department", <Link key="d" href={`/${department.id}`} className="underline underline-offset-4">{department.name}</Link>],
    ["Price", c.free ? "Free" : c.price ? formatPrice(c.price) : <Pending />],
    ["Format", c.format ?? <Pending />],
    ["Duration", c.duration ?? <Pending />],
    ["Entry requirements", c.requirements ?? <Pending />],
    ["Certificate", c.certificate ?? <Pending />],
  ];

  return (
    <>
      <section className="on-dark bg-navy text-ivory">
        <div className="wrap grid gap-x-16 gap-y-10 pt-8 lg:grid-cols-[1.15fr_1fr]">
          <div className="flex flex-col lg:pb-20">
            <Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: department.name, href: `/${department.id}` }, { label: c.title }]} />
            <div className="mt-12 lg:mt-auto lg:pt-20">
              <h1 className={c.title.length > 45 ? "t-title max-w-[20ch]" : "t-page max-w-[14ch]"}>{c.title}</h1>
              <p className="t-lead mt-6 max-w-[46ch] text-ivory/85">{c.summary}</p>
              <Button href={enquire} className="mt-9">Ask About This Course</Button>
            </div>
          </div>
          <Photo id={c.image} eager sizes="(min-width: 1024px) 45vw, 92vw" className="aspect-[4/3] lg:aspect-auto lg:min-h-[36rem]" />
        </div>
      </section>

      <div className="wrap section grid gap-x-20 gap-y-14 lg:grid-cols-[1fr_22rem]">
        <aside className="lg:order-2" aria-label="Course details">
          <div className="bg-ivory-shade p-7 lg:sticky lg:top-24">
            <h2 className="t-item">Course details</h2>
            <dl className="mt-4">
              {facts.map(([k, v]) => (
                <div key={k} className="t-small flex justify-between gap-6 border-t border-navy/15 py-3">
                  <dt className="text-navy/80">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
            <Button href={enquire} className="mt-5 w-full">Ask About This Course</Button>
            <p className="t-small mt-4 text-navy/80">Online enrolment is not open yet. This button takes you to our contact form.</p>
          </div>
        </aside>

        <div className="max-w-[44rem] space-y-16">
          <section>
            <h2 className="t-title">Overview</h2>
            <div className="t-lead mt-6 space-y-5 text-navy/85">{c.overview.map((p) => <p key={p}>{p}</p>)}</div>
            {c.department === "mind-sciences" && <ClinicalNote className="mt-8" />}
          </section>
          <section>
            <h2 className="t-title">What you will learn</h2>
            <ul className="mt-6 grid gap-x-10 sm:grid-cols-2">
              {c.outcomes.map((o) => <li key={o} className="border-t border-navy/20 py-5 font-display text-[1.0625rem] font-semibold leading-snug">{o}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="t-title">Who it is for</h2>
            <ul className="prose-list t-lead mt-6 space-y-3 text-navy/85">{c.audience.map((a) => <li key={a}>{a}</li>)}</ul>
          </section>
          <section>
            <h2 className="t-title">Your instructor</h2>
            {c.instructor ? (
              <div className="mt-6">
                <h3 className="t-sub">{c.instructor.name}</h3>
                <p className="mt-2 text-navy/85">{c.instructor.bio}</p>
              </div>
            ) : (
              <p className="mt-6 border border-dashed border-navy/45 p-6 text-navy/80" data-placeholder>Instructor to be confirmed. Their name and background will be added here.</p>
            )}
          </section>
          <section>
            <h2 className="t-title mb-7">Questions</h2>
            <FaqList items={courseFaqs(c)} />
          </section>
        </div>
      </div>

      <section className="bg-ivory-shade">
        <div className="wrap section">
          <h2 className="t-title">More in {department.name}</h2>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <CourseCard key={r.slug} course={r} showDepartment={false} />)}
          </div>
        </div>
      </section>
    </>
  );
}
