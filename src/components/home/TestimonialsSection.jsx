import { useState } from "react";
import { testimonials } from "../../data/mockData";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visible = testimonials.slice(current, current + 3);

  return (
    <section className="py-20 bg-charcoal-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-[200px] font-serif text-gold-400">"</div>
        <div className="absolute bottom-10 right-10 text-[200px] font-serif text-gold-400 rotate-180">"</div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <span className="section-tag justify-center text-gold-400">
            <span className="w-8 h-px bg-gold-400" />
            Guest Stories
            <span className="w-8 h-px bg-gold-400" />
          </span>
          <h2 className="section-title text-white mb-4">What Our Guests Say</h2>
          <p className="section-subtitle text-charcoal-400 mx-auto text-center">
            Real experiences from our cherished guests. Over 2,800 five-star reviews and counting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-charcoal-800 border border-charcoal-700 p-6 hover:border-gold-600/50 transition-colors duration-300 relative">
              <Quote className="text-gold-500/20 absolute top-4 right-4" size={36} />
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map((n) => (
                  <Star key={n} size={13} className={n <= t.rating ? "text-gold-400 fill-gold-400" : "text-charcoal-600"} />
                ))}
              </div>
              <p className="text-charcoal-300 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center flex-shrink-0`}>
                  <span className="text-xs font-bold text-white">{t.avatar}</span>
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-charcoal-500 text-xs">{t.location} · {t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Overall rating */}
        <div className="text-center">
          <div className="inline-flex items-center gap-4 bg-charcoal-800 border border-charcoal-700 px-8 py-4">
            <div>
              <p className="text-4xl font-bold text-gold-400">4.9</p>
              <div className="flex gap-1 justify-center mt-1">
                {[1,2,3,4,5].map((n) => <Star key={n} size={12} className="text-gold-400 fill-gold-400" />)}
              </div>
            </div>
            <div className="w-px h-12 bg-charcoal-700" />
            <div className="text-left">
              <p className="text-white font-semibold">Outstanding</p>
              <p className="text-charcoal-400 text-sm">Based on 2,847 verified reviews</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
