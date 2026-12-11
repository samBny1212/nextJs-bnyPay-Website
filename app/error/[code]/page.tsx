import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ErrorPage, errorText } from "@/components/ErrorPage";

/** Status pages kept from the original site (/error/429 is shown when the contact form is rate limited). */
const CODES = ["400", "429", "500"];

export const dynamicParams = false;

export function generateStaticParams() {
  return CODES.map((code) => ({ code }));
}

export async function generateMetadata({ params }: { params: Promise<{ code: string }> }): Promise<Metadata> {
  const { title } = errorText(Number((await params).code));
  return { title: { absolute: `${title} | Windype` }, robots: { index: false, follow: false } };
}

export default async function StatusCodePage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  if (!CODES.includes(code)) notFound();
  return <ErrorPage code={Number(code)} />;
}
