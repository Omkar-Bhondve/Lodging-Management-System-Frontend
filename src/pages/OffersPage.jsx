import { offers } from "../data/mockData";
import { Tag } from "lucide-react";
import { Link } from "react-router-dom";

export default function OffersPage() {
  return (
    <div className="pt-20">
      <div className="relative h-64 md:h-80">
        <img src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1400&q=80" alt="Offers" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <span className="section-tag text-gold-400 justify-center"><span className="w-8 h-px bg-gold-400" /> Exclusive Packages <span className="w-8 h-px bg-gold-400" /></span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">Special Offers</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {offers.map((offer) => (
            <div key={offer.id} className="bg-white border border-charcoal-100 shadow-card flex flex-col sm:flex-row overflow-hidden">
              <div className="sm:w-1/2 h-64 sm:h-auto relative">
                <img src={offer.image} alt={offer.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-gold-600 text-white text-xs font-bold px-3 py-1 uppercase">{offer.discount}</div>
              </div>
              <div className="sm:w-1/2 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif font-bold text-charcoal-900 mb-2">{offer.title}</h3>
                  <p className="text-xs text-gold-600 mb-3">Valid: {offer.validTill}</p>
                  <p className="text-charcoal-500 text-sm leading-relaxed mb-4">{offer.desc}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold text-charcoal-700 mb-4 bg-charcoal-50 p-2 border border-charcoal-100">
                    <Tag size={14} className="text-gold-500" /> Use Code: <span className="text-gold-600 font-mono">{offer.code}</span>
                  </div>
                  <Link to="/booking" className="btn-gold w-full text-center text-xs py-3">Claim Offer & Book</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
