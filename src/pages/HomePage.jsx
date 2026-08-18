import HeroSection from "../components/home/HeroSection";
import StatsStrip from "../components/home/StatsStrip";
import FeaturedRooms from "../components/home/FeaturedRooms";
import AmenitiesSection from "../components/home/AmenitiesSection";
import OffersSection from "../components/home/OffersSection";
import TestimonialsSection from "../components/home/TestimonialsSection";
import GalleryStrip from "../components/home/GalleryStrip";
import { hotelInfo } from "../data/mockData";
import { Link } from "react-router-dom";
import { Award, Phone } from "lucide-react";

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <StatsStrip />
      <FeaturedRooms />
      <AmenitiesSection />
      <OffersSection />
      <TestimonialsSection />
      <GalleryStrip />

      {/* Awards Banner */}
      <section className="py-12 bg-gold-600">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4 text-white">
              <Award size={36} className="text-white flex-shrink-0" />
              <div>
                <h3 className="font-serif font-bold text-xl">Recognised for Excellence</h3>
                <p className="text-gold-100 text-sm">Recipient of 28 prestigious hospitality awards</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              {hotelInfo.awards.map((a) => (
                <span key={a} className="bg-white/10 border border-white/20 text-white text-xs px-3 py-1.5 font-medium">{a}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-6">
          <span className="section-tag justify-center mb-3">
            <span className="w-8 h-px bg-gold-400" /> Book Your Stay <span className="w-8 h-px bg-gold-400" />
          </span>
          <h2 className="section-title mb-4">Ready for an Unforgettable Experience?</h2>
          <p className="section-subtitle mx-auto text-center mb-8">
            Reserve your room today and get exclusive benefits when you book directly with us — including complimentary breakfast and early check-in.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/booking" className="btn-gold px-10 py-4">Book Direct & Save 15%</Link>
            <a href="tel:+912067123456" className="btn-outline-gold inline-flex items-center gap-2">
              <Phone size={16} /> Call to Reserve
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
