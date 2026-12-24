import type { Metadata } from "next";
import { PolicyView } from "@/views/text-pages";
import { pageMeta } from "@/lib/meta";

// Hidden from search engines until the final text is approved. Then remove `index: false`.
export const metadata: Metadata = pageMeta({ title: "Terms and Conditions", description: "Terms for using the Elevora Global website, courses and e-books.", path: "/terms", index: false });

export default function Page() {
  return <PolicyView id="terms" />;
}
