import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Products, UseCaseSlides, findProduct } from "@/lib/content";
import { absoluteUrl } from "@/lib/site-config";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Solutions";
const DESCRIPTION =
  "Explore Windype solutions: Payment Solutions, Windype Collect, Payouts, Vendor Payments, Payment Links and UPI Mandates.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/solutions" });

const NEEDS = [
  { need: "Accept online payments at checkout", slug: "payment-solutions" },
  { need: "Identify and reconcile incoming bank transfers", slug: "windype-collect" },
  { need: "Send money to vendors, partners or customers", slug: "payouts" },
  { need: "Split collections between sellers on a marketplace", slug: "vendor-payments" },
  { need: "Get paid without a website checkout", slug: "payment-links" },
  { need: "Collect recurring payments after one authorisation", slug: "upi-mandates" },
];

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function SolutionsPage() {
  return (
    <>
      <JsonLd
        data={{
          ...webPageJsonLd({ path: "/solutions", name: `${TITLE} | Windype`, description: DESCRIPTION, type: "CollectionPage" }),
          mainEntity: {
            "@type": "ItemList",
            itemListElement: Products.map((p, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: p.name,
              url: absoluteUrl(`/solutions/${p.slug}`),
            })),
          },
        }}
      />
      <PageHero
        title="Payment solutions for how your business gets paid"
        lead="Accept payments, collect bank transfers, send payouts, share payment links and set up UPI mandates. Start with what you need today."
        eyebrow="Solutions"
        breadcrumbs={[{ label: "Solutions" }]}
        icon="layers"
        primary={{ label: "Become a Merchant", url: "/contact?topic=BecomeMerchant" }}
        secondary={{ label: "Talk to our team", url: "/contact" }}
      />

      <section className="section" aria-labelledby="all-solutions-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">All solutions</p>
            <h2 id="all-solutions-title">Six Windype solutions</h2>
            <p className="lead">Each solution page explains what it does, typical use cases and how to get started.</p>
          </div>
          <div className="grid grid--3">
            {Products.map((p, i) => (
              <article key={p.slug} className="card card--hover product-card" data-reveal="" style={d(i % 3)}>
                <span className={`icon-tile${i % 3 === 1 ? " icon-tile--teal" : i % 3 === 2 ? " icon-tile--violet" : ""}`}>
                  <Icon name={p.icon} />
                </span>
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul className="product-card__chips" aria-label="Includes">
                  {p.publishedCapabilities.slice(0, 4).map((cap) => <li key={cap}>{cap}</li>)}
                </ul>
                <div className="card__footer">
                  <Link className="link-arrow stretched" href={`/solutions/${p.slug}`}>
                    Explore solution<span className="sr-only">{`: ${p.name}`}</span> <Icon name="arrow-right" className="icon--sm" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="fit-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Which solution fits?</p>
            <h2 id="fit-title">Start from what you need to do</h2>
            <p className="lead">A quick guide. Our team will confirm the right combination for your business during onboarding.</p>
          </div>
          <div className="grid grid--2">
            {NEEDS.map((n, i) => {
              const p = findProduct(n.slug)!;
              return (
                <div key={n.slug} className="card card--hover" data-reveal="" style={d(i % 2)}>
                  <div className="info-row">
                    <span className="info-row__icon"><Icon name={p.icon} /></span>
                    <div>
                      <span className="info-row__label">I want to</span>
                      <h3 style={{ margin: "var(--s-1) 0 var(--s-2)" }}>{n.need}</h3>
                      <Link className="link-arrow stretched" href={`/solutions/${p.slug}`}>
                        {`${p.name} `}<Icon name="arrow-right" className="icon--sm" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="usecase-summary-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Use cases</p>
            <h2 id="usecase-summary-title">Typical scenarios</h2>
            <p className="lead">Illustrative scenarios only. Suitability for your business is assessed during onboarding.</p>
          </div>
          <div className="grid grid--3">
            {UseCaseSlides.map((slide, i) => (
              <article key={slide.title} className="card card--flat" data-reveal="" style={d(i % 3)}>
                <span className="icon-tile icon-tile--teal"><Icon name={slide.icon} /></span>
                <h3>{slide.title}</h3>
                <p>{slide.description}</p>
                <div className="usecase__products">
                  {slide.productSlugs.map((slug) => {
                    const p = findProduct(slug)!;
                    return (
                      <Link key={slug} href={`/solutions/${p.slug}`}>
                        {p.name}
                      </Link>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
