import { motion } from "framer-motion";
import pizzaImg from "@/assets/pizza.png";
import burgerImg from "@/assets/hero-burger.png";
import chickenImg from "@/assets/fried-chicken.png";
import saladImg from "@/assets/salad.png";
import sandwichImg from "@/assets/sandwich.png";

const categories = [
  { name: "Pizza Paradise", items: "25+ items", image: pizzaImg },
  { name: "Burgers & Fries", items: "18+ items", image: burgerImg },
  { name: "Fried & Crispy", items: "30+ items", image: chickenImg },
  { name: "Fresh Salads", items: "15+ items", image: saladImg },
  { name: "Sandwiches & Wraps", items: "12+ items", image: sandwichImg },
];

export default function CategoriesSection() {
  return (
    <section className="section-padding py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl sm:text-4xl font-display font-bold text-foreground">
          Explore Delicious Cuisine by Category
        </h2>
        <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
          Our mission is to connect food lovers with their favorite cuisines and culinary adventures.
        </p>
      </motion.div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className="glass-card p-6 flex flex-col items-center text-center cursor-pointer group"
          >
            <div className="h-20 w-20 rounded-full bg-secondary flex items-center justify-center mb-4 overflow-hidden group-hover:scale-110 transition-transform">
              <img src={cat.image} alt={cat.name} className="h-16 w-16 object-cover rounded-full" loading="lazy" />
            </div>
            <h3 className="font-semibold text-sm text-foreground">{cat.name}</h3>
            <span className="text-xs text-muted-foreground mt-1">{cat.items}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
