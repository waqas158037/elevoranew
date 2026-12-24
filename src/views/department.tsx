import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button, CtaBand, FaqList, Photo, Steps, TextLink } from "@/components/ui";
import { CourseCard } from "@/components/course-card";
import { CourseIndex } from "@/components/course-index";
import { DayArc } from "@/components/day-arc";
import { ClinicalNote } from "@/components/clinical-note";
import { coursesIn, getCourse, type Course } from "@/data/courses";
import type { Department, DepartmentId } from "@/data/departments";

/**
 * Department template. Each known department has its own layout.
 * A department added to the data later uses the standard layout until it gets one.
 */
export function DepartmentView({ department: d }: { department: Department }) {
  const Layout = layouts[d.id] ?? Standard;
  return <Layout d={d} courses={coursesIn(d.id)} />;
}

type Props = { d: Department; courses: Course[] };

const layouts: Partial<Record<DepartmentId, (p: Props) => React.ReactNode>> = {
  "free-courses": FreeCourses,
  "mind-sciences": MindSciences,
  "professional-growth": ProfessionalGrowth,
  "life-courses": LifeCourses,
};

function Standard({ d, courses }: Props) {
  return (
    <>
      <section className="on-dark bg-navy text-ivory">
        <div className="wrap grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <h1 className="t-page">{d.name}</h1>
            <p className="t-lead mt-6 max-w-[48ch] text-ivory/85">{d.intro}</p>
          </div>
          <Photo id={d.image} eager sizes="(min-width: 1024px) 45vw, 92vw" className="aspect-[4/3]" />
        </div>
      </section>
      <section className="wrap section grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((c) => <CourseCard key={c.slug} course={c} headingLevel="h2" showDepartment={false} />)}
      </section>
      <CtaBand />
    </>
  );
}

