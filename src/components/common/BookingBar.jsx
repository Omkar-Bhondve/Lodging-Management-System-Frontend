import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Calendar, Users, Search } from "lucide-react";

export default function BookingBar({ className = "" }) {
  const navigate = useNavigate();
  const today = new Date().toISOString().split("T")[0];
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [form, setForm] = useState({ checkIn: today, checkOut: tomorrow, guests: 2, rooms: 1 });

  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  return (
    <div className={`bg-white shadow-luxury ${className}`}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 sm:divide-x divide-charcoal-100">
        {/* Check In */}
        <div className="p-4 lg:p-5">
          <label className="form-label flex items-center gap-1.5"><Calendar size={12} className="text-gold-500" /> Check-In</label>
          <input type="date" min={today} value={form.checkIn} onChange={(e) => set("checkIn", e.target.value)}
            className="w-full text-sm font-semibold text-charcoal-800 focus:outline-none bg-transparent cursor-pointer" />
        </div>
        {/* Check Out */}
        <div className="p-4 lg:p-5">
          <label className="form-label flex items-center gap-1.5"><Calendar size={12} className="text-gold-500" /> Check-Out</label>
          <input type="date" min={form.checkIn} value={form.checkOut} onChange={(e) => set("checkOut", e.target.value)}
            className="w-full text-sm font-semibold text-charcoal-800 focus:outline-none bg-transparent cursor-pointer" />
        </div>
        {/* Guests */}
        <div className="p-4 lg:p-5">
          <label className="form-label flex items-center gap-1.5"><Users size={12} className="text-gold-500" /> Guests</label>
          <select value={form.guests} onChange={(e) => set("guests", e.target.value)}
            className="w-full text-sm font-semibold text-charcoal-800 focus:outline-none bg-transparent cursor-pointer">
            {[1,2,3,4,5,6].map((n) => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
          </select>
        </div>
        {/* Rooms */}
        <div className="p-4 lg:p-5">
          <label className="form-label flex items-center gap-1.5"><Search size={12} className="text-gold-500" /> Rooms</label>
          <select value={form.rooms} onChange={(e) => set("rooms", e.target.value)}
            className="w-full text-sm font-semibold text-charcoal-800 focus:outline-none bg-transparent cursor-pointer">
            {[1,2,3,4].map((n) => <option key={n} value={n}>{n} Room{n > 1 ? "s" : ""}</option>)}
          </select>
        </div>
        {/* CTA */}
        <div className="p-3 lg:p-2 flex items-center">
          <button onClick={() => navigate("/booking", { state: form })} className="btn-gold w-full justify-center text-xs py-4">
            Check Availability
          </button>
        </div>
      </div>
    </div>
  );
}
