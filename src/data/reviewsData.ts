export interface Review {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  dish: string;
  helpful: number;
}

export const reviews: Review[] = [
  { id: "1", name: "Sarah Johnson", avatar: "SJ", rating: 5, date: "2026-02-15", title: "Best Burger in Town!", comment: "The Classic Cheese Burger was absolutely incredible. The patty was perfectly cooked, juicy, and the special sauce tied everything together. Delivery was super fast too!", dish: "Classic Cheese Burger", helpful: 24 },
  { id: "2", name: "Mike Chen", avatar: "MC", rating: 5, date: "2026-02-12", title: "Pizza Perfection", comment: "The Margherita Pizza reminded me of authentic Italian pizza. The crust was thin, crispy, and the fresh mozzarella was heavenly. Will definitely order again.", dish: "Margherita Pizza", helpful: 18 },
  { id: "3", name: "Emily Rodriguez", avatar: "ER", rating: 4, date: "2026-02-10", title: "Great Healthy Options", comment: "Love that they have such a variety of fresh salads. The Greek Salad was fresh and generous with the feta. Only wish the portion was slightly bigger.", dish: "Greek Salad", helpful: 12 },
  { id: "4", name: "James Wilson", avatar: "JW", rating: 5, date: "2026-02-08", title: "Crispy Heaven!", comment: "The fried chicken is absolutely addictive. Crispy on the outside, tender and juicy on the inside. The buttermilk batter is something special.", dish: "Crispy Fried Chicken", helpful: 31 },
  { id: "5", name: "Lisa Park", avatar: "LP", rating: 4, date: "2026-02-05", title: "Lovely Dining Experience", comment: "Booked a table for our anniversary and it was wonderful. The ambiance, service, and food were all top-notch. The Chocolate Lava Cake was the perfect ending.", dish: "Chocolate Lava Cake", helpful: 15 },
  { id: "6", name: "David Thompson", avatar: "DT", rating: 5, date: "2026-02-01", title: "My Go-To Restaurant", comment: "I've been ordering from DelishDrop for months now and they never disappoint. The Philly Cheesesteak is loaded and authentic. Fast delivery every time.", dish: "Philly Cheesesteak", helpful: 22 },
  { id: "7", name: "Anna Garcia", avatar: "AG", rating: 3, date: "2026-01-28", title: "Good But Room for Improvement", comment: "The food quality is great but delivery took a bit longer than expected. The wings were slightly cold when they arrived, but the flavor was still fantastic.", dish: "Chicken Wings", helpful: 8 },
  { id: "8", name: "Robert Kim", avatar: "RK", rating: 5, date: "2026-01-25", title: "Outstanding Wraps!", comment: "The Grilled Chicken Wrap is my weekly lunch staple. Fresh ingredients, well-seasoned chicken, and the ranch dressing is homemade. Can't beat it.", dish: "Grilled Chicken Wrap", helpful: 14 },
  { id: "9", name: "Sophie Martinez", avatar: "SM", rating: 4, date: "2026-01-22", title: "Family Favorite", comment: "We order for the whole family every Friday night. The kids love the chicken tenders and the adults enjoy the pizzas. Something for everyone!", dish: "Chicken Tenders", helpful: 19 },
  { id: "10", name: "Tom Bradley", avatar: "TB", rating: 5, date: "2026-01-18", title: "Incredible Smoothies", comment: "The Mango Smoothie is thick, creamy, and tastes like pure mango bliss. Paired it with a club sandwich for the perfect lunch combo.", dish: "Mango Smoothie", helpful: 11 },
];

export const ratingDistribution = { 5: 65, 4: 22, 3: 8, 2: 3, 1: 2 };
export const averageRating = 4.7;
export const totalReviews = 1847;
