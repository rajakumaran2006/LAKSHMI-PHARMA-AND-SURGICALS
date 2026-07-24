import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronDown,
  Search,
  MapPin,
  ShoppingCart,
  Upload,
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Phone,
  Mail,
} from "lucide-react";

export const GreenCross = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15 7H20C20.5523 7 21 7.44772 21 8V16C21 16.5523 20.5523 17 20 17H15V20.5C15 21.3284 14.3284 22 13.5 22H10.5C9.67157 22 9 21.3284 9 20.5V17H4C3.44772 17 3 16.5523 3 16V8C3 7.44772 3.44772 7 4 7H9V3.5C9 2.67157 9.67157 2 10.5 2H13.5C14.3284 2 15 2.67157 15 3.5V7Z"
      fill="#0b684c"
    />
    <path d="M12 2C12 2 16 7 21 12" stroke="#dcf328" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate();
  const [searchValue, setSearchValue] = useState("");

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchValue.trim())}`);
    } else {
      navigate("/products");
    }
  };

  return (
    <div className="min-h-screen font-sans bg-white flex flex-col">
      {/* Navigation */}
      <div className="px-6 py-4 fixed top-0 w-full z-50">
        <nav className="bg-white/90 backdrop-blur-md rounded-full px-6 py-3.5 flex items-center justify-between shadow-[0_8px_30px_rgba(0,0,0,0.06)] max-w-7xl mx-auto border border-gray-100">
          {/* Left Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <GreenCross />
            <span className="text-xl font-bold text-gray-900  uppercase tracking-tight">Lakshmi Pharma</span>
          </Link>

          {/* Center Navigation Links with hover-pill capsule style */}
          <div className="hidden md:flex items-center gap-1 bg-gray-50/70 border border-gray-100/50 p-1 rounded-full">
            <Link to="/" className="text-xs font-semibold text-gray-700 hover:text-brand-green hover:bg-white px-4 py-2 rounded-full transition-all">
              Home
            </Link>
            <Link to="/products" className="text-xs font-semibold text-gray-700 hover:text-brand-green hover:bg-white px-4 py-2 rounded-full transition-all">
              Products
            </Link>
            <Link to="/pitch" className="text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-100 px-4 py-2 rounded-full transition-all flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping"></span>
              Pitch Deck
            </Link>
            <div className="relative group">
              <button className="flex items-center gap-1 text-xs font-semibold text-gray-700 hover:text-brand-green hover:bg-white px-4 py-2 rounded-full transition-all cursor-pointer">
                Categories <ChevronDown size={12} className="text-gray-400 group-hover:rotate-180 transition-transform duration-300" />
              </button>
              {/* Dropdown Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-52 bg-white border border-gray-100 rounded-3xl shadow-xl py-2.5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link to="/products?category=Health%20Monitoring" className="block px-5 py-2.5 text-xs text-gray-700 hover:bg-brand-green/5 hover:text-brand-green font-semibold transition-colors">
                  Health Monitoring
                </Link>
                <Link to="/products?category=Mobility%20Equipment" className="block px-5 py-2.5 text-xs text-gray-700 hover:bg-brand-green/5 hover:text-brand-green font-semibold transition-colors">
                  Mobility Equipment
                </Link>
                <Link to="/products?category=Patient%20Care" className="block px-5 py-2.5 text-xs text-gray-700 hover:bg-brand-green/5 hover:text-brand-green font-semibold transition-colors">
                  Patient Care
                </Link>
                <Link to="/products?category=First%20Aid" className="block px-5 py-2.5 text-xs text-gray-700 hover:bg-brand-green/5 hover:text-brand-green font-semibold transition-colors">
                  First Aid
                </Link>
              </div>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-4">
            {/* Search Input */}
            <form onSubmit={handleSearchSubmit} className="hidden lg:flex w-48 relative">
              <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={14} />
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="w-full bg-gray-50 border border-gray-150 rounded-full py-2 pl-9 pr-3 text-[11px] focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
              />
            </form>

            {/* Location Select */}
            <div className="hidden xl:flex items-center gap-1.5 text-gray-700">
              <MapPin size={16} className="text-gray-400" />
              <div className="text-[10px] leading-tight">
                <p className="text-gray-400 font-medium">Location</p>
                <p className="font-bold text-gray-800 flex items-center gap-0.5">
                  Chidambaram <ChevronDown size={10} className="text-gray-400" />
                </p>
              </div>
            </div>

            {/* Shopping Cart */}
            <Link to="/products" className="relative p-2 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors">
              <ShoppingCart size={18} className="text-gray-700" />
              <span className="absolute -top-1.5 -right-1.5 bg-brand-green text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                0
              </span>
            </Link>

            {/* CTA Buttons */}
            <div className="flex items-center gap-2">
              <button 
                onClick={() => navigate("/products")}
                className="hidden sm:inline-flex bg-brand-green text-white px-5 py-2.5 rounded-2xl text-[11px] font-bold hover:bg-[#084d38] active:scale-[0.98] transition-all shadow-sm"
              >
                Upload Prescription
              </button>
              <a 
                href="#footer"
                className="hidden sm:inline-flex border border-gray-200 text-gray-700 px-5 py-2.5 rounded-2xl text-[11px] font-bold hover:bg-gray-50 active:scale-[0.98] transition-all"
              >
                Contact Us
              </a>
            </div>
          </div>
        </nav>
      </div>

      <div className="flex-1">
        {children}
      </div>

      {/* Footer */}
      <footer className="bg-gray-50 pt-16 pb-8 px-6 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <GreenCross />
              <span className="text-xl font-bold text-gray-900 tracking-tight">Lakshmi Pharma</span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Your trusted online store for medical equipment and surgical supplies. Consult doctors online and get doorstep delivery.
            </p>
            <div className="flex items-center gap-4 text-gray-400">
              <a href="#" className="hover:text-brand-green transition-colors"><Facebook size={20} /></a>
              <a href="#" className="hover:text-brand-green transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-brand-green transition-colors"><Instagram size={20} /></a>
              <a href="#" className="hover:text-brand-green transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Quick Links</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#" className="hover:text-brand-green transition-colors">About Us</a></li>
              <li><Link to="/products" className="hover:text-brand-green transition-colors">Shop Products</Link></li>
              <li><Link to="/pitch" className="hover:text-brand-green transition-colors">Pitch Presentation</Link></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Upload Prescription</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors font-medium">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Support</h4>
            <ul className="space-y-4 text-gray-600">
              <li><a href="#" className="hover:text-brand-green transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Return Policy</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-gray-900 mb-6">Contact Info</h4>
            <ul className="space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-green shrink-0 mt-0.5" />
                <span>123 Health Avenue, Medical District, Dhaka City</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brand-green shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brand-green shrink-0" />
                <span>support@lakshmipharma.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Lakshmi Pharma & Surgicals. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-brand-green transition-colors">Privacy</a>
            <a href="#" className="hover:text-brand-green transition-colors">Terms</a>
            <a href="#" className="hover:text-brand-green transition-colors">Sitemap</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
