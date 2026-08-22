import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  PlusCircle,
  Sparkles,
  ShieldCheck,
  Lock,
  Search,
  CheckCircle2,
  Building2,
  ChevronRight,
  Eye,
  EyeOff,
  Handshake,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  const navigate = useNavigate();
  const { lostReports } = useItems();

  const publicLostListings = lostReports.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] font-sans flex flex-col selection:bg-[#DDEBE5] selection:text-[#315E55]">
      <Navbar />

      {/* 1. IMMERSIVE FULL-SCREEN HERO SECTION (No gaps, full width bleed, crystal clear text) */}
      <section className="relative min-h-[calc(100vh-110px)] flex items-center bg-[#F8F5EF] overflow-hidden border-b border-[#E7E0D5]">
        
        {/* Layer 1: Full-Bleed Campus Panoramic Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/ksr-campus.jpg"
            alt="KSR Educational Institutions Campus"
            className="w-full h-full object-cover object-[80%_center] lg:object-[70%_center] xl:object-[65%_center] ksr-campus-img scale-[1.01] transition-transform duration-700"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = '/ksr-campus-hero.png';
            }}
          />

          {/* Desktop Smooth Gradient Fade (Solid Cream text background on left -> seamless blend to transparent on right) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/95 via-35% lg:via-42% xl:via-48% to-transparent/10 hidden sm:block" />

          {/* Mobile Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8F5EF] via-[#F8F5EF]/90 via-55% to-[#F8F5EF] sm:hidden" />

          {/* Subtle bottom edge blend to ensure zero visible seam */}
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#F8F5EF] to-transparent pointer-events-none" />
        </div>

        {/* Layer 2: Hero Foreground Content (Wide max-w-[1600px] to span the entire screen naturally) */}
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10 w-full py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 xl:col-span-6 space-y-6 text-left">
              
              {/* Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#DDEBE5]/90 backdrop-blur-sm border border-[#AFC7BE]/60 text-[#315E55] text-xs font-extrabold tracking-wider uppercase shadow-sm">
                <Building2 className="w-4 h-4 text-[#5F9688]" />
                <span>KSR CAMPUS COMMUNITY PORTAL</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight text-[#263330] leading-[1.12]">
                Lost something? <br />
                Found something? <br />
                <span className="text-[#315E55]">
                  Let’s get it back to its owner.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-[#69736F] max-w-xl leading-relaxed font-medium">
                A modern, privacy-first platform that intelligently matches lost items with private found reports while protecting against fake claims.
              </p>

              {/* Primary Dual Action Cards */}
              <div className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg">
                  
                  {/* Primary Action 1: 🔴 I Lost Something */}
                  <Link
                    to="/report/lost"
                    className="px-7 py-4 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2.5 group"
                  >
                    <span className="text-base">🔴</span>
                    <span>I Lost Something</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>

                  {/* Primary Action 2: 🔵 I Found Something */}
                  <Link
                    to="/report/found"
                    className="px-7 py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2.5 group"
                  >
                    <Lock className="w-4 h-4 text-[#DDEBE5]" />
                    <span>I Found Something</span>
                  </Link>

                </div>

                {/* Secondary Action: 🔍 Browse Lost Items */}
                <div className="pt-1">
                  <Link
                    to="/browse"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#315E55] hover:text-[#5F9688] py-1 transition group"
                  >
                    <Search className="w-4 h-4 text-[#5F9688]" />
                    <span>Or browse recently reported lost items across campus</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

            </div>

            {/* Right Column: Open space to highlight the panoramic campus scenery */}
            <div className="lg:col-span-5 xl:col-span-6 hidden lg:block" />

          </div>
        </div>
      </section>

      {/* 2. CORE CONCEPT: 5-STEP RETURN JOURNEY FLOW */}
      <section className="py-20 bg-[#F3EEE5]/60 border-b border-[#E7E0D5]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688] flex items-center justify-center gap-1 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A76B]" /> Intelligent & Private
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263330]">How It Works</h2>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              Simple public reporting with confidential verification and safe campus return.
            </p>
          </div>

          {/* 5-Step Animated Sequence */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 relative">
            
            {/* Step 1 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm text-center flex flex-col items-center justify-between space-y-3 relative group hover:border-[#E6B19A] transition">
              <div className="w-12 h-12 rounded-2xl bg-[#F9E4DD] text-[#E6B19A] flex items-center justify-center font-bold text-xl">
                🔴
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#E6B19A]">Step 01</span>
                <h3 className="text-sm font-bold text-[#263330] mt-0.5">Lost Item</h3>
                <p className="text-[11px] text-[#69736F] mt-1 leading-relaxed">
                  Owner creates a public report with approximate campus location.
                </p>
              </div>
              <span className="text-[10px] font-bold text-[#315E55] bg-[#DDEBE5] px-2.5 py-0.5 rounded-full">
                Public Listing
              </span>
            </div>

            {/* Step 2 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm text-center flex flex-col items-center justify-between space-y-3 relative group hover:border-[#5F9688] transition">
              <div className="w-12 h-12 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center font-bold">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5F9688]">Step 02</span>
                <h3 className="text-sm font-bold text-[#263330] mt-0.5">Found Privately</h3>
                <p className="text-[11px] text-[#69736F] mt-1 leading-relaxed">
                  Finder uploads confidential details & secret identifying marks.
                </p>
              </div>
              <span className="text-[10px] font-bold text-[#8C6219] bg-[#FFF8EC] border border-[#E7B86A] px-2.5 py-0.5 rounded-full">
                100% Private
              </span>
            </div>

            {/* Step 3 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm text-center flex flex-col items-center justify-between space-y-3 relative group hover:border-[#C9A76B] transition">
              <div className="w-12 h-12 rounded-2xl bg-[#FFF8EC] text-[#C9A76B] flex items-center justify-center font-bold">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C9A76B]">Step 03</span>
                <h3 className="text-sm font-bold text-[#263330] mt-0.5">Smart Match</h3>
                <p className="text-[11px] text-[#69736F] mt-1 leading-relaxed">
                  Engine compares image, distance, time & category signals.
                </p>
              </div>
              <span className="text-[10px] font-bold text-[#315E55] bg-[#DDEBE5] px-2.5 py-0.5 rounded-full">
                Proximity Signals
              </span>
            </div>

            {/* Step 4 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm text-center flex flex-col items-center justify-between space-y-3 relative group hover:border-[#5F9688] transition">
              <div className="w-12 h-12 rounded-2xl bg-[#DDEBE5] text-[#5F9688] flex items-center justify-center font-bold">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#5F9688]">Step 04</span>
                <h3 className="text-sm font-bold text-[#263330] mt-0.5">Verify</h3>
                <p className="text-[11px] text-[#69736F] mt-1 leading-relaxed">
                  Finder asks questions about hidden details in private chat.
                </p>
              </div>
              <span className="text-[10px] font-bold text-[#315E55] bg-[#DDEBE5] px-2.5 py-0.5 rounded-full">
                Human Ownership
              </span>
            </div>

            {/* Step 5 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm text-center flex flex-col items-center justify-between space-y-3 relative group hover:border-[#8DBF9E] transition">
              <div className="w-12 h-12 rounded-2xl bg-[#E8F4EC] text-[#315E55] flex items-center justify-center font-bold">
                <Handshake className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#315E55]">Step 05</span>
                <h3 className="text-sm font-bold text-[#263330] mt-0.5">Returned</h3>
                <p className="text-[11px] text-[#69736F] mt-1 leading-relaxed">
                  Safe physical handover at campus security desk & resolved.
                </p>
              </div>
              <span className="text-[10px] font-bold text-white bg-[#5F9688] px-2.5 py-0.5 rounded-full">
                Safe Handover
              </span>
            </div>

          </div>

        </div>
      </section>

      {/* 3. PRIVACY ARCHITECTURE COMPARISON */}
      <section className="py-20 bg-[#F8F5EF]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">Privacy Protection</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263330] mt-1">Built to prevent fake claims.</h2>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              By keeping found item details private, dishonest claimants cannot copy description details.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Left: Public Lost Reports */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-8 rounded-3xl shadow-premium space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#F9E4DD] text-[#E6B19A] flex items-center justify-center">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#263330]">Public Lost Reports</h3>
                  <span className="text-[11px] text-[#E6B19A] font-bold uppercase">Visible on campus browse feed</span>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#69736F] pt-2 border-t border-[#E7E0D5]">
                <li className="flex items-center gap-2">✓ Item photo & general category</li>
                <li className="flex items-center gap-2">✓ Approximate campus landmark (e.g. Near Canteen)</li>
                <li className="flex items-center gap-2">✓ Lost date & approximate time frame</li>
                <li className="flex items-center gap-2">✓ General public description</li>
              </ul>
            </div>

            {/* Right: Private Found Reports */}
            <div className="bg-[#FFFCF7] border-2 border-[#5F9688] p-8 rounded-3xl shadow-premium-lg space-y-4 relative">
              <div className="absolute top-4 right-4">
                <span className="px-3 py-1 bg-[#5F9688] text-white text-[10px] font-extrabold rounded-full">
                  🔒 NEVER LISTED PUBLICLY
                </span>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center">
                  <EyeOff className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#263330]">Private Found Reports</h3>
                  <span className="text-[11px] text-[#315E55] font-bold uppercase">Confidential Verification Engine</span>
                </div>
              </div>

              <ul className="space-y-2.5 text-xs sm:text-sm text-[#69736F] pt-2 border-t border-[#E7E0D5]">
                <li className="flex items-center gap-2 font-semibold text-[#263330]">🔒 Found photo is strictly hidden</li>
                <li className="flex items-center gap-2 font-semibold text-[#263330]">🔒 Unique identifying marks remain private</li>
                <li className="flex items-center gap-2 font-semibold text-[#263330]">🔒 Exact GPS coordinates hidden from users</li>
                <li className="flex items-center gap-2 font-semibold text-[#263330]">🔒 Finder identity protected until verification</li>
              </ul>
            </div>

          </div>

        </div>
      </section>

      {/* 4. RECENT PUBLIC LOST ITEMS FEED */}
      <section className="py-20 bg-[#F3EEE5]/70 border-t border-b border-[#E7E0D5]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">Campus Noticeboard</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263330] mt-1">Recently Reported Lost Items</h2>
              <p className="text-xs sm:text-sm text-[#69736F] mt-1">Help fellow students recover their missing belongings.</p>
            </div>

            <Link
              to="/browse"
              className="px-5 py-2.5 bg-[#FFFCF7] hover:bg-[#5F9688] hover:text-white text-[#315E55] font-bold text-xs rounded-2xl border border-[#E7E0D5] shadow-sm transition flex items-center gap-2"
            >
              <span>Explore full database</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {publicLostListings.map((item) => (
              <div
                key={item.id}
                className="bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#5F9688] rounded-3xl p-5 shadow-premium flex flex-col justify-between group transition duration-300"
              >
                <div>
                  <div className="relative h-48 rounded-2xl overflow-hidden mb-4 bg-[#F3EEE5]">
                    <img
                      src={item.publicImage}
                      alt={item.itemName}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-[#E6B19A] text-white text-[10px] font-bold uppercase rounded-full">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#263330] group-hover:text-[#315E55] transition line-clamp-1">
                    {item.itemName}
                  </h3>
                  <p className="text-xs text-[#69736F] mt-1 line-clamp-2">
                    {item.publicDescription}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7E0D5] flex items-center justify-between text-xs text-[#69736F]">
                  <span className="truncate">📍 {item.locationLabel}</span>
                  <Link
                    to={`/items/${item.id}`}
                    className="font-bold text-[#315E55] hover:underline flex-shrink-0"
                  >
                    View details →
                  </Link>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. CALL TO ACTION BANNER */}
      <section className="py-20 bg-[#F8F5EF]">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center mx-auto shadow-sm">
            <Handshake className="w-7 h-7" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263330]">
            Ready to help the KSR campus community?
          </h2>
          <p className="text-xs sm:text-sm text-[#69736F] max-w-lg mx-auto leading-relaxed">
            Whether you lost a calculator, student ID, or earbuds, or found something on campus, every report brings us closer to a return.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <Link
              to="/home"
              className="px-8 py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg transition"
            >
              Enter Campus Dashboard
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
