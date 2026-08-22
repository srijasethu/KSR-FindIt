import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Tag, ShieldCheck, Sparkles, ArrowLeft, MessageSquare } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ClaimModal from '../components/common/ClaimModal';

const ItemDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { items } = useItems();

  const [isClaimModalOpen, setIsClaimModalOpen] = useState(false);

  const item = items.find((i) => i.id === id) || items[0];
  const isLost = item.type === 'LOST';
  const matchedItem = items.find((i) => i.id === item.matchedWithId) || items.find((i) => i.id !== item.id && i.category === item.category);

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2F3A38] flex flex-col font-sans">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        
        {/* Back Link */}
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#6F7773] hover:text-[#3F7F70] mb-8 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Browse Listings</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          
          {/* Left Column: Image Section */}
          <div className="lg:col-span-6">
            <div className="bg-[#F3EDE2] rounded-3xl overflow-hidden shadow-soft border border-[#E8E1D6] relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-[420px] object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
                }}
              />
              <div className="absolute top-4 left-4">
                <span
                  className={`px-4 py-1.5 text-xs font-bold uppercase tracking-wider rounded-full shadow-sm ${
                    isLost
                      ? 'bg-[#E9A28C] text-white'
                      : 'bg-[#78AE9A] text-white'
                  }`}
                >
                  {item.type} ITEM
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Details */}
          <div className="lg:col-span-6 space-y-6">
            
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[#5E9F8D] mb-2">
                <Tag className="w-4 h-4" />
                <span>{item.category}</span>
                <span className="text-[#E8E1D6]">•</span>
                <span className="text-[#6F7773]">ID: #{item.id}</span>
              </div>

              <h1 className="text-3xl font-extrabold text-[#2F3A38] leading-tight mb-3">
                {item.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[#6F7773] bg-[#FFFCF7] p-4 rounded-2xl border border-[#E8E1D6] shadow-sm">
                <div className="flex items-center gap-1.5 font-semibold text-[#2F3A38]">
                  <MapPin className="w-4 h-4 text-[#5E9F8D]" />
                  <span>{item.location}</span>
                </div>
                <span className="text-[#E8E1D6]">•</span>
                <div className="flex items-center gap-1.5 font-semibold">
                  <Calendar className="w-4 h-4 text-[#6F7773]" />
                  <span>{item.date} {item.time ? `(${item.time})` : ''}</span>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-[#FFFCF7] p-6 rounded-3xl border border-[#E8E1D6] shadow-sm space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6F7773]">Description</h3>
              <p className="text-sm text-[#2F3A38] leading-relaxed font-normal">
                {item.description}
              </p>
              <div className="pt-3 border-t border-[#E8E1D6] flex items-center justify-between text-xs text-[#6F7773]">
                <span>Reported by: <strong className="text-[#2F3A38]">{item.reportedBy}</strong></span>
                <span className="px-2.5 py-1 bg-[#DDEDE6] text-[#3F7F70] font-bold rounded-lg border border-[#C5DFD6]">
                  Status: {item.status}
                </span>
              </div>
            </div>

            {/* ✨ POSSIBLE MATCH FOUND */}
            {matchedItem && (
              <div className="bg-[#FFF8EC] text-[#2F3A38] p-6 rounded-3xl border-2 border-[#E7B86A] shadow-soft space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-[#E7B86A]" />
                    <h3 className="text-xs font-extrabold text-[#2F3A38] uppercase tracking-wider">
                      Possible Match Found ✨
                    </h3>
                  </div>
                  <span className="px-3 py-1 bg-[#E7B86A] text-[#2F3A38] text-xs font-bold rounded-full">
                    {item.matchScore || 87}% Match
                  </span>
                </div>

                <div className="p-3.5 bg-[#FFFCF7] rounded-2xl border border-[#E8E1D6] flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] font-bold text-[#E9A28C] uppercase">
                      {matchedItem.type} • {matchedItem.location}
                    </span>
                    <h4 className="text-xs font-bold text-[#2F3A38] line-clamp-1">{matchedItem.title}</h4>
                  </div>
                  <button
                    onClick={() => navigate('/matches')}
                    className="px-3 py-1.5 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white text-xs font-bold rounded-full transition"
                  >
                    View Match
                  </button>
                </div>

                <div className="text-[11px] text-[#6F7773] space-y-0.5 pt-1">
                  <p>✓ Same category ({item.category})</p>
                  <p>✓ Similar color ({item.color})</p>
                  <p>✓ Same campus area ({item.location})</p>
                  <p>✓ Reported within 24 hours</p>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setIsClaimModalOpen(true)}
                className="flex-1 py-4 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft hover:scale-[1.01] transition flex items-center justify-center gap-2"
              >
                <ShieldCheck className="w-5 h-5" />
                <span>Is this yours? Claim Item</span>
              </button>

              <button
                onClick={() => alert(`Contacting ${item.reportedBy} via ${item.contactPref}`)}
                className="px-6 py-4 bg-[#FFFCF7] hover:bg-[#F3EDE2] text-[#2F3A38] border border-[#E8E1D6] font-bold text-xs rounded-full transition flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4 text-[#5E9F8D]" />
                <span>Message Reporter</span>
              </button>
            </div>

          </div>

        </div>
      </div>

      <Footer />

      <ClaimModal
        item={item}
        isOpen={isClaimModalOpen}
        onClose={() => setIsClaimModalOpen(false)}
      />
    </div>
  );
};

export default ItemDetailsPage;
