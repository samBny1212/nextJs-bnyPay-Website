import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OnboardingJourney } from "@/components/OnboardingJourney";
import { PageHero } from "@/components/PageHero";
import { BeforeYouApply, OnboardingStages, type FaqItem } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Merchant Onboarding";
const DESCRIPTION =
  "The six stages of Windype merchant onboarding — merchant registration, KYC submission, risk review, integration and testing, go-live and settlement activation.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/merchant-onboarding" });

// High-level only: what a merchant may be asked for at each stage. No risk parameters or rules.
const ASKED_FOR: Record<number, string> = {
  1: "Business name, a contact person, what you sell and how you plan to use Windype.",
  2: "Business registration or constitution documents, and identity and address documents for authorised signatories and, where applicable, owners.",
  3: "Your website or app address, product or service descriptions, your published customer policies, and answers to any clarification questions about your business model.",
  4: "Confirmation of the products to activate and a technical contact for integration.",
  5: "Review and acceptance of the merchant agreement, plus any outstanding documents.",
  6: "Details of the bank account for settlements, and updated information or documents when we ask for them.",
};

const FAQS: FaqItem[] = [
  {
    question: "Do all merchants go through every stage?",
    answerHtml:
      "Yes. Every merchant goes through the same staged journey, although what each stage involves depends on your business type and the products you need.",
  },
  {
    question: "How long does onboarding take?",
    answerHtml: "It depends on your business and how quickly the requested information is provided. We do not publish a fixed approval timeline.</span>",
  },
  {
    question: "Can an application be declined?",
    answerHtml:
      'Yes. Applications are assessed against Windype\'s eligibility and risk policies, and not every business can be supported. Check <a href="/prohibited-businesses">business eligibility</a> before you apply.',
  },
  {
    question: "What happens after my account is activated?",
    answerHtml:
      "You can integrate and go live with the agreed products. Accounts continue to be reviewed after activation, and you may occasionally be asked to update your information or documents.",
  },
];

export default function OnboardingPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/merchant-onboarding", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Merchant onboarding, step by step"
        lead="Every Windype merchant goes through the same six-stage journey, from merchant registration to settlement activation."
        eyebrow="Merchants"
        breadcrumbs={[{ label: "Merchant onboarding" }]}
        icon="list-check"
        primary={{ label: "Start your application", url: "/contact?topic=BecomeMerchant" }}
        secondary={{ label: "Before you apply", url: "/before-you-apply" }}
      />

      <section className="section" aria-labelledby="overview-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Overview</p>
            <h2 id="overview-title">Six stages at a glance</h2>
            <p className="lead">Each stage builds on the one before. Knowing what&apos;s coming helps you prepare the right information early.</p>
          </div>

          <OnboardingJourney />
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="stages-title">
        <div className="container container--narrow">
          <div className="section-head">
            <p className="eyebrow">Stage by stage</p>
            <h2 id="stages-title">What happens at each stage</h2>
          </div>
          <div className="stack">
            {OnboardingStages.map((stage) => (
              <article
                key={stage.number}
                className="card stage-card"
                id={`stage-${stage.number}`}
                data-reveal=""
                aria-labelledby={`stage-${stage.number}-title`}
              >
                <span className="stage-card__num" aria-hidden="true">{stage.number}</span>
                <div>
                  <span className="timeline__step">{`Stage ${stage.number}`}</span>
                  <h3 id={`stage-${stage.number}-title`}>
                    <Icon name={stage.icon} />{` ${stage.title}`}
                  </h3>
                  <p style={{ color: "var(--c-text)" }}><strong>{stage.summary}</strong></p>
                  <p>{stage.detail}</p>
                  <p><strong>What you may be asked for:</strong>{` ${ASKED_FOR[stage.number]}`}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="prepare-title">
        <div className="container split split--top">
          <div data-reveal="">
            <p className="eyebrow">Prepare</p>
            <h2 id="prepare-title">Get ready before you start</h2>
            <p className="lead">Having the basics ready helps your application move through the early stages.</p>
            <Link className="btn btn-primary" href="/before-you-apply">
              Open the full checklist <Icon name="arrow-right" className="icon--sm icon--move" />
            </Link>
          </div>
          <div className="card" data-reveal="" style={{ "--d": 1 } as CSSProperties}>
            <div className="grid grid--2" style={{ gap: "var(--s-5)" }}>
              {BeforeYouApply.map((group) => (
                <div key={group.title}>
                  <h3 style={{ fontSize: "var(--fs-base)" }}>
                    <Icon name={group.icon} />{` ${group.title}`}
                  </h3>
                  <ul className="checklist">
                    {group.items.slice(0, 2).map((item) => (
                      <li key={item}><span className="tick"><Icon name="check" /></span>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="onboarding-faq-title">
        <div className="container split split--top">
          <div className="section-head" style={{ marginBottom: 0 }}>
            <p className="eyebrow">FAQ</p>
            <h2 id="onboarding-faq-title">Onboarding questions</h2>
          </div>
          <Faq id="onboarding-faq" items={FAQS} />
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Ready to start your application?",
          text: "Send us a few details about your business and our team will guide you through each stage.",
          primary: { label: "Start your application", url: "/contact?topic=BecomeMerchant" },
          secondary: { label: "Check eligibility", url: "/prohibited-businesses" },
        }}
      />
    </>
  );
}
