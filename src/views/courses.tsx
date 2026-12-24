import { CourseBrowser } from "@/components/course-browser";
import { PageHero } from "@/components/page-hero";
import { courses } from "@/data/courses";

export function CoursesView() {
  return (
    <>
      <PageHero title="Find the course that fits.">
        <p>All {courses.length} Elevora courses in one place. Filter by department, or search for a skill or subject.</p>
      </PageHero>
      <section className="wrap pb-[clamp(4.5rem,9vw,8.5rem)] pt-12"><CourseBrowser /></section>
    </>
  );
}
