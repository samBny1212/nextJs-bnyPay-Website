/**
 * The Windype logo as an SVG wordmark (800×158).
 * Served as-is (not run through the image optimiser); no wrapper element, so the existing CSS applies.
 */
export function Logo({ width, height, eager }: { width: number; height: number; eager?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/img/brand/windype-logo.svg"
      alt="Windype"
      width={width}
      height={height}
      loading={eager ? undefined : "lazy"}
      fetchPriority={eager ? "high" : undefined}
    />
  );
}
