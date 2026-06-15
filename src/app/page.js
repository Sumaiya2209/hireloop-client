import CTASection from "@/components/homePage/CTASection";
import HeroSection from "@/components/homePage/HeroSection";
import JobsSection from "@/components/homePage/JobsSection";
import PricingSection from "@/components/homePage/PricingSection";
import SuccessSection from "@/components/homePage/SuccessSection";
import Image from "next/image";

export default function Home() {
  return (
    <>
    <HeroSection />
    <JobsSection />
    <SuccessSection />
    <PricingSection />
    <CTASection />
    </>
  );
}
