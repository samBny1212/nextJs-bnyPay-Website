import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { BeforeYouApply } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Before You Apply";
const DESCRIPTION =
  "A checklist of business details, website information, customer policies and KYC/KYB documents to prepare before applying to become a Windype merchant.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/before-you-apply" });

export default function BeforeYouApplyPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/before-you-apply", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Before you apply"
        lead="Use this checklist to gather what most businesses are asked for during onboarding. Requirements vary by business, so treat it as a starting point."
        eyebrow="Merchants"
        breadcrumbs={[{ label: "Merchant onboarding", url: "/merchant-onboarding" }, { label: "Before you apply" }]}
        icon="file-check"
      />

      <section className="section" aria-labelledby="selfcheck-title">
        <div className="container">
          <div data-selfcheck="before-you-apply">
            <div className="section-head section-head--row" style={{ marginBottom: "var(--s-5)" }}>
              <div>
                <p className="eyebrow">Self-check</p>
                <h2 id="selfcheck-title">How ready are you?</h2>
                <p className="muted">Tick items as you prepare them. Your ticks are saved only in this browser and are not sent anywhere.</p>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" data-selfcheck-reset="" hidden>
                Clear my ticks
              </button>
            </div>

            <div className="progress" style={{ marginBottom: "var(--s-6)" }}>
              <span className="progress__bar" aria-hidden="true"><span className="progress__fill" data-progress-fill=""></span></span>
              <span data-progress-label="" aria-live="polite"></span>
            </div>

            <div className="grid grid--2">
              {BeforeYouApply.map((group, g) => (
                <div key={group.title} className="card" data-reveal="" style={{ "--d": g % 2 } as CSSProperties}>
                  <span className="icon-tile"><Icon name={group.icon} /></span>
                  <h3 id={`group-${g}`}>{group.title}</h3>
                  <ul className="selfcheck" aria-labelledby={`group-${g}`}>
                    {group.items.map((item, i) => {
                      const id = `bya-${g}-${i}`;
                      return (
                        <li key={id}>
                          <label htmlFor={id}>
                            <input type="checkbox" id={id} />
                            <span>{item}</span>
                          </label>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="next-title">
        <div className="container container--narrow text-center">
          <h2 id="next-title">See what happens after you apply</h2>
          <p className="lead">Onboarding follows six stages, from merchant registration to settlement activation.</p>
          <div className="cluster" style={{ justifyContent: "center", marginTop: "var(--s-5)" }}>
            <Link className="btn btn-secondary" href="/merchant-onboarding">
              View the onboarding journey <Icon name="arrow-right" className="icon--sm icon--move" />
            </Link>
            <Link className="btn btn-ghost" href="/prohibited-businesses">
              Check eligibility first
            </Link>
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
