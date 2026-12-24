import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import { Shell } from "@/components/shell";
import { courses } from "@/data/courses";
import { departments } from "@/data/departments";
import { ebooks } from "@/data/ebooks";
import { AboutView } from "@/views/about";
import { BookView } from "@/views/book";
import { ContactView } from "@/views/contact";
import { CourseView } from "@/views/course";
import { CoursesView } from "@/views/courses";
import { DepartmentView } from "@/views/department";
import { DepartmentsView } from "@/views/departments";
import { HomeView } from "@/views/home";
import { LibraryView } from "@/views/library";
import { CartView, CreditsView, NotFoundView, PolicyView } from "@/views/text-pages";
import { nav, start, usePath } from "./router";

const routes: Record<string, () => ReactNode> = {
  "/": () => <HomeView />,
  "/about": () => <AboutView />,
  "/departments": () => <DepartmentsView />,
  "/courses": () => <CoursesView />,
  "/e-books": () => <LibraryView />,
  "/contact": () => {
    const q = new URLSearchParams(nav.query);
    return <ContactView connected={false} course={q.get("course") ?? undefined} book={q.get("book") ?? undefined} />;
  },
  "/cart": () => <CartView />,
  "/privacy-policy": () => <PolicyView id="privacy-policy" />,
  "/terms": () => <PolicyView id="terms" />,
  "/refund-policy": () => <PolicyView id="refund-policy" />,
  "/image-credits": () => <CreditsView />,
  ...Object.fromEntries(departments.map((d) => [`/${d.id}`, () => <DepartmentView department={d} />])),
  ...Object.fromEntries(courses.map((c) => [`/courses/${c.slug}`, () => <CourseView course={c} />])),
  ...Object.fromEntries(ebooks.map((b) => [`/books/${b.slug}`, () => <BookView book={b} />])),
};

// The preview has no server, so the contact form gets the same answer as an unconnected site.
window.fetch = async () => new Response(null, { status: 503 });

function App() {
  const path = usePath();
  return <Shell><div key={path} className="page-in">{(routes[path] ?? (() => <NotFoundView />))()}</div></Shell>;
}

start(Object.keys(routes));
createRoot(document.getElementById("root")!).render(<App />);
