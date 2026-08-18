import { Link } from "react-router-dom";
import { ChevronDown, Star, Award, Users } from "lucide-react";
import BookingBar from "../common/BookingBar";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col">
      {/* Background */}
      <div className="absolute inset-0">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1800&q=90"
          alt="LodgeFlow Grand Hotel" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-4 pt-32 pb-20">
        {/* Tag */}
        <div className="flex items-center gap-2 text-gold-400 text-xs tracking-[0.3em] uppercase mb-5 animate-fade-up">
          <Star size={12} className="fill-gold-400" />
          <span>Voted Best Luxury Hotel in Pune</span>
          <Star size={12} className="fill-gold-400" />
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-white leading-none mb-4 animate-fade-up" style={{ animationDelay: "0.1s" }}>
          Where Luxury
          <span className="block text-gold-400 italic">Meets Comfort</span>
        </h1>

        <p className="text-charcoal-200 text-base md:text-xl max-w-2xl leading-relaxed mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Experience the finest hospitality at the heart of Pune. Indulge in world-class amenities,
          Michelin-inspired cuisine, and personalised service that anticipates your every need.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-up" style={{ animationDelay: "0.3s" }}>
          <Link to="/booking" className="btn-gold px-10 py-4 text-sm shadow-gold">Reserve Your Suite</Link>
          <Link to="/rooms" className="btn-outline-white px-10 py-4 text-sm">Explore Rooms</Link>
        </div>

        {/* Trust badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          {[
            { icon: Star, label: "4.9 / 5 Rating", sub: "2,847 Reviews" },
            { icon: Award, label: "28 Awards", sub: "International Recognition" },
            { icon: Users, label: "50,000+", sub: "Happy Guests" },
          ].map(({ icon: Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-2 text-white">
              <div className="w-8 h-8 bg-gold-500/20 border border-gold-500/30 flex items-center justify-center">
                <Icon className="text-gold-400" size={15} />
              </div>
              <div className="text-left">
                <p className="text-sm font-bold leading-none">{label}</p>
                <p className="text-xs text-charcoal-300">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Booking Bar */}
      <div className="relative z-10 max-w-6xl mx-auto w-full px-4 -mb-8">
        <BookingBar />
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 animate-float">
        <ChevronDown className="text-white/60" size={28} />
      </div>
    </section>
  );
}
