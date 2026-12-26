"use client";

import { useState } from "react";
import type { Faq } from "@/content/types";

/**
 * Native disclosure behaviour with a controlled single-open group, so opening one
 * answers closes the last. Motion here responds to a click, which is the kind
 * worth having.
 */
export function FaqAccordion({ items }: { items: Faq[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="border-t border-rule">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <li key={item.question} className="border-b border-rule">
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start justify-between gap-6 py-5 text-left"
              >
                <span className="measure text-[1.0625rem] font-medium text-ink">
                  {item.question}
                </span>
                <span
                  aria-hidden
                  className={`mt-1 shrink-0 text-xl leading-none text-ink transition-transform duration-200 ${
                    isOpen ? "rotate-45" : ""
                  }`}
                >
                  +
                </span>
              </button>
            </h3>
            <div
              id={`faq-panel-${i}`}
              hidden={!isOpen}
              className="measure pb-6 text-[1.0625rem] leading-relaxed text-body"
            >
              {item.answer}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
