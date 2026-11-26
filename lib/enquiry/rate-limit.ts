import "server-only";

/**
 * Limits how often one IP address can submit the contact form: 5 submissions per 10 minutes
 * (the "enquiry" fixed-window policy in the ASP.NET Program.cs). In-memory, per server instance.
 */
const PERMIT_LIMIT = 5;
const WINDOW_MS = 10 * 60 * 1000;
const windows = new Map<string, { start: number; count: number }>();

export function allowEnquiry(ip: string): boolean {
  const now = Date.now();
  // Drop expired windows so the map cannot grow without bound.
  if (windows.size > 10_000) {
    for (const [key, w] of windows) if (now - w.start >= WINDOW_MS) windows.delete(key);
  }
  const w = windows.get(ip);
  if (!w || now - w.start >= WINDOW_MS) {
    windows.set(ip, { start: now, count: 1 });
    return true;
  }
  if (w.count >= PERMIT_LIMIT) return false;
  w.count++;
  return true;
}
