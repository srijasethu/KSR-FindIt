import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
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
  Layers,
  MapPin,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] font-sans flex flex-col selection:bg-[#DDEBE5] selection:text-[#315E55]">
      <Navbar />

      {/* 1. IMMERSIVE FULL-SCREEN HERO SECTION */}
      <section className="relative min-h-[calc(100vh-110px)] flex items-center bg-[#F8F5EF] overflow-hidden border-b border-[#E7E0D5]">
        
        {/* Layer 1: Full-Bleed Campus Panoramic Image */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <img
            src="/images/hero-campus.jpg"
            alt="KSR Educational Institutions Campus"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src =
                'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80';
            }}
          />
          {/* Subtle warm wash overlay */}
          <div className="absolute inset-0 bg-[#F8F5EF]/60 lg:bg-[#F8F5EF]/45 mix-blend-multiply" />
          {/* Subtle directional gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EF]/95 via-[#F8F5EF]/75 to-transparent" />
        </div>

        {/* Layer 2: Hero Content */}
        <div className="relative z-10 w-full max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Column: Headline & Action Triggers */}
            <div className="lg:col-span-7 xl:col-span-6 space-y-6">
              
              {/* Campus Authority Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFFCF7]/90 backdrop-blur-md border border-[#E7E0D5] text-[#315E55] text-xs font-black tracking-wider uppercase shadow-sm">
                <span className="w-2 h-2 rounded-full bg-[#5F9688] animate-ping" />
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

                {/* Secondary Action: Jump to dedicated Browse page */}
                <div className="pt-1">
                  <Link
                    to="/browse"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#315E55] hover:text-[#5F9688] py-1 transition group"
                  >
                    <Search className="w-4 h-4 text-[#5F9688]" />
                    <span>Browse all active lost items across campus</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>

            </div>

            {/* Right Column: Open space to highlight panoramic scenery */}
            <div className="lg:col-span-5 xl:col-span-6 hidden lg:block" />

          </div>
        </div>
      </section>

      {/* 2. PRIVACY ARCHITECTURE COMPARISON */}
      <section className="py-20 bg-[#F3EEE5]/60 border-b border-[#E7E0D5]">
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

      {/* 3. CORE CONCEPT: 5-STEP RETURN JOURNEY FLOW */}
      <section className="py-20 bg-[#F8F5EF] border-b border-[#E7E0D5]">
        <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16">
          
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688] flex items-center justify-center gap-1 mb-1">
              <Sparkles className="w-3.5 h-3.5 text-[#C9A76B]" /> Intelligent & Private
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263330]">How It Works</h2>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              A 5-step return flow powered by spatial matching, private verification, and official security handover.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            
            {/* Step 1 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm hover:shadow-premium transition flex flex-col justify-between">
              <div>
                <span className="text-3xl font-black text-[#5F9688]/30">01</span>
                <h4 className="text-sm font-bold text-[#263330] mt-2">Public Lost Report</h4>
                <p className="text-xs text-[#69736F] mt-1">
                  Owner posts item photo, category, and approx landmark.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7E0D5] text-[10px] text-[#E6B19A] font-bold">
                ● Visible on Campus Feed
              </div>
            </div>

            {/* Step 2 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm hover:shadow-premium transition flex flex-col justify-between">
              <div>
                <span className="text-3xl font-black text-[#5F9688]/30">02</span>
                <h4 className="text-sm font-bold text-[#263330] mt-2">Private Found Report</h4>
                <p className="text-xs text-[#69736F] mt-1">
                  Finder registers item with confidential identifying marks.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7E0D5] text-[10px] text-[#5F9688] font-bold">
                🔒 100% Confidential
              </div>
            </div>

            {/* Step 3 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm hover:shadow-premium transition flex flex-col justify-between">
              <div>
                <span className="text-3xl font-black text-[#5F9688]/30">03</span>
                <h4 className="text-sm font-bold text-[#263330] mt-2">AI Proximity Match</h4>
                <p className="text-xs text-[#69736F] mt-1">
                  5-factor matching computes image, location & time similarities.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7E0D5] text-[10px] text-[#C9A76B] font-bold">
                ⚡ Automated Alerts
              </div>
            </div>

            {/* Step 4 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm hover:shadow-premium transition flex flex-col justify-between">
              <div>
                <span className="text-3xl font-black text-[#5F9688]/30">04</span>
                <h4 className="text-sm font-bold text-[#263330] mt-2">Claim Verification</h4>
                <p className="text-xs text-[#69736F] mt-1">
                  Owner proves ownership in private chat by answering security questions.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7E0D5] text-[10px] text-[#315E55] font-bold">
                🛡️ Fraud Protection
              </div>
            </div>

            {/* Step 5 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-6 rounded-3xl shadow-sm hover:shadow-premium transition flex flex-col justify-between">
              <div>
                <span className="text-3xl font-black text-[#5F9688]/30">05</span>
                <h4 className="text-sm font-bold text-[#263330] mt-2">Safe Campus Handover</h4>
                <p className="text-xs text-[#69736F] mt-1">
                  Both parties meet at College Security Office to exchange item.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E7E0D5] text-[10px] text-[#8DBF9E] font-bold">
                ✓ Resolved & Archived
              </div>
            </div>

          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
