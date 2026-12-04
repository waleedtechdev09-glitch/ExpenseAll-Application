import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import TermConditions from "@/components/TermConditions";
import React from "react";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("terms");
}

const TermCondition = () => {
  return (
    <div>
      <TermConditions />
    </div>
  );
};

export default TermCondition;
