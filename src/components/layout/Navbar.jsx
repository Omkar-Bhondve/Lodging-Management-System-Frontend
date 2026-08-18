import { useState, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Hotel, Menu, X, Heart, Phone } from "lucide-react";
import { useSelector } from "react-redux";

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms" },
  { to: "/amenities", label: "Amenities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/offers", label: "Offers" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const wishCount = useSelector((s) => s.wishlist.items.length);
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  const navBg = scrolled || !isHome ? "bg-charcoal-900 shadow-luxury" : "bg-transparent";
  const textColor = "text-white";

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${navBg}`}>
        {/* Top strip */}
        {!scrolled && isHome && (
          <div className="bg-gold-600 text-white text-center py-1.5 text-xs tracking-widest font-medium uppercase hidden md:block">
            🏆 Voted Best Luxury Hotel in Pune 2024 – Book Direct & Save 15%
          </div>
        )}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-9 h-9 bg-gold-500 flex items-center justify-center">
                <Hotel className="text-white" size={20} />
              </div>
              <div>
                <span className="text-lg font-serif font-bold text-white block leading-tight">LodgeFlow</span>
                <span className="text-xs text-gold-400 tracking-[0.2em] uppercase hidden sm:block">Grand Hotel</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {links.map(({ to, label }) => (
                <NavLink key={to} to={to} end={to === "/"}
                  className={({ isActive }) =>
                    `nav-link ${textColor} ${isActive ? "text-gold-400 border-b border-gold-400 pb-0.5" : "hover:text-gold-400"}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            {/* Right CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link to="/wishlist" className="relative p-2 text-white hover:text-gold-400 transition-colors">
                <Heart size={18} />
                {wishCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{wishCount}</span>
                )}
              </Link>
              <Link to="/booking" className="btn-gold text-xs px-5 py-2.5">Book Now</Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-white">
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-0 z-40 bg-charcoal-900 pt-20 px-6 lg:hidden animate-fade-in overflow-y-auto">
          <div className="flex flex-col gap-6 py-8">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} end={to === "/"}
                className={({ isActive }) =>
                  `text-2xl font-serif font-semibold transition-colors ${isActive ? "text-gold-400" : "text-white hover:text-gold-400"}`
                }
              >
                {label}
              </NavLink>
            ))}
            <Link to="/booking" className="btn-gold mt-4 text-sm">Book Your Stay</Link>
            <div className="flex items-center gap-2 text-charcoal-400 text-sm mt-2">
              <Phone size={14} className="text-gold-500" />
              <span>+91 20 6712 3456</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
