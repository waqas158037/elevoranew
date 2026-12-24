"use client";

import { Search } from "lucide-react";

export function Filters({
  id, options, value, onChange, query, onQuery, placeholder, groupLabel, status,
}: {
  id: string; options: { value: string; label: string }[]; value: string; onChange: (v: string) => void;
  query: string; onQuery: (q: string) => void; placeholder: string; groupLabel: string; status: string;
}) {
  return (
    <div className="border-b border-navy/20 pb-6">
      <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-end lg:justify-between">
        <fieldset>
          <legend className="sr-only">{groupLabel}</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((o) => (
              <label key={o.value} className="cursor-pointer">
                <input type="radio" name={id} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="peer sr-only" />
                <span className="t-small flex min-h-11 items-center border border-navy/40 px-4 transition-colors hover:border-navy peer-checked:border-navy peer-checked:bg-navy peer-checked:text-ivory peer-focus-visible:outline-2 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-teal">{o.label}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="relative w-full lg:max-w-xs">
          <label htmlFor={`${id}-search`} className="sr-only">{placeholder}</label>
          <Search size={19} strokeWidth={1.75} aria-hidden className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2" />
          <input id={`${id}-search`} type="search" value={query} onChange={(e) => onQuery(e.target.value)} placeholder={placeholder} className="field !pl-12" />
        </div>
      </div>
      <p role="status" className="t-small mt-6 text-navy/80">{status}</p>
    </div>
  );
}

/** Every word typed must appear somewhere in the text. Accents and apostrophes are ignored. */
export function matches(query: string, ...text: string[]) {
  const clean = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f'’‘-]/g, "").toLowerCase();
  const hay = clean(text.join(" "));
  return clean(query).split(/\s+/).filter(Boolean).every((w) => hay.includes(w));
}