function FreeCourses({ d, courses }: Props) {
  return (
    <>
      <section className="on-dark bg-teal-ink text-ivory">
        <div className="grid lg:min-h-[38rem] lg:grid-cols-2">
          <div className="flex flex-col justify-center py-14 pl-[max(clamp(1.25rem,4.5vw,4rem),calc((100vw-84rem)/2+4rem))] pr-[clamp(1.25rem,4.5vw,4rem)]">
            <p className="t-item">{d.name}</p>
            <h1 className="t-page mt-4 max-w-[12ch]">{d.headline}</h1>
            <p className="t-lead mt-6 max-w-[44ch]">{d.intro}</p>
          </div>
          <Photo id={d.image} eager position="50% 38%" sizes="(min-width: 1024px) 50vw, 100vw" className="min-h-80" />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="sr-only">Free courses</h2>
        <div className="space-y-16 lg:space-y-24">
          {courses.map((c, i) => (
            <article key={c.slug} className="group relative grid items-center gap-x-16 gap-y-7 lg:grid-cols-12">
              <Photo id={c.image} decorative sizes="(min-width: 1024px) 50vw, 92vw" className={`aspect-[3/2] ${i % 2 ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-7"}`} />
              <div className={i % 2 ? "lg:col-span-5" : "lg:col-span-5"}>
                <h3 className="t-title"><Link href={`/courses/${c.slug}`} className="cover-link">{c.title}</Link></h3>
                <p className="t-lead mt-4 max-w-[44ch] text-navy/80">{c.summary}</p>
                <span className="link mt-6" aria-hidden><span>View Course</span><ArrowRight size={17} strokeWidth={1.75} /></span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-ivory-shade">
        <div className="wrap section grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.4fr]">
          <h2 className="t-title max-w-[12ch]">Before you begin</h2>
          <FaqList
            items={[
              { q: "Are these courses really free?", a: "Yes. There is no fee for the four courses on this page." },
              { q: "Do I need any previous knowledge?", a: "They are introductory. If a course turns out to need something specific, it will be listed on that course’s page." },
              { q: "How do I join?", a: "Online enrolment is not open yet. Open the course you are interested in and choose “Ask about this course”." },
              { q: "What could I take next?", a: "Spoken English practice leads naturally to Spoken English in Professional Growth, and Self-Care to Emotional Well-being in Mind Sciences." },
            ]}
          />
        </div>
      </section>
      <CtaBand title="Ready for something deeper?" text="When an introduction is no longer enough, our other departments go further." cta="See All Departments" href="/departments" />
    </>
  );
}

function MindSciences({ d, courses }: Props) {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-navy text-ivory">
        <Photo id={d.image} eager position="50% 30%" sizes="100vw" className="!absolute inset-0 -z-20" />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/60 to-navy/25" />
        <div className="wrap flex min-h-[36rem] flex-col justify-end pb-14 pt-32 lg:min-h-[44rem] lg:pb-20">
          <p className="t-item">{d.name}</p>
          <h1 className="t-page mt-4 max-w-[13ch]">{d.headline}</h1>
          <p className="t-lead mt-6 max-w-[52ch]">{d.intro}</p>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="t-title max-w-[16ch]">Four programmes, taken at a thoughtful pace.</h2>
        <div className="mt-14 grid gap-x-12 gap-y-16 md:grid-cols-2">
          {courses.map((c, i) => (
            <div key={c.slug} className={i % 2 ? "md:mt-24" : ""}>
              <CourseCard course={c} showDepartment={false} />
            </div>
          ))}
        </div>
      </section>

      <section className="bg-ivory-shade">
        <div className="wrap section">
          <h2 className="t-title max-w-[18ch]">Learning about the mind is not the same as treating it.</h2>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2">
            <div className="border-t-2 border-teal pt-6">
              <h3 className="t-sub">What these programmes offer</h3>
              <ul className="prose-list mt-5 space-y-3 text-navy/85">
                <li>Clear explanations of ideas and terms</li>
                <li>Exercises for self-reflection and communication</li>
                <li>Everyday approaches to pressure and emotion</li>
                <li>Guidance on finding professional support</li>
              </ul>
            </div>
            <div className="border-t-2 border-gold pt-6">
              <h3 className="t-sub">What they do not offer</h3>
              <ul className="prose-list mt-5 space-y-3 text-navy/85">
                <li>A diagnosis of any condition</li>
                <li>Therapy, counselling or medical treatment</li>
                <li>A promise of a cure or a particular result</li>
                <li>A replacement for a qualified professional</li>
              </ul>
            </div>
          </div>
          <ClinicalNote className="mt-12 max-w-[52rem]" />
        </div>
      </section>
      <CtaBand title="Not sure which one suits you?" text="Tell us what you hope to understand better and we will point you to a programme." cta="Ask a Question" href="/contact" />
    </>
  );
}

const proGroups = [
  { title: "Speaking", text: "For conversations, discussions and rooms full of people.", slugs: ["english-communication-skills", "spoken-english", "public-speaking"] },
  { title: "Writing", text: "For documents that do their job and stories that hold a reader.", slugs: ["english-writing-skills", "creative-writing"] },
  { title: "Exams and work", text: "For a test date, an application or a new role.", slugs: ["ielts-preparation", "english-for-business"] },
];

function ProfessionalGrowth({ d, courses }: Props) {
  return (
    <>
      <section className="on-dark overflow-hidden bg-navy text-ivory">
        <div className="wrap pb-0 pt-14 lg:pt-20">
          <p className="t-item text-gold">{d.name}</p>
          <div className="mt-4 grid items-end gap-x-16 gap-y-6 lg:grid-cols-[1.5fr_1fr]">
            <h1 className="t-hero">Say it clearly.<br />Write it well.<br />Be understood.</h1>
            <p className="t-lead max-w-[40ch] text-ivory/85 lg:pb-2">{d.intro}</p>
          </div>
        </div>
        <div className="wrap mt-12 lg:mt-16">
          <Photo id={d.image} eager position="50% 55%" sizes="(min-width: 1344px) 76rem, 92vw" className="aspect-[4/3] sm:aspect-[21/9]" />
        </div>
      </section>

      <section className="wrap section space-y-20 lg:space-y-28">
        {proGroups.map((g) => (
          <div key={g.title} className="grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2.2fr]">
            <div>
              <h2 className="t-title">{g.title}</h2>
              <p className="mt-4 max-w-[30ch] text-navy/80">{g.text}</p>
            </div>
            <ul className="border-b border-navy/20">
              {g.slugs.map(getCourse).filter((c): c is Course => Boolean(c)).map((c) => (
                <li key={c.slug} className="group relative grid grid-cols-[6.5rem_1fr] items-center gap-5 border-t border-navy/20 py-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
                  <Photo id={c.image} decorative sizes="176px" className="aspect-square sm:aspect-[4/3]" />
                  <div>
                    <h3 className="t-sub"><Link href={`/courses/${c.slug}`} className="cover-link">{c.title}</Link></h3>
                    <p className="mt-2 max-w-[48ch] text-navy/80 max-sm:text-[0.9375rem]">{c.summary}</p>
                    <span className="link t-small mt-3" aria-hidden><span>View Course</span><ArrowRight size={16} strokeWidth={1.75} /></span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        {courses.some((c) => !proGroups.some((g) => g.slugs.includes(c.slug))) && (
          <CourseIndex courses={courses.filter((c) => !proGroups.some((g) => g.slugs.includes(c.slug)))} />
        )}
      </section>

      <section className="on-dark bg-teal-ink text-ivory">
        <div className="wrap section">
          <h2 className="t-title max-w-[16ch]">Where should you start?</h2>
          <dl className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {[
              { q: "I understand English but hesitate to speak.", a: "spoken-english" },
              { q: "I have a test to prepare for.", a: "ielts-preparation" },
              { q: "I need to present to other people.", a: "public-speaking" },
            ].map((s) => {
              const c = getCourse(s.a);
              return c ? (
                <div key={s.a} className="border-t border-ivory/50 pt-5">
                  <dt className="t-sub">{s.q}</dt>
                  <dd className="mt-6"><TextLink href={`/courses/${c.slug}`}>{c.title}</TextLink></dd>
                </div>
              ) : null;
            })}
          </dl>
          <p className="t-lead mt-14 max-w-[52ch]">
            Still building your confidence? The free <Link href="/courses/spoken-english-practice" className="underline underline-offset-4">Spoken English Practice Course</Link> is a gentle place to begin.
          </p>
        </div>
      </section>
      <section className="wrap section flex flex-wrap items-end justify-between gap-8">
        <h2 className="t-title max-w-[18ch]">Have a goal that does not fit neatly into one course?</h2>
        <Button href="/contact">Tell Us About It</Button>
      </section>
    </>
  );
}

function LifeCourses({ d, courses }: Props) {
  return (
    <>
      <section className="bg-sand">
        <div className="wrap grid items-end gap-x-16 gap-y-10 pt-14 lg:grid-cols-[1.1fr_1fr] lg:pt-20">
          <div className="lg:pb-20">
            <p className="t-item">{d.name}</p>
            <h1 className="t-page mt-4 max-w-[11ch]">{d.headline}</h1>
            <p className="t-lead mt-6 max-w-[44ch] text-navy/85">{d.intro}</p>
          </div>
          <Photo id={d.image} eager position="52% 50%" sizes="(min-width: 1024px) 45vw, 92vw" className="aspect-[4/3] lg:aspect-[4/4.4]" />
        </div>
      </section>

      <section className="wrap section">
        <div className="max-w-[44rem]">
          <h2 className="t-title">One day, six places to begin.</h2>
          <p className="t-lead mt-5 text-navy/80">Follow the day from first light to evening and find the part you would most like to change.</p>
        </div>
        <DayArc detailed className="mt-14 lg:mt-20" />
      </section>

      <section className="bg-ivory-shade">
        <div className="wrap section">
          <h2 className="t-title">All Life Courses</h2>
          <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((c) => <CourseCard key={c.slug} course={c} showDepartment={false} />)}
          </div>
        </div>
      </section>

      <section className="on-dark relative overflow-hidden bg-navy text-ivory">
        <Steps className="absolute bottom-0 right-0 hidden h-full w-[40%] text-gold/50 lg:block" />
        <div className="wrap section relative">
          <h2 className="t-title max-w-[20ch]">Change one thing. Keep it for a while. Then change the next.</h2>
          <p className="t-lead mt-6 max-w-[48ch] text-ivory/85">You do not need all six at once. Choose the course closest to what is bothering you this month.</p>
          <Button href="/contact" tone="gold" className="mt-10">Ask Which Suits You</Button>
        </div>
      </section>
    </>
  );
}
