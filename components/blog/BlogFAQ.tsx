"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

export interface BlogFAQItem {
  question: string;
  answer: React.ReactNode;
}

/** Same look and behaviour as the home page FAQs (first item open). */
export default function BlogFAQ({ items }: { items: BlogFAQItem[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="not-prose">
      {items.map((item, index) => {
        const open = active === index;
        const isLast = index === items.length - 1;

        return (
          <div key={index} className={isLast ? "" : "border-b border-white/10"}>
            <button
              type="button"
              onClick={() => setActive(open ? -1 : index)}
              aria-expanded={open}
              className="w-full flex items-center justify-between gap-3 sm:gap-5 py-4 sm:py-6 text-left"
            >
              <h3 className="text-white text-sm sm:text-base md:text-xl font-medium pr-2 sm:pr-5 leading-snug">
                {index + 1}. {item.question}
              </h3>
              <span className="text-white shrink-0">
                {open ? <ChevronUp size={18} className="sm:w-[22px] sm:h-[22px]" /> : <ChevronDown size={18} className="sm:w-[22px] sm:h-[22px]" />}
              </span>
            </button>

            <div className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] pb-4 sm:pb-6" : "grid-rows-[0fr]"}`}>
              <div className="overflow-hidden">
                <div className="text-gray-300 text-[13px] sm:text-sm md:text-lg leading-6 sm:leading-8 max-w-4xl space-y-3">
                  {item.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
