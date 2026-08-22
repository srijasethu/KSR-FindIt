import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  PackageCheck,
  Search,
  Sparkles,
  Bell,
  MessageSquare,
  User,
  Shield,
  Menu,
  X,
  PlusCircle,
  Home,
  Compass,
  Layers,
  Lock,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useItems } from '../../context/ItemContext';
import NotificationDropdown from '../common/NotificationDropdown';
import QuickRoleSwitcher from '../common/QuickRoleSwitcher';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, isAdmin } = useAuth();
  const { notifications } = useItems();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const isActive = (path) => location.pathname === path;

  // Unread notifications count for current user
  const unreadNotifs = notifications.filter(
    (n) => (!n.userId || n.userId === currentUser?.id) && !n.read
  ).length;

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  return (
    <>
      {/* 1. TOP INTERACTIVE DEMO ROLE SWITCHER */}
      <QuickRoleSwitcher />

      {/* 2. MAIN APP NAVIGATION BAR */}
      <header className="sticky top-[37px] z-40 backdrop-blur-md bg-[#F8F5EF]/95 border-b border-[#E7E0D5] transition-all">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center justify-between h-20">
            
            {/* Left: Brand Logo */}
            <Link to="/home" className="flex items-center gap-3 group">
              <div className="w-11 h-11 rounded-2xl bg-[#DDEBE5] border border-[#AFC7BE]/50 flex items-center justify-center text-[#315E55] shadow-sm group-hover:scale-105 transition-transform duration-200">
                <PackageCheck className="w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-extrabold tracking-tight text-[#263330] font-sans">
                  KSR-<span className="text-[#5F9688]">FindIt</span>
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-[#69736F] -mt-1">
                  Privacy-First Campus Lost & Found
                </span>
              </div>
            </Link>

            {/* Center Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1 bg-[#F3EEE5]/80 border border-[#E7E0D5] px-3 py-1.5 rounded-2xl">
              <Link
                to="/home"
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                  isActive('/home')
                    ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
                }`}
              >
                Home
              </Link>

              <Link
                to="/browse"
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                  isActive('/browse')
                    ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
                }`}
              >
                Browse Lost
              </Link>

              <Link
                to="/matches"
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                  isActive('/matches')
                    ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C9A76B]" />
                <span>Matches</span>
              </Link>

              <Link
                to="/messages"
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                  isActive('/messages')
                    ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#5F9688]" />
                <span>Messages</span>
              </Link>

              <Link
                to="/my-space"
                className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
                  isActive('/my-space')
                    ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
                }`}
              >
                My Reports
              </Link>

              {isAdmin && (
                <Link
                  to="/admin"
                  className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1 ${
                    isActive('/admin')
                      ? 'bg-[#FFF8EC] text-[#8C6219] font-bold border border-[#E7B86A]'
                      : 'text-[#8C6219] hover:bg-[#FFF8EC]'
                  }`}
                >
                  <Shield className="w-3.5 h-3.5 text-[#C9A76B]" />
                  <span>Admin Panel</span>
                </Link>
              )}
            </nav>

            {/* Right Action Icons & Report CTAs */}
            <div className="hidden sm:flex items-center gap-3">
              
              {/* Quick Search */}
              <form onSubmit={handleQuickSearch} className="relative hidden xl:block">
                <input
                  type="text"
                  placeholder="Search lost items..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-40 xl:w-48 bg-[#F3EEE5] border border-[#E7E0D5] focus:border-[#5F9688] text-xs text-[#263330] placeholder-[#69736F] pl-8 pr-3 py-2 rounded-xl transition-all focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20"
                />
                <Search className="w-3.5 h-3.5 text-[#69736F] absolute left-2.5 top-2.5" />
              </form>

              {/* Notification Bell Button */}
              <div className="relative">
                <button
                  onClick={() => setNotifOpen(!notifOpen)}
                  className="p-2.5 bg-[#F3EEE5] hover:bg-[#DDEBE5] text-[#263330] rounded-xl border border-[#E7E0D5] relative transition"
                  title="Notifications"
                >
                  <Bell className="w-4 h-4 text-[#315E55]" />
                  {unreadNotifs > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E6B19A] text-white font-black text-[10px] rounded-full flex items-center justify-center shadow-sm">
                      {unreadNotifs}
                    </span>
                  )}
                </button>

                {/* Dropdown */}
                <NotificationDropdown
                  isOpen={notifOpen}
                  onClose={() => setNotifOpen(false)}
                />
              </div>

              {/* User Profile Avatar Pill */}
              <Link
                to="/profile"
                className="flex items-center gap-2 p-1.5 pr-3 bg-[#F3EEE5] hover:bg-[#DDEBE5] rounded-2xl border border-[#E7E0D5] transition"
                title="View Profile"
              >
                <img
                  src={currentUser?.avatar}
                  alt={currentUser?.name}
                  className="w-7 h-7 rounded-xl object-cover border border-[#AFC7BE]"
                />
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-bold text-[#263330] leading-none">
                    {currentUser?.name.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-[#69736F] leading-none mt-0.5">
                    {currentUser?.roleTitle.split(' ')[0]}
                  </span>
                </div>
              </Link>

              {/* Primary Dual Actions: Report Lost / Report Found */}
              <div className="flex items-center gap-2">
                <Link
                  to="/report/lost"
                  className="px-3.5 py-2.5 bg-[#E6B19A] hover:bg-[#D99A80] text-white text-xs font-bold rounded-[14px] shadow-sm hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
                  title="Create a public lost report"
                >
                  <span>🔴 Report Lost</span>
                </Link>

                <Link
                  to="/report/found"
                  className="px-3.5 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-[14px] shadow-premium hover:-translate-y-0.5 transition-all flex items-center gap-1.5"
                  title="Privately report a found item"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Report Found</span>
                </Link>
              </div>

            </div>

            {/* Mobile Menu Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setNotifOpen(!notifOpen)}
                className="p-2 text-[#263330] hover:text-[#315E55] rounded-lg relative"
              >
                <Bell className="w-5 h-5 text-[#315E55]" />
                {unreadNotifs > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 bg-[#E6B19A] rounded-full"></span>
                )}
              </button>

              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-[#263330] hover:text-[#315E55] rounded-lg focus:outline-none"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#FFFCF7] border-b border-[#E7E0D5] px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            <Link
              to="/home"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
            >
              Home Dashboard
            </Link>
            <Link
              to="/browse"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
            >
              Browse Lost Items
            </Link>
            <Link
              to="/matches"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
            >
              Possible Matches
            </Link>
            <Link
              to="/messages"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
            >
              Messages & Verification
            </Link>
            <Link
              to="/my-space"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
            >
              My Reports
            </Link>
            <Link
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
            >
              Profile ({currentUser?.name})
            </Link>
            {isAdmin && (
              <Link
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-bold text-[#8C6219] hover:bg-[#FFF8EC] rounded-xl"
              >
                Campus Security Admin Panel
              </Link>
            )}

            <div className="pt-4 border-t border-[#E7E0D5] grid grid-cols-2 gap-2">
              <Link
                to="/report/lost"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center px-4 py-3 bg-[#E6B19A] text-white font-bold rounded-xl text-xs"
              >
                🔴 Report Lost
              </Link>
              <Link
                to="/report/found"
                onClick={() => setMobileMenuOpen(false)}
                className="text-center px-4 py-3 bg-[#5F9688] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>Report Found</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* 3. MOBILE BOTTOM THUMB NAVIGATION BAR */}
      <nav aria-label="Mobile Bottom Navigation" className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#FFFCF7]/95 backdrop-blur-md border-t border-[#E7E0D5] py-2 px-4 flex items-center justify-around shadow-premium">
        <Link
          to="/home"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            isActive('/home') ? 'text-[#315E55] font-bold' : 'text-[#69736F]'
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </Link>
        <Link
          to="/browse"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            isActive('/browse') ? 'text-[#315E55] font-bold' : 'text-[#69736F]'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span>Browse</span>
        </Link>
        <Link
          to="/report/found"
          className="flex flex-col items-center gap-0.5 text-[10px] font-bold text-[#5F9688]"
        >
          <div className="w-9 h-9 rounded-full bg-[#5F9688] text-white flex items-center justify-center -mt-4 shadow-premium">
            <PlusCircle className="w-5 h-5" />
          </div>
          <span>Report</span>
        </Link>
        <Link
          to="/matches"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            isActive('/matches') ? 'text-[#315E55] font-bold' : 'text-[#69736F]'
          }`}
        >
          <Sparkles className="w-5 h-5" />
          <span>Matches</span>
        </Link>
        <Link
          to="/messages"
          className={`flex flex-col items-center gap-0.5 text-[10px] font-semibold ${
            isActive('/messages') ? 'text-[#315E55] font-bold' : 'text-[#69736F]'
          }`}
        >
          <MessageSquare className="w-5 h-5" />
          <span>Chat</span>
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
