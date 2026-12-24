"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { Course } from "@/data/courses";
import { Photo } from "./ui";

/** A typographic list. Pointing at or focusing a row brings up that course's photograph. */
export function CourseIndex({ courses }: { courses: Course[] }) {
  const [active, setActive] = useState(0);
  return (
    <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[6fr_5fr]">
      <ul className="border-b border-navy/20">
        {courses.map((c, i) => (
          <li key={c.slug} className="border-t border-navy/20" onPointerEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            <Link href={`/courses/${c.slug}`} className="group flex items-center justify-between gap-6 py-5 lg:py-6">
              <span>
                <span className={`t-sub block transition-[translate,color] duration-500 ease-out ${i === active ? "lg:translate-x-3 lg:text-teal-ink" : ""}`}>{c.title}</span>
                <span className={`t-small mt-1 block text-navy/80 transition-[translate] duration-500 ease-out ${i === active ? "lg:translate-x-3" : ""}`}>{c.summary}</span>
              </span>
              <ArrowRight size={22} strokeWidth={1.5} aria-hidden className={`flex-none text-teal-ink transition-[opacity,translate] duration-500 ease-out ${i === active ? "" : "lg:-translate-x-3 lg:opacity-0"}`} />
            </Link>
          </li>
        ))}
      </ul>
      <div className="relative hidden lg:block" aria-hidden>
        {courses.map((c, i) => (
          <Photo key={c.slug} id={c.image} decorative sizes="40vw" className={`!absolute inset-0 transition-opacity duration-700 ${i === active ? "opacity-100" : "opacity-0"}`} />
        ))}
      </div>
    </div>
  );
}
