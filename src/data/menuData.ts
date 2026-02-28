import pizzaImg from "@/assets/pizza.png";
import burgerImg from "@/assets/hero-burger.png";
import saladImg from "@/assets/salad.png";
import chickenImg from "@/assets/fried-chicken.png";
import sandwichImg from "@/assets/sandwich.png";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: string;
  rating: number;
  calories: number;
  prepTime: string;
  spicy?: boolean;
  vegetarian?: boolean;
  bestseller?: boolean;
}

export const menuItems: MenuItem[] = [
  { id: "1", name: "Classic Cheese Burger", description: "Juicy beef patty with melted cheddar, lettuce, tomato & special sauce", price: 12.99, image: burgerImg, category: "Burgers", rating: 4.8, calories: 720, prepTime: "15 min", bestseller: true },
  { id: "2", name: "Double Smash Burger", description: "Two smashed patties, American cheese, pickles & onion jam", price: 16.99, image: burgerImg, category: "Burgers", rating: 4.7, calories: 950, prepTime: "18 min" },
  { id: "3", name: "Veggie Burger", description: "Black bean & quinoa patty with avocado, sprouts & chipotle aioli", price: 11.99, image: burgerImg, category: "Burgers", rating: 4.5, calories: 480, prepTime: "15 min", vegetarian: true },
  { id: "4", name: "Margherita Pizza 12\"", description: "San Marzano tomatoes, fresh mozzarella, basil & EVOO", price: 18.99, image: pizzaImg, category: "Pizza", rating: 4.9, calories: 980, prepTime: "25 min", bestseller: true },
  { id: "5", name: "Pepperoni Pizza 12\"", description: "Spicy pepperoni, mozzarella & house marinara", price: 20.99, image: pizzaImg, category: "Pizza", rating: 4.8, calories: 1100, prepTime: "25 min", spicy: true },
  { id: "6", name: "BBQ Chicken Pizza", description: "Grilled chicken, red onion, BBQ sauce & smoked gouda", price: 22.99, image: pizzaImg, category: "Pizza", rating: 4.6, calories: 1050, prepTime: "28 min" },
  { id: "7", name: "Fresh Garden Salad", description: "Mixed greens, cherry tomatoes, cucumber, feta & balsamic", price: 9.99, image: saladImg, category: "Salads", rating: 4.6, calories: 320, prepTime: "8 min", vegetarian: true },
  { id: "8", name: "Caesar Salad", description: "Romaine, parmesan, croutons & house-made Caesar dressing", price: 11.99, image: saladImg, category: "Salads", rating: 4.5, calories: 450, prepTime: "10 min" },
  { id: "9", name: "Greek Salad", description: "Tomatoes, olives, cucumber, red onion & feta cheese", price: 10.99, image: saladImg, category: "Salads", rating: 4.4, calories: 380, prepTime: "8 min", vegetarian: true },
  { id: "10", name: "Crispy Fried Chicken", description: "Southern-style buttermilk fried chicken, 6 pieces", price: 14.99, image: chickenImg, category: "Fried & Crispy", rating: 4.8, calories: 890, prepTime: "20 min", bestseller: true },
  { id: "11", name: "Chicken Wings (12pc)", description: "Choose: Buffalo, BBQ, Honey Garlic, or Lemon Pepper", price: 16.99, image: chickenImg, category: "Fried & Crispy", rating: 4.7, calories: 780, prepTime: "18 min", spicy: true },
  { id: "12", name: "Chicken Tenders", description: "Hand-breaded tenders with honey mustard & ranch", price: 11.99, image: chickenImg, category: "Fried & Crispy", rating: 4.5, calories: 650, prepTime: "15 min" },
  { id: "13", name: "Club Sandwich", description: "Turkey, bacon, lettuce, tomato & mayo on toasted bread", price: 10.99, image: sandwichImg, category: "Sandwiches", rating: 4.6, calories: 620, prepTime: "12 min" },
  { id: "14", name: "Philly Cheesesteak", description: "Shaved ribeye, peppers, onions & provolone on hoagie roll", price: 14.99, image: sandwichImg, category: "Sandwiches", rating: 4.7, calories: 780, prepTime: "15 min" },
  { id: "15", name: "Grilled Chicken Wrap", description: "Grilled chicken, mixed greens, tomato & ranch in flour tortilla", price: 9.99, image: sandwichImg, category: "Sandwiches", rating: 4.4, calories: 520, prepTime: "10 min" },
  { id: "16", name: "Chocolate Lava Cake", description: "Warm chocolate cake with molten center, served with vanilla ice cream", price: 8.99, image: pizzaImg, category: "Desserts", rating: 4.9, calories: 580, prepTime: "12 min", bestseller: true },
  { id: "17", name: "Tiramisu", description: "Classic Italian tiramisu with espresso-soaked ladyfingers", price: 7.99, image: saladImg, category: "Desserts", rating: 4.7, calories: 420, prepTime: "5 min" },
  { id: "18", name: "Fresh Lemonade", description: "House-squeezed lemon with mint & a touch of honey", price: 4.99, image: saladImg, category: "Drinks", rating: 4.5, calories: 120, prepTime: "3 min", vegetarian: true },
  { id: "19", name: "Mango Smoothie", description: "Fresh mango, banana, yogurt & honey blend", price: 6.99, image: saladImg, category: "Drinks", rating: 4.6, calories: 280, prepTime: "5 min", vegetarian: true },
  { id: "20", name: "Iced Coffee", description: "Cold-brewed coffee with choice of milk & sweetener", price: 4.49, image: chickenImg, category: "Drinks", rating: 4.4, calories: 150, prepTime: "3 min" },
];

export const categories = ["All", "Burgers", "Pizza", "Salads", "Fried & Crispy", "Sandwiches", "Desserts", "Drinks"];
