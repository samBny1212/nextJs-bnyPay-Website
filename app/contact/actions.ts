"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { parseTopic } from "@/lib/content";
import { EMAIL_ERROR_COOKIE, REFERENCE_COOKIE } from "@/lib/enquiry/constants";
import { notifyEnquiry } from "@/lib/enquiry/notifier";
import { allowEnquiry } from "@/lib/enquiry/rate-limit";
import { newReference, saveEnquiry } from "@/lib/enquiry/store";
import { readEnquiry, validateEnquiry, type EnquiryValues, type FieldErrors } from "@/lib/enquiry/validation";

export interface ContactFormState {
  values: EnquiryValues;
  errors: FieldErrors;
  /** Form-level error shown in the validation summary. */
  formError?: string;
  /** Increments on every server response so the form can re-sync. */
  version: number;
}

async function clientIp(): Promise<string> {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
}

/** Handles a contact form submission: validate, store, email the sales team, then show the thank-you page. */
export async function submitEnquiry(prev: ContactFormState, form: FormData): Promise<ContactFormState> {
  // Limits how often one IP address can submit the form.
  if (!allowEnquiry(await clientIp())) redirect("/error/429");

  const { Fax, ...values } = readEnquiry(form);
  const version = (prev?.version ?? 0) + 1;
  const errors = validateEnquiry(values);

  if (Fax) {
    // Honeypot was filled in: almost certainly automated. Nothing is stored.
    return { values, errors, version, formError: "Your enquiry could not be processed. Please try again, or email us instead." };
  }
  if (Object.keys(errors).length > 0) return { values, errors, version };

  const enquiry = {
    name: values.Name,
    businessName: values.BusinessName || null,
    email: values.Email,
    phone: values.Phone || null,
    website: values.Website || null,
    topic: parseTopic(values.Topic)!,
    message: values.Message,
    consent: true as const,
  };

  const reference = newReference();
  const jar = await cookies();
  const cookieOptions = {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/contact",
    maxAge: 60 * 10,
  };

  // Keep a copy on disk where the host allows it. A storage problem (read-only disk, unwritable volume)
  // must never stop the email to the sales team, which is how enquiries actually reach people.
  let stored = false;
  try {
    await saveEnquiry(reference, enquiry);
    stored = true;
  } catch (err) {
    console.error(`Failed to store enquiry ${reference}; sending it by email only`, err);
  }

  let emailed = false;
  try {
    emailed = await notifyEnquiry(reference, enquiry);
  } catch (err) {
    console.error(`Failed to email enquiry ${reference}`, err);
    // Only shown in the developer note on the thank-you page.
    if (process.env.NODE_ENV === "development") {
      jar.set(EMAIL_ERROR_COOKIE, err instanceof Error ? err.message.slice(0, 300) : String(err), cookieOptions);
    }
  }

  // Only when the enquiry was neither saved nor emailed has it really been lost.
  if (!stored && !emailed) {
    return {
      values,
      errors,
      version,
      formError: "Sorry, we couldn't save your enquiry just now. Nothing was sent. Please try again in a few minutes, or email us instead.",
    };
  }

  jar.set(REFERENCE_COOKIE, reference, cookieOptions);
  redirect("/contact/thank-you");
}
