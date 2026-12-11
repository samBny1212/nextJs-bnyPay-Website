import type { CSSProperties } from "react";
import Link from "next/link";
import { CtaPanel } from "@/components/CtaPanel";
import { Faq } from "@/components/Faq";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { OnboardingJourney } from "@/components/OnboardingJourney";
import { Capabilities, HomeFaqs, Products, TONES, TrustPillars, UseCaseSlides, findProduct, pad2 } from "@/lib/content";
import { DEFAULT_TITLE, pageMetadata, webPageJsonLd } from "@/lib/seo";

const DESCRIPTION =
  "Windype helps businesses accept payments, collect through virtual accounts, send payouts, share payment links and set up UPI mandates — with a clear, step-by-step merchant onboarding journey.";

export const metadata = pageMetadata({ description: DESCRIPTION, path: "/" });

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

export default function HomePage() {
  const half = Math.floor((TrustPillars.length + 1) / 2);
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/", name: DEFAULT_TITLE, description: DESCRIPTION })} />

      {/* ===================================================================== Hero */}
      <section className="hero on-dark" aria-labelledby="hero-title" data-hero="">
        {/* Animated backdrop (decorative): drifting aurora, a live "payment network" canvas whose
            packets travel between nodes, a receding grid floor and a pointer spotlight. */}
        <div className="hero__fx" aria-hidden="true">
          <span className="hero__aurora hero__aurora--a"></span>
          <span className="hero__aurora hero__aurora--b"></span>
          <span className="hero__aurora hero__aurora--c"></span>
          <canvas className="hero__net" data-hero-net=""></canvas>
          <span className="hero__floor"></span>
          <span className="hero__spot"></span>
          <span className="hero__noise"></span>
        </div>
        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow"><span className="hero__pulse" aria-hidden="true"></span>Seamless payments for every business</p>
            <h1 id="hero-title">
              <span className="hw" style={v({ "--w": 0 })}>Accept,</span>{" "}
              <span className="hw" style={v({ "--w": 1 })}>collect</span>{" "}
              <span className="hw" style={v({ "--w": 2 })}>and</span>{" "}
              <span className="hw" style={v({ "--w": 3 })}>pay</span>{" "}
              <span className="hw" style={v({ "--w": 4 })}>out</span>{" "}
              <span className="hw text-gradient hero__with" style={v({ "--w": 5 })}>with</span>{" "}
              <span className="hw text-gradient hero__brand" style={v({ "--w": 6 })}>
                Windype
                <svg className="hero__swoosh" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                  <path d="M4 17 C 70 6, 150 4, 296 12" pathLength={1} />
                </svg>
              </span>
            </h1>
            <p className="lead">
              One payments partner for card, UPI, net banking and wallet payments, virtual-account collections, vendor payouts, payment links and UPI mandates — with a clear onboarding journey for your business.
            </p>
            <div className="hero__actions">
              <Link className="btn btn-accent btn-lg hero__cta" href="/contact?topic=BecomeMerchant" data-magnetic="">
                Become a Merchant <Icon name="arrow-right" className="icon--sm icon--move" />
              </Link>
              <Link className="btn btn-outline-light btn-lg hero__cta-2" href="/solutions" data-magnetic="">
                Explore solutions
              </Link>
            </div>
          </div>

          <div className="hero__visual" data-hero-visual="">
            {/* Payment methods orbiting behind the dashboard (decorative) */}
            <div className="hero-orbit" aria-hidden="true">
              <span className="hero-orbit__glow"></span>
              <span className="hero-orbit__ring hero-orbit__ring--1">
                <b style={v({ "--a": "0deg" })}><i><Icon name="card" /></i></b>
                <b style={v({ "--a": "120deg" })}><i><Icon name="bank" /></i></b>
                <b style={v({ "--a": "240deg" })}><i><Icon name="wallet" /></i></b>
              </span>
              <span className="hero-orbit__ring hero-orbit__ring--2">
                <b style={v({ "--a": "60deg" })}><i><Icon name="link" /></i></b>
                <b style={v({ "--a": "180deg" })}><i><Icon name="repeat" /></i></b>
                <b style={v({ "--a": "300deg" })}><i><Icon name="send" /></i></b>
              </span>
            </div>
            <div className="dash-wrap" role="img" aria-label="Illustration of a payments dashboard showing sample payments, payouts and a recent-transactions list.">
              <div className="float-card float-card--a" aria-hidden="true">
                <span className="float-card__icon"><Icon name="link" /></span>
                <span><b>Payment link paid</b>₹4,500.00 · shared via SMS</span>
              </div>

              <div className="dash" aria-hidden="true">
                <div className="dash__bar"><span></span><span></span><span></span><em>Merchant dashboard · sample data</em></div>
                <div className="dash__side">
                  <i className="is-on"><Icon name="grid" /></i>
                  <i><Icon name="card" /></i>
                  <i><Icon name="bank" /></i>
                  <i><Icon name="send" /></i>
                  <i><Icon name="link" /></i>
                  <i><Icon name="settings" /></i>
                </div>
                <div className="dash__main">
                  <div className="dash__head">
                    <span className="dash__title">Overview</span>
                    <span className="dash__chip"><Icon name="clock" className="icon--sm" /> Today</span>
                  </div>
                  <div className="dash__stats">
                    <div className="dash__stat dash__stat--accent"><small>Collected</small><strong data-count="248350" data-prefix="₹" suppressHydrationWarning>₹2,48,350</strong></div>
                    <div className="dash__stat"><small>Payments</small><strong data-count="1284" suppressHydrationWarning>1,284</strong></div>
                    <div className="dash__stat"><small>Payouts</small><strong data-count="312" suppressHydrationWarning>312</strong></div>
                  </div>
                  <div className="dash__chart">
                    <svg viewBox="0 0 400 120" preserveAspectRatio="none" focusable="false">
                      <defs>
                        <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0" stopColor="#2F5598" stopOpacity=".22" />
                          <stop offset="1" stopColor="#2F5598" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path className="chart-area" d="M0,95 C40,90 60,70 100,72 S160,50 200,55 S260,30 300,35 S360,14 400,18 L400,120 L0,120 Z" />
                      <path className="chart-line chart-line--2" pathLength={600} vectorEffect="non-scaling-stroke" d="M0,106 C50,102 90,96 130,92 S210,82 250,80 S330,64 400,62" />
                      <path className="chart-line" pathLength={600} vectorEffect="non-scaling-stroke" d="M0,95 C40,90 60,70 100,72 S160,50 200,55 S260,30 300,35 S360,14 400,18" />
                    </svg>
                    <span className="dash__scan"></span>
                  </div>
                  <ul className="dash__list">
                    <li className="dash__row">
                      <span className="dash__avatar"><Icon name="card" /></span>
                      <span><b>Order #10482</b><small>UPI · 12:41</small></span>
                      <span className="dash__amt">₹1,250.00<span className="status status--ok"><Icon name="check" /> Success</span></span>
                    </li>
                    <li className="dash__row">
                      <span className="dash__avatar"><Icon name="bank" /></span>
                      <span><b>Virtual account · INV-2291</b><small>NEFT · 12:36</small></span>
                      <span className="dash__amt">₹38,000.00<span className="status status--ok"><Icon name="check" /> Received</span></span>
                    </li>
                    <li className="dash__row">
                      <span className="dash__avatar"><Icon name="send" /></span>
                      <span><b>Vendor payout</b><small>IMPS · 12:30</small></span>
                      <span className="dash__amt">₹18,000.00<span className="status status--wait"><Icon name="clock" /> Processing</span></span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="float-card float-card--b" aria-hidden="true">
                <span className="float-card__icon"><Icon name="check" /></span>
                <span><b>Payout sent</b>Vendor · ₹18,000.00</span>
              </div>
            </div>
            <p className="mock-caption">Illustrative interface with sample data — not a live account.</p>
          </div>
        </div>
      </section>

      {/* ============================================================ Trust strip */}
      <section className="trust-strip" aria-label="What Windype offers">
        <div className="container">
          <ul className="trust-strip__inner" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            <li className="trust-item" data-reveal="" style={v({ "--d": 0 })}>
              <Icon name="card" />
              <div><h3>Payments</h3><p>Cards, UPI, net banking, wallets, collections and payouts.</p></div>
            </li>
            <li className="trust-item" data-reveal="" style={v({ "--d": 1 })}>
              <Icon name="list-check" />
              <div><h3>Onboarding</h3><p>A clear, staged journey from application to activation.</p></div>
            </li>
            <li className="trust-item" data-reveal="" style={v({ "--d": 2 })}>
              <Icon name="code" />
              <div><h3>Integration</h3><p>Developer resources to connect Windype to your product.</p></div>
            </li>
            <li className="trust-item" data-reveal="" style={v({ "--d": 3 })}>
              <Icon name="headset" />
              <div><h3>Support</h3><p>Help for sales, onboarding and merchant queries.</p></div>
            </li>
            <li className="trust-item" data-reveal="" style={v({ "--d": 4 })}>
              <Icon name="shield" />
              <div><h3>Risk controls</h3><p>Due diligence, KYC/KYB and ongoing monitoring.</p></div>
            </li>
          </ul>
        </div>
      </section>

      {/* =================================================== Platform capabilities */}
      <section className="section caps" aria-labelledby="caps-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Platform</p>
            <h2 id="caps-title">One platform to accept, move and settle money</h2>
            <p className="lead">The building blocks Windype brings together for your business.</p>
          </div>
          <ul className="caps__grid">
            {Capabilities.map((cap, i) => (
              <li key={cap.title} className={`cap cap--${TONES[i % 3]}`} data-reveal="" data-spotlight="" style={v({ "--d": i % 4 })}>
                <span className="cap__icon"><Icon name={cap.icon} /></span>
                <h3 className="cap__title">
                  {cap.url != null ? <Link className="cap__link" href={cap.url}>{cap.title}</Link> : cap.title}
                </h3>
                <p className="cap__text">{cap.text}</p>
                {cap.url != null && <span className="cap__arrow" aria-hidden="true"><Icon name="arrow-right" className="icon--sm" /></span>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============================================================== Solutions */}
      <section className="section section--glow" id="solutions" aria-labelledby="solutions-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow">Solutions</p>
              <h2 id="solutions-title">Six ways to move money for your business</h2>
            </div>
            <Link className="btn btn-secondary" href="/solutions">
              Compare all solutions <Icon name="arrow-right" className="icon--sm icon--move" />
            </Link>
          </div>

          <div className="grid grid--3">
            {Products.map((p, i) => {
              const accent = i % 3 === 1 ? "teal" : i % 3 === 2 ? "violet" : "blue";
              return (
                <article key={p.slug} className={`card product-card solution-card solution-card--${accent}`} data-reveal="" data-spotlight="" style={v({ "--d": i % 3 })}>
                  <span className="solution-card__icon"><Icon name={p.icon} /></span>
                  <h3>{p.name}</h3>
                  <p>{p.cardText}</p>
                  <ul className="product-card__chips" aria-label="Includes">
                    {p.publishedCapabilities.slice(0, 4).map((cap) => <li key={cap}>{cap}</li>)}
                  </ul>
                  <div className="card__footer solution-card__footer">
                    <Link className="solution-card__cta stretched" href={`/solutions/${p.slug}`}>
                      Explore solution<span className="sr-only">{`: ${p.name}`}</span>
                    </Link>
                    <span className="solution-card__go" aria-hidden="true"><Icon name="arrow-right" className="icon--sm" /></span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ======================================================= Use-case carousel */}
      <section className="section section--soft" aria-labelledby="usecases-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Use cases</p>
            <h2 id="usecases-title">Built around how businesses get paid</h2>
            <p className="lead">Typical scenarios and the Windype solutions that fit them. Suitability for your business is confirmed during onboarding.</p>
          </div>

          <div className="carousel" data-carousel="">
            <div
              className="carousel__viewport"
              data-carousel-viewport=""
              tabIndex={0}
              role="region"
              aria-roledescription="carousel"
              aria-label="Use cases. Use the left and right arrow keys to move between slides."
            >
              {UseCaseSlides.map((slide, i) => {
                const lead = findProduct(slide.productSlugs[0])!;
                return (
                  <div
                    key={slide.title}
                    className="carousel__slide"
                    data-carousel-slide=""
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${i + 1} of ${UseCaseSlides.length}: ${slide.title}`}
                  >
                    {/* Notched card: an illustrated cover with a rounded notch bitten out of its
                        bottom-right corner, the "open" arrow nested in it. */}
                    <article className={`ucard ucard--${TONES[i % 3]}`}>
                      <div className="ucard__frame">
                        <div className="ucard__cover" aria-hidden="true">
                          <span className="ucard__mesh"></span>
                          <span className="ucard__rings"></span>
                          <span className="ucard__tile"><Icon name={slide.icon} /></span>
                          <span className={`ucard__screen ucard__screen--v${i % 3}`}>
                            <span className="ucard__screen-bar"><i></i><i></i><i></i></span>
                            <span className="ucard__screen-row"><b></b><em></em></span>
                            <span className="ucard__screen-row"><b></b><em></em></span>
                            <span className="ucard__screen-row ucard__screen-row--ok"><b></b><span className="ucard__ok"><Icon name="check" /></span></span>
                          </span>
                          <span className="ucard__sheen"></span>
                          <span className="ucard__badge">
                            {`${pad2(i + 1)} `}<span>{`/ ${pad2(UseCaseSlides.length)}`}</span>
                          </span>
                        </div>
                        <span className="ucard__notch" aria-hidden="true"></span>
                        <span className="ucard__fillet ucard__fillet--top" aria-hidden="true"></span>
                        <span className="ucard__fillet ucard__fillet--left" aria-hidden="true"></span>
                        <Link className="ucard__disc" href={`/solutions/${lead.slug}`} aria-label={`Explore ${lead.name} for ${slide.title}`}>
                          <Icon name="arrow-right" />
                        </Link>
                      </div>
                      <h3 className="ucard__title">{slide.title}</h3>
                      <p className="ucard__text">{slide.description}</p>
                      <div className="usecase__products ucard__tags">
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
                  </div>
                );
              })}
            </div>
            <div className="carousel__controls">
              <ol className="carousel__dots" data-carousel-dots="" aria-label="Choose slide"></ol>
              <div className="cluster">
                <span className="carousel__status" data-carousel-status="" aria-live="polite"></span>
                <div className="carousel__buttons">
                  <button className="carousel__btn" type="button" data-carousel-prev="" aria-label="Previous slide"><Icon name="chevron-left" /></button>
                  <button className="carousel__btn" type="button" data-carousel-next="" aria-label="Next slide"><Icon name="chevron-right" /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================================================== Onboarding journey */}
      <section className="section" id="onboarding" aria-labelledby="onboarding-title">
        <div className="container">
          <div className="section-head section-head--row">
            <div>
              <p className="eyebrow">Merchant onboarding</p>
              <h2 id="onboarding-title">From registration to go&#8209;live, in six clear stages</h2>
              <p className="lead">Every merchant goes through the same structured journey, so you know what comes next.</p>
            </div>
            <Link className="btn btn-secondary" href="/merchant-onboarding">
              See the full journey <Icon name="arrow-right" className="icon--sm icon--move" />
            </Link>
          </div>

          <OnboardingJourney />
        </div>
      </section>

      {/* ======================================================= Before you apply */}
      <section className="section section--tint" aria-labelledby="prepare-title">
        <div className="container split split--top">
          <div data-reveal="">
            <p className="eyebrow">Before you apply</p>
            <h2 id="prepare-title">Have these ready and your application moves faster</h2>
            <div className="cluster" style={{ marginTop: "var(--s-5)" }}>
              <Link className="btn btn-primary" href="/before-you-apply">
                Open the full checklist <Icon name="arrow-right" className="icon--sm icon--move" />
              </Link>
            </div>
          </div>
          <div className="card" data-reveal="" style={v({ "--d": 1 })}>
            <div className="grid grid--2" style={{ gap: "var(--s-5)" }}>
              <ul className="checklist">
                <li><span className="tick"><Icon name="check" /></span>Business description</li>
                <li><span className="tick"><Icon name="check" /></span>Products or services you sell</li>
                <li><span className="tick"><Icon name="check" /></span>Business contact details</li>
                <li><span className="tick"><Icon name="check" /></span>Website or app information</li>
              </ul>
              <ul className="checklist">
                <li><span className="tick"><Icon name="check" /></span>Terms &amp; Conditions</li>
                <li><span className="tick"><Icon name="check" /></span>Privacy Policy</li>
                <li><span className="tick"><Icon name="check" /></span>Refund / Cancellation Policy, where applicable</li>
                <li><span className="tick"><Icon name="check" /></span>Business and KYC/KYB documents</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================ Trust, risk & security */}
      <section className="section" id="trust" aria-labelledby="trust-title">
        <div className="container">
          <div className="section-head section-head--center">
            <p className="eyebrow">Trust, risk &amp; security</p>
            <h2 id="trust-title">Safeguards that protect merchants and their customers</h2>
          </div>
          {/* Security core: an animated shield in the centre with the safeguards arranged around it. */}
          <div className="safe">
            <div className="safe__core" aria-hidden="true" data-reveal="">
              <span className="safe__halo"></span>
              <span className="safe__pulse"></span>
              <span className="safe__pulse safe__pulse--2"></span>
              <span className="safe__ring safe__ring--outer"></span>
              <span className="safe__ring safe__ring--inner"></span>
              <span className="safe__radar"></span>
              <svg className="safe__shield" viewBox="0 0 120 140" focusable="false">
                <defs>
                  <linearGradient id="safe-grad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="var(--c-sky)" />
                    <stop offset=".55" stopColor="var(--c-teal)" />
                    <stop offset="1" stopColor="var(--c-violet)" />
                  </linearGradient>
                  <linearGradient id="safe-fill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#2F5598" stopOpacity=".55" />
                    <stop offset="1" stopColor="#0B1530" stopOpacity=".9" />
                  </linearGradient>
                </defs>
                <path className="safe__shield-body" d="M60 6 L108 24 V66 C108 98 87 121 60 134 C33 121 12 98 12 66 V24 Z" />
                <path className="safe__shield-edge" pathLength={1} d="M60 6 L108 24 V66 C108 98 87 121 60 134 C33 121 12 98 12 66 V24 Z" />
                <path className="safe__shield-inner" d="M60 20 L96 34 V66 C96 90 81 108 60 118 C39 108 24 90 24 66 V34 Z" />
                <path className="safe__check" pathLength={1} d="M40 70 L54 84 L82 54" />
              </svg>
              <span className="safe__blip" style={v({ "--x": "22%", "--y": "30%" })}></span>
              <span className="safe__blip" style={v({ "--x": "76%", "--y": "24%", "--bd": "1.3s" })}></span>
              <span className="safe__blip" style={v({ "--x": "70%", "--y": "78%", "--bd": "2.4s" })}></span>
              <span className="safe__blip" style={v({ "--x": "18%", "--y": "72%", "--bd": "3.1s" })}></span>
            </div>

            {TrustPillars.map((pillar, i) => {
              const side = i < half ? "left" : "right";
              return (
                <article
                  key={pillar.id}
                  className={`scard scard--${TONES[i % 3]} scard--${side}`}
                  data-reveal=""
                  data-spotlight=""
                  style={v({ "--d": i % 3, "--row": (i % half) + 1 })}
                >
                  <span className="scard__link" aria-hidden="true"><i></i></span>
                  <div className="scard__head">
                    <span className="scard__icon"><Icon name={pillar.icon} /></span>
                    <span className="scard__num" aria-hidden="true">{pad2(i + 1)}</span>
                  </div>
                  <h3 className="scard__title">{pillar.title}</h3>
                  <p className="scard__text">{pillar.summary}</p>
                </article>
              );
            })}
          </div>
          <p className="text-center" style={{ marginTop: "var(--s-6)" }}>
            <Link className="link-arrow" href="/trust-and-security">
              How we approach trust, risk and security <Icon name="arrow-right" className="icon--sm" />
            </Link>
          </p>
        </div>
      </section>

      {/* =================================================== Business eligibility */}
      <section className="section" aria-labelledby="eligibility-title">
        <div className="container">
          <div className="card" style={{ padding: "clamp(1.5rem,1rem + 2vw,2.75rem)" }} data-reveal="">
            <div className="split" style={{ gap: "var(--s-6)" }}>
              <div>
                <span className="icon-tile icon-tile--violet"><Icon name="ban" /></span>{" "}
                <p className="eyebrow">Business eligibility</p>
                <h2 id="eligibility-title" style={{ fontSize: "clamp(1.5rem,1.2rem + 1.2vw,2.125rem)" }}>
                  Check whether your business type can be supported
                </h2>
                <p className="muted">
                  Some business types cannot be supported, and others need extra review. The approved list of prohibited and restricted categories will be published on our eligibility page.
                </p>
                <Link className="btn btn-secondary" href="/prohibited-businesses">
                  View business eligibility <Icon name="arrow-right" className="icon--sm icon--move" />
                </Link>
              </div>
              <div className="placeholder-panel">
                <Icon name="file" />
                <h3>Prohibited &amp; restricted categories</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ======================================================================= FAQ */}
      <section className="section section--soft" id="faq" aria-labelledby="faq-title">
        <div className="container">
          <div className="split split--top">
            <div className="section-head" style={{ marginBottom: 0 }}>
              <p className="eyebrow">FAQ</p>
              <h2 id="faq-title">Questions merchants often ask</h2>
              <Link className="link-arrow" href="/contact">
                Ask us something else <Icon name="arrow-right" className="icon--sm" />
              </Link>
            </div>
            <Faq id="home-faq" items={HomeFaqs} />
          </div>
        </div>
      </section>

      <CtaPanel />
    </>
  );
}
