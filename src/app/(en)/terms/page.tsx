import { Metadata } from "next";
import { TermsPageContent } from "./TermsPageContent";
import { getLanguageAlternates, SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Conditions | Service Guarantee — Movers Packer Riyadh",
  description:
    "Read the service terms, fixed-quote policy, damage protection guarantee, and cancellation conditions for Movers Packer Riyadh (+966 53 047 4908).",
  alternates: getLanguageAlternates("/terms", "en"),
  openGraph: {
    title: "Terms & Conditions | Movers Packer Riyadh",
    description: "Clear moving terms, zero-damage guarantee, and transparent pricing policy.",
    url: `${SITE_CONFIG.baseUrl}/terms`,
    siteName: SITE_CONFIG.name.en,
    locale: "en_US",
    type: "website",
  },
};

export default function TermsPage() {
  return <TermsPageContent />;
}
