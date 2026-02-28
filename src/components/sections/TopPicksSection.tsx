import { motion } from "framer-motion";
import { Star, Clock, Flame } from "lucide-react";
import { Button } from "@/components/ui/button";
import pizzaImg from "@/assets/pizza.png";
import saladImg from "@/assets/salad.png";
import burgerImg from "@/assets/hero-burger.png";
import sandwichImg from "@/assets/sandwich.png";

const dishes = [
  { name: "Fresh Garden Salad", category: "Healthy Bites", price: "$12.75", cal: "450 Kcal", time: "18 min", rating: 4.8, image: saladImg },
  { name: "Margherita Pizza (12\")", category: "Italian Classics", price: "$30.00", cal: "980 Kcal", time: "30 min", rating: 4.8, image: pizzaImg },
  { name: "Signature Cheese Burger", category: "Grill House", price: "$19.99", cal: "720 Kcal", time: "20 min", rating: 4.8, image: burgerImg },
  { name: "Club Sandwich & Fries", category: "Quick Bites", price: "$5.50", cal: "620 Kcal", time: "10 min", rating: 4.5, image: sandwichImg },
];

export default function TopPicksSection() {
  return (
    <section className="bg-secondary/50 py-20">
      <div className="section-padding">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Our Top Picks</h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-card rounded-2xl overflow-hidden shadow-md group cursor-pointer"
            >
              <div className="relative h-48 bg-muted overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                <div className="absolute top-3 right-3 glass-card px-2 py-1 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-accent text-accent" />
                  <span className="text-xs font-semibold">{dish.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <span className="text-xs text-muted-foreground">{dish.category}</span>
                <h3 className="font-semibold text-foreground mt-1">{dish.name}</h3>
                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{dish.time}</span>
                  <span className="flex items-center gap-1"><Flame className="h-3 w-3" />{dish.cal}</span>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-lg font-bold text-primary">{dish.price}</span>
                  <Button size="icon" className="h-8 w-8 rounded-full">+</Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
