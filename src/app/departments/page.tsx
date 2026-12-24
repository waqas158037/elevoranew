import type { Metadata } from "next";
import { DepartmentsView } from "@/views/departments";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Departments",
  description: "Five departments at Elevora Global: Free Courses, Mind Sciences, Professional Growth, Life Courses and E-books. See everything each one teaches.",
  path: "/departments",
});

export default function Page() {
  return <DepartmentsView />;
}
