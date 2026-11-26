import type { FaqItem } from "@/lib/content";

/**
 * Accessible accordion. Answers are rendered visible; the site script collapses all but the open one.
 * Each question is a heading containing a button, per the WAI-ARIA accordion pattern.
 */
export function Faq({ id, items, openIndex = 0 }: { id: string; items: FaqItem[]; openIndex?: number | null }) {
  return (
    <div className="faq" data-accordion="">
      {items.map((item, i) => {
        const open = openIndex === i;
        const btnId = `${id}-q${i}`;
        const panelId = `${id}-a${i}`;
        return (
          <div className="faq__item" key={i}>
            <h3 className="faq__q">
              <button
                className="faq__btn"
                type="button"
                id={btnId}
                aria-expanded={open ? "true" : "false"}
                aria-controls={panelId}
                data-accordion-trigger=""
              >
                <span>
                  {item.question}
                  {item.isDraft && (
                    <>
                      {" "}
                      <span className="draft-flag">Draft</span>
                    </>
                  )}
                </span>
                <span className="faq__sign" aria-hidden="true"></span>
              </button>
            </h3>
            <div className="faq__a" id={panelId} role="region" aria-labelledby={btnId}>
              <p dangerouslySetInnerHTML={{ __html: item.answerHtml }} />
              {item.isDraft && <p className="xsmall">Draft answer — pending company confirmation.</p>}
            </div>
          </div>
        );
      })}
    </div>
  );
}
