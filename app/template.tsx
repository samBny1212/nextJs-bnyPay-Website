import type { ReactNode } from "react";
import { PageFrame } from "@/components/SiteScripts";

/**
 * Every navigation starts from fresh server-rendered markup (exactly like a full page load on the original
 * site) and its scripted enhancements re-run. PageFrame keys the page by pathname, because this template
 * on its own only remounts when the top-level segment changes.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <PageFrame>{children}</PageFrame>;
}
