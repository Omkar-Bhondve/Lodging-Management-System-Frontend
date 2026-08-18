import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { rooms } from "../data/mockData";
import { CheckCircle, Calendar, CreditCard, ShieldCheck } from "lucide-react";

const fmt = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

export default function BookingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};

  const [selectedRoomId, setSelectedRoomId] = useState(state.roomId || rooms[0].id);
  const [form, setForm] = useState({
    name: "", email: "", phone: "", checkIn: state.checkIn || "", checkOut: state.checkOut || "",
    guests: state.guests || 2, specialRequest: "", paymentMethod: "Card",
  });
  const [confirmed, setConfirmed] = useState(false);

  const room = rooms.find((r) => r.id === selectedRoomId) || rooms[0];

  const handleBooking = (e) => {
    e.preventDefault();
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="pt-32 pb-20 max-w-2xl mx-auto px-6 text-center">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} />
        </div>
        <span className="badge-gold mb-3">Booking Confirmed #LF-{Math.floor(100000 + Math.random() * 900000)}</span>
        <h1 className="text-4xl font-serif font-bold text-charcoal-900 mb-4">Reservation Successful!</h1>
        <p className="text-charcoal-600 leading-relaxed mb-8">
          Thank you, <strong className="text-charcoal-900">{form.name}</strong>. Your stay at <strong className="text-charcoal-900">LodgeFlow Grand Hotel</strong> for the <strong className="text-gold-600">{room.name}</strong> is confirmed. A confirmation email has been sent to <strong>{form.email}</strong>.
        </p>

        <div className="bg-white border border-charcoal-200 p-6 text-left mb-8 space-y-3 shadow-card">
          <div className="flex justify-between border-b border-charcoal-100 pb-2">
            <span className="text-xs text-charcoal-400 uppercase">Room</span>
            <span className="text-sm font-bold text-charcoal-800">{room.name}</span>
          </div>
          <div className="flex justify-between border-b border-charcoal-100 pb-2">
            <span className="text-xs text-charcoal-400 uppercase">Total Amount Paid</span>
            <span className="text-sm font-bold text-gold-600">{fmt(room.price)}</span>
          </div>
        </div>

        <button onClick={() => navigate("/")} className="btn-gold">Back to Homepage</button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-10">
        <span className="section-tag justify-center">Direct Reservation</span>
        <h1 className="text-4xl font-serif font-bold text-charcoal-900">Complete Your Reservation</h1>
      </div>

      <form onSubmit={handleBooking} className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Guest Details */}
        <div className="lg:col-span-2 space-y-8">
          {/* Room Selection */}
          <div className="bg-white p-6 border border-charcoal-200 shadow-card">
            <h2 className="text-xl font-serif font-bold text-charcoal-900 mb-4">1. Selected Room</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {rooms.slice(0, 4).map((r) => (
                <div key={r.id} onClick={() => setSelectedRoomId(r.id)} className={`p-4 border cursor-pointer transition-all ${selectedRoomId === r.id ? "border-gold-500 bg-gold-50/30" : "border-charcoal-200 hover:border-charcoal-300"}`}>
                  <h3 className="font-serif font-bold text-charcoal-900 text-sm">{r.name}</h3>
                  <p className="text-xs text-gold-600 font-bold mt-1">{fmt(r.price)} / night</p>
                </div>
              ))}
            </div>
          </div>

          {/* Guest Information */}
          <div className="bg-white p-6 border border-charcoal-200 shadow-card space-y-4">
            <h2 className="text-xl font-serif font-bold text-charcoal-900 mb-2">2. Guest Details</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Full Name *</label>
                <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" placeholder="Rahul Sharma" />
              </div>
              <div>
                <label className="form-label">Email Address *</label>
                <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-input" placeholder="rahul@gmail.com" />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="form-label">Phone Number *</label>
                <input type="tel" required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="form-input" placeholder="+91 98765 43210" />
              </div>
              <div>
                <label className="form-label">Special Requests</label>
                <input type="text" value={form.specialRequest} onChange={(e) => setForm({ ...form, specialRequest: e.target.value })} className="form-input" placeholder="High floor, late arrival, etc." />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white p-6 border border-charcoal-200 shadow-card">
            <h2 className="text-xl font-serif font-bold text-charcoal-900 mb-4">3. Payment Method</h2>
            <div className="grid grid-cols-3 gap-4">
              {["UPI / NetBanking", "Credit / Debit Card", "Pay at Hotel"].map((pm) => (
                <button type="button" key={pm} onClick={() => setForm({ ...form, paymentMethod: pm })} className={`p-4 border text-center text-xs font-semibold uppercase transition-all ${form.paymentMethod === pm ? "border-gold-500 bg-gold-50 text-gold-700" : "border-charcoal-200 text-charcoal-600"}`}>
                  {pm}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 border border-charcoal-200 shadow-luxury space-y-6 sticky top-28">
            <h2 className="text-xl font-serif font-bold text-charcoal-900 border-b border-charcoal-100 pb-3">Booking Summary</h2>
            <div className="flex items-center gap-4">
              <img src={room.images[0]} alt={room.name} className="w-20 h-20 object-cover" />
              <div>
                <h3 className="font-serif font-bold text-charcoal-900 text-sm">{room.name}</h3>
                <p className="text-xs text-gold-600 font-bold">{fmt(room.price)} / night</p>
              </div>
            </div>

            <div className="space-y-2 text-sm text-charcoal-600 border-t border-b border-charcoal-100 py-4">
              <div className="flex justify-between"><span>Room Rate:</span> <span>{fmt(room.price)}</span></div>
              <div className="flex justify-between"><span>Taxes & Fees (18%):</span> <span>{fmt(room.price * 0.18)}</span></div>
              <div className="flex justify-between font-bold text-charcoal-900 text-lg pt-2 border-t border-charcoal-100"><span>Total:</span> <span className="text-gold-600">{fmt(room.price * 1.18)}</span></div>
            </div>

            <button type="submit" className="btn-gold w-full py-4 text-xs">Confirm & Pay Now</button>

            <div className="flex items-center justify-center gap-2 text-xs text-charcoal-400">
              <ShieldCheck size={16} className="text-gold-500" /> 256-bit Encrypted Secure Booking
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
