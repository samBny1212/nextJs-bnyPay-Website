import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { BrandName, LegalEntity } from "@/lib/content";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

const TITLE = "Regulatory disclosures";
const DESCRIPTION = "Company registration and regulatory information for Windype, a brand of BNY Finserv Pvt Ltd.";

export const metadata = pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/regulatory-disclosures" });

export default function RegulatoryDisclosuresPage() {
  return (
    <>
      <JsonLd data={webPageJsonLd({ path: "/regulatory-disclosures", name: `${TITLE} | Windype`, description: DESCRIPTION })} />
      <PageHero
        title="Regulatory disclosures"
        lead="Company registration and regulatory information for Windype."
        eyebrow="Company"
        breadcrumbs={[{ label: "Compliance & policies", url: "/policies" }, { label: "Regulatory disclosures" }]}
        icon="flag"
      />

      <section className="section">
        <div className="container container--narrow">
          <div className="card" data-reveal="">
            <dl className="kv">
              <div><dt>Legal entity</dt><dd>{LegalEntity}<br /><span className="xsmall muted"></span></dd></div>
              <div><dt>Brand</dt><dd>{BrandName}</dd></div>
              <div>
                <dt>Registered office</dt>
                <dd><address>6th Floor, Office No 5A,M3M Urbana Business park, Golf CourseExtension Road, sector 67 ,Gurugram Haryana 122102</address></dd>
              </div>
              <div><dt>Corporate Identification Number (CIN)</dt><dd>U66190DL2023PTC419004</dd></div>
              <div><dt>GSTIN</dt><dd>----</dd></div>
              <div><dt>Regulatory status / authorisations</dt><dd>----</dd></div>
              <div><dt>Partner bank(s)</dt><dd>---</dd></div>
              <div><dt>Security certifications</dt><dd>------<br /><span className="xsmall muted">----.</span></dd></div>
              <div>
                <dt>Grievance &amp; nodal contacts</dt>
                <dd>
                  Grievance Redressal Officer: Ratika Dalal (<a href="tel:+919217345373">9217345373</a>, <a href="mailto:ratika.dalal@bnypay.in">ratika.dalal@bnypay.in</a>)
                  <br />
                  Principal Nodal Officer: Ankit Parnami (<a href="tel:+919582352031">9582352031</a>, <a href="mailto:ankit.parnami@bnypay.in">ankit.parnami@bnypay.in</a>)
                  <br />
                  <Link href="/grievance-redressal">Grievance redressal &amp; escalation</Link>
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </>
  );
}
