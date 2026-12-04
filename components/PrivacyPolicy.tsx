"use client";

import LegalPage from "@/components/LegalPage";
import { useContent } from "@/components/ContentProvider";

export default function PrivacyPolicy() {
  return <LegalPage page={useContent("legal.privacy")} />;
}
