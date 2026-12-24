import { BookCover } from "@/components/book-cover";
import { AddToCart } from "@/components/cart-ui";
import { Breadcrumbs, Button, Pending } from "@/components/ui";
import Link from "next/link";
import { canBuy, ebooks, type Ebook } from "@/data/ebooks";
import { formatPrice } from "@/lib/format";

export function BookView({ book: b }: { book: Ebook }) {
  const collection = b.kind === "collection";
  const facts: [string, React.ReactNode][] = [
    ["Subject", b.shelf],
    ["Author", b.author ?? <Pending />],
    ["Price", b.price ? formatPrice(b.price) : <Pending />],
    ["Format", "Digital download"],
    ...(b.pages ? ([["Pages", String(b.pages)]] as [string, string][]) : []),
  ];
  const others = ebooks.filter((o) => o.slug !== b.slug).sort((x, y) => Number(y.shelf === b.shelf) - Number(x.shelf === b.shelf)).slice(0, 4);

  return (
    <>
      <div className="wrap pt-8"><Breadcrumbs trail={[{ label: "Home", href: "/" }, { label: "E-books", href: "/e-books" }, { label: b.title }]} /></div>
      <section className="wrap grid gap-x-20 gap-y-12 pb-[clamp(4.5rem,9vw,8.5rem)] pt-10 lg:grid-cols-2 lg:pt-14">
        <div className="grid place-items-center bg-sand px-8 py-14 lg:min-h-[40rem]">
          <BookCover book={b} className="w-full max-w-[20rem]" />
        </div>
        <div className="lg:py-6">
          <h1 className="t-page">{b.title}</h1>
          <p className="t-lead mt-6 max-w-[48ch] text-navy/85">{b.description}</p>
          {collection && (
            <p className="mt-6 border-l-2 border-gold pl-5">This collection is in preparation. Individual titles, authors and prices will be listed once they are ready.</p>
          )}
          <h2 className="t-item mt-10">{collection ? "What it will cover" : "What is inside"}</h2>
          <ul className="prose-list mt-3 space-y-2 text-navy/85">{b.contents.map((c) => <li key={c}>{c}</li>)}</ul>
          <dl className="mt-10 border-b border-navy/20">
            {facts.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-t border-navy/20 py-3">
                <dt className="text-navy/80">{k}</dt><dd className="text-right font-medium">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8">
            {canBuy(b) ? <AddToCart slug={b.slug} /> : <Button href={`/contact?book=${b.slug}`}>{collection ? "Ask About This Collection" : "Ask About This E-book"}</Button>}
          </div>
        </div>
      </section>
      <section className="bg-ivory-shade">
        <div className="wrap section">
          <h2 className="t-title">Also in the library</h2>
          <ul className="mt-12 grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug} className="group relative">
                <BookCover book={o} className="transition-transform duration-500 ease-out group-hover:-translate-y-2" />
                <h3 className="mt-5 font-display text-base font-semibold leading-snug"><Link href={`/books/${o.slug}`} className="cover-link">{o.title}</Link></h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
