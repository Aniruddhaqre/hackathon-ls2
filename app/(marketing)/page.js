import HeroSection from "@/components/marketing/HeroSection";
import PainSection from "@/components/marketing/PainSection";
import BeforeAfterSection from "@/components/marketing/BeforeAfterSection";
import HowItWorksSection from "@/components/marketing/HowItWorksSection";
import FeaturesSection from "@/components/marketing/FeaturesSection";
import AudienceSection from "@/components/marketing/AudienceSection";
import CtaSection from "@/components/marketing/CtaSection";

export const metadata = {
  title: "SERP_Intel — Competitive SEO Intelligence for Pitch Teams",
  description:
    "Generate pitch-ready competitor keyword reports in minutes. Multi-competitor SERP analysis, AI Overview tracking, AI insights, and PDF export.",
};

export default function LandingPage() {
  return (
    <>
      <HeroSection />
      <PainSection />
      <BeforeAfterSection />
      <HowItWorksSection />
      <FeaturesSection />
      <AudienceSection />
      <CtaSection />
    </>
  );
}
