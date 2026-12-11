import type { Metadata } from "next";
import { ErrorPage } from "@/components/ErrorPage";

export const metadata: Metadata = {
  title: { absolute: "Page not found | Windype" },
};

/** Custom 404 page; Next.js serves it with a real 404 status and a noindex robots tag. */
export default function NotFound() {
  return <ErrorPage code={404} />;
}
