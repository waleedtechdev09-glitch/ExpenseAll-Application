"use client";

import LegalPage from "@/components/LegalPage";
import { useContent } from "@/components/ContentProvider";

export default function TermConditions() {
  return <LegalPage page={useContent("legal.terms")} />;
}
