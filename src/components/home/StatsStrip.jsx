import { stats } from "../../data/mockData";
export default function StatsStrip() {
  return (
    <section className="bg-charcoal-900 py-12">
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(({ label, value }) => (
          <div key={label} className="text-center">
            <p className="text-4xl font-serif font-bold text-gold-400 mb-1">{value}</p>
            <p className="text-xs text-charcoal-400 uppercase tracking-widest">{label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
