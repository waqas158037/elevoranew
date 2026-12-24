import Link from "next/link";
import { getCourse } from "@/data/courses";

const day = [
  { time: "First light", slug: "5-am-club", name: "Purposeful Morning Routines", drop: "lg:pt-32" },
  { time: "Early morning", slug: "goal-setting", name: "Goal Setting", drop: "lg:pt-14" },
  { time: "Mid-morning", slug: "becoming-a-disciplined-person", name: "Building Discipline", drop: "lg:pt-2" },
  { time: "Midday", slug: "time-management", name: "Time Management", drop: "lg:pt-2" },
  { time: "Early evening", slug: "work-life-balance", name: "Work-Life Balance", drop: "lg:pt-14" },
  { time: "Evening", slug: "managing-relationships", name: "Managing Relationships", drop: "lg:pt-32" },
];

/** The six life courses placed along the path of the sun. On small screens it becomes a vertical line. */
export function DayArc({ className = "", detailed = false }: { className?: string; detailed?: boolean }) {
  return (
    <div className={`relative ${className}`}>
      <svg viewBox="0 0 1200 170" preserveAspectRatio="none" className="absolute inset-x-0 top-0 hidden h-[10.6rem] w-full text-navy/45 lg:block" fill="none" aria-hidden>
        <path d="M0 170C220 -46 980 -46 1200 170" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="border-l border-navy/45 lg:grid lg:grid-cols-6 lg:gap-x-6 lg:border-0">
        {day.map((d) => (
          <li key={d.slug} className={`group relative pb-9 pl-7 last:pb-0 lg:pb-0 lg:pl-0 ${d.drop}`}>
            <span aria-hidden className="absolute -left-[0.4375rem] top-1.5 size-3.5 rounded-full border border-navy bg-gold transition-transform duration-500 group-hover:scale-125 lg:static lg:mb-5 lg:block" />
            <p className="t-small text-navy/80">{d.time}</p>
            <h3 className="t-item mt-1">
              <Link href={`/courses/${d.slug}`} className="cover-link"><span className="underline-draw">{d.name}</span></Link>
            </h3>
            {detailed ? (
              <p className="t-small mt-2 text-navy/80">{getCourse(d.slug)?.summary}</p>
            ) : (
              <p className="t-small mt-2 text-navy/80 lg:hidden">{getCourse(d.slug)?.summary}</p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
