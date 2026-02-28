import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBurger from "@/assets/hero-burger.png";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden" style={{ background: "var(--hero-gradient)" }}>
      <div className="section-padding py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-accent text-accent" />
              ))}
              <span className="text-sm text-muted-foreground ml-2">"The Best Burger I've Had In Ages!"</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-display font-bold leading-tight text-foreground">
              Delicious<br />food at your<br />doorstep
            </h1>
            <p className="mt-6 text-muted-foreground max-w-md leading-relaxed">
              Our mission is to connect food lovers with their favorite cuisines. Whether you're craving a quick bite or culinary adventures, we're here to inspire your next meal.
            </p>
            <div className="mt-8 flex items-center gap-4">
              <Button size="lg" className="rounded-full px-8 font-semibold text-base">
                Get Started
              </Button>
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="h-8 w-8 rounded-full bg-muted border-2 border-card" />
                  ))}
                </div>
                <div className="text-sm">
                  <span className="font-semibold text-foreground">1500+</span>
                  <span className="text-muted-foreground ml-1">Happy Customers</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex justify-center"
          >
            <div className="relative">
              <img
                src={heroBurger}
                alt="Delicious gourmet burger"
                className="w-80 lg:w-96 animate-float drop-shadow-2xl"
                loading="lazy"
              />
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 glass-card px-4 py-2 flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-accent text-accent" />
                  ))}
                </div>
                <span className="text-sm font-semibold">4.8</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
