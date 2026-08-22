import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  PlusCircle,
  Lock,
  Search,
  Bell,
  CheckCircle2,
  MapPin,
  Calendar,
  Layers,
  Shield,
  MessageSquare,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ItemCard from '../components/items/ItemCard';
import FoundConfirmationModal from '../components/common/FoundConfirmationModal';

const HomePage = () => {
  const navigate = useNavigate();
  const { lostReports, foundReports, conversations } = useItems();
  const { currentUser } = useAuth();

  const [selectedLostForModal, setSelectedLostForModal] = useState(null);
  const [isFoundModalOpen, setIsFoundModalOpen] = useState(false);

  // Active public lost items (Section 32)
  const activeLostItems = lostReports.filter(
    (i) =>
      (i.status || '').toUpperCase() !== 'RESOLVED' &&
      (i.status || '').toUpperCase() !== 'DELETED' &&
      i.status !== 'Resolved'
  );
  const recentLost = activeLostItems.slice(0, 6);

  // User's specific lost and found reports
  const userLostReports = lostReports.filter(
    (l) => l.userId === currentUser?.id && (l.status || '').toUpperCase() !== 'DELETED'
  );
  const userFoundReports = foundReports.filter(
    (f) => f.finderId === currentUser?.id && (f.status || '').toUpperCase() !== 'DELETED'
  );

  // Check if current user has any high confidence matches
  const hasAirPodsLost = userLostReports.some(
    (l) =>
      l.itemName.toLowerCase().includes('airpod') &&
      (l.status || '').toUpperCase() !== 'RESOLVED'
  );

  const handleFoundThis = (lostItem) => {
    setSelectedLostForModal(lostItem);
    setIsFoundModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* 1. WELCOME & ACTION HUB HEADER */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-[1600px] mx-auto px-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
              Campus Lost & Found Platform
            </span>
            <h1 className="text-2xl sm:text-3xl font-black mt-1">
              Welcome back, {currentUser?.name} 👋
            </h1>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              Have you lost or found something on campus today?
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/my-space"
              className="px-4 py-2 bg-[#FFFCF7] hover:bg-[#FAF7F0] text-[#315E55] font-bold text-xs rounded-xl border border-[#E7E0D5] transition flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-[#5F9688]" />
              <span>My Reports ({userLostReports.length + userFoundReports.length})</span>
            </Link>
          </div>
        </div>
      </section>

      {/* MAIN DASHBOARD CONTENT */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-10">
        
        {/* 2. TWO LARGE ACTION CARDS (Section 7) */}
        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#69736F] mb-4">
            Take Action
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Card 1: 🔴 I Lost Something */}
            <div
              onClick={() => navigate('/report/lost')}
              className="cursor-pointer bg-[#FFFCF7] border-2 border-[#E6B19A]/40 hover:border-[#E6B19A] rounded-3xl p-8 shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#F9E4DD] text-[#E6B19A] flex items-center justify-center font-black text-2xl flex-shrink-0">
                  🔴
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6B19A]">
                    Public Report
                  </span>
                  <h3 className="text-xl font-bold text-[#263330] mt-0.5">I Lost Something</h3>
                  <p className="text-xs text-[#69736F] mt-1 leading-relaxed">
                    Report an item you lost on campus with approximate location details.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E0D5] flex items-center justify-between text-xs font-bold text-[#E6B19A]">
                <span>Create Public Lost Report</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

            {/* Card 2: 🔵 I Found Something */}
            <div
              onClick={() => navigate('/report/found')}
              className="cursor-pointer bg-[#FFFCF7] border-2 border-[#5F9688]/40 hover:border-[#5F9688] rounded-3xl p-8 shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center flex-shrink-0">
                  <Lock className="w-7 h-7" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#315E55]">
                      100% Private & Protected
                    </span>
                    <span className="px-2 py-0.5 bg-[#DDEBE5] text-[#315E55] text-[9px] font-extrabold rounded-full">
                      🔒 No Public Listing
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#263330] mt-0.5">I Found Something</h3>
                  <p className="text-xs text-[#69736F] mt-1 leading-relaxed">
                    Help return an item to its owner privately without exposing photos or secret marks.
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E7E0D5] flex items-center justify-between text-xs font-bold text-[#315E55]">
                <span>Start Private Found Flow</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>

          </div>
        </div>

        {/* 3. POSSIBLE MATCHES ALERTS (Section 7) */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5F9688] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#C9A76B]" />
              <span>Possible Matches Detected</span>
            </h2>
            <Link to="/matches" className="text-xs font-bold text-[#315E55] hover:underline">
              View all matches →
            </Link>
          </div>

          <div className="bg-[#FFF8EC] border-2 border-[#E7B86A] rounded-3xl p-6 sm:p-8 shadow-sm">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#FFECC7] text-[#8C6219] flex items-center justify-center flex-shrink-0">
                  <Bell className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-[#8C6219] text-white text-[10px] font-bold rounded-full">
                      🟢 Strong Possible Match (93%)
                    </span>
                    <span className="text-xs text-[#69736F]">• Reported today</span>
                  </div>
                  <h3 className="text-base font-bold text-[#263330] mt-1">
                    Someone may have found your lost Apple AirPods Pro
                  </h3>
                  <p className="text-xs text-[#69736F] mt-0.5">
                    📍 Found near College Canteen around 11:00 AM.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full md:w-auto">
                <Link
                  to="/messages?conv=conv-airpods-01"
                  className="w-full md:w-auto px-6 py-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Ping Finder</span>
                </Link>

                <Link
                  to="/matches"
                  className="px-4 py-3 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#263330] font-bold text-xs rounded-xl border border-[#E7B86A] transition text-center whitespace-nowrap"
                >
                  Match Details
                </Link>
              </div>

            </div>
          </div>
        </div>

        {/* 4. RECENTLY LOST FEED (Section 7) */}
        <div>
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-6 gap-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#69736F]">
                Campus Activity
              </span>
              <h2 className="text-2xl font-black text-[#263330] mt-0.5">Recently Lost on Campus</h2>
              <p className="text-xs text-[#69736F]">
                Browse active public lost reports and click "I FOUND THIS" if you found any of them.
              </p>
            </div>

            <Link
              to="/browse"
              className="text-xs font-bold text-[#315E55] hover:text-[#5F9688] flex items-center gap-1"
            >
              <span>Explore all {activeLostItems.length} lost items</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentLost.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onFoundThisClick={handleFoundThis}
              />
            ))}
          </div>
        </div>

      </div>

      <Footer />

      {/* Found Confirmation Modal for I FOUND THIS action */}
      <FoundConfirmationModal
        lostItem={selectedLostForModal}
        isOpen={isFoundModalOpen}
        onClose={() => setIsFoundModalOpen(false)}
      />
    </div>
  );
};

export default HomePage;
