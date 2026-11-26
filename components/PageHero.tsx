import type { BreadcrumbItem } from "@/lib/content";
import { Breadcrumbs } from "./Breadcrumbs";
import { Icon } from "./Icon";
import { SmartLink } from "./SmartLink";

export interface LinkAction {
  label: string;
  url: string;
  external?: boolean;
}

interface PageHeroProps {
  title: string;
  lead?: string | null;
  eyebrow?: string;
  breadcrumbs?: BreadcrumbItem[];
  icon?: string;
  primary?: LinkAction;
  secondary?: LinkAction;
}

/**
 * Inner-page header: an always-dark, animated cousin of the home hero. The backdrop layers reuse
 * the home hero classes (aurora, network canvas, grid floor, spotlight), driven by initHero through data-hero.
 */
export function PageHero({ title, lead, eyebrow, breadcrumbs, icon, primary, secondary }: PageHeroProps) {
  return (
    <section className="page-hero on-dark" aria-labelledby="page-title" data-hero="">
      <div className="hero__fx" aria-hidden="true">
        <span className="hero__aurora hero__aurora--a"></span>
        <span className="hero__aurora hero__aurora--b"></span>
        <span className="hero__aurora hero__aurora--c"></span>
        <canvas className="hero__net" data-hero-net=""></canvas>
        <span className="hero__floor"></span>
        <span className="hero__spot"></span>
        <span className="hero__noise"></span>
      </div>

      {icon && (
        <div className="page-hero__art" aria-hidden="true">
          <span className="page-hero__halo"></span>
          <span className="page-hero__ring page-hero__ring--1"><i></i></span>
          <span className="page-hero__ring page-hero__ring--2"><i></i><i></i></span>
          <span className="page-hero__ring page-hero__ring--3"></span>
          <span className="page-hero__orb"><Icon name={icon} /></span>
        </div>
      )}

      <div className="container page-hero__inner">
        {breadcrumbs && breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        {icon && <span className="page-hero__icon" aria-hidden="true"><Icon name={icon} /></span>}
        {/* The original markup has whitespace here; it matters where the icon and eyebrow sit on one line. */}
        {icon && eyebrow && " "}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 id="page-title">{title}</h1>
        {lead && <p className="lead">{lead}</p>}
        {(primary || secondary) && (
          <div className="cluster page-hero__actions">
            {primary && (
              <SmartLink className="btn btn-primary btn-lg" href={primary.url} rel={primary.external ? "noopener" : undefined} data-magnetic="">
                {`${primary.label} `}<Icon name={primary.external ? "external" : "arrow-right"} className="icon--sm icon--move" />
              </SmartLink>
            )}
            {secondary && (
              <SmartLink className="btn btn-secondary btn-lg" href={secondary.url} rel={secondary.external ? "noopener" : undefined} data-magnetic="">
                {secondary.label}
              </SmartLink>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
