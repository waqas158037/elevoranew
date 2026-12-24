import type { Metadata } from "next";
import { PolicyView } from "@/views/text-pages";
import { pageMeta } from "@/lib/meta";

// Hidden from search engines until the final text is approved. Then remove `index: false`.
export const metadata: Metadata = pageMeta({ title: "Privacy Policy", description: "How Elevora Global handles personal information.", path: "/privacy-policy", index: false });

export default function Page() {
  return <PolicyView id="privacy-policy" />;
}
