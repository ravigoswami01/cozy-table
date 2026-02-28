import { motion } from "framer-motion";
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/context/CartContext";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { toast } from "sonner";
import { useState } from "react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, clearCart, totalPrice, totalItems } = useCart();
  const [promoCode, setPromoCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const deliveryFee = totalPrice > 50 ? 0 : 4.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice - discount + deliveryFee + tax;

  const handleApplyPromo = () => {
    if (promoCode.toLowerCase() === "delish20") {
      setDiscount(totalPrice * 0.2);
      toast.success("Promo code applied! 20% off");
    } else {
      toast.error("Invalid promo code. Try DELISH20");
      setDiscount(0);
    }
  };

  const handleCheckout = () => {
    toast.success("Order placed successfully! Your food is being prepared.");
    clearCart();
    setDiscount(0);
    setPromoCode("");
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="section-padding py-20 text-center">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <ShoppingBag className="h-20 w-20 text-muted-foreground mx-auto mb-6" />
            <h1 className="text-3xl font-display font-bold text-foreground mb-3">Your cart is empty</h1>
            <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet</p>
            <Link to="/menu">
              <Button size="lg" className="rounded-full">
                <ArrowLeft className="h-4 w-4 mr-2" />Browse Menu
              </Button>
            </Link>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="section-padding py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-foreground">Your Cart ({totalItems})</h1>
            <Button variant="ghost" size="sm" className="text-destructive" onClick={() => { clearCart(); toast.info("Cart cleared"); }}>
              <Trash2 className="h-4 w-4 mr-1" />Clear All
            </Button>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4 flex gap-4"
              >
                <img src={item.image} alt={item.name} className="h-24 w-24 rounded-xl object-cover shrink-0" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground line-clamp-1">{item.name}</h3>
                      <span className="text-xs text-muted-foreground">{item.category}</span>
                    </div>
                    <button onClick={() => { removeItem(item.id); toast.info(`${item.name} removed`); }} className="text-muted-foreground hover:text-destructive transition-colors shrink-0">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2 bg-secondary rounded-full">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="text-sm font-semibold w-6 text-center text-foreground">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="h-8 w-8 flex items-center justify-center rounded-full hover:bg-muted transition-colors">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
              </motion.div>
            ))}
            <Link to="/menu" className="inline-flex items-center gap-2 text-sm text-primary hover:underline mt-4">
              <ArrowLeft className="h-4 w-4" />Continue Shopping
            </Link>
          </div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 h-fit sticky top-24">
            <h3 className="font-display font-semibold text-lg text-foreground mb-4">Order Summary</h3>
            <div className="flex gap-2 mb-4">
              <Input placeholder="Promo code (try DELISH20)" value={promoCode} onChange={(e) => setPromoCode(e.target.value)} className="flex-1" />
              <Button variant="outline" size="sm" onClick={handleApplyPromo}>Apply</Button>
            </div>
            <Separator className="my-4" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-muted-foreground">
                <span>Subtotal</span><span>${totalPrice.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-primary">
                  <span>Discount (20%)</span><span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-muted-foreground">
                <span>Delivery</span><span>{deliveryFee === 0 ? "FREE" : `$${deliveryFee.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Tax</span><span>${tax.toFixed(2)}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg font-bold text-foreground">
                <span>Total</span><span>${finalTotal.toFixed(2)}</span>
              </div>
            </div>
            {totalPrice < 50 && (
              <p className="text-xs text-muted-foreground mt-3">Add ${(50 - totalPrice).toFixed(2)} more for free delivery!</p>
            )}
            <Button size="lg" className="w-full mt-6 rounded-full font-semibold" onClick={handleCheckout}>
              Checkout · ${finalTotal.toFixed(2)}
            </Button>
          </motion.div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
