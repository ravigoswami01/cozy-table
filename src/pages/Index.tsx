import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import TopPicksSection from "@/components/sections/TopPicksSection";
import PromoBanners from "@/components/sections/PromoBanners";
import FlashDealsSection from "@/components/sections/FlashDealsSection";
import BookTableSection from "@/components/sections/BookTableSection";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <CategoriesSection />
      <PromoBanners />
      <TopPicksSection />
      <FlashDealsSection />
      <BookTableSection />
      <Footer />
    </div>
  );
}
