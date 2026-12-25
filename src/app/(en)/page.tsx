import { Hero } from "@/components/Hero";
import { MarqueeBanner } from "@/components/MarqueeBanner";
import { Services } from "@/components/Services";
import { PackingShowcaseSection } from "@/components/PackingShowcaseSection";
import { MovingCostCalculator } from "@/components/MovingCostCalculator";
import { ProcessSection } from "@/components/ProcessSection";
import { ComparisonTableSection } from "@/components/ComparisonTableSection";
import { RiyadhDistricts } from "@/components/RiyadhDistricts";
import { TrustSection } from "@/components/TrustSection";
import { FleetSection } from "@/components/FleetSection";
import { Testimonials } from "@/components/Testimonials";
import { BlogPreviewSection } from "@/components/BlogPreviewSection";
import { SeoContentSection } from "@/components/SeoContentSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Reveal } from "@/components/Reveal";

export default function HomePage() {
  return (
    <>
      <Hero />
      <MarqueeBanner />

      <Reveal>
        <Services />
      </Reveal>

      <Reveal>
        <PackingShowcaseSection />
      </Reveal>

      <Reveal>
        <div className="bg-white py-6">
          <MovingCostCalculator />
        </div>
      </Reveal>

      <Reveal>
        <ProcessSection />
      </Reveal>

      <Reveal>
        <ComparisonTableSection />
      </Reveal>

      <Reveal>
        <RiyadhDistricts />
      </Reveal>

      <Reveal>
        <TrustSection />
      </Reveal>

      <Reveal>
        <FleetSection />
      </Reveal>

      <Reveal>
        <Testimonials />
      </Reveal>

      <Reveal>
        <BlogPreviewSection />
      </Reveal>

      <Reveal>
        <SeoContentSection />
      </Reveal>

      <Reveal>
        <FaqSection />
      </Reveal>

      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  );
}
