import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Tag,
  ShieldCheck,
  Sparkles,
  ArrowLeft,
  MessageSquare,
  Lock,
  Search,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FoundConfirmationModal from '../components/common/FoundConfirmationModal';

const ItemDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lostReports, startConversationWithFinder } = useItems();
  const { currentUser } = useAuth();

  const [isFoundModalOpen, setIsFoundModalOpen] = useState(false);

  const item = lostReports.find((i) => i.id === id) || lostReports[0];
  const isResolved = item?.status === 'Resolved';

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        
        {/* Back Link */}
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#69736F] hover:text-[#315E55] mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Browse Listings</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Image Section */}
          <div className="lg:col-span-6">
            <div className="bg-[#F3EEE5] rounded-3xl overflow-hidden shadow-premium border border-[#E7E0D5] relative">
              <img
                src={item.publicImage}
                alt={item.itemName}
                className="w-full h-[420px] object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="absolute top-4 left-4">
                <span className="px-4 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-full shadow-sm bg-[#E6B19A] text-white">
                  PUBLIC LOST REPORT
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-6 space-y-6">
            
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5F9688] mb-2">
                <Tag className="w-4 h-4" />
                <span>{item.category}</span>
                <span className="text-[#E7E0D5]">•</span>
                <span className="text-[#69736F]">ID: #{item.id}</span>
              </div>

              <h1 className="text-3xl font-extrabold text-[#263330] leading-tight mb-3">
                {item.itemName}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#69736F] bg-[#FFFCF7] p-4 rounded-2xl border border-[#E7E0D5] shadow-sm">
                <div className="flex items-center gap-1.5 font-semibold text-[#263330]">
                  <MapPin className="w-4 h-4 text-[#5F9688]" />
                  <span>{item.locationLabel}</span>
                </div>
                <span className="text-[#E7E0D5]">•</span>
                <div className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-4 h-4 text-[#69736F]" />
                  <span>
                    {item.lostDate} {item.lostTime ? `(${item.lostTime})` : ''}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-[#FFFCF7] p-6 rounded-3xl border border-[#E7E0D5] shadow-sm space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#69736F]">
                Public Description
              </h3>
              <p className="text-sm text-[#263330] leading-relaxed">
                {item.publicDescription}
              </p>
              <div className="pt-3 border-t border-[#E7E0D5] flex items-center justify-between text-xs text-[#69736F]">
                <span>
                  Reported by: <strong className="text-[#263330]">{item.userName}</strong>
                </span>
                <span className="px-2.5 py-1 bg-[#DDEBE5] text-[#315E55] font-bold rounded-lg border border-[#AFC7BE]/40">
                  Status: {item.status}
                </span>
              </div>
            </div>

            {/* Match Engine Suggestions */}
            <div className="bg-[#FFF8EC] text-[#263330] p-6 rounded-3xl border-2 border-[#E7B86A] shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-[#C9A76B]" />
                  <h3 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                    Smart Match Engine ✨
                  </h3>
                </div>
                <span className="px-3 py-1 bg-[#E7B86A] text-[#263330] text-xs font-bold rounded-full">
                  Signal Active
                </span>
              </div>

              <p className="text-xs text-[#69736F] leading-relaxed">
                Our algorithm searches for private found reports matching the image, location (~{item.locationLabel}), and time window.
              </p>

              <div className="pt-1">
                <Link
                  to="/matches"
                  className="px-4 py-2 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl transition inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Check Possible Matches</span>
                </Link>
              </div>
            </div>

            {/* Primary Action: I FOUND THIS (Section 13) */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              {!isResolved && (
                <button
                  onClick={() => setIsFoundModalOpen(true)}
                  className="flex-1 py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium hover:scale-[1.01] transition flex items-center justify-center gap-2"
                >
                  <Search className="w-4 h-4" />
                  <span>I FOUND THIS (Privately Register)</span>
                </button>
              )}

              <Link
                to="/messages"
                className="px-6 py-4 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#263330] border border-[#E7E0D5] font-bold text-xs rounded-full transition flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#5F9688]" />
                <span>Verification Chat</span>
              </Link>
            </div>

          </div>

        </div>
      </div>

      <Footer />

      {/* Found Confirmation Modal for I FOUND THIS */}
      <FoundConfirmationModal
        lostItem={item}
        isOpen={isFoundModalOpen}
        onClose={() => setIsFoundModalOpen(false)}
      />
    </div>
  );
};

export default ItemDetailsPage;
