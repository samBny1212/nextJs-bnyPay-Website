import type { LinkAction } from "./PageHero";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

export interface CtaModel {
  title: string;
  text: string;
  primary: LinkAction;
  secondary?: LinkAction;
}

export const DEFAULT_CTA: CtaModel = {
  title: "Ready to talk about payments for your business?",
  text: "Tell us what you sell and how you want to get paid. Our team will explain the onboarding steps and the products that fit.",
  primary: { label: "Become a Merchant", url: "/contact?topic=BecomeMerchant" },
  secondary: { label: "Contact sales", url: "/contact" },
};

export function CtaPanel({ cta = DEFAULT_CTA }: { cta?: CtaModel }) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-panel on-dark" data-reveal="">
          <div>
            <h2 id="cta-title">{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <div className="cta-panel__actions">
            <SmartLink className="btn btn-accent btn-lg" href={cta.primary.url}>
              {`${cta.primary.label} `}<Icon name="arrow-right" className="icon--sm icon--move" />
            </SmartLink>
            {cta.secondary && (
              <SmartLink className="btn btn-outline-light btn-lg" href={cta.secondary.url}>
                {cta.secondary.label}
              </SmartLink>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
