import { Link } from "react-router-dom";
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
  return (
    <div className="min-h-screen font-sans bg-white flex flex-col">
      {/* Navigation */}
      <div className="px-6 py-4 fixed top-0 w-full z-50">
        <nav className="bg-white rounded-full px-6 py-3 flex items-center justify-between shadow-[0_4px_20px_rgba(0,0,0,0.08)] max-w-7xl mx-auto border border-gray-100">
          <Link to="/" className="flex items-center gap-2">
            <GreenCross />
            <span className="text-xl font-bold text-gray-900 tracking-tight">MediHeal</span>
          </Link>

          <div className="hidden md:flex items-center gap-1 text-sm font-medium text-gray-700 cursor-pointer">
            All Categories <ChevronDown size={16} className="text-gray-400" />
          </div>

          <div className="hidden lg:flex flex-1 max-w-xl mx-8 relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search for medicines, health products"
              className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-12 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
            />
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-2">
              <MapPin size={18} className="text-gray-400" />
              <div className="text-xs">
                <p className="text-gray-500 mb-0.5">Select location</p>
                <p className="font-semibold text-gray-900 flex items-center gap-1">
                  Dhaka City <ChevronDown size={14} className="text-gray-400" />
                </p>
              </div>
            </div>

            <div className="relative p-2 cursor-pointer">
              <ShoppingCart size={24} className="text-gray-700" />
              <span className="absolute top-0 right-0 bg-brand-green text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                0
              </span>
            </div>

            <button className="hidden sm:flex items-center gap-2 bg-brand-green text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#084d38] transition-colors">
              Upload Prescription
              <div className="bg-brand-yellow text-brand-green rounded-full p-1">
                <Upload size={14} />
              </div>
            </button>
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
              <span className="text-xl font-bold text-gray-900 tracking-tight">MediHeal</span>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Your trusted online pharmacy for every need. Order medicines, consult doctors online, and get doorstep delivery within 24 hours.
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
              <li><a href="#" className="hover:text-brand-green transition-colors">Shop Products</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">Upload Prescription</a></li>
              <li><a href="#" className="hover:text-brand-green transition-colors">FAQ</a></li>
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
                <span>support@mediheal.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} MediHeal Pharmacy. All rights reserved.</p>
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
