import { gallery } from "../../data/mockData";
import { Link } from "react-router-dom";

export default function GalleryStrip() {
  const shown = gallery.slice(0, 6);
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="section-tag">
              <span className="w-8 h-px bg-gold-400" /> Our Gallery
            </span>
            <h2 className="section-title">A Visual Journey</h2>
          </div>
          <Link to="/gallery" className="btn-outline-gold text-xs hidden sm:inline-flex">View Full Gallery</Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {shown.map((item, i) => (
            <div key={item.id}
              className={`relative overflow-hidden group cursor-pointer ${i === 0 ? "col-span-2 md:col-span-1 row-span-2" : ""}`}
              style={{ height: i === 0 ? "400px" : "192px" }}>
              <img src={item.src} alt={item.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300 flex items-end p-4">
                <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-xs text-gold-400 uppercase tracking-widest">{item.category}</span>
                  <p className="text-white font-serif font-semibold">{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-6 sm:hidden">
          <Link to="/gallery" className="btn-outline-gold text-xs">View Full Gallery</Link>
        </div>
      </div>
    </section>
  );
}
