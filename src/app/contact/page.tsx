import type { Metadata } from "next";
import { ContactView } from "@/views/contact";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Contact Us",
  description: "Ask Elevora Global about a course, a department or an e-book, or tell us what you hope to learn.",
  path: "/contact",
});

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function Page({ searchParams }: Props) {
  const { course, book } = await searchParams;
  const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
  return <ContactView key={`${course}-${book}`} connected={Boolean(process.env.CONTACT_WEBHOOK_URL)} course={one(course)} book={one(book)} />;
}
