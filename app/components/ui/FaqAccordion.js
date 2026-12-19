'use client';

import { useState } from 'react';

export default function FaqAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `pm-faq-panel-${idx}`;
        return (
          <div key={item.q} className="pm-accordion__item">
            <button
              type="button"
              className="pm-accordion__trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? -1 : idx)}
            >
              <span>{item.q}</span>
              <span className="pm-accordion__icon" aria-hidden="true">
                {isOpen ? '−' : '+'}
              </span>
            </button>
            {isOpen && (
              <div id={panelId} role="region" className="pm-accordion__panel">
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
