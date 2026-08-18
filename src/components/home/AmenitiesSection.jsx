import { Waves, Sparkles, UtensilsCrossed, Dumbbell, Briefcase, Wine, Star, Car } from "lucide-react";
import { amenities } from "../../data/mockData";
import { Link } from "react-router-dom";

const icons = { Waves, Sparkles, UtensilsCrossed, Dumbbell, Briefcase, Wine, Star, Car };

export default function AmenitiesSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="section-tag justify-center">
            <span className="w-8 h-px bg-gold-400" />
            World-Class Facilities
            <span className="w-8 h-px bg-gold-400" />
          </span>
          <h2 className="section-title mb-4">Hotel Amenities</h2>
          <p className="section-subtitle mx-auto text-center">
            Every facility at LodgeFlow Grand is designed to exceed your expectations and elevate your stay.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {amenities.map((a) => {
            const Icon = icons[a.icon] || Star;
            return (
              <div key={a.id} className="group text-center p-6 border border-charcoal-100 hover:border-gold-300 hover:shadow-card transition-all duration-300 cursor-pointer">
                <div className="w-14 h-14 bg-gold-50 group-hover:bg-gold-100 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <Icon className="text-gold-600" size={22} />
                </div>
                <h3 className="font-serif font-semibold text-charcoal-800 text-sm mb-2">{a.name}</h3>
                <p className="text-xs text-charcoal-400 leading-relaxed line-clamp-3">{a.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <Link to="/amenities" className="btn-gold inline-flex">Explore All Amenities</Link>
        </div>
      </div>
    </section>
  );
}
