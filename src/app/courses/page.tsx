import type { Metadata } from "next";
import { CoursesView } from "@/views/courses";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "All Courses",
  description: "Browse all Elevora Global courses. Filter by department or search for a skill, from spoken English and IELTS to time management and emotional well-being.",
  path: "/courses",
});

export default function Page() {
  return <CoursesView />;
}
