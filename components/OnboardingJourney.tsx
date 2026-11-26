import type { CSSProperties } from "react";
import { OnboardingStages, pad2 } from "@/lib/content";
import { Icon } from "./Icon";

const THEMES = ["brand", "teal", "violet"];

/**
 * Pinboard onboarding journey: the onboarding stages as pinned cards in a vertical zigzag, joined by a dashed
 * S-curve trail that the site script (initJourney) draws from the cards' real positions.
 * Used on the home page and the Merchant onboarding page.
 */
export function OnboardingJourney() {
  return (
    <div className="journey" data-journey="">
      <div className="journey__paper" aria-hidden="true"></div>
      <svg className="journey__trail" aria-hidden="true" focusable="false" data-journey-trail="">
        <defs>
          <linearGradient id="journey-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="var(--c-brand)" />
            <stop offset=".5" stopColor="var(--c-teal)" />
            <stop offset="1" stopColor="var(--c-violet)" />
          </linearGradient>
        </defs>
        <path className="journey__trail-glow" d="" />
        <path className="journey__trail-line" id="journey-path" d="" />
        <circle className="journey__traveller" r="5" cx="0" cy="0"></circle>
      </svg>

      <ol className="journey__board">
        {OnboardingStages.map((stage) => {
          const theme = THEMES[(stage.number - 1) % THEMES.length];
          const last = stage.number === OnboardingStages.length;
          return (
            <li
              key={stage.number}
              className={`journey__item journey__item--${theme}${last ? " journey__item--last" : ""}`}
              style={{ "--i": stage.number - 1 } as CSSProperties}
            >
              <article className="jcard">
                <span className="jcard__pin" aria-hidden="true" data-journey-pin="">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 3a1 1 0 0 1 .117 1.993l-.117 .007v4.764l1.894 3.789a1 1 0 0 1 .1 .331l.006 .116v2a1 1 0 0 1 -.883 .993l-.117 .007h-4v4a1 1 0 0 1 -1.993 .117l-.007 -.117v-4h-4a1 1 0 0 1 -.993 -.883l-.007 -.117v-2a1 1 0 0 1 .06 -.34l.046 -.107l1.894 -3.791v-4.762a1 1 0 0 1 -.117 -1.993l.117 -.007h8z" />
                  </svg>
                </span>
                <div className="jcard__note">
                  <div className="jcard__top">
                    <span className="jcard__num" aria-hidden="true">{pad2(stage.number)}</span>
                    <span className="jcard__icon" aria-hidden="true"><Icon name={stage.icon} /></span>
                  </div>
                  <span className="jcard__step">{`Stage ${stage.number}`}</span>
                  <h3 className="jcard__title">{stage.title}</h3>
                  <p className="jcard__text">{stage.summary}</p>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
