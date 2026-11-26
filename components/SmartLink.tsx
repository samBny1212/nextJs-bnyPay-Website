import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** next/link for internal paths (client-side navigation + prefetch), a plain anchor for external URLs. */
export function SmartLink({ href, ...rest }: Props) {
  if (/^(https?:|mailto:|tel:)/i.test(href)) return <a href={href} {...rest} />;
  return <Link href={href} {...rest} />;
}
