import type { Metadata } from "next";
import { LibraryView } from "@/views/library";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  title: "E-books",
  description: "The Elevora Global digital library: guides and workbooks for English, communication, self-development, well-being, Islamic learning and goal setting.",
  path: "/e-books",
});

export default function Page() {
  return <LibraryView />;
}
