"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { canBuy, getEbook, type Ebook } from "@/data/ebooks";

const KEY = "elevora-cart";

interface Cart {
  items: Ebook[];
  count: number;
  has: (slug: string) => boolean;
  add: (slug: string) => void;
  remove: (slug: string) => void;
}

const CartContext = createContext<Cart>({ items: [], count: 0, has: () => false, add: () => {}, remove: () => {} });

/** E-books are digital, so each title is either in the cart or not. There are no quantities. */
export function CartProvider({ children }: { children: ReactNode }) {
  const [slugs, setSlugs] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(KEY) ?? "[]");
      if (Array.isArray(saved)) setSlugs(saved.filter((s) => typeof s === "string"));
    } catch { /* storage unavailable or damaged: start with an empty cart */ }
  }, []);

  const update = useCallback((change: (s: string[]) => string[]) => {
    setSlugs((current) => {
      const next = change(current);
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* the cart still works for this visit */ }
      return next;
    });
  }, []);

  const value = useMemo<Cart>(() => {
    const items = slugs.map(getEbook).filter((b): b is Ebook => Boolean(b && canBuy(b)));
    return {
      items,
      count: items.length,
      has: (slug) => items.some((b) => b.slug === slug),
      add: (slug) => update((s) => (s.includes(slug) ? s : [...s, slug])),
      remove: (slug) => update((s) => s.filter((x) => x !== slug)),
    };
  }, [slugs, update]);

  return <CartContext value={value}>{children}</CartContext>;
}

export const useCart = () => useContext(CartContext);
