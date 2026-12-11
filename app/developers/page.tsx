import type { CSSProperties } from "react";
import { CtaPanel } from "@/components/CtaPanel";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Developers & Integrations";
const DESCRIPTION =
  "Developer resources for integrating Windype: getting started, API reference, guides, test environment, plugins, webhooks and integration security.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/developers" });

const AREAS = [
  { icon: "sparkle", title: "Getting started", desc: "Account set-up, credentials and your first integration steps." },
  { icon: "code", title: "API reference", desc: "Endpoints, request and response formats, and authentication." },
  { icon: "book", title: "Integration guides", desc: "Step-by-step guides for common integration scenarios." },
  { icon: "flask", title: "Sandbox / test environment", desc: "Testing your integration without moving real money." },
  { icon: "plug", title: "SDKs & plugins", desc: "Libraries and e-commerce platform plugins." },
  { icon: "bell", title: "Webhooks", desc: "Receiving payment status updates in your system." },
  { icon: "help", title: "Error handling & FAQs", desc: "Error codes, retries and common questions." },
  { icon: "lock", title: "Security guidelines", desc: "Protecting credentials and verifying notifications." },
];

// Pseudo-code shown verbatim in the code window (whitespace matters inside <pre>).
const CODE_HTML = `<span class="tok-c">// Illustrative pseudo-code — not Windype's actual API.</span>
<span class="tok-c">// See the developer portal for real endpoints.</span>

<span class="tok-n">order</span> = <span class="tok-f">createOrder</span>(amount, currency, <span class="tok-s">"INV-2291"</span>)
<span class="tok-f">redirectToCheckout</span>(<span class="tok-n">order</span>)

<span class="tok-k">on</span> <span class="tok-f">paymentUpdate</span>(event):
    <span class="tok-k">if</span> <span class="tok-f">isAuthentic</span>(event):
        <span class="tok-f">updateOrder</span>(event.reference, event.status)
    <span class="tok-k">else</span>:
        <span class="tok-f">reject</span>(event)`;

const d = (n: number) => ({ "--d": n }) as CSSProperties;

