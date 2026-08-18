import { Link } from "react-router-dom";
import { rooms } from "../../data/mockData";
import RoomCard from "../common/RoomCard";
import { ArrowRight } from "lucide-react";

export default function FeaturedRooms() {
  const featured = rooms.slice(0, 4);
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-tag justify-center">
            <span className="w-8 h-px bg-gold-400" />
            Our Accommodations
            <span className="w-8 h-px bg-gold-400" />
          </span>
          <h2 className="section-title mb-4">Rooms & Suites</h2>
          <p className="section-subtitle mx-auto text-center">
            From intimate deluxe rooms to sprawling villas, each space is a testament to thoughtful design and absolute comfort.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {featured.map((room) => <RoomCard key={room.id} room={room} />)}
        </div>

        <div className="text-center">
          <Link to="/rooms" className="btn-outline-gold inline-flex items-center gap-2">
            View All Accommodations <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
