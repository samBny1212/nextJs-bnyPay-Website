import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Policies, policyUrl } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-config";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Compliance & policies";
const DESCRIPTION =
  "Windype's merchant, privacy, refund, grievance, eligibility and security policies, and their current review status.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/policies" });

export default function PoliciesPage() {
  return (
    <>
      <JsonLd
        data={{
          ...webPageJsonLd({ path: "/policies", name: `${TITLE} | Windype`, description: DESCRIPTION, type: "CollectionPage" }),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: Policies.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: absoluteUrl(policyUrl(p)) })),
          },
        }}
      />
      <PageHero
        title="Compliance & policies"
        lead="The policies that govern how Windype onboards merchants, handles data, resolves complaints and keeps its platform secure."
        eyebrow="Company"
        breadcrumbs={[{ label: "Compliance & policies" }]}
        icon="scale"
      />

      <section className="section" aria-labelledby="policies-title">
        <div className="container">
          <h2 id="policies-title" className="sr-only">All policies</h2>
          <div className="grid grid--3">
            {Policies.map((p, i) => (
              <article key={p.slug} className="card card--hover policy-card" data-reveal="" style={{ "--d": i % 3 } as CSSProperties}>
                <span className="icon-tile"><Icon name={p.icon} /></span>
                <div className="card__status"></div>
                <h3>{p.title}</h3>
                <p>{p.summary}</p>
                <p className="xsmall muted">{`Approver: ${p.approver}`}</p>
                <div className="card__footer">
                  <Link className="link-arrow stretched" href={policyUrl(p)}>
                    {p.status === "Approved" ? "Read the policy" : "View page"}
                    <span className="sr-only">{`: ${p.title}`}</span> <Icon name="arrow-right" className="icon--sm" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Have a question about a policy?",
          text: "Contact our team, or follow the grievance redressal steps if you want to raise a complaint.",
          primary: { label: "Contact us", url: "/contact" },
          secondary: { label: "Grievance redressal", url: "/grievance-redressal" },
        }}
      />
    </>
  );
}
