import { Hero } from "@/components/Hero";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { Services } from "@/components/Services";
import { ProcessSection } from "@/components/ProcessSection";
import { RiyadhDistricts } from "@/components/RiyadhDistricts";
import { TrustSection } from "@/components/TrustSection";
import { FleetSection } from "@/components/FleetSection";
import { Testimonials } from "@/components/Testimonials";
import { SeoContentSection } from "@/components/SeoContentSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      {/* 1. Asymmetric Bento Hero with Live Dispatch Card */}
      <Hero />

      {/* 2. Dual-Track Interactive Marquee (Keywords + Districts & Governorates) */}
      <MarqueeBanner />

      {/* 3. Core Relocation Services (House, Villa, Office, Furniture Packing) */}
      <Services />

      {/* 4. Systematic 4-Stage Moving Protocol */}
      <ProcessSection />

      {/* 5. Riyadh 20 Districts & 16 Regional Governorates Coverage */}
      <RiyadhDistricts />

      {/* 6. Trust, Guarantees & Master Crew */}
      <TrustSection />

      {/* 7. Enclosed Dyna Fleet Specifications */}
      <FleetSection />

      {/* 8. Verified Riyadh Customer Testimonials */}
      <Testimonials />

      {/* 9. SEO & AEO Relocation Guide, Pricing & 16 Governorates */}
      <SeoContentSection />

      {/* 10. SEO & AEO FAQ Accordion */}
      <FaqSection />

      {/* 10. Direct Dispatch & Instant WhatsApp Quote */}
      <ContactSection />
    </>
  );
}
