import type { ReactNode } from "react";
/** Re-mounts on navigation, giving each page a gentle fade-in transition. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
