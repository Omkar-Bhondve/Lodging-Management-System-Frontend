import { Link } from "react-router-dom";
import { Hotel, Phone, Mail, MapPin, Share2, Globe, Video, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal-900 text-charcoal-300">
      {/* Newsletter */}
      <div className="bg-gold-600 py-12">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="text-2xl md:text-3xl font-serif font-bold text-white mb-2">Stay in the Loop</h3>
          <p className="text-gold-100 text-sm mb-6">Subscribe for exclusive offers, special packages, and seasonal updates.</p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input type="email" placeholder="Your email address" className="flex-1 px-4 py-3 bg-white text-charcoal-800 text-sm focus:outline-none placeholder:text-charcoal-400" />
            <button type="submit" className="btn-white text-xs whitespace-nowrap">Subscribe</button>
          </form>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-gold-500 flex items-center justify-center">
                <Hotel className="text-white" size={18} />
              </div>
              <div>
                <span className="font-serif font-bold text-white block">LodgeFlow</span>
                <span className="text-xs text-gold-400 tracking-widest uppercase">Grand Hotel</span>
              </div>
            </div>
            <p className="text-sm text-charcoal-400 leading-relaxed mb-5">A sanctuary of elegance in the heart of Pune. 15 years of exceptional hospitality, world-class dining, and unforgettable stays.</p>
            <div className="flex gap-3">
              {[Share2, Globe, Video, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 border border-charcoal-700 flex items-center justify-center text-charcoal-400 hover:border-gold-500 hover:text-gold-500 transition-colors">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {[["Home", "/"], ["Rooms & Suites", "/rooms"], ["Amenities", "/amenities"], ["Gallery", "/gallery"], ["Special Offers", "/offers"], ["About Us", "/about"], ["Contact", "/contact"], ["Book Now", "/booking"]].map(([label, to]) => (
                <li key={to}><Link to={to} className="text-sm text-charcoal-400 hover:text-gold-400 transition-colors">{label}</Link></li>
              ))}
            </ul>
          </div>

          {/* Room Types */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-5">Accommodations</h4>
            <ul className="space-y-3">
              {["Superior Deluxe Room", "Executive King Room", "Grand Suite", "Honeymoon Suite", "Presidential Suite", "Garden Pool Villa", "Sky Penthouse"].map((r) => (
                <li key={r}><Link to="/rooms" className="text-sm text-charcoal-400 hover:text-gold-400 transition-colors">{r}</Link></li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold text-sm tracking-widest uppercase mb-5">Contact</h4>
            <div className="space-y-4">
              <div className="flex gap-3"><MapPin className="text-gold-500 flex-shrink-0 mt-1" size={16} /><p className="text-sm text-charcoal-400">123, MG Road, Koregaon Park, Pune, Maharashtra – 411001</p></div>
              <div className="flex gap-3"><Phone className="text-gold-500 flex-shrink-0" size={16} /><a href="tel:+912067123456" className="text-sm text-charcoal-400 hover:text-gold-400">+91 20 6712 3456</a></div>
              <div className="flex gap-3"><Mail className="text-gold-500 flex-shrink-0" size={16} /><a href="mailto:reservations@lodgeflow.com" className="text-sm text-charcoal-400 hover:text-gold-400">reservations@lodgeflow.com</a></div>
            </div>
            <div className="mt-6 bg-charcoal-800 p-4">
              <p className="text-xs text-charcoal-400 uppercase tracking-wider mb-1">Check-in / Check-out</p>
              <p className="text-sm text-white">2:00 PM / 12:00 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-charcoal-800">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-charcoal-500">© 2026 LodgeFlow Grand Hotel. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms & Conditions", "Cookie Policy"].map((l) => (
              <a key={l} href="#" className="text-xs text-charcoal-500 hover:text-gold-400 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