export default function DevelopersPage() {
  const portal = siteConfig.developerPortalUrl;
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/developers", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Developers & integrations"
        lead="Resources to connect Windype to your website, app or back office: from getting started to handling payment updates securely."
        eyebrow="Developers"
        breadcrumbs={[{ label: "Developers" }]}
        icon="terminal"
        primary={{ label: "Developer portal", url: portal, external: true }}
        secondary={{ label: "Ask about integration", url: "/contact?topic=Integration" }}
      />

      <section className="section" id="resources" aria-labelledby="resources-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Documentation areas</p>
            <h2 id="resources-title">What developer documentation covers</h2>
            <p className="lead">These areas are being confirmed against Windype&apos;s actual documentation. Each one is marked until it is.</p>
          </div>

          <div className="notice notice--draft" style={{ marginBottom: "var(--s-6)" }}>
            <Icon name="alert" />
            <div>
              <strong>Documentation status.</strong>{" The developer portal at "}
              <a href={portal} rel="noopener">
                dev.bnypay.in<span className="sr-only"> (external site)</span>
              </a>
              {" is linked from the current Windype website, but its contents could not be verified during this build. The current website also mentions WordPress and Shopify plugins — pending confirmation."}
            </div>
          </div>

          <div className="grid grid--4">
            {AREAS.map((a, i) => (
              <article key={a.title} className="card card--hover" data-reveal="" style={d(i % 4)}>
                <span className={`icon-tile${i % 2 === 1 ? " icon-tile--teal" : ""}`}><Icon name={a.icon} /></span>
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
                <div className="card__footer">
                  <span className="badge badge--warning"><Icon name="clock" className="icon--sm" /> Pending confirmation</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft" aria-labelledby="flow-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">How it typically works</p>
            <h2 id="flow-title">A generic online payment integration flow</h2>
            <p className="lead">This is a common pattern across payment providers, shown for orientation. It is not Windype-specific documentation.</p>
          </div>
          <ol className="flow">
            <li data-reveal="" style={d(0)}><h3>Create a payment</h3><p>Your server creates a payment or order for the amount the customer owes.</p></li>
            <li data-reveal="" style={d(1)}><h3>Customer pays</h3><p>The customer completes payment using a method they choose.</p></li>
            <li data-reveal="" style={d(2)}><h3>Receive the update</h3><p>Your system is told the result and checks the notification is authentic.</p></li>
            <li data-reveal="" style={d(3)}><h3>Fulfil and reconcile</h3><p>You confirm the status server-side, fulfil the order and reconcile.</p></li>
          </ol>
        </div>
      </section>

      <section className="section section--dark on-dark" aria-labelledby="code-title">
        <div className="container split">
          <div data-reveal="">
            <p className="eyebrow">Illustration</p>
            <h2 id="code-title">What an integration looks like in code</h2>
            <p className="lead">
              The example on this page is pseudo-code that shows the shape of a typical integration. It does not use Windype&apos;s real API names, endpoints or credentials.
            </p>
            <a className="btn btn-outline-light" href={portal} rel="noopener">
              Visit the developer portal <Icon name="external" className="icon--sm" />
              <span className="sr-only"> (external site)</span>
            </a>
          </div>
          <div data-reveal="" style={d(1)}>
            <div className="code-window">
              <div className="code-window__bar" aria-hidden="true"><span></span><span></span><span></span><em>pseudo-code.txt</em></div>
              <pre tabIndex={0} aria-label="Illustrative pseudo-code of a typical payment integration flow">
                <code dangerouslySetInnerHTML={{ __html: CODE_HTML }} />
              </pre>
              <div className="code-window__status"><span className="dot" aria-hidden="true"></span> Pseudo-code · generic pattern</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="security" aria-labelledby="security-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Integration security</p>
            <h2 id="security-title">Keep your integration secure</h2>
            <div className="notice notice--info">
              <Icon name="info" />
              <span>
                <strong>General good practice — not Windype-specific documentation.</strong> Follow Windype&apos;s security guidelines once published.
              </span>
            </div>
          </div>
          <div className="grid grid--3">
            <article className="card" data-reveal="" style={d(0)}><span className="icon-tile"><Icon name="lock" /></span><h3>Keep API keys server-side</h3><p>Never put secret keys in browser or mobile app code, and never commit them to code repositories.</p></article>
            <article className="card" data-reveal="" style={d(1)}><span className="icon-tile"><Icon name="globe" /></span><h3>Use HTTPS everywhere</h3><p>Serve checkout pages and receive notifications only over HTTPS.</p></article>
            <article className="card" data-reveal="" style={d(2)}><span className="icon-tile"><Icon name="shield" /></span><h3>Verify notifications</h3><p>Check that a payment notification is authentic before acting on it.</p></article>
            <article className="card" data-reveal="" style={d(0)}><span className="icon-tile"><Icon name="refresh" /></span><h3>Reconcile server-side</h3><p>Confirm payment status with a server-side check before fulfilling orders.</p></article>
            <article className="card" data-reveal="" style={d(1)}><span className="icon-tile"><Icon name="user-check" /></span><h3>Restrict and rotate credentials</h3><p>Limit who can access credentials, and rotate them regularly or after any suspected exposure.</p></article>
            <article className="card" data-reveal="" style={d(2)}><span className="icon-tile"><Icon name="file" /></span><h3>Log safely</h3><p>Keep useful logs, but never store full card numbers or other sensitive payment data.</p></article>
          </div>
        </div>
      </section>

      <CtaPanel
        cta={{
          title: "Planning an integration?",
          text: "Tell us what you are building and which Windype solutions you need. Our team can help you choose an integration approach.",
          primary: { label: "Ask about integration", url: "/contact?topic=Integration" },
          secondary: { label: "Become a Merchant", url: "/contact?topic=BecomeMerchant" },
        }}
      />
    </>
  );
}
