import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MobileSection from "@/components/MobileSection";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import DoctorSection from "@/components/DoctorSection";
import TrustSecuritySection from "@/components/TrustSecuritySection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
      <MobileSection />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <DoctorSection />
      <TrustSecuritySection />
      <Footer />
    </div>
  );
};

export default Index;