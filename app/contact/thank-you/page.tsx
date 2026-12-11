import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Icon } from "@/components/Icon";
import { EMAIL_ERROR_COOKIE, REFERENCE_COOKIE } from "@/lib/enquiry/constants";
import { missingSmtpSettings, smtpOptions } from "@/lib/enquiry/notifier";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Thank you",
  description: "Your enquiry to Windype has been received.",
  path: "/contact/thank-you",
  noIndex: true,
});

export default async function ThankYouPage() {
  const jar = await cookies();
  const reference = jar.get(REFERENCE_COOKIE)?.value;
  // Only reachable straight after submitting the form.
  if (!reference || !/^WDP-[0-9A-F]{8}$/.test(reference)) redirect("/contact");

  const isDev = process.env.NODE_ENV === "development";
  const missing = isDev ? missingSmtpSettings() : [];
  const emailError = isDev ? jar.get(EMAIL_ERROR_COOKIE)?.value : undefined;
  const smtp = smtpOptions();

  return (
    <>
      <section className="page-hero" aria-labelledby="page-title" style={{ paddingBottom: "var(--s-4)" }}>
        <div className="container">
          <Breadcrumbs items={[{ label: "Contact", url: "/contact" }, { label: "Thank you" }]} />
        </div>
      </section>

      <section className="section">
        <div className="container container--narrow">
          <div className="success-panel">
            <span className="success-panel__icon" aria-hidden="true"><Icon name="check" /></span>
            <h1 id="page-title">Thank you — we&apos;ve received your enquiry</h1>
            <p className="lead">Your enquiry has been saved. Please quote this reference if you contact us again.</p>
            <p>
              <span className="sr-only">Your reference: </span>
              <span className="ref-code">{reference}</span>
            </p>

            {isDev && missing.length > 0 ? (
              <div className="notice notice--draft" role="note" style={{ marginTop: "var(--s-6)", textAlign: "left" }}>
                <Icon name="alert" />
                <span>
                  <strong>Developer note:</strong>{` the enquiry was saved to the enquiry folder, but email to ${smtp.enquiryRecipient} is not set up yet. Missing: ${missing.join(", ")}. Set them in .env.local (see .env.example).`}
                </span>
              </div>
            ) : isDev && emailError ? (
              <div className="notice notice--draft" role="note" style={{ marginTop: "var(--s-6)", textAlign: "left" }}>
                <Icon name="alert" />
                <span>
                  <strong>Developer note:</strong> the enquiry was saved, but the email to {smtp.enquiryRecipient} failed. {smtp.host} said: {emailError}
                </span>
              </div>
            ) : null}

            <div className="cluster" style={{ justifyContent: "center", marginTop: "var(--s-6)" }}>
              <Link className="btn btn-primary" href="/">Back to the homepage</Link>
              <Link className="btn btn-secondary" href="/solutions">Explore solutions</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
