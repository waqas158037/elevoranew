import type { Metadata } from "next";
import { PolicyView } from "@/views/text-pages";
import { pageMeta } from "@/lib/meta";

// Hidden from search engines until the final text is approved. Then remove `index: false`.
export const metadata: Metadata = pageMeta({ title: "Refund Policy", description: "How refunds will work for Elevora Global courses and e-books.", path: "/refund-policy", index: false });

export default function Page() {
  return <PolicyView id="refund-policy" />;
}
