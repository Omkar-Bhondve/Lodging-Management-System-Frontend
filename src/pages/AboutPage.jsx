import { hotelInfo, team, stats } from "../data/mockData";
import { Award, ShieldCheck, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="pt-20">
      <div className="relative h-64 md:h-96">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80" alt="About" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <span className="section-tag text-gold-400 justify-center"><span className="w-8 h-px bg-gold-400" /> Our Legacy <span className="w-8 h-px bg-gold-400" /></span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">About LodgeFlow Grand</h1>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 space-y-20">
        {/* Story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="section-tag">Established 2011</span>
            <h2 className="section-title mb-6">A Legacy of Pure Hospitality</h2>
            <p className="text-charcoal-600 leading-relaxed mb-4">
              Founded over 15 years ago, LodgeFlow Grand Hotel was created with a single vision: to redefine luxury hospitality in Pune by blending timeless Indian grace with contemporary luxury.
            </p>
            <p className="text-charcoal-600 leading-relaxed mb-6">
              Located in the vibrant Koregaon Park district, our property offers a tranquil sanctuary from the bustling city. From bespoke butler services to Michelin-inspired gastronomy, every detail is engineered for perfection.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="text-gold-500" size={24} />
                <span className="text-sm font-semibold text-charcoal-800">5-Star Certified</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="text-gold-500" size={24} />
                <span className="text-sm font-semibold text-charcoal-800">28 Excellence Awards</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=700&q=80" alt="Hotel Interior" className="shadow-luxury" />
          </div>
        </div>

        {/* Stats */}
        <div className="bg-charcoal-900 p-12 text-center text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-4xl font-serif font-bold text-gold-400 mb-1">{s.value}</p>
                <p className="text-xs text-charcoal-400 uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Leadership Team */}
        <div>
          <div className="text-center mb-12">
            <span className="section-tag justify-center">Leadership</span>
            <h2 className="section-title">Meet Our Executive Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.id} className="bg-white border border-charcoal-100 p-6 text-center shadow-card">
                <img src={member.image} alt={member.name} className="w-24 h-24 rounded-full mx-auto object-cover mb-4 border-2 border-gold-400" />
                <h3 className="font-serif font-bold text-charcoal-900 text-lg">{member.name}</h3>
                <p className="text-xs text-gold-600 font-semibold mb-1">{member.title}</p>
                <p className="text-xs text-charcoal-400">{member.exp} experience</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
