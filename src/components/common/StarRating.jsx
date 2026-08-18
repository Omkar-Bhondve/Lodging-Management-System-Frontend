import { Star } from "lucide-react";
export default function StarRating({ rating, size = 14 }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map((n) => (
        <Star key={n} size={size}
          className={n <= Math.floor(rating) ? "text-gold-400 fill-gold-400" : "text-charcoal-300 fill-charcoal-200"} />
      ))}
    </div>
  );
}
