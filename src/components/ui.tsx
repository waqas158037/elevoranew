import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import { images, type ImageId, type SiteImage } from "@/data/images";

/** Fills its box. Give the box its size with className. */
export function Photo({
  id, sizes, className = "", position, eager = false, decorative = false,
}: {
  id: ImageId; sizes: string; className?: string; position?: string; eager?: boolean; decorative?: boolean;
}) {
  const img: SiteImage = images[id];
  return (
    <div className={`photo ${className}`}>
      <Image
        src={img.src}
        alt={decorative ? "" : img.alt}
        fill
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
        style={{ objectPosition: position ?? img.position }}
      />
    </div>
  );
}

export function Button({
  href, children, tone = "primary", arrow = true, className = "",
}: {
  href: string; children: ReactNode; tone?: "primary" | "gold" | "line"; arrow?: boolean; className?: string;
}) {
  return (
    <Link href={href} className={`btn btn-${tone} ${className}`}>
      {children}
      {arrow && <ArrowRight size={18} strokeWidth={1.75} aria-hidden />}
    </Link>
  );
}

export function TextLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`link ${className}`}>
      <span>{children}</span>
      <ArrowRight size={17} strokeWidth={1.75} aria-hidden />
    </Link>
  );
}

/** Marks information Elevora Global has not supplied yet. */
export function Pending({ children = "To be confirmed" }: { children?: ReactNode }) {
  return (
    <span className="border-b border-dashed border-current pb-px opacity-80" data-placeholder>
      {children}
    </span>
  );
}

/** The brand device: three rising steps. */
export function Steps({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
      <path d="M0 79H40V53H80V27H120V1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export interface Faq { q: string; a: string }

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="faq border-t border-navy/20">
      {items.map((f) => (
        <details key={f.q} className="border-b border-navy/20">
          <summary className="t-item flex items-center justify-between gap-6 py-5">
            {f.q}
            <Plus size={20} strokeWidth={1.5} aria-hidden />
          </summary>
          <p className="max-w-[62ch] pb-6 text-navy/80">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function Breadcrumbs({ trail }: { trail: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="t-small">
      <ol className="flex flex-wrap gap-x-2.5 gap-y-1">
        {trail.map((t, i) => (
          <li key={t.label} className="flex gap-2.5">
            {t.href ? (
              <Link href={t.href} className="opacity-80 underline-offset-4 hover:underline hover:opacity-100">{t.label}</Link>
            ) : (
              <span aria-current="page">{t.label}</span>
            )}
            {i < trail.length - 1 && <span aria-hidden className="opacity-50">/</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function CtaBand({
  title = "Your Next Chapter Starts Here.",
  text = "Take the next step towards meaningful growth through learning, awareness, and practical development.",
  cta = "Start Exploring",
  href = "/courses",
}: { title?: string; text?: string; cta?: string; href?: string }) {
  return (
    <section className="on-dark relative overflow-hidden bg-teal-ink text-ivory">
      <Steps className="absolute bottom-0 right-0 hidden h-full w-[42%] text-gold/70 md:block" />
      <div className="wrap section relative">
        <h2 className="t-page max-w-[13ch]">{title}</h2>
        <p className="t-lead mt-6 max-w-[46ch]">{text}</p>
        <Button href={href} tone="gold" className="mt-10">{cta}</Button>
      </div>
    </section>
  );
}
