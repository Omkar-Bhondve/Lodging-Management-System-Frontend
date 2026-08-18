import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { rooms } from "../data/mockData";
import { Star, Check, Users, Maximize2, ShieldCheck, Heart, ArrowLeft, Calendar, Phone } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";

const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export default function RoomDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const room = rooms.find((r) => r.slug === slug) || rooms[0];
  const wishlist = useSelector((s) => s.wishlist.items);
  const loved = wishlist.includes(room.id);

  const [activeImg, setActiveImg] = useState(0);
  const [dates, setDates] = useState({ checkIn: "", checkOut: "", guests: 2 });

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <Link to="/rooms" className="inline-flex items-center gap-2 text-sm text-charcoal-500 hover:text-gold-600 mb-6 transition-colors">
          <ArrowLeft size={16} /> Back to all rooms
        </Link>

        {/* Title Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="badge-gold">{room.type}</span>
              {room.badge && <span className="badge-available">{room.badge}</span>}
            </div>
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-charcoal-900">{room.name}</h1>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => dispatch(toggleWishlist(room.id))}
              className={`p-3 border border-charcoal-200 transition-colors ${loved ? "text-rose-500 border-rose-300" : "text-charcoal-500 hover:text-gold-600"}`}>
              <Heart size={20} className={loved ? "fill-rose-500" : ""} />
            </button>
            <div className="text-right">
              <p className="text-xs text-charcoal-400">Starting from</p>
              <p className="text-3xl font-bold text-gold-600">{fmt(room.price)} <span className="text-xs font-normal text-charcoal-400">/ night</span></p>
            </div>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left Column: Gallery & Details */}
          <div className="lg:col-span-2 space-y-8">
            {/* Gallery */}
            <div>
              <div className="h-96 md:h-[480px] overflow-hidden mb-3">
                <img src={room.images[activeImg]} alt={room.name} className="w-full h-full object-cover transition-all duration-300" />
              </div>
              <div className="grid grid-cols-3 gap-3">
                {room.images.map((img, i) => (
                  <button key={i} onClick={() => setActiveImg(i)} className={`h-24 overflow-hidden border-2 transition-all ${activeImg === i ? "border-gold-500 opacity-100" : "border-transparent opacity-70 hover:opacity-100"}`}>
                    <img src={img} alt="room thumb" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Specs */}
            <div className="grid grid-cols-3 gap-4 bg-white p-6 border border-charcoal-100 text-center shadow-card">
              <div>
                <Maximize2 size={20} className="text-gold-500 mx-auto mb-1" />
                <p className="text-xs text-charcoal-400 uppercase">Room Size</p>
                <p className="font-bold text-charcoal-800">{room.size} m²</p>
              </div>
              <div>
                <Users size={20} className="text-gold-500 mx-auto mb-1" />
                <p className="text-xs text-charcoal-400 uppercase">Capacity</p>
                <p className="font-bold text-charcoal-800">{room.capacity.adults} Adults, {room.capacity.children} Child</p>
              </div>
              <div>
                <Star size={20} className="text-gold-500 mx-auto mb-1 fill-gold-500" />
                <p className="text-xs text-charcoal-400 uppercase">Rating</p>
                <p className="font-bold text-charcoal-800">{room.rating} / 5.0</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-8 border border-charcoal-100 shadow-card">
              <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-4">Overview</h3>
              <p className="text-charcoal-600 leading-relaxed mb-6">{room.description}</p>
              
              <h4 className="font-serif font-semibold text-charcoal-900 mb-3">Room Highlights</h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-6">
                {room.highlights.map((h, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-charcoal-700">
                    <Check size={16} className="text-gold-500" /> {h}
                  </li>
                ))}
              </ul>
            </div>

            {/* Amenities */}
            <div className="bg-white p-8 border border-charcoal-100 shadow-card">
              <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-6">Included Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {room.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-3 p-3 bg-charcoal-50 border border-charcoal-100">
                    <div className="w-2 h-2 rounded-full bg-gold-500" />
                    <span className="text-sm font-medium text-charcoal-700">{a}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Booking Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 bg-white p-6 border border-charcoal-200 shadow-luxury space-y-6">
              <div className="border-b border-charcoal-100 pb-4">
                <p className="text-xs font-semibold text-gold-600 uppercase tracking-widest">Reserve Your Stay</p>
                <p className="text-2xl font-serif font-bold text-charcoal-900 mt-1">{fmt(room.price)} <span className="text-xs font-sans text-charcoal-400 font-normal">/ night</span></p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="form-label">Check-In Date</label>
                  <input type="date" value={dates.checkIn} onChange={(e) => setDates({ ...dates, checkIn: e.target.value })} className="form-input" />
                </div>
                <div>
                  <label className="form-label">Check-Out Date</label>
                  <input type="date" value={dates.checkOut} onChange={(e) => setDates({ ...dates, checkOut: e.target.value })} className="form-input" />
                </div>
                <div>
                  <label className="form-label">Guests</label>
                  <select value={dates.guests} onChange={(e) => setDates({ ...dates, guests: e.target.value })} className="form-input">
                    {[1, 2, 3, 4].map((g) => (
                      <option key={g} value={g}>{g} Guest{g > 1 ? "s" : ""}</option>
                    ))}
                  </select>
                </div>
              </div>

              <button onClick={() => navigate("/booking", { state: { roomId: room.id, ...dates } })} className="btn-gold w-full text-sm py-4">
                Proceed to Booking
              </button>

              <div className="space-y-3 pt-4 border-t border-charcoal-100 text-xs text-charcoal-500">
                <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-gold-600" /> Best Rate Guaranteed</div>
                <div className="flex items-center gap-2"><Calendar size={16} className="text-gold-600" /> Free cancellation up to 72h before</div>
                <div className="flex items-center gap-2"><Phone size={16} className="text-gold-600" /> 24/7 Personal Concierge</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
