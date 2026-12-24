import type { Metadata } from "next";
import { NotFoundView } from "@/views/text-pages";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return <NotFoundView />;
}
