import { useSelector } from "react-redux";
import { rooms } from "../data/mockData";
import RoomCard from "../components/common/RoomCard";
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const wishlistIds = useSelector((s) => s.wishlist.items);
  const lovedRooms = rooms.filter((r) => wishlistIds.includes(r.id));

  return (
    <div className="pt-24 pb-20 max-w-7xl mx-auto px-6">
      <div className="text-center mb-12">
        <span className="section-tag justify-center">Saved Accommodations</span>
        <h1 className="text-4xl font-serif font-bold text-charcoal-900">Your Saved Wishlist ({lovedRooms.length})</h1>
      </div>

      {lovedRooms.length === 0 ? (
        <div className="text-center py-20 bg-white border border-charcoal-100 p-8 shadow-card">
          <Heart size={48} className="text-charcoal-300 mx-auto mb-4" />
          <h2 className="text-xl font-serif font-bold text-charcoal-800 mb-2">Your wishlist is empty</h2>
          <p className="text-charcoal-500 text-sm mb-6">Save your favorite rooms and suites to view them later.</p>
          <Link to="/rooms" className="btn-gold">Explore Rooms</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {lovedRooms.map((room) => (
            <RoomCard key={room.id} room={room} />
          ))}
        </div>
      )}
    </div>
  );
}
