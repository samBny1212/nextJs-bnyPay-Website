/**
 * The BNYPay logo at its original 751×158 resolution, as a lossless WebP (same pixels as the original PNG,
 * about 30% smaller; every browser Next.js 16 supports can show WebP). It is deliberately not resized by the
 * image optimiser: a resized copy has a slightly different aspect ratio, which shifts the header by a
 * fraction of a pixel. No wrapper element is added, so the existing CSS applies exactly as before.
 */
export function Logo({ width, height, eager }: { width: number; height: number; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/img/brand/bnypay-logo.webp"
      alt="BNYPay"
      width={width}
      height={height}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
