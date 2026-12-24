import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DepartmentView } from "@/views/department";
import { departments, getDepartment } from "@/data/departments";
import { pageMeta } from "@/lib/meta";

type Props = { params: Promise<{ department: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => departments.map((d) => ({ department: d.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = getDepartment((await params).department);
  return d ? pageMeta({ title: d.name, description: d.metaDescription, path: `/${d.id}` }) : {};
}

export default async function Page({ params }: Props) {
  const d = getDepartment((await params).department);
  if (!d) notFound();
  return <DepartmentView department={d} />;
}
