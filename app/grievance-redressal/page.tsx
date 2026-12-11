import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Grievance redressal & escalation";
const DESCRIPTION = "How to raise a complaint with Windype and escalate it if it is not resolved.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/grievance-redressal" });

const d = (n: number) => ({ "--d": n }) as CSSProperties;
const H3_STYLE = { fontSize: "var(--fs-h3)" };

export default function GrievancePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/grievance-redressal", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Grievance redressal & escalation"
        lead="If something has gone wrong, tell us. This page explains how to raise a complaint and how to escalate it if you are not satisfied with the response."
        eyebrow="Support"
        breadcrumbs={[{ label: "Grievance redressal" }]}
        icon="message"
        primary={{ label: "Raise a grievance", url: "/contact?topic=Grievance" }}
      />

      <section className="section">
        <div className="container container--narrow">
          <div className="notice notice--info" role="note" style={{ marginBottom: "var(--s-7)" }}>
            <Icon name="file-check" />
            <span>
              The steps, contacts and timelines below are taken from our Board-approved <Link href="/policies/grievance-redressal">Grievance Redressal Policy</Link>{" and "}
              <Link href="/policies/refund-cancellation">Dispute Resolution and Refund &amp; Return Policy</Link>.
            </span>
          </div>

          <h2>Who can use this page </h2>
          <p className="muted">
            Merchants using Windype services, and customers who have paid a business through Windype, can raise a grievance here. If you paid a business, contacting that business first can often resolve the issue fastest. Whether customers should contact the merchant first is pending confirmation by Windype.
          </p>

          <h2 style={{ marginTop: "var(--s-8)" }}>How to raise a grievance</h2>
          <ol className="escalation">
            <li data-reveal="">
              <h3>Contact support</h3>
              <p>
                Use our <Link href="/contact?topic=Grievance">contact form</Link> and choose &quot;Complaint or grievance&quot;. Your complaint is saved and you receive a reference number.
              </p>
              <p>
                Under our Grievance Redressal Policy you can also send complaints to <a href="mailto:support@bnypay.in">support@bnypay.in</a>. The policy says customers will receive an acknowledgment within 24 hours of submission via email, and the customer support team will attempt to resolve the issue within 3 working days.
              </p>
            </li>
            <li data-reveal="" style={d(1)}>
              <h3>Escalate to the Grievance Redressal Officer (GRO)</h3>
              <p>If you are not satisfied with the response, or the issue is not resolved within 3 working days, the complaint can be escalated to the Grievance Redressal Officer (GRO).</p>
              <dl className="kv">
                <div><dt>Name</dt><dd>Ratika Dalal</dd></div>
                <div><dt>Email</dt><dd><a href="mailto:ratika.dalal@bnypay.in">ratika.dalal@bnypay.in</a></dd></div>
                <div><dt>Mobile</dt><dd><a href="tel:+919217345373">9217345373</a></dd></div>
              </dl>
            </li>
            <li data-reveal="" style={d(2)}>
              <h3>Escalate to the Principal Nodal Officer</h3>
              <p>For unresolved grievances or further escalation, the matter will be handled by the Principal Nodal Officer.</p>
              <dl className="kv">
                <div><dt>Name</dt><dd>Ankit Parnami</dd></div>
                <div><dt>Email</dt><dd><a href="mailto:ankit.parnami@bnypay.in">ankit.parnami@bnypay.in</a></dd></div>
                <div><dt>Phone</dt><dd><a href="tel:+919582352031">9582352031</a></dd></div>
              </dl>
            </li>
            <li data-reveal="" style={d(3)}>
              <h3>External escalation</h3>
              <p>
                Our Dispute Resolution and Refund &amp; Return Policy says: “If the customer remains dissatisfied with the response or the reply from Windype or the complaint is unresolved post escalations across the three levels mentioned above, then they may directly approach the Reserve Bank of India ombudsman scheme redressal of their complaints”.
              </p>
              <p>
                {"The address is available at "}
                <a href="https://rbidocs.rbi.org.in/rdocs/Content/PDFs/AAOOSDT31012019.pdf" rel="noopener">
                  rbidocs.rbi.org.in <Icon name="external" className="icon--sm" />
                  <span className="sr-only"> (external site)</span>
                </a>
                .
              </p>
            </li>
          </ol>

          <div className="split split--top" style={{ marginTop: "var(--s-8)" }}>
            <div className="card" data-reveal="">
              <span className="icon-tile icon-tile--teal"><Icon name="list-check" /></span>
              <h2 style={H3_STYLE}>What to include in your complaint</h2>
              <ul className="checklist">
                <li><span className="tick"><Icon name="check" /></span>Transaction reference or ID</li>
                <li><span className="tick"><Icon name="check" /></span>Date and amount of the transaction</li>
                <li><span className="tick"><Icon name="check" /></span>Payment method used</li>
                <li><span className="tick"><Icon name="check" /></span>Merchant or business name</li>
                <li><span className="tick"><Icon name="check" /></span>A short description of the problem</li>
                <li><span className="tick"><Icon name="check" /></span>Your contact details</li>
              </ul>
              <div className="notice" style={{ marginTop: "var(--s-5)" }}>
                <Icon name="lock" />
                <span>
                  <strong>Never share</strong> full card numbers, CVV, OTPs, UPI PINs or passwords — not even with us.
                </span>
              </div>
            </div>
            <div className="stack">
              <div className="card" data-reveal="" style={d(1)}>
                <span className="icon-tile"><Icon name="clock" /></span>
                <h2 style={H3_STYLE}>Response and resolution timelines</h2>
                <ul className="policy-list small">
                  <li>Acknowledgment of Complaint: Immediately upon successfully receiving.</li>
                  <li>Resolution at Level 1 (Customer Support): Within 3 working days.</li>
                  <li>Resolution at Level 2 (GRO): Within 7 working days.</li>
                  <li>Resolution at Level 3 (Principal Nodal Officer): The Company shall endeavour to resolve complaints within the applicable regulatory timelines.</li>
                  <li>Unauthorized or fraudulent transactions: the entire process will be completed within 90 days.</li>
                </ul>
                <p className="xsmall muted">
                  <Link href="/policies/grievance-redressal#4-timelines-for-resolution">Section 4 of the Grievance Redressal Policy</Link>
                </p>
              </div>
              <div className="card" data-reveal="" style={d(2)}>
                <span className="icon-tile"><Icon name="search" /></span>
                <h2 style={H3_STYLE}>Tracking your complaint</h2>
                <p>Online complaint tracking is not available yet. Keep the reference number you receive when you submit the contact form and quote it in any follow-up.</p>
              </div>
            </div>
          </div>

          <div className="cluster" style={{ marginTop: "var(--s-7)" }}>
            <Link className="link-arrow" href="/policies/grievance-redressal">
              Read the full Grievance Redressal Policy <Icon name="arrow-right" className="icon--sm" />
            </Link>
            <Link className="link-arrow" href="/policies">
              See all compliance &amp; policies <Icon name="arrow-right" className="icon--sm" />
            </Link>
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Need help with something else?",
          text: "For sales enquiries, onboarding questions or account support, contact our team.",
          primary: { label: "Contact support", url: "/contact?topic=Support" },
          secondary: { label: "Raise a grievance", url: "/contact?topic=Grievance" },
        }}
      />
    </>
  );
}
