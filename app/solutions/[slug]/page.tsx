import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaPanel } from "@/components/CtaPanel";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Products, findProduct, type Product } from "@/lib/content";
import { pageMetadata, serviceJsonLd, webPageJsonLd } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return Products.map((p) => ({ slug: p.slug }));
}

const describe = (p: Product) => `${p.name} by Windype: ${p.summary}`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const product = findProduct((await params).slug);
  if (!product) return {};
  return pageMetadata({ title: product.name, description: describe(product), path: `/solutions/${product.slug}` });
}

type PreviewRow = [icon: string, who: string, meta: string, amount: string, status: string, ok: boolean];

// Illustrative dashboard rows (sample data only) for the preview, by product.
function previewFor(slug: string): PreviewRow[] {
  switch (slug) {
    case "windype-collect":
      return [
        ["bank", "VA · Acme Traders", "NEFT · 11:20", "₹42,000.00", "Received", true],
        ["bank", "VA · Northwind Ltd", "RTGS · 10:05", "₹2,15,000.00", "Received", true],
        ["bank", "VA · Orbit Retail", "IMPS · 09:48", "₹8,750.00", "Matched", true],
      ];
    case "payouts":
      return [
        ["send", "Refund · Order #8812", "IMPS · 12:30", "₹1,499.00", "Processed", true],
        ["send", "Partner payout", "NEFT · 12:02", "₹25,000.00", "Processing", false],
        ["send", "Customer cashback", "UPI · 11:47", "₹150.00", "Processed", true],
      ];
    case "vendor-payments":
      return [
        ["users", "Vendor · Bright Logistics", "NEFT · 15:10", "₹64,300.00", "Paid", true],
        ["users", "Vendor · Prime Packaging", "IMPS · 14:42", "₹18,000.00", "Processing", false],
        ["users", "Agent commission", "UPI · 13:05", "₹3,200.00", "Paid", true],
      ];
    case "payment-links":
      return [
        ["link", "Link · Consultation fee", "Shared via SMS", "₹2,500.00", "Paid", true],
        ["link", "Link · Order #4471", "Shared via chat", "₹899.00", "Paid", true],
        ["link", "Link · Workshop seat", "Shared via email", "₹4,000.00", "Awaiting", false],
      ];
    case "upi-mandates":
      return [
        ["repeat", "Mandate · Monthly plan", "UPI AutoPay · 1st", "₹499.00", "Active", true],
        ["repeat", "Mandate · Annual plan", "UPI AutoPay · 15th", "₹4,999.00", "Active", true],
        ["repeat", "Mandate · Gym membership", "UPI AutoPay · 5th", "₹1,200.00", "Pending", false],
      ];
    default:
      return [
        ["card", "Order #10482", "UPI · 12:41", "₹1,250.00", "Success", true],
        ["card", "Order #10481", "Card · 12:38", "₹3,499.00", "Success", true],
        ["card", "Order #10480", "Net banking · 12:31", "₹760.00", "Pending", false],
      ];
  }
}

