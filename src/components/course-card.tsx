import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getDepartment } from "@/data/departments";
import type { Course } from "@/data/courses";
import { Photo } from "./ui";

export function CourseCard({
  course, large = false, headingLevel: H = "h3", showDepartment = true,
}: {
  course: Course; large?: boolean; headingLevel?: "h2" | "h3"; showDepartment?: boolean;
}) {
  return (
    <article className="group relative flex h-full flex-col">
      <Photo
        id={course.image}
        decorative
        className={large ? "aspect-[4/3] lg:aspect-auto lg:min-h-0 lg:flex-1" : "aspect-[3/2]"}
        sizes={large ? "(min-width: 1024px) 48vw, 92vw" : "(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 92vw"}
      />
      {(showDepartment || course.free) && (
        <p className="t-small mt-5 flex items-center gap-3 text-teal-ink">
          {showDepartment && getDepartment(course.department)?.name}
          {course.free && course.department !== "free-courses" && <span>Free</span>}
          {course.free && !showDepartment && <span>Free</span>}
        </p>
      )}
      <H className={`${large ? "t-sub" : "t-item"} ${showDepartment || course.free ? "mt-1.5" : "mt-5"}`}>
        <Link href={`/courses/${course.slug}`} className="cover-link">{course.title}</Link>
      </H>
      <p className={`${large ? "max-w-[48ch]" : "t-small"} mt-2 text-navy/80`}>{course.summary}</p>
      <span className="link t-small mt-4" aria-hidden>
        <span>View Course</span>
        <ArrowRight size={16} strokeWidth={1.75} />
      </span>
    </article>
  );
}
