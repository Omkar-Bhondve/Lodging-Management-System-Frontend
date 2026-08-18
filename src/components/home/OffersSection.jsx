import { offers } from "../../data/mockData";
import { Tag, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function OffersSection() {
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="section-tag justify-center">
            <span className="w-8 h-px bg-gold-400" />
            Exclusive Deals
            <span className="w-8 h-px bg-gold-400" />
          </span>
          <h2 className="section-title mb-4">Special Offers</h2>
          <p className="section-subtitle mx-auto text-center">Limited-time packages curated for every occasion.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {offers.map((offer) => (
            <div key={offer.id} className="group overflow-hidden relative cursor-pointer">
              <div className="relative h-52 overflow-hidden">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className={`absolute inset-0 bg-gradient-to-br ${offer.color} opacity-80`} />
                <div className="absolute inset-0 p-5 flex flex-col justify-between">
                  <div className="bg-white/20 backdrop-blur-sm px-3 py-1 text-white text-xs font-bold tracking-wider uppercase w-fit">
                    {offer.discount}
                  </div>
                  <div>
                    <h3 className="text-white font-serif font-bold text-lg mb-1">{offer.title}</h3>
                    <p className="text-white/80 text-xs">Valid till: {offer.validTill}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white border border-charcoal-100 p-4 group-hover:border-gold-300 transition-colors">
                <p className="text-sm text-charcoal-500 leading-relaxed mb-3">{offer.desc}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-gold-600">
                    <Tag size={12} />
                    Code: {offer.code}
                  </div>
                  <Link to="/booking" className="text-xs font-semibold text-charcoal-600 hover:text-gold-600 flex items-center gap-1 transition-colors">
                    Book <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
