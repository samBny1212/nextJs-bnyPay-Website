import "server-only";
import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { siteConfig } from "../site-config";
import type { ValidEnquiry } from "./validation";

/** A short reference the visitor can quote, e.g. BNY-7184EF6A. */
export function newReference(): string {
  return "BNY-" + randomBytes(4).toString("hex").toUpperCase();
}

/**
 * Stores enquiries as JSON lines on local disk (one file per month), in the same record format as the
 * ASP.NET site (BNYPay.Web/Services/EnquiryStore.cs).
 *
 * Hosts differ: some have a read-only disk (e.g. Vercel) or a volume the app cannot write to. If the
 * configured folder cannot be written, the record goes to the system temp folder instead, and if that
 * fails too this throws. Callers must not let a storage failure stop the email from being sent.
 * For a lasting copy, mount a persistent, writable volume at ENQUIRY_STORAGE_PATH.
 */
let writeQueue: Promise<unknown> = Promise.resolve();

export async function saveEnquiry(reference: string, enquiry: ValidEnquiry): Promise<string> {
  const now = new Date();
  const record = {
    reference,
    receivedUtc: now.toISOString(),
    Name: enquiry.name,
    BusinessName: enquiry.businessName,
    Email: enquiry.email,
    Phone: enquiry.phone,
    Website: enquiry.website,
    topic: enquiry.topic,
    Message: enquiry.message,
    Consent: enquiry.consent,
  };
  const month = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const line = JSON.stringify(record) + "\n";

  const folders = [
    path.resolve(/*turbopackIgnore: true*/ process.cwd(), siteConfig.enquiryStoragePath),
    path.join(/*turbopackIgnore: true*/ os.tmpdir(), "bnypay-enquiries"),
  ];

  // Serialise appends so concurrent submissions never interleave.
  const write = writeQueue.then(async () => {
    let lastError: unknown;
    for (const folder of folders) {
      try {
        await fs.mkdir(folder, { recursive: true });
        await fs.appendFile(path.join(folder, `enquiries-${month}.jsonl`), line, "utf8");
        return folder;
      } catch (err) {
        lastError = err;
        console.error(`Could not write enquiry ${reference} to ${folder}:`, err instanceof Error ? err.message : err);
      }
    }
    throw lastError;
  });
  writeQueue = write.catch(() => undefined);
  const folder = await write;

  console.info(`Stored enquiry ${reference} (${enquiry.topic}) in ${folder}`);
  return folder;
}
