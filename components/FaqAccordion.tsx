"use client";

import { useId, useState } from "react";
import { IconPlus } from "./Icons";

type Item = { question: string; answer: string };

/** One item open at a time, like the design's accordion. */
export function FaqAccordion({ items }: { items: Item[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="border-y border-line-strong">
      {items.map((item, i) => {
        const open = openIndex === i;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div key={i} className="border-line-strong not-first:border-t">
            <h3>
              <button
                type="button"
                className={`flex w-full cursor-pointer items-center justify-between gap-6 px-2 py-6 text-left text-[1.02rem] font-semibold transition-colors duration-200 hover:text-heading max-[480px]:px-0 ${open ? "text-heading" : "text-fg"}`}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : i)}
              >
                <span>{item.question}</span>
                <span
                  className={`flex size-7 min-w-7 items-center justify-center rounded-md border transition duration-300 ${
                    open ? "rotate-45 border-transparent bg-gradient-dark text-white" : "border-line-strong text-secondary"
                  }`}
                  aria-hidden
                >
                  <IconPlus size={14} />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`} aria-hidden={!open}>
              <div className="overflow-hidden">
                <p className="max-w-[640px] px-2 pb-6 text-[0.95rem] leading-[1.7] whitespace-pre-line text-muted max-[480px]:px-0">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
