"use client";

import Link from "next/link";
import { useState } from "react";
import { ebooks, shelves } from "@/data/ebooks";
import { formatPrice } from "@/lib/format";
import { BookCover } from "./book-cover";
import { Filters, matches } from "./filters";

export function BookBrowser() {
  const [shelf, setShelf] = useState("all");
  const [query, setQuery] = useState("");
  const shown = ebooks.filter(
    (b) => (shelf === "all" || b.shelf === shelf) && matches(query, b.title, b.summary, b.shelf, b.author ?? "", ...b.contents),
  );
  return (
    <>
      <Filters
        id="books"
        groupLabel="Filter by subject"
        options={[{ value: "all", label: "All" }, ...shelves.map((s) => ({ value: s, label: s }))]}
        value={shelf}
        onChange={setShelf}
        query={query}
        onQuery={setQuery}
        placeholder="Search the library"
        status={`${shown.length} ${shown.length === 1 ? "result" : "results"}`}
      />
      {shown.length ? (
        <ul className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2">
          {shown.map((b) => (
            <li key={b.slug} className="group relative grid grid-cols-[8.5rem_1fr] gap-6 sm:grid-cols-[12rem_1fr] sm:gap-8">
              <BookCover book={b} className="self-start transition-transform duration-500 ease-out group-hover:-translate-y-1.5" />
              <div className="flex flex-col items-start">
                <p className="t-small text-teal-ink">{b.shelf}</p>
                <h2 className="t-sub mt-1.5"><Link href={`/books/${b.slug}`} className="cover-link">{b.title}</Link></h2>
                {b.author && <p className="t-small mt-1">By {b.author}</p>}
                <p className="mt-3 text-navy/80 max-sm:text-[0.9375rem]">{b.summary}</p>
                <p className="t-small mt-3 font-medium">{b.price ? formatPrice(b.price) : b.kind === "collection" ? "Titles to be announced" : "Price to be confirmed"}</p>
                <span className="link t-small mt-auto pt-4" aria-hidden><span>View Details</span></span>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <div className="py-20">
          <h2 className="t-sub">Nothing in the library matches that yet.</h2>
          <button type="button" className="btn btn-line mt-6" onClick={() => { setQuery(""); setShelf("all"); }}>Show everything</button>
        </div>
      )}
    </>
  );
}
