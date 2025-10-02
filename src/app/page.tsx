import TopBanner from "@/components/TopBanner";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import WhyUsSection from "@/components/WhyUsSection";
import FeaturesSection from "@/components/FeaturesSection";
import SecureAccessSection from "@/components/SecureAccessSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BillingSection from "@/components/BillingSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <WhyUsSection />
      <FeaturesSection />
      <SecureAccessSection />
      <TestimonialsSection />
      <BillingSection />
      <CTASection />
      <Footer />
    </div>
  );
}
