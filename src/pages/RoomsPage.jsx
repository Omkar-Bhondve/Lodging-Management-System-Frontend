import { useSelector, useDispatch } from "react-redux";
import { setFilter, setSearch, clearFilters } from "../features/rooms/roomsSlice";
import RoomCard from "../components/common/RoomCard";
import BookingBar from "../components/common/BookingBar";
import { Search, SlidersHorizontal, X } from "lucide-react";

const TYPES = ["Deluxe", "Executive", "Suite", "Villa", "Penthouse"];
const BUDGETS = [{ label: "Any Budget", value: 100000 }, { label: "Under ₹10,000", value: 10000 }, { label: "Under ₹20,000", value: 20000 }, { label: "Under ₹40,000", value: 40000 }];

export default function RoomsPage() {
  const dispatch = useDispatch();
  const { filtered, filters, search, all } = useSelector((s) => s.rooms);

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-64 md:h-80">
        <img src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1400&q=80"
          alt="Rooms" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/55 flex flex-col items-center justify-center text-center px-4">
          <span className="section-tag text-gold-400 justify-center">
            <span className="w-8 h-px bg-gold-400" /> Accommodations <span className="w-8 h-px bg-gold-400" />
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">Rooms & Suites</h1>
          <p className="text-charcoal-200 mt-3 text-sm md:text-base max-w-xl">
            {all.length} curated accommodations — from intimate retreats to lavish residences.
          </p>
        </div>
      </div>

      {/* Booking Bar */}
      <div className="max-w-6xl mx-auto px-4 -mt-6 mb-10 relative z-10">
        <BookingBar />
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-20">
        {/* Filters */}
        <div className="bg-white border border-charcoal-100 p-5 mb-8 shadow-card">
          <div className="flex flex-col md:flex-row md:items-center gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-charcoal-400" size={15} />
              <input type="text" placeholder="Search rooms..." value={search}
                onChange={(e) => dispatch(setSearch(e.target.value))}
                className="form-input pl-9" />
            </div>

            {/* Type filter */}
            <div className="flex gap-2 flex-wrap">
              <button onClick={() => dispatch(setFilter({ type: "" }))}
                className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase border transition-colors ${!filters.type ? "bg-gold-600 text-white border-gold-600" : "border-charcoal-200 text-charcoal-600 hover:border-gold-400"}`}>
                All Types
              </button>
              {TYPES.map((t) => (
                <button key={t} onClick={() => dispatch(setFilter({ type: filters.type === t ? "" : t }))}
                  className={`px-4 py-2 text-xs font-semibold tracking-wider uppercase border transition-colors ${filters.type === t ? "bg-gold-600 text-white border-gold-600" : "border-charcoal-200 text-charcoal-600 hover:border-gold-400"}`}>
                  {t}
                </button>
              ))}
            </div>

            {/* Budget */}
            <select value={filters.priceMax} onChange={(e) => dispatch(setFilter({ priceMax: Number(e.target.value) }))}
              className="form-input w-auto cursor-pointer">
              {BUDGETS.map((b) => <option key={b.value} value={b.value}>{b.label}</option>)}
            </select>

            {/* Clear */}
            {(filters.type || filters.priceMax < 100000 || search) && (
              <button onClick={() => dispatch(clearFilters())}
                className="flex items-center gap-1 text-sm text-red-500 hover:text-red-700 whitespace-nowrap">
                <X size={14} /> Clear
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-charcoal-500">
            Showing <span className="font-bold text-charcoal-800">{filtered.length}</span> accommodations
          </p>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-4xl mb-4">🏨</p>
            <h3 className="font-serif font-bold text-xl text-charcoal-700 mb-2">No rooms match your search</h3>
            <p className="text-charcoal-400 text-sm mb-6">Try adjusting your filters or budget.</p>
            <button onClick={() => dispatch(clearFilters())} className="btn-gold">Clear Filters</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((room) => <RoomCard key={room.id} room={room} />)}
          </div>
        )}
      </div>
    </div>
  );
}
