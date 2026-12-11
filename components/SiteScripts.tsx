"use client";

import { Fragment, useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { initGlobal, initPage, type GlobalEnhancements } from "@/lib/site-enhancements";

/** Enhances the persistent shell (header, navigation, theme switch, footer). Rendered once in the root layout. */
export function ShellScripts() {
  const pathname = usePathname();
  const shell = useRef<GlobalEnhancements | null>(null);
  const first = useRef(true);

  useEffect(() => {
    shell.current = initGlobal();
    return () => {
      shell.current?.dispose();
      shell.current = null;
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    shell.current?.onNavigate();
  }, [pathname]);

  return null;
}

/** Enhances the current page. Rendered by PageFrame, which remounts it on every navigation. */
export function PageScripts() {
  useEffect(() => initPage(), []);
  return null;
}

/**
 * Remounts the page, and re-runs its enhancements, on every pathname change.
 *
 * app/template.tsx alone is not enough: Next.js only remounts a template when its own segment changes,
 * so moving between pages under the same parent (e.g. /solutions -> /solutions/payouts, or between two
 * solution pages) would keep the old enhancement run, leaving the new page's [data-reveal] content hidden.
 */
export function PageFrame({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  return (
    <Fragment key={pathname}>
      {children}
      <PageScripts />
    </Fragment>
  );
}
