import Link from "next/link";
import { site } from "@/data/site";

/**
 * INTERIM WORDMARK. The official logo has not been supplied.
 * Add the file to /public/brand and set `logo` in src/data/site.ts to use it everywhere.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${site.name}, home`} className={`inline-flex min-h-11 items-center ${className}`}>
      {site.logo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={site.logo} alt="" className="h-9 w-auto" />
      ) : (
        <span className="whitespace-nowrap font-display text-[1.1875rem] leading-none">
          <span className="font-bold tracking-[0.02em]">ELEVORA</span>{" "}
          <span className="font-normal tracking-[0.02em] text-gold">GLOBAL</span>
        </span>
      )}
    </Link>
  );
}
