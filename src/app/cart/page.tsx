import type { Metadata } from "next";
import { CartView } from "@/views/text-pages";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Your Cart",
  description: "The e-books in your Elevora Global cart.",
  path: "/cart",
  index: false,
});

export default function Page() {
  return <CartView />;
}
