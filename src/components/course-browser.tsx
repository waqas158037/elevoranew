"use client";

import { useState } from "react";
import { courses } from "@/data/courses";
import { departments, getDepartment } from "@/data/departments";
import { CourseCard } from "./course-card";
import { Filters, matches } from "./filters";

export function CourseBrowser() {
  const [department, setDepartment] = useState("all");
  const [query, setQuery] = useState("");
  const shown = courses.filter(
    (c) =>
      (department === "all" || c.department === department) &&
      matches(query, c.title, c.summary, getDepartment(c.department)?.name ?? "", ...c.outcomes),
  );
  return (
    <>
      <Filters
        id="courses"
        groupLabel="Filter by department"
        options={[{ value: "all", label: "All" }, ...departments.map((d) => ({ value: d.id, label: d.name }))]}
        value={department}
        onChange={setDepartment}
        query={query}
        onQuery={setQuery}
        placeholder="Search courses"
        status={shown.length === 1 ? "1 course" : `${shown.length} courses`}
      />
      {shown.length ? (
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((c) => <CourseCard key={c.slug} course={c} headingLevel="h2" />)}
        </div>
      ) : (
        <div className="py-20">
          <h2 className="t-sub">No course matches that search.</h2>
          <p className="mt-2 text-navy/80">Try a shorter word, or look through every department.</p>
          <button type="button" className="btn btn-line mt-6" onClick={() => { setQuery(""); setDepartment("all"); }}>Show all courses</button>
        </div>
      )}
    </>
  );
}
