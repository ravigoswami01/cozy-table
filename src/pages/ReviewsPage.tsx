import { useState } from "react";
import { motion } from "framer-motion";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { reviews, ratingDistribution, averageRating, totalReviews } from "@/data/reviewsData";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { toast } from "sonner";

export default function ReviewsPage() {
  const [filter, setFilter] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [helpfulIds, setHelpfulIds] = useState<Set<string>>(new Set());

  const filteredReviews = filter ? reviews.filter((r) => r.rating === filter) : reviews;

  const handleHelpful = (id: string) => {
    setHelpfulIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thank you for your review! It will appear after moderation.");
    setShowForm(false);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="section-padding py-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-foreground">Customer Reviews</h1>
          <p className="text-muted-foreground mt-3">See what our customers are saying about us</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-8 text-center">
            <div className="text-6xl font-display font-bold text-primary">{averageRating}</div>
            <div className="flex justify-center gap-1 mt-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className={`h-5 w-5 ${s <= Math.round(averageRating) ? "fill-accent text-accent" : "text-muted"}`} />
              ))}
            </div>
            <p className="text-muted-foreground mt-2">{totalReviews.toLocaleString()} reviews</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-8 lg:col-span-2">
            <h3 className="font-semibold mb-4 text-foreground">Rating Distribution</h3>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((star) => (
                <button
                  key={star}
                  onClick={() => setFilter(filter === star ? null : star)}
                  className={`flex items-center gap-3 w-full text-left transition-opacity ${filter && filter !== star ? "opacity-40" : ""}`}
                >
                  <span className="text-sm font-medium w-12 text-foreground">{star} star</span>
                  <Progress value={ratingDistribution[star as keyof typeof ratingDistribution]} className="flex-1 h-2.5" />
                  <span className="text-sm text-muted-foreground w-10 text-right">{ratingDistribution[star as keyof typeof ratingDistribution]}%</span>
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="flex items-center justify-between mb-8">
          <div className="flex gap-2 overflow-x-auto">
            <Button variant={filter === null ? "default" : "outline"} size="sm" className="rounded-full" onClick={() => setFilter(null)}>All</Button>
            {[5, 4, 3, 2, 1].map((s) => (
              <Button key={s} variant={filter === s ? "default" : "outline"} size="sm" className="rounded-full" onClick={() => setFilter(filter === s ? null : s)}>
                {s} <Star className="h-3 w-3 ml-1 fill-current" />
              </Button>
            ))}
          </div>
          <Button onClick={() => setShowForm(!showForm)} className="rounded-full">
            <MessageSquare className="h-4 w-4 mr-2" />Write Review
          </Button>
        </div>

        {showForm && (
          <motion.form
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            onSubmit={handleSubmitReview}
            className="glass-card p-6 mb-8 space-y-4"
          >
            <h3 className="font-display font-semibold text-lg text-foreground">Write a Review</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input placeholder="Your Name" required />
              <Input placeholder="Dish you tried" required />
            </div>
            <Input placeholder="Review title" required />
            <Textarea placeholder="Share your experience..." rows={4} required />
            <div className="flex gap-3">
              <Button type="submit" className="rounded-full">Submit Review</Button>
              <Button type="button" variant="outline" className="rounded-full" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </motion.form>
        )}

        <div className="space-y-6">
          {filteredReviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="glass-card p-6"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold text-sm">
                    {review.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{review.name}</h4>
                    <p className="text-xs text-muted-foreground">{new Date(review.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</p>
                  </div>
                </div>
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className={`h-4 w-4 ${s <= review.rating ? "fill-accent text-accent" : "text-muted"}`} />
                  ))}
                </div>
              </div>
              <div className="mt-4">
                <h5 className="font-semibold text-foreground">{review.title}</h5>
                <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{review.comment}</p>
                <span className="inline-block mt-2 text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">{review.dish}</span>
              </div>
              <div className="mt-4 flex items-center gap-4">
                <button
                  onClick={() => handleHelpful(review.id)}
                  className={`flex items-center gap-1.5 text-xs transition-colors ${helpfulIds.has(review.id) ? "text-primary font-semibold" : "text-muted-foreground hover:text-foreground"}`}
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  Helpful ({review.helpful + (helpfulIds.has(review.id) ? 1 : 0)})
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}
