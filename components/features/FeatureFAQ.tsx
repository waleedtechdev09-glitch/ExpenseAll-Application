"use client";

import React, { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import type { FeatureFAQItem } from "@/config/features";
import { useContent } from "@/components/ContentProvider";

const FeatureFAQ = ({ items: itemsProp }: { items?: readonly FeatureFAQItem[] }) => {
  const { FEATURE_FAQS } = useContent("features");
  const items = itemsProp ?? FEATURE_FAQS;
  const [active, setActive] = useState<number>(0);

  return (
    <div className="w-full max-w-4xl mx-auto">
      {items.map((item, index) => {
        const open = active === index;
        const isLast = index === items.length - 1;

        return (
          <div key={item.question} className={isLast ? "" : "border-b border-white/10"}>
            <button
              type="button"
              onClick={() => setActive(open ? -1 : index)}
              aria-expanded={open}
              className="w-full flex items-center justify-between gap-4 py-4 sm:py-6 text-left"
            >
              <h3 className="text-white text-sm sm:text-base md:text-lg font-medium leading-snug">
                {index + 1}. {item.question}
              </h3>
              <span className="text-white shrink-0">
                {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </span>
            </button>

            <div
              className={`grid transition-all duration-300 ease-in-out ${
                open ? "grid-rows-[1fr] pb-4 sm:pb-6" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-gray-300 text-[13px] sm:text-sm md:text-base leading-6 sm:leading-7 max-w-3xl">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default FeatureFAQ;
