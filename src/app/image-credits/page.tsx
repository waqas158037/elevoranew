import type { Metadata } from "next";
import { CreditsView } from "@/views/text-pages";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "Image Credits",
  description: "Credits for the photographs used on the Elevora Global website.",
  path: "/image-credits",
  index: false,
});

export default function Page() {
  return <CreditsView />;
}
