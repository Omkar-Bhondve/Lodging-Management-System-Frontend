import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../../features/wishlist/wishlistSlice";
import { Heart, Users, Maximize2, Star, ArrowRight } from "lucide-react";

const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export default function RoomCard({ room }) {
  const dispatch = useDispatch();
  const wishlist = useSelector((s) => s.wishlist.items);
  const loved = wishlist.includes(room.id);

  return (
    <div className="room-card group">
      {/* Image */}
      <div className="relative overflow-hidden h-56">
        <img src={room.images[0]} alt={room.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {/* Badge */}
        {room.badge && (
          <span className="absolute top-3 left-3 badge-gold text-xs">{room.badge}</span>
        )}
        {/* Wishlist */}
        <button onClick={(e) => { e.preventDefault(); dispatch(toggleWishlist(room.id)); }}
          className={`absolute top-3 right-3 w-8 h-8 flex items-center justify-center bg-white/90 backdrop-blur-sm transition-colors ${loved ? "text-rose-500" : "text-charcoal-400 hover:text-rose-400"}`}>
          <Heart size={15} className={loved ? "fill-rose-500" : ""} />
        </button>
        {/* Quick View overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <Link to={`/rooms/${room.slug}`} className="block text-center bg-gold-600 text-white text-xs tracking-widest uppercase py-2 hover:bg-gold-700 transition-colors">
            Quick View
          </Link>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div>
            <span className="text-xs text-gold-600 font-semibold tracking-widest uppercase">{room.type}</span>
            <h3 className="font-serif font-bold text-charcoal-900 text-lg mt-0.5 leading-tight">{room.name}</h3>
          </div>
          <div className="text-right flex-shrink-0 ml-2">
            {room.originalPrice > room.price && (
              <p className="text-xs text-charcoal-400 line-through">{fmt(room.originalPrice)}</p>
            )}
            <p className="text-xl font-bold text-gold-600">{fmt(room.price)}</p>
            <p className="text-xs text-charcoal-400">per night</p>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[1,2,3,4,5].map((n) => (
              <Star key={n} size={12} className={n <= Math.floor(room.rating) ? "text-gold-400 fill-gold-400" : "text-charcoal-200 fill-charcoal-200"} />
            ))}
          </div>
          <span className="text-xs text-charcoal-500">{room.rating} ({room.reviews} reviews)</span>
        </div>

        <p className="text-sm text-charcoal-500 leading-relaxed mb-4 line-clamp-2">{room.shortDesc}</p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-xs text-charcoal-500">
          <div className="flex items-center gap-1"><Maximize2 size={12} className="text-gold-500" />{room.size} m²</div>
          <div className="flex items-center gap-1"><Users size={12} className="text-gold-500" />Up to {room.capacity.adults + room.capacity.children}</div>
        </div>

        {/* Amenities */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {room.amenities.slice(0, 4).map((a) => (
            <span key={a} className="text-xs bg-charcoal-50 text-charcoal-500 px-2 py-0.5 border border-charcoal-100">{a}</span>
          ))}
          {room.amenities.length > 4 && <span className="text-xs text-gold-600">+{room.amenities.length - 4} more</span>}
        </div>

        <Link to={`/rooms/${room.slug}`}
          className="flex items-center justify-between w-full border-t border-charcoal-100 pt-4 text-sm font-semibold text-charcoal-700 hover:text-gold-600 transition-colors group/link">
          <span>View Details & Book</span>
          <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
