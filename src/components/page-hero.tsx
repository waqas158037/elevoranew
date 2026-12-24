import type { ReactNode } from "react";

/** Plain navy page header for pages where the content should lead. */
export function PageHero({ title, children, aside }: { title: string; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="on-dark overflow-hidden bg-navy text-ivory">
      <div className="wrap grid items-end gap-10 pb-14 pt-12 lg:grid-cols-[1.4fr_1fr] lg:pb-20 lg:pt-20">
        <div>
          <h1 className="t-page max-w-[16ch]">{title}</h1>
          {children && <div className="t-lead mt-6 max-w-[52ch] text-ivory/85">{children}</div>}
        </div>
        {aside}
      </div>
    </section>
  );
}
