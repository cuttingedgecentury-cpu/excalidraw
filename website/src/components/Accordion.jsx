import { useState } from "react";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="accordion">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;
        return (
          <div
            key={item.q}
            className={`accordion__item ${isOpen ? "is-open" : ""}`}
          >
            <button
              type="button"
              id={buttonId}
              className="accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
            >
              <span className="accordion__q">{item.q}</span>
              <span className="accordion__sign" aria-hidden="true" />
            </button>
            <div
              className="accordion__panel"
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
            >
              <div className="accordion__panel-inner">
                <p className="accordion__a">{item.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
