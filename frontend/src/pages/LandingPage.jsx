import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, PlusCircle, Sparkles, ClipboardCheck, Handshake, ChevronRight, Tag, Building2 } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LandingPage = () => {
  const navigate = useNavigate();
  const { items } = useItems();

  const featuredItem = items[0]; // Black Milton Water Bottle
  const sideActivityItems = items.slice(1, 5); // 4 recent items

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] font-sans flex flex-col selection:bg-[#DDEBE5] selection:text-[#315E55]">
      <Navbar />

      {/* 1. IMMERSIVE FULL-BLEED KSR CAMPUS HERO SECTION */}
      <section className="relative min-h-[520px] lg:min-h-[580px] flex items-center bg-[#F8F5EF] overflow-hidden border-b border-[#E7E0D5]">
        
        {/* Layer 1: Background Campus Image & Gradient Blend */}
        <div className="absolute inset-0 z-0">
          
          {/* Full Bleed Right Campus Image */}
          <div className="absolute inset-y-0 right-0 w-full lg:w-[60%] h-full">
            <img
              src="/ksr-campus.jpg"
              alt="KSR College Campus Building"
              className="w-full h-full object-cover object-center sm:object-right ksr-campus-img opacity-95"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = '/ksr-campus-hero.png';
              }}
            />
          </div>

          {/* Smooth Cream -> Transparent Gradient Mask (Desktop Left-to-Right Blend) */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#F8F5EF] via-[#F8F5EF]/95 via-40% sm:via-45% to-transparent hidden lg:block" />

          {/* Vertical Soft Gradient Fade for Mobile/Tablet */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#F8F5EF] via-[#F8F5EF]/80 to-[#F8F5EF] lg:hidden" />

          {/* Decorative Ambient Subtle Glow */}
          <div className="absolute top-10 left-10 w-96 h-96 bg-[#DDEBE5]/40 blur-3xl rounded-full pointer-events-none" />
        </div>

        {/* Layer 2: Hero Foreground Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 lg:py-0">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Column (~45% Desktop Content) */}
            <div className="lg:col-span-6 xl:col-span-5 space-y-6 text-center lg:text-left">
              
              {/* Eyebrow Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DDEBE5] border border-[#AFC7BE]/50 text-[#315E55] text-xs font-bold tracking-wider uppercase shadow-sm">
                <Building2 className="w-4 h-4 text-[#5F9688]" />
                <span>KSR COLLEGE CAMPUS COMMUNITY</span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#263330] leading-[1.15]">
                Lost something? <br />
                <span className="text-[#315E55]">
                  Let’s find its way back.
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-[#69736F] max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
                KSR-FindIt brings the campus together to help lost belongings find their way back to the people they belong to.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/report?type=LOST"
                  className="w-full sm:w-auto px-8 py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-[14px] shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group"
                >
                  <span>Report a Lost Item</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/report?type=FOUND"
                  className="w-full sm:w-auto px-8 py-4 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#315E55] font-bold text-xs rounded-[14px] border border-[#E7E0D5] shadow-premium hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <PlusCircle className="w-4 h-4 text-[#5F9688]" />
                  <span>I Found Something</span>
                </Link>
              </div>

            </div>

            {/* Right Column Spacer (~55% Spacious Campus Image Space) */}
            <div className="lg:col-span-6 xl:col-span-7 hidden lg:block" />

          </div>
        </div>
      </section>

      {/* 2. SECTION 2 — HOW CAN WE HELP? */}
      <section className="py-20 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688] flex items-center justify-center gap-1.5 mb-1">
              <span>🌿</span> Campus Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#263330]">How can we help you today?</h2>
            <p className="text-xs sm:text-sm text-[#69736F] mt-2">
              Choose an option and let the KSR community help.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Card 1: Report Lost */}
            <div
              onClick={() => navigate('/report?type=LOST')}
              className="group cursor-pointer bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#E6B19A] rounded-[24px] overflow-hidden shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-44 w-full bg-[#F3EEE5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
                  alt="Report Lost Backpack"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#263330]/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-2xl font-black text-white/90">01</span>
                <span className="absolute bottom-3 left-4 text-xs font-bold text-white bg-[#E6B19A] px-3 py-0.5 rounded-full">
                  LOST
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#263330] group-hover:text-[#315E55] transition-colors mb-2">
                    Report Lost
                  </h3>
                  <p className="text-xs text-[#69736F] leading-relaxed">
                    Tell us what went missing with location details and photos.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-bold text-[#5F9688] pt-4 border-t border-[#E7E0D5]">
                  <span>Start Lost Report</span>
                  <div className="w-8 h-8 rounded-full bg-[#DDEBE5] flex items-center justify-center group-hover:bg-[#5F9688] group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2: Report Found */}
            <div
              onClick={() => navigate('/report?type=FOUND')}
              className="group cursor-pointer bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#5F9688] rounded-[24px] overflow-hidden shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-44 w-full bg-[#F3EEE5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=600&q=80"
                  alt="Report Found Bottle"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#263330]/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-2xl font-black text-white/90">02</span>
                <span className="absolute bottom-3 left-4 text-xs font-bold text-white bg-[#5F9688] px-3 py-0.5 rounded-full">
                  FOUND
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#263330] group-hover:text-[#315E55] transition-colors mb-2">
                    Report Found
                  </h3>
                  <p className="text-xs text-[#69736F] leading-relaxed">
                    Help someone get their belongings back to the rightful owner.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-bold text-[#5F9688] pt-4 border-t border-[#E7E0D5]">
                  <span>Start Found Report</span>
                  <div className="w-8 h-8 rounded-full bg-[#DDEBE5] flex items-center justify-center group-hover:bg-[#5F9688] group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Explore Items */}
            <div
              onClick={() => navigate('/browse')}
              className="group cursor-pointer bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#C9A76B] rounded-[24px] overflow-hidden shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative h-44 w-full bg-[#F3EEE5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80"
                  alt="Explore Campus Items"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#263330]/60 via-transparent to-transparent" />
                <span className="absolute top-4 left-4 text-2xl font-black text-white/90">03</span>
                <span className="absolute bottom-3 left-4 text-xs font-bold text-white bg-[#C9A76B] px-3 py-0.5 rounded-full">
                  BROWSE
                </span>
              </div>

              <div className="p-6 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#263330] group-hover:text-[#315E55] transition-colors mb-2">
                    Explore Items
                  </h3>
                  <p className="text-xs text-[#69736F] leading-relaxed">
                    Browse active lost and found reports from across KSR campus.
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between text-xs font-bold text-[#5F9688] pt-4 border-t border-[#E7E0D5]">
                  <span>Explore Database</span>
                  <div className="w-8 h-8 rounded-full bg-[#DDEBE5] flex items-center justify-center group-hover:bg-[#5F9688] group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 3. FEATURED CAMPUS ACTIVITY SECTION (EDITORIAL LAYOUT) */}
      <section className="py-20 bg-[#F3EEE5]/70 border-t border-b border-[#E7E0D5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
                Real-Time Updates
              </span>
              <h2 className="text-3xl font-extrabold text-[#263330] mt-1">Campus activity, in real time.</h2>
              <p className="text-xs text-[#69736F] mt-1">See what the KSR community has recently reported.</p>
            </div>

            <Link
              to="/browse"
              className="px-5 py-2.5 bg-[#FFFCF7] hover:bg-[#5F9688] hover:text-white text-[#315E55] font-bold text-xs rounded-2xl border border-[#E7E0D5] shadow-sm transition flex items-center gap-2"
            >
              <span>View all reports</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Editorial Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Left: Large Featured Item Card */}
            <div className="lg:col-span-7 bg-[#FFFCF7] border border-[#E7E0D5] rounded-[24px] overflow-hidden shadow-premium flex flex-col justify-between group">
              <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-[#F3EEE5]">
                <img
                  src={featuredItem.image}
                  alt={featuredItem.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-[#5F9688] text-white text-xs font-bold rounded-full shadow-sm">
                    {featuredItem.type}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#5F9688]">
                  <Tag className="w-4 h-4" />
                  <span>{featuredItem.category}</span>
                  <span className="text-[#E7E0D5]">•</span>
                  <span className="text-[#69736F]">{featuredItem.location}</span>
                </div>

                <h3 className="text-2xl font-bold text-[#263330] group-hover:text-[#315E55] transition-colors">
                  {featuredItem.title}
                </h3>

                <p className="text-xs text-[#69736F] leading-relaxed line-clamp-2">
                  {featuredItem.description}
                </p>

                <div className="pt-4 border-t border-[#E7E0D5] flex items-center justify-between">
                  <div className="text-xs text-[#69736F]">
                    Reported by <strong className="text-[#263330]">{featuredItem.reportedBy}</strong>
                  </div>

                  <Link
                    to={`/items/${featuredItem.id}`}
                    className="px-5 py-2.5 bg-[#DDEBE5] hover:bg-[#5F9688] text-[#315E55] hover:text-white text-xs font-bold rounded-xl transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            </div>

            {/* Right: Vertical Editorial Activity List */}
            <div className="lg:col-span-5 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#69736F] mb-2">
                Recent Campus Activity
              </h3>

              {sideActivityItems.map((item) => (
                <Link
                  key={item.id}
                  to={`/items/${item.id}`}
                  className="bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#5F9688] p-4 rounded-2xl shadow-sm hover:shadow-premium transition-all duration-200 flex items-center gap-4 group"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-xl object-cover flex-shrink-0 border border-[#E7E0D5]"
                  />
                  <div className="flex-grow min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span
                        className={`px-2 py-0.5 text-[10px] font-bold uppercase rounded-full ${
                          item.type === 'LOST' ? 'bg-[#F9E4DD] text-[#E6B19A]' : 'bg-[#DDEBE5] text-[#315E55]'
                        }`}
                      >
                        {item.type}
                      </span>
                      <span className="text-[11px] text-[#69736F] truncate">{item.location}</span>
                    </div>

                    <h4 className="text-xs font-bold text-[#263330] group-hover:text-[#315E55] truncate">
                      {item.title}
                    </h4>
                    <p className="text-[11px] text-[#69736F] mt-0.5">{item.date}</p>
                  </div>

                  <ChevronRight className="w-4 h-4 text-[#69736F] group-hover:text-[#5F9688] group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
                </Link>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* 4. HOW IT WORKS SECTION */}
      <section className="py-20 bg-[#F8F5EF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">Process</span>
            <h2 className="text-3xl font-extrabold text-[#263330] mt-1">Simple. Secure. Community-powered.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Step 01 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-8 rounded-[24px] text-center space-y-4 shadow-premium">
              <div className="w-14 h-14 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center mx-auto">
                <ClipboardCheck className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-[#5F9688] uppercase tracking-wider">Step 01</span>
              <h3 className="text-xl font-bold text-[#263330]">Report</h3>
              <p className="text-xs text-[#69736F] leading-relaxed">
                Share details about what you lost or found with precise location and photo details.
              </p>
            </div>

            {/* Step 02 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-8 rounded-[24px] text-center space-y-4 shadow-premium">
              <div className="w-14 h-14 rounded-2xl bg-[#FDF3E3] text-[#C9A76B] flex items-center justify-center mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-[#C9A76B] uppercase tracking-wider">Step 02</span>
              <h3 className="text-xl font-bold text-[#263330]">Discover</h3>
              <p className="text-xs text-[#69736F] leading-relaxed">
                Search campus listings and discover possible matches automatically.
              </p>
            </div>

            {/* Step 03 */}
            <div className="bg-[#FFFCF7] border border-[#E7E0D5] p-8 rounded-[24px] text-center space-y-4 shadow-premium">
              <div className="w-14 h-14 rounded-2xl bg-[#DDEBE5] text-[#5F9688] flex items-center justify-center mx-auto">
                <Handshake className="w-7 h-7" />
              </div>
              <span className="text-xs font-bold text-[#5F9688] uppercase tracking-wider">Step 03</span>
              <h3 className="text-xl font-bold text-[#263330]">Reconnect</h3>
              <p className="text-xs text-[#69736F] leading-relaxed">
                Connect safely and help the item find its way home to the owner.
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
