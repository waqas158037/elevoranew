import Link from "next/link";
import { ArrowRight, BookOpen, Compass, HandHelping, Sprout, Wind } from "lucide-react";
import { Button, CtaBand, Photo, Steps, TextLink } from "@/components/ui";
import { CourseCard } from "@/components/course-card";
import { BookCover } from "@/components/book-cover";
import { CourseIndex } from "@/components/course-index";
import { DayArc } from "@/components/day-arc";
import { ClinicalNote } from "@/components/clinical-note";
import { departments, ebooksDepartment, getDepartment } from "@/data/departments";
import { coursesIn, featuredSlugs, getCourse, type Course } from "@/data/courses";
import { ebooks } from "@/data/ebooks";
import { pillars, site } from "@/data/site";
import type { ImageId } from "@/data/images";

export function HomeView() {
  return (
    <>
      <Hero />
      <Intro />
      <Departments />
      <Featured />
      <Pillars />
      <Professional />
      <Mind />
      <Life />
      <Library />
      <Philosophy />
      <CtaBand />
    </>
  );
}

/* Three photographs climb from left to right, one for each part of the headline. */
const panels: { id: ImageId; label: string; height: string; position: string }[] = [
  { id: "hero-learn", label: "Learn", height: "h-[52%] lg:h-[47%]", position: "46% 50%" },
  { id: "hero-grow", label: "Grow", height: "h-[74%] lg:h-[69%]", position: "38% 50%" },
  { id: "hero-become", label: "Become better", height: "h-[96%] lg:h-[91%]", position: "38% 50%" },
];

