import type { ReactNode } from "react";

/** Re-mounts on navigation: a plum curtain lifts away to reveal the new page. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[60] origin-top animate-curtain bg-burgundy motion-reduce:hidden"
      />
      {children}
    </>
  );
}
