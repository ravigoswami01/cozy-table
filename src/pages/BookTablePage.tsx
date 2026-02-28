import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BookTableSection from "@/components/sections/BookTableSection";

export default function BookTablePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="pt-8">
        <BookTableSection />
      </div>
      <Footer />
    </div>
  );
}
