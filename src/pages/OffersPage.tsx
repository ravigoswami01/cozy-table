import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PromoBanners from "@/components/sections/PromoBanners";
import FlashDealsSection from "@/components/sections/FlashDealsSection";

export default function OffersPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="section-padding py-12">
        <div className="text-center mb-4">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground">Hot Offers</h1>
          <p className="text-muted-foreground mt-3">Don't miss out on these incredible deals</p>
        </div>
      </div>
      <PromoBanners />
      <FlashDealsSection />
      <Footer />
    </div>
  );
}
