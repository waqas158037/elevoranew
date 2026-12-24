import type { ReactNode } from "react";

/** Re-mounts on each navigation, which gives every page a short fade in. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-in">{children}</div>;
}
