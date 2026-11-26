import "server-only";
import nodemailer from "nodemailer";
import { topicLabel } from "../content";
import type { ValidEnquiry } from "./validation";

/**
 * SMTP settings (the "Smtp" section of the ASP.NET appsettings.json). The password must come from the
 * environment: SMTP_PASSWORD (the old ASP.NET name Smtp__Password is also accepted).
 */
const env = (name: string, legacy: string, fallback = "") => process.env[name] ?? process.env[legacy] ?? fallback;

export function smtpOptions() {
  const port = Number(env("SMTP_PORT", "Smtp__Port", "587")) || 587;
  return {
    host: env("SMTP_HOST", "Smtp__Host", "smtp.office365.com"),
    port,
    enableSsl: !/^(0|false|no|off)$/i.test(env("SMTP_ENABLE_SSL", "Smtp__EnableSsl", "true")),
    username: env("SMTP_USERNAME", "Smtp__Username", "no-reply@bnypay.in"),
    password: env("SMTP_PASSWORD", "Smtp__Password", ""),
    fromAddress: env("SMTP_FROM_ADDRESS", "Smtp__FromAddress", "no-reply@bnypay.in"),
    fromName: env("SMTP_FROM_NAME", "Smtp__FromName", "BNYPay Website"),
    enquiryRecipient: env("SMTP_ENQUIRY_RECIPIENT", "Smtp__EnquiryRecipient", "sales@bnypay.in"),
  };
}

/** Settings still missing for email to work (shown in the development note on the thank-you page). */
export function missingSmtpSettings(): string[] {
  const o = smtpOptions();
  return (
    [
      ["SMTP_HOST", o.host],
      ["SMTP_USERNAME", o.username],
      ["SMTP_PASSWORD", o.password],
      ["SMTP_FROM_ADDRESS", o.fromAddress],
    ] as const
  )
    .filter(([, v]) => !v.trim())
    .map(([k]) => k);
}

const singleLine = (v: string) => v.replace(/[\r\n]/g, " ").trim();
const or = (v: string | null) => (v && v.trim() ? v : "-");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function utcStamp(d: Date) {
  const p = (n: number) => String(n).padStart(2, "0");
  return `${p(d.getUTCDate())} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()} ${p(d.getUTCHours())}:${p(d.getUTCMinutes())} UTC`;
}

/**
 * Emails an enquiry to the sales team, with Reply-To set to the visitor.
 * Returns false when SMTP is not configured; throws when sending fails.
 */
export async function notifyEnquiry(reference: string, enquiry: ValidEnquiry): Promise<boolean> {
  const o = smtpOptions();
  if (!o.host.trim() || !o.fromAddress.trim()) {
    console.warn(`SMTP is not configured (SMTP_HOST / SMTP_FROM_ADDRESS); enquiry ${reference} was not emailed`);
    return false;
  }

  const topic = topicLabel(enquiry.topic);
  const body = [
    "A new enquiry was submitted on the BNYPay website contact page.",
    "",
    `Reference:     ${reference}`,
    `Received:      ${utcStamp(new Date())}`,
    `Topic:         ${topic}`,
    `Name:          ${enquiry.name}`,
    `Business name: ${or(enquiry.businessName)}`,
    `Email:         ${enquiry.email}`,
    `Phone:         ${or(enquiry.phone)}`,
    `Website:       ${or(enquiry.website)}`,
    "",
    "Message:",
    enquiry.message,
    "",
    "Reply to this email to respond to the sender directly.",
    "",
  ].join("\r\n");

  const transport = nodemailer.createTransport({
    host: o.host,
    port: o.port,
    // 465 = implicit TLS; otherwise STARTTLS, required when SSL is enabled (587).
    secure: o.port === 465,
    requireTLS: o.enableSsl && o.port !== 465,
    auth: o.username ? { user: o.username, pass: o.password } : undefined,
    connectionTimeout: 15_000,
    greetingTimeout: 15_000,
    socketTimeout: 30_000,
  });

  await transport.sendMail({
    from: { name: o.fromName, address: o.fromAddress },
    to: o.enquiryRecipient,
    replyTo: enquiry.email,
    subject: `New enquiry ${reference}: ${topic} – ${singleLine(enquiry.name)}`,
    text: body,
  });
  console.info(`Emailed enquiry ${reference} to ${o.enquiryRecipient}`);
  return true;
}
