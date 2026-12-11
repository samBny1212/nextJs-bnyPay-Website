import type { CSSProperties } from "react";
import Link from "next/link";
import {
  CorporateOffice,
  Cin,
  CustomerCareNumber,
  GrievanceOfficer,
  LegalEntity,
  NodalOfficer,
  Policies,
  Products,
  SupportEmail,
  WorkingHours,
  policyUrl,
} from "@/lib/content";
import { Icon } from "./Icon";
import { Logo } from "./Logo";

const WORDMARK = "Windype";

/**
 * Beam wordmark footer: always-dark navy section crossed by a slow diagonal shaft of brand light,
 * closing on a giant, bottom-cropped "Windype" wordmark the light runs through. The beam, pointer
 * glow, reveal and letter fitting are progressive enhancements in the site script (initBeamFooter);
 * without JavaScript this is a plain, fully usable footer.
 */
export function Footer({ dashboardUrl }: { dashboardUrl: string }) {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer bwf" data-beam-footer="">
      <div className="bwf-rule" aria-hidden="true"></div>
      <div className="bwf-sky" aria-hidden="true">
        <div className="bwf-wash"></div>
        <div className="bwf-bands"></div>
        <div className="bwf-orb bwf-orb--a"></div>
        <div className="bwf-orb bwf-orb--b"></div>
        <div className="bwf-beam"></div>
        <div className="bwf-glow"></div>
        <div className="bwf-grain"></div>
      </div>

      <div className="container bwf-inner">
        <div className="bwf-top">
          <div className="footer-brand bwf-brand">
            <Link className="bwf-logo bwf-fade" href="/" aria-label="Windype home">
              <Logo width={162} height={32} />
            </Link>
            <p className="bwf-tagline bwf-fade">Payment acceptance, collections, payouts, payment links and UPI mandates for businesses.</p>
            <div className="bwf-cta bwf-fade">
              <Link className="btn btn-accent btn-sm bwf-cta__btn" href="/contact?topic=BecomeMerchant">
                Become a Merchant <Icon name="arrow-right" className="icon--sm icon--move" />
              </Link>
            </div>
            <ul className="bwf-chips bwf-fade" aria-label="What Windype offers">
              <li><span className="bwf-chip-dot" aria-hidden="true"></span>Collections</li>
              <li><span className="bwf-chip-dot" aria-hidden="true"></span>Payouts</li>
              <li><span className="bwf-chip-dot" aria-hidden="true"></span>UPI mandates</li>
            </ul>
          </div>

          <div className="footer-cols bwf-cols">
            <nav className="footer-col bwf-col" aria-labelledby="ft-solutions">
              <h2 className="bwf-label" id="ft-solutions">Solutions</h2>
              <ul>
                {Products.map((product) => (
                  <li className="bwf-fade" key={product.slug}>
                    <Link className="bwf-link" href={`/solutions/${product.slug}`}><span className="bwf-link-t">{product.name}</span></Link>
                  </li>
                ))}
                <li className="bwf-fade"><Link className="bwf-link" href="/solutions"><span className="bwf-link-t">All solutions</span></Link></li>
              </ul>
            </nav>
            <nav className="footer-col bwf-col" aria-labelledby="ft-merchants">
              <h2 className="bwf-label" id="ft-merchants">Merchants</h2>
              <ul>
                <li className="bwf-fade"><Link className="bwf-link" href="/merchant-onboarding"><span className="bwf-link-t">Merchant onboarding</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/before-you-apply"><span className="bwf-link-t">Before you apply</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/prohibited-businesses"><span className="bwf-link-t">Business eligibility</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/trust-and-security"><span className="bwf-link-t">Trust, risk &amp; security</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/security"><span className="bwf-link-t">Security</span></Link></li>
                <li className="bwf-fade">
                  <a className="bwf-link bwf-link--ext" href={dashboardUrl} rel="noopener">
                    <span className="bwf-link-t">Merchant login <Icon name="external" /></span>
                    <span className="sr-only"> (external site)</span>
                  </a>
                </li>
              </ul>
            </nav>
            <nav className="footer-col bwf-col" aria-labelledby="ft-company">
              <h2 className="bwf-label" id="ft-company">Company &amp; support</h2>
              <ul>
                <li className="bwf-fade"><Link className="bwf-link" href="/about"><span className="bwf-link-t">About Windype</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/pricing"><span className="bwf-link-t">Pricing</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/contact"><span className="bwf-link-t">Contact sales</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/contact?topic=Support"><span className="bwf-link-t">Merchant support</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/grievance-redressal"><span className="bwf-link-t">Grievance redressal</span></Link></li>
                <li className="bwf-fade"><Link className="bwf-link" href="/regulatory-disclosures"><span className="bwf-link-t">Regulatory disclosures</span></Link></li>
              </ul>
            </nav>
            <nav className="footer-col footer-col--compliance bwf-col" aria-labelledby="ft-compliance">
              <h2 className="bwf-label" id="ft-compliance">Compliance &amp; policies</h2>
              <ul>
                <li className="bwf-fade"><Link className="bwf-link" href="/compliance-governance"><span className="bwf-link-t">Compliance &amp; governance</span></Link></li>
                {Policies.filter((p) => p.slug !== "regulatory-disclosures").map((policy) => (
                  <li className="bwf-fade" key={policy.slug}>
                    <Link className="bwf-link" href={policyUrl(policy)}><span className="bwf-link-t">{policy.title}</span></Link>
                  </li>
                ))}
                <li className="bwf-fade"><Link className="bwf-link" href="/policies"><span className="bwf-link-t">All policies</span></Link></li>
              </ul>
            </nav>
          </div>
        </div>

        {/* Company, contact and grievance details expected on a payments website. Empty values in
            lib/content (corporate office, customer care number, working hours) are left out. */}
        <div className="bwf-info bwf-fade">
          <div className="bwf-info__item">
            <span className="bwf-info__icon"><Icon name="building" className="icon--sm" /></span>
            <div>
              <span className="bwf-info__label">Company</span>
              <p><strong>{LegalEntity}</strong><br />CIN: <span className="bwf-nowrap">{Cin}</span></p>
            </div>
          </div>
          <div className="bwf-info__item">
            <span className="bwf-info__icon"><Icon name="map-pin" className="icon--sm" /></span>
            <div>
              <span className="bwf-info__label">Registered office</span>
              <address>6th Floor, Office No 5A, M3M Urbana Business Park, Golf Course Extension Road, Sector 67, Gurugram, Haryana 122102</address>
              {CorporateOffice && (
                <>
                  <span className="bwf-info__label bwf-info__label--sub">Corporate office</span>
                  <address>{CorporateOffice}</address>
                </>
              )}
            </div>
          </div>
          <div className="bwf-info__item">
            <span className="bwf-info__icon"><Icon name="headset" className="icon--sm" /></span>
            <div>
              <span className="bwf-info__label">Customer support</span>
              <p>
                <a href={`mailto:${SupportEmail}`}>{SupportEmail}</a>
                {CustomerCareNumber && (
                  <>
                    <br />
                    <a href={`tel:${CustomerCareNumber}`}>{CustomerCareNumber}</a>
                  </>
                )}
                {WorkingHours && (
                  <>
                    <br />
                    <span className="bwf-info__muted">{WorkingHours}</span>
                  </>
                )}
              </p>
            </div>
          </div>
          {[GrievanceOfficer, NodalOfficer].map((o) => (
            <div className="bwf-info__item" key={o.email}>
              <span className="bwf-info__icon"><Icon name="user-check" className="icon--sm" /></span>
              <div>
                <span className="bwf-info__label">{o.role}</span>
                <p>
                  <strong>{o.name}</strong>
                  <br />
                  <a href={`mailto:${o.email}`}>{o.email}</a> · <a href={`tel:+91${o.phone}`}>{o.phone}</a>
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="footer-bottom bwf-bottom bwf-fade">
          <div className="bwf-legal">
            <p>{`© ${year} ${LegalEntity}. Windype is a brand of ${LegalEntity}.`}</p>
          </div>
          <a className="bwf-top-btn" href="#main" data-back-to-top="">
            <span>Back to top</span>
            <span className="bwf-top-btn__icon" aria-hidden="true"><Icon name="arrow-right" className="icon--sm" /></span>
          </a>
        </div>
      </div>

      <div className="bwf-word" data-bwf-word="">
        <p className="sr-only">{WORDMARK}</p>
        <div className="bwf-word-box">
          <div className="bwf-word-in" aria-hidden="true" data-bwf-word-in="">
            {WORDMARK.split("").map((ch, i) => (
              <span className="bwf-lw" key={i} style={{ "--bwf-d": `${260 + i * 75}ms` } as CSSProperties}>
                <span className={`bwf-l${i >= 4 ? " bwf-l--pay" : ""}`}>{ch}</span>
              </span>
            ))}
          </div>
        </div>
        <div className="bwf-foot" aria-hidden="true"></div>
      </div>
    </footer>
  );
}
