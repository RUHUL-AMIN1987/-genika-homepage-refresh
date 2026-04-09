import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CoffeeExperience from "@/components/CoffeeExperience";
import MenuSection from "@/components/MenuSection";
import GallerySection from "@/components/GallerySection";
import VisitSection from "@/components/VisitSection";
import ReservationCTA from "@/components/ReservationCTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <CoffeeExperience />
      <MenuSection />
      <GallerySection />
      <VisitSection />
      <ReservationCTA />
      <Footer />
    </div>
  );
};

export default Index;
