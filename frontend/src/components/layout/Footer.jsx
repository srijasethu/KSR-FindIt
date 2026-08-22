import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#FFFCF7] text-[#69736F] border-t border-[#E7E0D5] py-6 px-6 sm:px-10 lg:px-16 mt-auto">
      <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        
        {/* Left: Brand Identity & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#315E55] to-[#5F9688] flex items-center justify-center text-white font-serif font-black text-xs shadow-sm">
            KSR
          </div>
          <div className="flex items-center gap-2">
            <span className="font-extrabold text-[#263330]">KSR-FindIt</span>
            <span className="text-[#A4B3AF]">•</span>
            <span>Campus Lost & Found</span>
            <span className="text-[#A4B3AF] hidden sm:inline">•</span>
            <span className="hidden sm:inline">© {new Date().getFullYear()} KSR Educational Complex</span>
          </div>
        </div>

        {/* Center/Right: Minimal Quick Links */}
        <div className="flex items-center gap-6 text-xs font-semibold text-[#69736F]">
          <Link to="/" className="hover:text-[#315E55] transition">
            Home
          </Link>
          <Link to="/browse" className="hover:text-[#315E55] transition">
            Browse Lost
          </Link>
          <Link to="/report/lost" className="hover:text-[#E6B19A] transition">
            Report Lost
          </Link>
          <Link to="/report/found" className="hover:text-[#5F9688] transition">
            Report Found
          </Link>
        </div>

        {/* Right: Security Badge */}
        <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#315E55]">
          <ShieldCheck className="w-4 h-4 text-[#5F9688]" />
          <span>Official Campus Portal</span>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
