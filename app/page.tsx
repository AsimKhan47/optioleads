import AOSWrapper from "@/components/AOSWrapper";
import Carousal from "@/components/Carousal";
import ClientReviews from "@/components/ClientReviews";
import ContactSection from "@/components/ContactSection";
import Features2 from "@/components/Feature2";
import FeaturesSection from "@/components/FeaturesSection";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import ProcessSection from "@/components/ProcessSection";
import ServicesSection from "@/components/ServicesSection";
import SpecialtySection from "@/components/SpecialtySection";
import WebApplicationsSection from "@/components/WebApplicationsSection";


export default function Home() {
  return (
    <div className="bg-white " >
      <AOSWrapper>
    <HeroSection/>
    <Carousal/>
    <SpecialtySection/>
    <FeaturesSection/>
    <ServicesSection/>
    <WebApplicationsSection/>
    <ProcessSection/>
    <Features2/>
    <ClientReviews/>
    <ContactSection/>
    </AOSWrapper>
    <Footer/>
    </div>
  );
}
