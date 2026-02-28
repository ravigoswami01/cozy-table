import { UtensilsCrossed, Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="section-padding py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <UtensilsCrossed className="h-6 w-6 text-accent" />
              <span className="text-lg font-display font-bold">DelishDrop</span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Connecting food lovers with their favorite cuisines. Fresh, fast, and always delicious.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Quick Links</h4>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <Link to="/" className="hover:opacity-100 transition-opacity">Home</Link>
              <Link to="/menu" className="hover:opacity-100 transition-opacity">Menu</Link>
              <Link to="/offers" className="hover:opacity-100 transition-opacity">Offers</Link>
              <Link to="/book-table" className="hover:opacity-100 transition-opacity">Book a Table</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-2 text-sm opacity-70">
              <span>123 Food Street, NY 10001</span>
              <span>+1 (555) 123-4567</span>
              <span>hello@delishdrop.com</span>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <Facebook className="h-5 w-5 opacity-70 hover:opacity-100 cursor-pointer transition-opacity" />
              <Instagram className="h-5 w-5 opacity-70 hover:opacity-100 cursor-pointer transition-opacity" />
              <Twitter className="h-5 w-5 opacity-70 hover:opacity-100 cursor-pointer transition-opacity" />
            </div>
          </div>
        </div>
        <div className="border-t border-background/20 mt-12 pt-8 text-center text-sm opacity-50">
          © 2026 DelishDrop. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
