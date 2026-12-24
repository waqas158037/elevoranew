import { CtaBand, Photo, TextLink } from "@/components/ui";
import { pillars, site } from "@/data/site";

export function AboutView() {
  return (
    <>
      <section className="on-dark bg-navy text-ivory">
        <div className="wrap grid gap-x-16 gap-y-10 pt-14 lg:grid-cols-[1.35fr_1fr] lg:pt-20">
          <div className="self-end lg:pb-24">
            <h1 className="t-hero max-w-[10ch]">Better is something you practise.</h1>
            <p className="t-lead mt-8 max-w-[48ch] text-ivory/85">{site.intro}</p>
          </div>
          <Photo id="stairwell" eager sizes="(min-width: 1024px) 42vw, 92vw" className="aspect-[4/3] lg:aspect-[4/5]" />
        </div>
      </section>

      <section className="wrap section grid gap-x-16 gap-y-8 lg:grid-cols-[1fr_2.4fr]">
        <h2 className="t-item pt-2">Our mission</h2>
        <p className="font-display text-[clamp(1.5rem,2.9vw,2.5rem)] font-semibold leading-[1.28] tracking-[-0.028em]">{site.mission}</p>
      </section>

      <section className="bg-ivory-shade">
        <div className="wrap section grid items-center gap-x-16 gap-y-12 lg:grid-cols-2">
          <div>
            <h2 className="t-title max-w-[14ch]">Why we put these subjects side by side.</h2>
            <div className="t-lead mt-7 max-w-[52ch] space-y-5 text-navy/85">
              <p>Most places teach one part of a person. Language in one building, career skills in another, and the inner life left for you to work out alone.</p>
              <p>In practice they are tangled together. Confidence changes how you speak. Discipline decides whether you study. Understanding your emotions changes how you treat the people you live and work with.</p>
              <p>So we teach them under one roof, and leave you to choose where to begin.</p>
            </div>
            <TextLink href="/departments" className="mt-9">See all departments</TextLink>
          </div>
          <Photo id="terraces" position="60% 60%" sizes="(min-width: 1024px) 45vw, 92vw" className="drift aspect-[4/3] lg:aspect-square" />
        </div>
      </section>

      <section className="wrap section">
        <h2 className="t-title max-w-[14ch]">Five things we hold on to.</h2>
        <dl className="mt-12 border-b border-navy/20">
          {pillars.map((p) => (
            <div key={p.id} className="grid gap-x-16 gap-y-2 border-t border-navy/20 py-7 md:grid-cols-[1fr_1.4fr] md:items-baseline lg:py-9">
              <dt className="font-display text-[clamp(1.75rem,3.4vw,3rem)] font-semibold leading-none tracking-[-0.035em]">{p.title}</dt>
              <dd className="t-lead text-navy/80">{p.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-dark bg-navy text-ivory">
        <div className="wrap section">
          <h2 className="t-title max-w-[16ch]">What you can expect from us</h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-3">
            {[
              ["Plain language", "We explain ideas simply and say what we mean, including when something is still being worked out."],
              ["Honest limits", "We do not promise results that depend on you, and we do not present education as medical care."],
              ["Respect", "Our learners come from different places, faiths and starting points. All of them belong here."],
            ].map(([t, x]) => (
              <div key={t} className="border-t border-gold/70 pt-6">
                <h3 className="t-sub">{t}</h3>
                <p className="mt-3 text-ivory/85">{x}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap section">
        <h2 className="t-title">The people behind Elevora</h2>
        <p className="mt-8 max-w-[52rem] border border-dashed border-navy/45 p-7 text-navy/80" data-placeholder>
          Founder and team details to be confirmed. Names, photographs and backgrounds will be added here once they have been supplied.
        </p>
      </section>
      <CtaBand />
    </>
  );
}
