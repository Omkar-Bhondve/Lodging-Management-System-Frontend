import { amenities } from "../data/mockData";
import { Waves, Sparkles, UtensilsCrossed, Dumbbell, Briefcase, Wine, Star, Car } from "lucide-react";
import { Link } from "react-router-dom";

const icons = { Waves, Sparkles, UtensilsCrossed, Dumbbell, Briefcase, Wine, Star, Car };

export default function AmenitiesPage() {
  return (
    <div className="pt-20">
      <div className="relative h-64 md:h-80">
        <img src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1400&q=80" alt="Amenities" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <span className="section-tag text-gold-400 justify-center"><span className="w-8 h-px bg-gold-400" /> World-Class Facilities <span className="w-8 h-px bg-gold-400" /></span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">Hotel Amenities</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {amenities.map((a) => {
            const Icon = icons[a.icon] || Star;
            return (
              <div key={a.id} className="bg-white border border-charcoal-100 shadow-card flex flex-col md:flex-row overflow-hidden group">
                <div className="md:w-1/2 h-56 md:h-auto relative overflow-hidden">
                  <img src={a.image} alt={a.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="md:w-1/2 p-6 flex flex-col justify-between">
                  <div>
                    <div className="w-10 h-10 bg-gold-50 text-gold-600 flex items-center justify-center mb-3">
                      <Icon size={20} />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-2">{a.name}</h3>
                    <p className="text-charcoal-500 text-sm leading-relaxed">{a.desc}</p>
                  </div>
                  <div className="mt-4 pt-4 border-t border-charcoal-100">
                    <span className="text-xs text-gold-600 font-semibold tracking-wider uppercase">Open Daily for Guests</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
