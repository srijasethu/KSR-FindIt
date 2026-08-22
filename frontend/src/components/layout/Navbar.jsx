import React, { useState, useRef, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Search,
  Bell,
  Sparkles,
  Lock,
  Menu,
  X,
  Shield,
  LogIn,
  LogOut,
  ChevronDown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useItems } from '../../context/ItemContext';
import NotificationDropdown from '../common/NotificationDropdown';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, isAdmin } = useAuth();
  const { notifications } = useItems();

  const [notifOpen, setNotifOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const userDropdownRef = useRef(null);

  const unreadNotifs = notifications.filter((n) => !n.read).length;

  const isActive = (path) => {
    if (path === '/' && (location.pathname === '/' || location.pathname === '/home')) return true;
    return location.pathname.startsWith(path);
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/#browse-section?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    setUserDropdownOpen(false);
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFCF7]/95 backdrop-blur-md border-b border-[#E7E0D5] transition-all duration-200">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 h-20 flex items-center justify-between gap-4">
        
        {/* Left: Brand Identity & Campus Shield */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-3 group transition-transform active:scale-95"
          >
            {/* College Shield Emblem */}
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#315E55] to-[#5F9688] flex items-center justify-center text-white shadow-premium group-hover:shadow-premium-lg transition-all duration-300">
              <span className="font-serif font-black text-lg tracking-wider text-[#F8F5EF]">
                KSR
              </span>
            </div>

            {/* Wordmark */}
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg sm:text-xl text-[#263330] tracking-tight">
                  FindIt
                </span>
                <span className="inline-block w-2 h-2 rounded-full bg-[#5F9688] animate-pulse" />
              </div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-[#69736F] -mt-1">
                Campus Lost & Found
              </span>
            </div>
          </Link>
        </div>

        {/* Center Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F3EEE5]/80 border border-[#E7E0D5] px-3 py-1.5 rounded-2xl">
          <Link
            to="/"
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
              isActive('/') || isActive('/home')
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
            className={`px-3.5 py-2 text-xs font-semibold rounded-xl transition-all duration-200 ${
              isActive('/messages')
                ? 'bg-[#DDEBE5] text-[#315E55] font-bold shadow-sm'
                : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F8F5EF]'
            }`}
          >
            Messages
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

        {/* Right Action Icons & Profile / Login */}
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

            {/* Notification Dropdown */}
            <NotificationDropdown
              isOpen={notifOpen}
              onClose={() => setNotifOpen(false)}
            />
          </div>

          {/* AUTHENTICATION STATE: Profile Pill (Logged In) OR Login Button (Logged Out) */}
          {currentUser ? (
            <div className="relative" ref={userDropdownRef}>
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-2 p-1.5 pr-2.5 bg-[#F3EEE5] hover:bg-[#DDEBE5] rounded-2xl border border-[#E7E0D5] transition"
                title="Account Menu"
              >
                <img
                  src={currentUser?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'}
                  alt={currentUser?.name}
                  className="w-7 h-7 rounded-xl object-cover border border-[#AFC7BE]"
                />
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-bold text-[#263330] leading-none">
                    {currentUser?.name?.split(' ')[0]}
                  </span>
                  <span className="text-[9px] text-[#69736F] leading-none mt-0.5">
                    {currentUser?.role === 'ADMIN' ? 'Admin' : 'Student'}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-[#69736F]" />
              </button>

              {/* Profile Popup Menu: Only User Info & Logout Option */}
              {userDropdownOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-[#FFFCF7] border border-[#E7E0D5] rounded-2xl shadow-premium-lg p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="p-2.5 border-b border-[#E7E0D5] mb-1">
                    <p className="text-xs font-bold text-[#263330]">{currentUser.name}</p>
                    <p className="text-[10px] text-[#69736F] truncate">{currentUser.email}</p>
                    <span className="inline-block mt-1 text-[9px] font-extrabold px-2 py-0.5 rounded-full bg-[#DDEBE5] text-[#315E55]">
                      {currentUser.collegeId || 'KSR Student'}
                    </span>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2.5 text-xs font-bold text-[#D9534F] hover:bg-[#FDF2F2] rounded-xl transition"
                  >
                    <LogOut className="w-4 h-4 text-[#D9534F]" />
                    <span>Logout</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Logged Out State: Login Button */
            <Link
              to="/login"
              className="px-4 py-2 bg-[#F3EEE5] hover:bg-[#DDEBE5] text-[#315E55] font-bold text-xs rounded-2xl border border-[#AFC7BE] transition-all duration-200 flex items-center gap-1.5 shadow-sm hover:shadow"
            >
              <LogIn className="w-3.5 h-3.5 text-[#5F9688]" />
              <span>Login</span>
            </Link>
          )}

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

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 sm:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 bg-[#F3EEE5] text-[#263330] rounded-xl border border-[#E7E0D5]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FFFCF7] border-b border-[#E7E0D5] px-6 py-4 space-y-3">
          {currentUser ? (
            <div className="flex items-center justify-between pb-3 border-b border-[#E7E0D5]">
              <div className="flex items-center gap-2">
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div>
                  <p className="text-xs font-bold text-[#263330]">{currentUser.name}</p>
                  <p className="text-[10px] text-[#69736F]">{currentUser.email}</p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="text-xs text-[#D9534F] font-bold px-3 py-1.5 bg-[#FDF2F2] border border-[#F5C6CB] rounded-xl flex items-center gap-1"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="pb-3 border-b border-[#E7E0D5]">
              <Link
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-[#5F9688] text-white font-bold text-xs rounded-xl shadow-sm"
              >
                <LogIn className="w-4 h-4" />
                <span>Login with College Account</span>
              </Link>
            </div>
          )}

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
            Browse Lost Items
          </Link>
          <Link
            to="/matches"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 text-sm font-semibold text-[#263330] hover:bg-[#F3EEE5] rounded-xl"
          >
            Smart Matches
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
  );
};

export default Navbar;
