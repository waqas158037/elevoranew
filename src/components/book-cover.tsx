import type { Ebook } from "@/data/ebooks";

const tones = {
  navy: "bg-navy text-ivory",
  teal: "bg-teal-ink text-ivory",
  gold: "bg-gold text-navy",
  ivory: "bg-ivory text-navy",
};

/** Typographic cover, drawn from the title until real cover art is supplied. */
export function BookCover({ book, className = "" }: { book: Ebook; className?: string }) {
  const hash = book.slug.length % 3;
  return (
    <div
      aria-hidden
      className={`@container relative aspect-[5/7] overflow-hidden rounded-sm shadow-[0_18px_30px_-18px_rgb(24_40_59/0.55),0_2px_4px_rgb(24_40_59/0.12)] ${tones[book.cover]} ${className}`}
    >
      <span className="absolute inset-y-0 left-0 w-[4.5%] border-r border-current opacity-20" />
      <svg viewBox="0 0 100 140" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={
              hash === 0
                ? `M${20 + i * 16} 140V${122 - i * 13}H100`
                : hash === 1
                  ? `M4.5 ${88 + i * 11}C40 ${70 + i * 11} 60 ${118 + i * 8} 100 ${78 + i * 12}`
                  : `M100 ${140 - i * 14}A${20 + i * 15} ${20 + i * 15} 0 0 0 ${80 - i * 15} 140`
            }
            stroke="currentColor"
            strokeOpacity={0.55 - i * 0.07}
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <p className="absolute left-[12%] right-[8%] top-[8%] font-display text-[9.2cqw] font-semibold leading-[1.12] tracking-[-0.03em]">
        {book.title.split(/(Well-being)/).map((t, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{t}</span> : t))}
      </p>
      <p className="absolute bottom-[6%] left-[12%] font-display text-[5cqw] font-semibold">Elevora Global</p>
    </div>
  );
}
