import type { Metadata } from "next";
import { HomeView } from "@/views/home";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Page() {
  return <HomeView />;
}
