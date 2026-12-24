"use client";

import Link from "next/link";
import { ArrowRight, X } from "lucide-react";
import { formatPrice } from "@/lib/format";
import { BookCover } from "./book-cover";
import { useCart } from "./cart";

export function AddToCart({ slug }: { slug: string }) {
  const { has, add } = useCart();
  return has(slug) ? (
    <Link href="/cart" className="btn btn-gold">In your cart. View cart <ArrowRight size={18} strokeWidth={1.75} aria-hidden /></Link>
  ) : (
    <button type="button" className="btn btn-primary" onClick={() => add(slug)}>Add to Cart</button>
  );
}

export function CartContents() {
  const { items, remove } = useCart();
  if (!items.length) {
    return (
      <div className="max-w-[44ch]">
        <h2 className="t-sub">Your cart is empty.</h2>
        <p className="mt-3 text-navy/80">E-books you choose will wait here until you are ready.</p>
        <Link href="/e-books" className="btn btn-primary mt-8">Browse E-books <ArrowRight size={18} strokeWidth={1.75} aria-hidden /></Link>
      </div>
    );
  }
  const totals = new Map<string, number>();
  for (const b of items) if (b.price) totals.set(b.price.currency, (totals.get(b.price.currency) ?? 0) + b.price.amount);

  return (
    <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_22rem]">
      <ul className="border-b border-navy/20">
        {items.map((b) => (
          <li key={b.slug} className="flex items-center gap-6 border-t border-navy/20 py-6">
            <BookCover book={b} className="w-20 flex-none" />
            <div className="flex-1">
              <h2 className="t-item"><Link href={`/books/${b.slug}`} className="hover:underline">{b.title}</Link></h2>
              <p className="t-small mt-1 text-navy/80">Digital download</p>
            </div>
            <p className="font-medium">{b.price && formatPrice(b.price)}</p>
            <button type="button" onClick={() => remove(b.slug)} aria-label={`Remove ${b.title}`} className="grid size-11 place-items-center hover:bg-navy/8"><X size={19} strokeWidth={1.75} aria-hidden /></button>
          </li>
        ))}
      </ul>
      <div className="self-start bg-ivory-shade p-7">
        <h2 className="t-item">Summary</h2>
        {[...totals].map(([currency, amount]) => (
          <p key={currency} className="mt-4 flex justify-between border-t border-navy/15 pt-4 font-medium"><span>Total</span><span>{formatPrice({ amount, currency })}</span></p>
        ))}
        {/* Connect a payment provider here. Deliver files only after the provider confirms payment on the server. */}
        <p className="t-small mt-6 border-l-2 border-gold pl-4">Checkout is not open yet, so nothing can be paid for on this site. Your cart is saved on this device.</p>
      </div>
    </div>
  );
}
