import "server-only";
import { randomBytes } from "node:crypto";
import { promises as fs } from "node:fs";
import path from "node:path";
import { siteConfig } from "../site-config";
import type { ValidEnquiry } from "./validation";

/**
 * Stores enquiries as JSON lines on local disk (one file per month), in the same record format as the
 * ASP.NET site (BNYPay.Web/Services/EnquiryStore.cs), and returns a short reference the visitor can quote.
 * Note: on hosts with an ephemeral filesystem, mount a persistent volume at ENQUIRY_STORAGE_PATH.
 */
let writeQueue: Promise<unknown> = Promise.resolve();

export async function saveEnquiry(enquiry: ValidEnquiry): Promise<string> {
  const reference = "BNY-" + randomBytes(4).toString("hex").toUpperCase();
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

  const folder = path.resolve(/*turbopackIgnore: true*/ process.cwd(), siteConfig.enquiryStoragePath);
  const month = `${now.getUTCFullYear()}-${String(now.getUTCMonth() + 1).padStart(2, "0")}`;
  const file = path.join(folder, `enquiries-${month}.jsonl`);
  const line = JSON.stringify(record) + "\n";

  // Serialise appends so concurrent submissions never interleave.
  const write = writeQueue.then(async () => {
    await fs.mkdir(folder, { recursive: true });
    await fs.appendFile(file, line, "utf8");
  });
  writeQueue = write.catch(() => undefined);
  await write;

  console.info(`Stored enquiry ${reference} (${enquiry.topic})`);
  return reference;
}
