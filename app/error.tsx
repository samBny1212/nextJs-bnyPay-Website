"use client";

import { useEffect } from "react";
import { ErrorPage } from "@/components/ErrorPage";

/** Unexpected errors while rendering a page. */
export default function Error({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
    document.title = "Something went wrong | Windype";
  }, [error]);
  return <ErrorPage code={500} reference={error.digest} />;
}
