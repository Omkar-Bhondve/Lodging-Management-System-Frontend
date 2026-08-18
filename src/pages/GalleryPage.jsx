import { useState } from "react";
import { gallery } from "../data/mockData";

const CATEGORIES = ["All", "Exterior", "Rooms", "Pool", "Dining", "Spa", "Bar", "Villa", "Fitness"];

export default function GalleryPage() {
  const [cat, setCat] = useState("All");
  const filtered = cat === "All" ? gallery : gallery.filter((g) => g.category === cat);

  return (
    <div className="pt-20">
      <div className="relative h-64 md:h-80">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80" alt="Gallery" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <span className="section-tag text-gold-400 justify-center"><span className="w-8 h-px bg-gold-400" /> Visual Tour <span className="w-8 h-px bg-gold-400" /></span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">Photo Gallery</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((c) => (
            <button key={c} onClick={() => setCat(c)} className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider transition-colors ${cat === c ? "bg-gold-600 text-white" : "bg-white border border-charcoal-200 text-charcoal-600 hover:border-gold-400"}`}>
              {c}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="relative h-72 overflow-hidden group cursor-pointer shadow-card">
              <img src={item.src} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-6 flex flex-col justify-end">
                <span className="text-xs text-gold-400 uppercase tracking-widest">{item.category}</span>
                <h3 className="text-lg font-serif font-bold text-white">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
