import type { Metadata } from "next";
import { AboutView } from "@/views/about";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "About Us",
  description: "Elevora Global is an online learning and human development platform. Read about our mission, what we value and why we teach these subjects together.",
  path: "/about",
});

export default function Page() {
  return <AboutView />;
}
