"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/** The <main> landmark. The home page gets "is-home", every other page "is-inner" (styles depend on it). */
export function MainRegion({ children }: { children: ReactNode }) {
  const pathname = usePathname() || "/";
  return (
    <main id="main" tabIndex={-1} className={pathname === "/" ? "is-home" : "is-inner"}>
      {children}
    </main>
  );
}
