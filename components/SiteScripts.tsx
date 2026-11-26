"use client";

import { useEffect, useRef } from "react";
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

/** Enhances the current page. Rendered by app/template.tsx, which remounts on every navigation. */
export function PageScripts() {
  useEffect(() => initPage(), []);
  return null;
}