const mt8: CSSProperties = { marginTop: "var(--s-8)" };

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const model = findProduct((await params).slug);
  if (!model) notFound();

  const path = `/solutions/${model.slug}`;
  const others = Products.filter((p) => p.slug !== model.slug);
  // Settlement wording: collection products settle to the merchant; payout products send money out.
  const isPayout = model.slug === "payouts" || model.slug === "vendor-payments";
  const settleTitle = isPayout ? "Funding & processing" : "Settlement & timelines";
  const settleLead = isPayout
    ? `How ${model.name} are funded, and how quickly they are processed, depend on your merchant agreement and the payment method used, such as IMPS, NEFT or UPI.`
    : `Money you collect through ${model.name} is settled to your verified bank account on the settlement cycle set out in your merchant agreement.`;
  const preview = previewFor(model.slug);

  return (
    <>
      <JsonLd data={webPageJsonLd({ path, name: `${model.name} | Windype`, description: describe(model) })} />
      <JsonLd
        data={serviceJsonLd({
          path,
          name: model.name,
          description: model.summary,
          serviceType: model.publishedCapabilities,
        })}
      />
      <PageHero
        title={model.name}
        lead={model.summary}
        eyebrow="Solution"
        breadcrumbs={[{ label: "Solutions", url: "/solutions" }, { label: model.name }]}
        icon={model.icon}
        primary={{ label: "Become a Merchant", url: `/contact?topic=${model.topic}` }}
      />

      <div className="section">
        <div className="container with-toc">
          <aside>
            <nav className="toc" aria-label="On this page">
              <p className="toc__title">On this page</p>
              <ul>
                <li><a href="#overview">Overview</a></li>
                <li><a href="#features">Key features</a></li>
                <li><a href="#use-cases">Use cases</a></li>
                <li><a href="#benefits">Merchant benefits</a></li>
                <li><a href="#settlement">{settleTitle}</a></li>
                <li><a href="#integration-method">Integration method</a></li>
                <li><a href="#dashboard">Dashboard preview</a></li>
                <li><a href="#faq">FAQs</a></li>
                <li><a href="#other-solutions">Other solutions</a></li>
              </ul>
            </nav>
          </aside>

          <div>
            <section id="overview" aria-labelledby="overview-title" data-reveal="">
              <h2 id="overview-title">Overview</h2>
              <p className="lead">{model.summary}</p>
            </section>

            <section id="features" aria-labelledby="features-title" style={mt8} data-reveal="">
              <h2 id="features-title">Key features</h2>
              <div className="card">
                <ul className="checklist">
                  {model.publishedCapabilities.map((cap) => (
                    <li key={cap}><span className="tick"><Icon name="check" /></span>{cap}</li>
                  ))}
                </ul>
              </div>
            </section>

            <section id="use-cases" aria-labelledby="usecases-title" style={mt8}>
              <h2 id="usecases-title">Business use cases</h2>
              <div className="grid grid--3" style={{ marginTop: "var(--s-5)" }}>
                {model.useCases.map((uc, i) => (
                  <article key={uc.title} className="card card--hover" data-reveal="" style={{ "--d": i } as CSSProperties}>
                    <span className="icon-tile icon-tile--teal"><Icon name={uc.icon} /></span>
                    <h3>{uc.title}</h3>
                    <p>{uc.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section id="benefits" aria-labelledby="benefits-title" style={mt8} data-reveal="">
              <h2 id="benefits-title">Merchant benefits</h2>
              <ul className="feature-list">
                {model.benefits.map((b) => (
                  <li key={b}><Icon name="check-circle" /><span>{b}</span></li>
                ))}
              </ul>
            </section>

            <section id="settlement" aria-labelledby="settlement-title" style={mt8} data-reveal="">
              <h2 id="settlement-title">{settleTitle}</h2>
              <div className="pgrid pgrid--2" style={{ marginTop: "var(--s-4)" }}>
                <article className="scard scard--teal pcard" data-spotlight="">
                  <div className="scard__head"><span className="scard__icon"><Icon name={isPayout ? "send" : "bank"} /></span></div>
                  <p className="scard__text" style={{ color: "var(--c-text)" }}>{settleLead}</p>
                </article>
                <article className="scard scard--brand pcard" data-spotlight="">
                  <div className="scard__head"><span className="scard__icon"><Icon name="clock" /></span></div>
                  <p className="scard__text" style={{ color: "var(--c-text)" }}>
                    Timelines depend on the payment method and your agreement, and are confirmed during onboarding. We do not publish fixed timelines on this website.
                  </p>
                  <Link className="pcard__more" href="/pricing#settlements">
                    Settlement options <Icon name="arrow-right" className="icon--sm" />
                  </Link>
                </article>
              </div>
            </section>

            <section id="integration-method" aria-labelledby="integration-method-title" style={mt8} data-reveal="">
              <h2 id="integration-method-title">Integration method</h2>
              <ol className="isteps">
                <li className="isteps__item">
                  <span className="isteps__num">1</span>
                  <div>
                    <h3>Agree your setup</h3>
                    <p>{`During onboarding we confirm how you'll use ${model.name} and the integration approach that fits your website, app or back-office systems.`}</p>
                  </div>
                </li>
                <li className="isteps__item">
                  <span className="isteps__num">2</span>
                  <div>
                    <h3>Connect</h3>
                    <p>{`Our team shares the documentation and credentials you need to connect ${model.name} to your systems.`}</p>
                  </div>
                </li>
                <li className="isteps__item">
                  <span className="isteps__num">3</span>
                  <div>
                    <h3>Test and go live</h3>
                    <p>
                      {"You check everything works as expected, then go live. See "}
                      <Link href="/merchant-onboarding">Integration &amp; Testing and Go-Live</Link> in the onboarding journey.
                    </p>
                  </div>
                </li>
              </ol>
            </section>

            <section id="dashboard" aria-labelledby="dashboard-title" style={mt8} data-reveal="">
              <h2 id="dashboard-title">Dashboard preview</h2>
              <p className="muted">{`Track ${model.name} activity in the merchant dashboard.`}</p>
              <div className="pdash" role="img" aria-label={`Illustration of the merchant dashboard showing sample ${model.name} activity.`}>
                <div className="pdash__bar" aria-hidden="true"><span></span><span></span><span></span><em>Merchant dashboard · sample data</em></div>
                <div className="pdash__body" aria-hidden="true">
                  <div className="pdash__head">
                    <span className="pdash__title"><Icon name={model.icon} />{` ${model.name}`}</span>
                    <span className="pdash__chip"><Icon name="clock" className="icon--sm" /> Today</span>
                  </div>
                  <ul className="pdash__list">
                    {preview.map((r) => (
                      <li className="pdash__row" key={r[1]}>
                        <span className="pdash__avatar"><Icon name={r[0]} /></span>
                        <span className="pdash__who"><b>{r[1]}</b><small>{r[2]}</small></span>
                        <span className="pdash__amt">
                          {r[3]}
                          <span className={`status ${r[5] ? "status--ok" : "status--wait"}`}><Icon name={r[5] ? "check" : "clock"} />{` ${r[4]}`}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mock-caption" style={{ color: "var(--c-text-subtle)" }}>Illustrative interface with sample data — not a live account.</p>
            </section>

            <section id="faq" aria-labelledby="faq-title" style={mt8}>
              <h2 id="faq-title">FAQs</h2>
              <Faq id={`faq-${model.slug}`} items={model.faqs} />
            </section>

            <section id="other-solutions" aria-labelledby="other-title" style={mt8}>
              <h2 id="other-title">Other solutions</h2>
              <div className="grid grid--2" style={{ marginTop: "var(--s-5)" }}>
                {others.map((o) => (
                  <Link key={o.slug} className="card card--link" href={`/solutions/${o.slug}`}>
                    <div className="info-row">
                      <span className="info-row__icon"><Icon name={o.icon} /></span>
                      <div>
                        <span className="info-row__value" style={{ fontWeight: 700 }}>{o.name}</span>
                        {" "}
                        <span className="small muted">{o.cardText}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>

      <CtaPanel
        cta={{
          title: `Interested in ${model.name}?`,
          text: "Tell us about your business and how you want to use it. Our team will explain onboarding and next steps.",
          primary: { label: "Become a Merchant", url: `/contact?topic=${model.topic}` },
          secondary: { label: "See all solutions", url: "/solutions" },
        }}
      />
    </>
  );
}
