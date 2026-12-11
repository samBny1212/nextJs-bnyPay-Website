import type { Metadata } from "next";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Policies, PolicyTexts, findPolicy, type PolicyDoc } from "@/lib/content";
import { getPolicyDocument } from "@/lib/policy-document";
import { pageMetadata, webPageJsonLd } from "@/lib/seo";

export const dynamicParams = false;

/** Policies with a dedicated page (/prohibited-businesses, /regulatory-disclosures) are 301-redirected in next.config.ts. */
export function generateStaticParams() {
  return Policies.filter((p) => !p.dedicatedPath).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const policy = findPolicy((await params).slug);
  if (!policy) return {};
  return pageMetadata({ title: policy.title, description: policy.summary, path: `/policies/${policy.slug}` });
}

const BREADCRUMBS = (p: PolicyDoc) => [{ label: "Compliance & policies", url: "/policies" }, { label: p.title }];

function BackLink() {
  return (
    <p className="policy-doc__back">
      <Link className="link-arrow" href="/policies">
        See all compliance &amp; policies <Icon name="arrow-right" className="icon--sm" />
      </Link>
    </p>
  );
}

export default async function PolicyPage({ params }: { params: Promise<{ slug: string }> }) {
  const policy = findPolicy((await params).slug);
  if (!policy) notFound();
  // Some policies have a dedicated page with more context.
  if (policy.dedicatedPath) permanentRedirect(policy.dedicatedPath);

  const jsonLd = (
    <JsonLd data={webPageJsonLd({ path: `/policies/${policy.slug}`, name: `${policy.title} | Windype`, description: policy.summary })} />
  );
  const paragraphs = PolicyTexts[policy.slug] ?? [];

  // Full Board-approved document, used when a policy has a content file and no short summary text.
  if (paragraphs.length === 0 && policy.contentFile) {
    const document = await getPolicyDocument(policy);
    return (
      <>
        {jsonLd}
        <PageHero title={policy.title} lead={policy.summary} eyebrow="Policy" breadcrumbs={BREADCRUMBS(policy)} icon={policy.icon} />
        <div className="section">
          {document === null ? (
            <div className="container container--narrow">
              <div className="notice" role="note">
                <Icon name="info" />
                <span>
                  This policy is temporarily unavailable. Please <Link href="/contact?topic=Support">contact us</Link> for a copy.
                </span>
              </div>
            </div>
          ) : (
            <div className="container with-toc">
              <aside>
                <nav className="toc toc--scroll" aria-label="On this page">
                  <p className="toc__title">On this page</p>
                  <ul>
                    <li><a href="#document-control">Document information</a></li>
                    {document.sections.map((part) => (
                      <li key={part.id}><a href={`#${part.id}`}>{part.title}</a></li>
                    ))}
                  </ul>
                </nav>
              </aside>

              <article className="policy-doc">
                <dl className="policy-meta"></dl>
                {document.sections.map((part) => (
                  <section
                    key={part.id}
                    className="policy-doc__section"
                    aria-labelledby={part.id}
                    dangerouslySetInnerHTML={{ __html: `<h2 id="${part.id}">${part.titleHtml}</h2>${part.bodyHtml}` }}
                  />
                ))}
                <BackLink />
              </article>
            </div>
          )}
        </div>
      </>
    );
  }

  return (
    <>
      {jsonLd}
      <PageHero title={policy.title} eyebrow="Policy" breadcrumbs={BREADCRUMBS(policy)} icon={policy.icon} />
      <section className="section">
        <div className="container container--narrow">
          <article className="policy-content card" data-reveal="">
            {paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
            <BackLink />
          </article>
        </div>
      </section>
    </>
  );
}
