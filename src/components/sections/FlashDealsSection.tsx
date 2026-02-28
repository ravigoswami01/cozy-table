import { motion } from "framer-motion";
import { Star, Timer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import burgerImg from "@/assets/hero-burger.png";
import saladImg from "@/assets/salad.png";
import pizzaImg from "@/assets/pizza.png";
import chickenImg from "@/assets/fried-chicken.png";

const deals = [
  { name: "Signature Chicken Burger", price: "$4.99", oldPrice: "$19.99", rating: 4.8, discount: "15%", image: burgerImg },
  { name: "Fresh Garden Salad", price: "$2.50", oldPrice: "$10.00", rating: 4.6, discount: "10%", image: saladImg },
  { name: "Spicy Chicken BBQ Pizza", price: "$7.99", oldPrice: "$15.99", rating: 4.7, discount: "20%", image: pizzaImg },
  { name: "Gourmet Veggie Burger", price: "$4.99", oldPrice: "$18.99", rating: 4.5, discount: "15%", image: chickenImg },
];

function CountdownTimer() {
  const [time, setTime] = useState({ h: 1, m: 45, s: 32 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 0, m: 0, s: 0 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2">
      {[
        { label: "hrs", value: time.h },
        { label: "min", value: time.m },
        { label: "sec", value: time.s },
      ].map((unit) => (
        <div key={unit.label} className="flex flex-col items-center">
          <span className="bg-foreground text-background text-sm font-bold px-2 py-1 rounded">
            {String(unit.value).padStart(2, "0")}
          </span>
          <span className="text-[10px] text-muted-foreground mt-1">{unit.label}</span>
        </div>
      ))}
    </div>
  );
}

export default function FlashDealsSection() {
  return (
    <section className="bg-secondary/50 py-20">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Flash Deals: Ending Soon!</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {deals.map((deal, i) => (
            <motion.div
              key={deal.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-2xl p-5 shadow-md"
            >
              <div className="flex items-start justify-between">
                <span className="bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-full">{deal.discount}</span>
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span className="text-xs font-semibold">{deal.rating}</span>
                </div>
              </div>
              <div className="flex justify-center my-4">
                <img src={deal.image} alt={deal.name} className="h-24 w-24 object-cover rounded-full" loading="lazy" />
              </div>
              <h3 className="font-semibold text-sm text-foreground">{deal.name}</h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-primary font-bold">{deal.price}</span>
                <span className="text-muted-foreground text-xs line-through">{deal.oldPrice}</span>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <Timer className="h-3 w-3 text-muted-foreground" />
                <CountdownTimer />
              </div>
              <Button size="sm" className="w-full mt-4 rounded-full">Add to cart</Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
