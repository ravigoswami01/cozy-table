import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import pizzaImg from "@/assets/pizza.png";
import burgerImg from "@/assets/hero-burger.png";
import saladImg from "@/assets/salad.png";

export default function PromoBanners() {
  return (
    <section className="section-padding py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative bg-primary rounded-2xl p-8 text-primary-foreground overflow-hidden"
        >
          <div className="relative z-10">
            <p className="text-sm opacity-80">Irresistibly Tasty Meals</p>
            <p className="text-xs tracking-widest uppercase mt-1 opacity-70">Made Fresh • Served Hot</p>
            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-sm">Up to</span>
              <span className="text-5xl font-display font-bold">40</span>
              <span className="text-2xl font-display">%</span>
            </div>
            <Button variant="secondary" size="sm" className="mt-4 rounded-full">Order Now</Button>
          </div>
          <img src={saladImg} alt="Fresh salad" className="absolute right-0 bottom-0 h-40 opacity-80" loading="lazy" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative bg-accent rounded-2xl p-8 text-accent-foreground overflow-hidden"
        >
          <div className="relative z-10">
            <h3 className="text-2xl font-display font-bold">LOADED BEEF BURGERS</h3>
            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-sm">Up to</span>
              <span className="text-5xl font-display font-bold">30</span>
              <span className="text-2xl font-display">%</span>
            </div>
            <div className="mt-3 inline-block bg-destructive text-destructive-foreground text-xs px-3 py-1 rounded-full font-semibold">
              LIMITED TIME OFFER
            </div>
            <div className="mt-3">
              <Button variant="outline" size="sm" className="rounded-full border-accent-foreground/30">Order Now</Button>
            </div>
          </div>
          <img src={burgerImg} alt="Loaded burger" className="absolute right-4 bottom-2 h-36 opacity-90" loading="lazy" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-2 relative bg-primary/90 rounded-2xl p-8 text-primary-foreground overflow-hidden"
        >
          <div className="relative z-10 max-w-md">
            <h3 className="text-3xl font-display font-bold">SUPER DELICIOUS PIZZA</h3>
            <div className="flex items-baseline gap-2 mt-4">
              <span className="text-sm">Up to</span>
              <span className="text-6xl font-display font-bold">50</span>
              <span className="text-3xl font-display">%</span>
            </div>
            <Button variant="secondary" size="sm" className="mt-4 rounded-full">Order Now</Button>
          </div>
          <img src={pizzaImg} alt="Delicious pizza" className="absolute right-8 top-1/2 -translate-y-1/2 h-48 opacity-80" loading="lazy" />
        </motion.div>
      </div>
    </section>
  );
}
