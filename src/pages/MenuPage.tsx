import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Star, Clock, Flame, Leaf, Zap, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/context/CartContext";
import { menuItems, categories } from "@/data/menuData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { toast } from "sonner";

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "price-low" | "price-high" | "rating">("default");
  const { addItem } = useCart();

  const filtered = menuItems
    .filter((item) => {
      const matchesCategory = activeCategory === "All" || item.category === activeCategory;
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  const handleAddToCart = (item: typeof menuItems[0]) => {
    addItem({ id: item.id, name: item.name, price: item.price, image: item.image, category: item.category });
    toast.success(`${item.name} added to cart`);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="section-padding py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground">Our Menu</h1>
          <p className="text-muted-foreground mt-3 max-w-lg mx-auto">Fresh ingredients, bold flavors, made with love</p>
        </motion.div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search dishes..." className="pl-10" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <select
              className="bg-card border border-input rounded-lg px-3 py-2 text-sm text-foreground"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={activeCategory === cat ? "default" : "outline"}
              size="sm"
              className="rounded-full whitespace-nowrap shrink-0"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory + sortBy + searchQuery}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-card rounded-2xl overflow-hidden shadow-md group"
              >
                <div className="relative h-48 bg-muted overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                  <div className="absolute top-3 left-3 flex gap-1.5">
                    {item.bestseller && <Badge className="bg-accent text-accent-foreground text-[10px]"><Zap className="h-3 w-3 mr-0.5" />Bestseller</Badge>}
                    {item.vegetarian && <Badge variant="secondary" className="text-[10px]"><Leaf className="h-3 w-3 mr-0.5" />Veg</Badge>}
                    {item.spicy && <Badge variant="destructive" className="text-[10px]">🌶 Spicy</Badge>}
                  </div>
                  <div className="absolute top-3 right-3 glass-card px-2 py-1 flex items-center gap-1">
                    <Star className="h-3 w-3 fill-accent text-accent" />
                    <span className="text-xs font-semibold">{item.rating}</span>
                  </div>
                </div>
                <div className="p-4">
                  <span className="text-xs text-muted-foreground">{item.category}</span>
                  <h3 className="font-semibold text-foreground mt-1 line-clamp-1">{item.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
                  <div className="flex items-center gap-3 mt-3 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{item.prepTime}</span>
                    <span className="flex items-center gap-1"><Flame className="h-3 w-3" />{item.calories} cal</span>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-lg font-bold text-primary">${item.price.toFixed(2)}</span>
                      {item.oldPrice && <span className="text-xs text-muted-foreground line-through">${item.oldPrice.toFixed(2)}</span>}
                    </div>
                    <Button size="sm" className="rounded-full" onClick={() => handleAddToCart(item)}>Add +</Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No dishes found matching your search.</p>
            <Button variant="outline" className="mt-4" onClick={() => { setSearchQuery(""); setActiveCategory("All"); }}>Clear Filters</Button>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
