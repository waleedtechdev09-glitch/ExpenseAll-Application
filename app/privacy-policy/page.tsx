import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import React from "react";

export function generateMetadata(): Promise<Metadata> {
  return pageMetadata("privacy");
}

const PrivacyPolicies = () => {
  return (
    <div>
      <PrivacyPolicy />
    </div>
  );
};

export default PrivacyPolicies;
