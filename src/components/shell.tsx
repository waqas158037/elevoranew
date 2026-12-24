import type { ReactNode } from "react";
import { CartProvider } from "./cart";
import { Footer } from "./footer";
import { Header } from "./header";

export function Shell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <a href="#main" className="btn btn-gold fixed left-4 top-4 z-[60] -translate-y-24 focus:translate-y-0">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">{children}</main>
      <Footer />
    </CartProvider>
  );
}
