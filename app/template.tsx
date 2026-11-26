import type { ReactNode } from "react";
import { PageScripts } from "@/components/SiteScripts";

/**
 * Templates remount on every navigation, so each page starts from fresh server-rendered markup
 * (exactly like a full page load on the original site) and its scripted enhancements re-run.
 */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <PageScripts />
    </>
  );
}
