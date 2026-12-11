import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { CustomerCareNumber, GovernanceAreas, GrievanceOfficer, NodalOfficer, SupportEmail, TONES, pad2 } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Compliance & Governance";
const DESCRIPTION =
  "Windype's compliance and governance framework: AML, KYC, information security, privacy, merchant risk management, fraud prevention, transaction monitoring and grievance redressal.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/compliance-governance" });

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function GovernancePage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/compliance-governance", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Compliance & governance"
        lead="The frameworks and policies that keep Windype safe, fair and accountable for merchants and their customers."
        eyebrow="Company"
        breadcrumbs={[{ label: "Compliance & governance" }]}
        icon="scale"
        primary={{ label: "All policies", url: "/policies" }}
        secondary={{ label: "Regulatory disclosures", url: "/regulatory-disclosures" }}
      />

      <section className="section" aria-labelledby="gov-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our framework</p>
            <h2 id="gov-title">Eight pillars of compliance</h2>
            <p className="lead">Each area is governed by our published policies. Detailed internal procedures are confidential.</p>
          </div>

          <div className="pgrid pgrid--4">
            {GovernanceAreas.map((a, i) => (
              <article
                key={a.id}
                className={`scard scard--${TONES[i % 3]} pcard`}
                id={a.id}
                data-reveal=""
                data-spotlight=""
                style={d(i % 4)}
                aria-labelledby={`${a.id}-title`}
              >
                <div className="scard__head">
                  <span className="scard__icon"><Icon name={a.icon} /></span>
                  <span className="scard__num" aria-hidden="true">{pad2(i + 1)}</span>
                </div>
                <h3 className="scard__title" id={`${a.id}-title`}>{a.title}</h3>
                <p className="pcard__summary">{a.summary}</p>
                <p className="scard__text">{a.detail}</p>
                <Link className="pcard__more" href={a.linkUrl}>
                  {`${a.linkText} `}<Icon name="arrow-right" className="icon--sm" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="officers-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Accountability</p>
            <h2 id="officers-title">Who to contact</h2>
            <p className="lead">
              Complaints start with customer support and can be escalated as set out in our <Link href="/policies/grievance-redressal">Grievance Redressal Policy</Link>.
            </p>
          </div>
          <div className="pgrid pgrid--3">
            <article className="officer" data-reveal="" style={d(0)}>
              <span className="officer__icon"><Icon name="headset" /></span>
              <span className="officer__role">Level 1 · Customer support</span>
              <h3>Support team</h3>
              <a href={`mailto:${SupportEmail}`}>{SupportEmail}</a>
              {CustomerCareNumber && <a href={`tel:${CustomerCareNumber}`}>{CustomerCareNumber}</a>}
            </article>
            {([
              [GrievanceOfficer, "Level 2", 1],
              [NodalOfficer, "Level 3", 2],
            ] as const).map(([o, level, delay]) => (
              <article key={o.email} className="officer" data-reveal="" style={d(delay)}>
                <span className="officer__icon"><Icon name="user-check" /></span>
                <span className="officer__role">{`${level} · ${o.role}`}</span>
                <h3>{o.name}</h3>
                <a href={`mailto:${o.email}`}>{o.email}</a>
                <a href={`tel:+91${o.phone}`}>{o.phone}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Need a compliance document for due diligence?",
          text: "Our team can help with information requests from partners and merchants.",
          primary: { label: "Contact us", url: "/contact" },
          secondary: { label: "Security at Windype", url: "/security" },
        }}
      />
    </>
  );
}