function Hero() {
  return (
    <section className="on-dark relative overflow-hidden bg-navy text-ivory">
      <div className="lg:min-h-[min(47rem,calc(100svh-5.25rem))]">
        <div className="wrap relative z-10 pt-10 sm:pt-14 lg:pb-16 lg:pt-[clamp(3rem,8vh,6rem)]">
          <div className="lg:max-w-[50%] lg:pr-10">
            <h1 className="t-hero lg:w-max">
              Learn. Grow.<br />Become Better.
            </h1>
            <p className="t-lead mt-7 max-w-[38ch] text-ivory/85">
              Discover meaningful learning experiences designed to elevate your knowledge, strengthen your abilities, and transform the way you approach life.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-start xl:flex-row">
              <Button href="/courses">Explore Our Courses</Button>
              <Button href="/about" tone="line" arrow={false}>Discover Elevora</Button>
            </div>
            <ul aria-label="Departments" className="t-small mt-16 hidden max-w-[30rem] flex-wrap gap-x-6 gap-y-1 text-ivory/80 lg:flex">
              {[...departments.map((d) => ({ name: d.name, href: `/${d.id}` })), ebooksDepartment].map((d) => (
                <li key={d.href}>
                  <Link href={d.href} className="inline-block py-1.5 hover:text-ivory"><span className="underline-draw">{d.name}</span></Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-8 flex h-[19rem] items-end sm:h-[26rem] lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:h-full lg:w-1/2">
          {panels.map((p, i) => (
            <div
              key={p.id}
              className={`rise-panel flex flex-1 flex-col ${p.height}`}
              style={{ "--d": `${i * 0.14}s` } as React.CSSProperties}
            >
              <p className="t-small border-t border-gold px-3 py-2 font-display font-semibold text-gold sm:px-4">{p.label}</p>
              <Photo id={p.id} eager position={p.position} sizes="(min-width: 1024px) 45vw, 70vw" className="flex-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-[5fr_6fr]">
      <Photo id="intro" position="35% 50%" sizes="(min-width: 1024px) 42vw, 92vw" className="drift aspect-[5/4] lg:aspect-[4/5]" />
      <div>
        <h2 className="t-title max-w-[15ch]">Growth Begins With the Right Learning.</h2>
        <div className="t-lead mt-8 max-w-[56ch] space-y-5 text-navy/85">
          <p>{site.intro}</p>
          <p>
            We bring three things together. Education gives you knowledge. Awareness helps you understand yourself and other people. Practical skills turn both into something you can use on an ordinary Tuesday.
          </p>
        </div>
        <div className="mt-10 border-l border-gold pl-6">
          <h3 className="t-item">Our mission</h3>
          <p className="mt-2 max-w-[56ch] text-navy/80">{site.mission}</p>
        </div>
        <TextLink href="/about" className="mt-9">More about Elevora</TextLink>
      </div>
    </section>
  );
}

/* Five departments, five treatments: portrait photo, full-bleed mist, words only, morning light, a shelf. */
function Departments() {
  const [free, mind, pro, life] = departments;
  const explore = (
    <span className="link mt-6" aria-hidden><span>Explore Department</span><ArrowRight size={17} strokeWidth={1.75} /></span>
  );
  return (
    <section className="wrap pb-[clamp(4.5rem,9vw,8.5rem)]">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <h2 className="t-title">Explore Our Departments</h2>
        <p className="max-w-[40ch] text-navy/80">Five ways in. Begin with whichever is closest to what you need now.</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-12">
        {/* 01 */}
        <article className="on-dark group relative grid bg-teal-ink text-ivory sm:grid-cols-[1.15fr_1fr] lg:col-span-7">
          <div className="flex flex-col p-7 sm:p-9">
            <Num>01</Num>
            <h3 className="t-title mt-auto pt-16"><Link href="/free-courses" className="cover-link">{free.name}</Link></h3>
            <p className="mt-3 max-w-[32ch]">{free.description}</p>
            {explore}
          </div>
          <Photo id={free.image} decorative position="50% 40%" sizes="(min-width: 1024px) 28vw, 92vw" className="order-first min-h-64 sm:order-none sm:min-h-[28rem]" />
        </article>

        {/* 02 */}
        <article className="on-dark group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden bg-navy p-7 text-ivory sm:p-9 lg:col-span-5">
          <Photo id={mind.image} decorative position="52% 50%" sizes="(min-width: 1024px) 40vw, 92vw" className="!absolute inset-0 -z-20" />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy via-navy/75 via-45% to-navy/10" />
          <Num>02</Num>
          <h3 className="t-title mt-auto"><Link href="/mind-sciences" className="cover-link">{mind.name}</Link></h3>
          <p className="mt-3 max-w-[40ch]">{mind.description}</p>
          {explore}
        </article>

        {/* 03 */}
        <article className="on-dark group relative flex flex-col overflow-hidden bg-navy p-7 text-ivory sm:p-9 lg:col-span-4 lg:min-h-[33rem]">
          <Num>03</Num>
          <p aria-hidden className="mt-8 font-display text-[clamp(2.75rem,4.4vw,3.9rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-gold">
            {["Speak.", "Write.", "Present."].map((w, i) => (
              <span key={w} className="block transition-transform duration-500 ease-out group-hover:translate-x-2" style={{ transitionDelay: `${i * 50}ms` }}>{w}</span>
            ))}
          </p>
          <h3 className="t-sub mt-auto pt-14"><Link href="/professional-growth" className="cover-link">{pro.name}</Link></h3>
          <p className="mt-3 max-w-[36ch] text-ivory/85">{pro.description}</p>
          {explore}
        </article>

        {/* 04 */}
        <article className="group relative flex flex-col bg-sand lg:col-span-4">
          <Photo id="disciplined-person" decorative position="50% 60%" sizes="(min-width: 1024px) 32vw, 92vw" className="min-h-60 flex-1" />
          <div className="p-7 sm:p-9">
            <Num>04</Num>
            <h3 className="t-sub mt-5"><Link href="/life-courses" className="cover-link">{life.name}</Link></h3>
            <p className="mt-3 max-w-[36ch] text-navy/85">{life.description}</p>
            {explore}
          </div>
        </article>

        {/* 05 */}
        <article className="group relative flex flex-col overflow-hidden border border-navy/20 lg:col-span-4">
          <div className="p-7 sm:p-9">
            <Num>05</Num>
            <h3 className="t-sub mt-5"><Link href={ebooksDepartment.href} className="cover-link">{ebooksDepartment.name}</Link></h3>
            <p className="mt-3 max-w-[36ch] text-navy/80">{ebooksDepartment.description}</p>
            {explore}
          </div>
          <div className="mt-auto flex h-52 items-start gap-4 px-7 sm:px-9" aria-hidden>
            {[ebooks[0], ebooks[2], ebooks[1]].map((b, i) => (
              <BookCover key={b.slug} book={b} className={`min-w-0 flex-1 transition-transform duration-500 ease-out group-hover:-translate-y-3 ${["mt-10", "mt-5", "mt-0"][i]}`} />
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function Num({ children }: { children: string }) {
  return <span className="font-display text-base font-semibold tabular-nums" aria-hidden>{children}</span>;
}

function Featured() {
  const [lead, ...rest] = featuredSlugs.map(getCourse).filter((c): c is Course => Boolean(c));
  return (
    <section className="bg-ivory-shade">
      <div className="wrap section">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
          <h2 className="t-title max-w-[14ch]">Learning That Moves You Forward.</h2>
          <TextLink href="/courses">See all courses</TextLink>
        </div>
        <div className="grid gap-x-8 gap-y-12 lg:grid-cols-2">
          <CourseCard course={lead} large />
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
            {rest.map((c) => <CourseCard key={c.slug} course={c} />)}
          </div>
        </div>
      </div>
    </section>
  );
}

const pillarIcons = { learning: BookOpen, growth: Sprout, "well-being": Wind, meaning: Compass, empowerment: HandHelping };
const climb = ["lg:mt-84", "lg:mt-63", "lg:mt-42", "lg:mt-21", "lg:mt-0"];

/* Each pillar stands one step higher than the last. */
function Pillars() {
  return (
    <section className="on-dark overflow-hidden bg-navy text-ivory">
      <div className="wrap section relative">
        <h2 className="t-title max-w-[17ch] lg:absolute lg:max-w-[12ch]">More Than Learning. A Journey of Becoming.</h2>
        <ol className="mt-12 grid lg:mt-0 lg:grid-cols-5">
          {pillars.map((p, i) => {
            const Icon = pillarIcons[p.id];
            return (
              <li key={p.id} className={`reveal flex gap-5 border-t border-gold/70 py-6 lg:block lg:pb-0 lg:pr-5 lg:pt-7 ${climb[i]} ${i === 0 ? "" : "lg:border-l lg:pl-6"}`}>
                <Icon size={30} strokeWidth={1.25} className="flex-none text-gold" aria-hidden />
                <div className="lg:mt-10 lg:min-h-40">
                  <h3 className="t-sub">{p.title}</h3>
                  <p className="mt-2 max-w-[34ch] text-ivory/80">{p.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function Professional() {
  const picks = ["english-communication-skills", "spoken-english", "ielts-preparation", "english-writing-skills", "english-for-business", "public-speaking"];
  return (
    <section className="wrap section">
      <div className="mb-12 max-w-[60rem]">
        <h2 className="t-title max-w-[20ch]">{getDepartment("professional-growth")?.headline}</h2>
        <p className="t-lead mt-5 max-w-[54ch] text-navy/80">
          Professional Growth is for study, work and every conversation in between. Choose the skill you want to use next.
        </p>
      </div>
      <CourseIndex courses={picks.map(getCourse).filter((c): c is Course => Boolean(c))} />
      <Button href="/professional-growth" className="mt-12">Explore Professional Growth</Button>
    </section>
  );
}

function Mind() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-ivory">
      <Photo id="mind-sciences" decorative position="50% 40%" sizes="100vw" className="drift !absolute inset-x-0 top-0 -z-20 h-[34rem] max-lg:mask-b-from-40% lg:h-full" />
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-navy/70 to-navy/25 lg:bg-linear-to-r lg:from-navy lg:from-20% lg:via-navy/80 lg:to-navy/20" />
      <div className="wrap section">
        <h2 className="t-title max-w-[16ch] pt-40 lg:pt-0">{getDepartment("mind-sciences")?.headline}</h2>
        <p className="t-lead mt-5 max-w-[46ch]">{getDepartment("mind-sciences")?.intro}</p>
        <ul className="mt-12 grid max-w-[56rem] gap-x-12 sm:grid-cols-2">
          {coursesIn("mind-sciences").map((c) => (
            <li key={c.slug} className="group relative border-t border-ivory/35 py-6">
              <h3 className="t-item"><Link href={`/courses/${c.slug}`} className="cover-link"><span className="underline-draw">{c.title}</span></Link></h3>
              <p className="t-small mt-2 max-w-[42ch] text-ivory/85">{c.summary}</p>
            </li>
          ))}
        </ul>
        <ClinicalNote className="mt-6 max-w-[56rem]" />
        <Button href="/mind-sciences" tone="line" className="mt-10">Explore Mind Sciences</Button>
      </div>
    </section>
  );
}

function Life() {
  return (
    <section className="bg-sand">
      <div className="wrap section">
        <div className="grid items-end gap-x-16 gap-y-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="t-title max-w-[13ch]">Build Habits That Shape Your Future.</h2>
            <p className="t-lead mt-6 max-w-[46ch] text-navy/85">
              A life is mostly made of days. These six courses follow one from first light to evening, and look at what you can do with each part of it.
            </p>
            <TextLink href="/life-courses" className="mt-8">Explore Life Courses</TextLink>
          </div>
          <Photo id="work-life-balance" position="50% 60%" sizes="(min-width: 1024px) 44vw, 92vw" className="drift aspect-[16/10]" />
        </div>
        <DayArc className="mt-16 lg:mt-20" />
      </div>
    </section>
  );
}

function Library() {
  return (
    <section className="section overflow-hidden">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h2 className="t-title">Knowledge Worth Keeping.</h2>
          <p className="t-lead mt-5 max-w-[52ch] text-navy/80">
            The Elevora library will hold guides and workbooks to download and return to. Six collections are planned, and titles will be listed here as they are released.
          </p>
        </div>
        <Button href="/e-books">View All E-books</Button>
      </div>
      <div className="wrap mt-14">
        <ul className="grid grid-cols-2 items-end gap-x-6 gap-y-12 md:grid-cols-3 xl:grid-cols-6">
          {ebooks.filter((b) => b.kind === "collection").map((b) => (
            <li key={b.slug} className="group relative flex h-full flex-col">
              <BookCover book={b} className="transition-transform duration-500 ease-out group-hover:-translate-y-2" />
              <h3 className="mt-6 font-display text-base font-semibold leading-snug">
                <Link href={`/books/${b.slug}`} className="cover-link">{b.title}</Link>
              </h3>
              <p className="t-small mt-1.5 text-navy/80">{b.summary}</p>
              <span className="link t-small mt-auto pt-4" aria-hidden><span>View Details</span></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-navy text-ivory">
      <Photo id="terraces" decorative position="50% 70%" sizes="100vw" className="drift !absolute inset-0 -z-20" />
      <div className="absolute inset-0 -z-10 bg-navy/70" />
      <div className="wrap grid min-h-[42rem] content-between gap-16 py-20 lg:min-h-[48rem] lg:py-28">
        <h2 className="max-w-[9ch] font-display text-[clamp(3.25rem,10.5vw,10rem)] font-semibold leading-[0.93] tracking-[-0.055em]">
          The Art of Becoming Better.
        </h2>
        <div className="flex items-end justify-between gap-10">
          <p className="t-lead max-w-[50ch]">
            We call it an art because it takes practice, patience and attention, and because no two people do it the same way. Better is not a finish line. It is the next step up from where you are standing.
          </p>
          <Steps className="hidden h-24 w-36 flex-none text-gold lg:block" />
        </div>
      </div>
    </section>
  );
}
