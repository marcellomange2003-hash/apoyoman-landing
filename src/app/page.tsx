import { HeroSection } from "@/components/home/HeroSection";
import { ValueProps } from "@/components/home/ValueProps";
import { CaseStudyPreview } from "@/components/home/CaseStudyPreview";
import { CTASection } from "@/components/home/CTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ValueProps />
      <CaseStudyPreview />
      <CTASection />
    </>
  );
}
