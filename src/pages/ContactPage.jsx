import { useState } from "react";
import { hotelInfo, faqs } from "../data/mockData";
import { Phone, Mail, MapPin, Send, HelpCircle, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  return (
    <div className="pt-20">
      <div className="relative h-64 md:h-80">
        <img src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1400&q=80" alt="Contact" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center px-4">
          <span className="section-tag text-gold-400 justify-center"><span className="w-8 h-px bg-gold-400" /> Get In Touch <span className="w-8 h-px bg-gold-400" /></span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-white">Contact Us</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 mb-20">
          {/* Contact Info */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-serif font-bold text-charcoal-900 mb-6">Reach Out To Us</h2>
              <p className="text-charcoal-600 text-sm leading-relaxed mb-6">
                Whether you have a reservation enquiry, feedback, or special requests, our concierge team is at your service 24 hours a day.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 bg-white border border-charcoal-100 shadow-card">
                <MapPin className="text-gold-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-charcoal-800 text-sm">Location</h3>
                  <p className="text-xs text-charcoal-500 mt-1">{hotelInfo.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white border border-charcoal-100 shadow-card">
                <Phone className="text-gold-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-charcoal-800 text-sm">Phone</h3>
                  <p className="text-xs text-charcoal-500 mt-1">{hotelInfo.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 bg-white border border-charcoal-100 shadow-card">
                <Mail className="text-gold-500 flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-charcoal-800 text-sm">Email</h3>
                  <p className="text-xs text-charcoal-500 mt-1">{hotelInfo.email}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 border border-charcoal-200 shadow-luxury">
            <h2 className="text-2xl font-serif font-bold text-charcoal-900 mb-6">Send Us A Message</h2>
            
            {sent && (
              <div className="mb-6 bg-emerald-50 border border-emerald-200 p-4 text-emerald-800 flex items-center gap-3">
                <CheckCircle size={20} className="text-emerald-600" />
                <span className="text-sm">Thank you for your message! Our concierge will respond within 2 hours.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Full Name *</label>
                  <input type="text" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="form-input" placeholder="Rahul Sharma" />
                </div>
                <div>
                  <label className="form-label">Email Address *</label>
                  <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="form-input" placeholder="rahul@example.com" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="form-label">Phone Number</label>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="form-input" placeholder="+91 98765 43210" />
                </div>
                <div>
                  <label className="form-label">Subject</label>
                  <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="form-input" placeholder="Reservation Inquiry" />
                </div>
              </div>

              <div>
                <label className="form-label">Message *</label>
                <textarea rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="form-input resize-none" placeholder="How can we assist you?" />
              </div>

              <button type="submit" className="btn-gold text-xs py-4 px-8">
                <Send size={14} /> Send Message
              </button>
            </form>
          </div>
        </div>

        {/* FAQs */}
        <div className="mt-20">
          <div className="text-center mb-12">
            <span className="section-tag justify-center">Got Questions?</span>
            <h2 className="section-title">Frequently Asked Questions</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white border border-charcoal-100 p-6 shadow-card">
                <h3 className="font-serif font-bold text-charcoal-900 text-base mb-2 flex items-start gap-2">
                  <HelpCircle size={18} className="text-gold-500 flex-shrink-0 mt-1" />
                  {faq.q}
                </h3>
                <p className="text-charcoal-600 text-sm leading-relaxed pl-6">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
