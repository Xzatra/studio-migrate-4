import { useState } from "react";
import { Plus } from "lucide-react";

/*
 * Shared FAQ accordion — used by the homepage FAQ section and the service
 * detail pages so both always look and behave the same.
 */

export type FaqEntry = { question: string; answer: string };

function FaqItem({
  id,
  item,
  isOpen,
  onToggle,
}: {
  id: string;
  item: FaqEntry;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="faq-item">
      <div className="faq-inner">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`faq-panel-${id}`}
          id={`faq-trigger-${id}`}
          className="faq-question-btn"
        >
          <span className="faq-question">{item.question}</span>
        </button>
        <div
          id={`faq-panel-${id}`}
          role="region"
          aria-labelledby={`faq-trigger-${id}`}
          className="faq-panel"
          style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
        >
          <div className="faq-panel-overflow">
            <p className="faq-answer">{item.answer}</p>
          </div>
        </div>
      </div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={`faq-panel-${id}`}
        aria-label={`${isOpen ? "Collapse" : "Expand"} answer to: ${item.question}`}
        className="faq-toggle"
      >
        <Plus
          className="faq-toggle-icon"
          style={{ transform: isOpen ? "rotate(45deg)" : "rotate(0deg)" }}
        />
      </button>
    </div>
  );
}

export function FaqAccordion({
  items,
  idPrefix,
  defaultOpenIndex = 0,
  className = "",
}: {
  items: FaqEntry[];
  idPrefix: string;
  defaultOpenIndex?: number | null;
  className?: string;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(
    defaultOpenIndex !== null && items[defaultOpenIndex] ? defaultOpenIndex : null,
  );

  return (
    <div className={`faq-accordion ${className}`.trim()}>
      {items.map((item, i) => (
        <FaqItem
          key={item.question}
          id={`${idPrefix}-${i}`}
          item={item}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? null : i)}
        />
      ))}

      <style>{`
        .faq-accordion {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: 100%;
          min-width: 0;
        }
        .faq-item {
          display: flex;
          flex-direction: row;
          align-items: center;
          gap: 12px;
          padding: 8px;
          background: #f4f4f5;
          border-radius: 32px;
          box-sizing: border-box;
        }
        .faq-inner {
          flex: 1 1 auto;
          min-width: 0;
          background: #fafafa;
          border-radius: 24px;
          padding: 16px;
          box-sizing: border-box;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
        }
        .faq-question-btn {
          display: block;
          width: 100%;
          text-align: left;
          background: transparent;
          border: none;
          padding: 0;
          margin: 0;
          cursor: pointer;
          font: inherit;
          color: inherit;
          border-radius: 16px;
        }
        .faq-question-btn:focus-visible {
          outline: none;
          box-shadow: 0 0 0 2px #fff, 0 0 0 4px #27272a;
        }
        .faq-question {
          display: block;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 16px;
          line-height: 20px;
          font-weight: 500;
          letter-spacing: -0.32px;
          color: #09090b;
        }
        .faq-panel {
          display: grid;
          transition: grid-template-rows 250ms ease-out;
        }
        .faq-panel-overflow { overflow: hidden; }
        .faq-answer {
          margin: 2px 0 0 0;
          font-family: "Satoshi", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          font-size: 14px;
          line-height: 20px;
          font-weight: 400;
          letter-spacing: -0.28px;
          color: #52525b;
        }
        .faq-toggle {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          height: 40px;
          flex-shrink: 0;
          border-radius: 9999px;
          background: transparent;
          border: none;
          padding: 0;
          margin: 0;
          cursor: pointer;
          color: #09090b;
          transition: background-color 200ms ease;
        }
        .faq-toggle:hover { background-color: rgba(21, 21, 21, 0.05); }
        .faq-toggle:focus-visible {
          outline: none;
          box-shadow: 0 0 0 2px #fff, 0 0 0 4px #27272a;
        }
        .faq-toggle-icon {
          width: 18px;
          height: 18px;
          transition: transform 250ms ease-out;
        }
        @media (prefers-reduced-motion: reduce) {
          .faq-panel, .faq-toggle-icon { transition: none; }
        }
      `}</style>
    </div>
  );
}
