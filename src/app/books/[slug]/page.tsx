import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { BookView } from "@/views/book";
import { ebooks, getEbook } from "@/data/ebooks";
import { breadcrumbLd } from "@/lib/structured-data";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => ebooks.map((b) => ({ slug: b.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getEbook((await params).slug);
  return b ? pageMeta({ title: b.title, description: `${b.summary} From the Elevora Global digital library.`, path: `/books/${b.slug}` }) : {};
}

export default async function Page({ params }: Props) {
  const b = getEbook((await params).slug);
  if (!b) notFound();
  return (
    <>
      <JsonLd data={breadcrumbLd([["Home", "/"], ["E-books", "/e-books"], [b.title, `/books/${b.slug}`]])} />
      <BookView book={b} />
    </>
  );
}
