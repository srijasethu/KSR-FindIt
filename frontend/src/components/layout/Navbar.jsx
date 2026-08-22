import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, PlusCircle, Sparkles, Menu, X, PackageCheck } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (path) => location.pathname === path;

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#F8F5EF]/90 border-b border-[#E7E0D5] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Left: Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-[#DDEBE5] border border-[#AFC7BE]/40 flex items-center justify-center text-[#315E55] shadow-sm group-hover:scale-105 transition-transform duration-200">
              <PackageCheck className="w-5 h-5" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold tracking-tight text-[#263330] font-sans">
                KSR-<span className="text-[#5F9688]">FindIt</span>
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-[#69736F] -mt-1">
                Campus Lost & Found Portal
              </span>
            </div>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-[#F3EEE5]/80 border border-[#E7E0D5] px-3 py-1.5 rounded-2xl">
            <Link
              to="/"
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm' 
                  : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/browse"
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                isActive('/browse') 
                  ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm' 
                  : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
              }`}
            >
              Browse Items
            </Link>
            <Link
              to="/matches"
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                isActive('/matches') 
                  ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm' 
                  : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C9A76B]" />
              Matches
            </Link>
            <Link
              to="/my-space"
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                isActive('/my-space') 
                  ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm' 
                  : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
              }`}
            >
              My Space
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <form onSubmit={handleQuickSearch} className="relative">
              <input
                type="text"
                placeholder="Search lost items..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-44 xl:w-52 bg-[#F3EEE5] border border-[#E7E0D5] focus:border-[#5F9688] text-xs text-[#263330] placeholder-[#69736F] pl-9 pr-3 py-2.5 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20"
              />
              <Search className="w-4 h-4 text-[#69736F] absolute left-3 top-3" />
            </form>

            <Link
              to="/login"
              className="px-4 py-2.5 text-xs font-semibold text-[#69736F] hover:text-[#263330] transition"
            >
              Sign In
            </Link>

            <Link
              to="/report"
              className="px-5 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-[14px] shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Report Item</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#263330] hover:text-[#315E55] rounded-lg focus:outline-none"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#FFFCF7] border-b border-[#E7E0D5] px-4 pt-3 pb-6 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
          >
            Home
          </Link>
          <Link
            to="/browse"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
          >
            Browse Items
          </Link>
          <Link
            to="/matches"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
          >
            Possible Matches
          </Link>
          <Link
            to="/my-space"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
          >
            My Space
          </Link>
          <div className="pt-3 border-t border-[#E7E0D5]">
            <Link
              to="/report"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full text-center px-4 py-3 bg-[#5F9688] text-white font-bold rounded-xl shadow-sm block text-xs"
            >
              + Report Item
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
