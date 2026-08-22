import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Tag,
  ArrowLeft,
  MessageSquare,
  Search,
  CheckCircle2,
  Trash2,
  Edit,
  Check,
  Clock,
  User,
  Shield,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FoundConfirmationModal from '../components/common/FoundConfirmationModal';
import ConfirmModal from '../components/common/ConfirmModal';
import EditLostReportModal from '../components/common/EditLostReportModal';

const ItemDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lostReports, markLostItemAsFoundSelf, deleteLostReport } = useItems();
  const { currentUser } = useAuth();

  const [isFoundModalOpen, setIsFoundModalOpen] = useState(false);
  const [isFoundSelfModalOpen, setIsFoundSelfModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const item = lostReports.find((i) => String(i.id) === String(id));
  const isOwner = currentUser?.id && item?.userId === currentUser.id;
  const isResolved = (item?.status || '').toUpperCase() === 'RESOLVED';
  const isDeleted = (item?.status || '').toUpperCase() === 'DELETED';

  if (!item || isDeleted) {
    return (
      <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
        <Navbar />
        <div className="max-w-md w-full mx-auto my-auto p-8 text-center space-y-4">
          <div className="w-16 h-16 bg-[#FDF2F2] text-[#D9534F] rounded-3xl flex items-center justify-center mx-auto shadow-sm">
            <Trash2 className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-black text-[#263330]">Report Not Available</h2>
          <p className="text-xs text-[#69736F] leading-relaxed">
            This report does not exist or has been removed from the active campus listings.
          </p>
          <div className="pt-2">
            <Link
              to="/browse"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-2xl shadow-sm transition"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Browse Listings</span>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans selection:bg-[#DDEBE5] selection:text-[#315E55]">
      <Navbar />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full flex-grow">
        
        {/* Navigation Breadcrumb */}
        <div className="mb-6">
          <Link
            to="/browse"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#69736F] hover:text-[#315E55] bg-[#FFFCF7] hover:bg-[#F3EEE5] border border-[#E7E0D5] px-4 py-2 rounded-2xl shadow-sm transition"
          >
            <ArrowLeft className="w-4 h-4 text-[#5F9688]" />
            <span>Back to Browse Listings</span>
          </Link>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          
          {/* Left: Enhanced Image Showcase */}
          <div className="lg:col-span-6 space-y-4">
            <div className="bg-[#FFFCF7] rounded-3xl overflow-hidden shadow-premium border border-[#E7E0D5] relative group">
              <div className="relative w-full aspect-[4/3] bg-[#F3EEE5] flex items-center justify-center overflow-hidden">
                <img
                  src={item.publicImage || item.image}
                  alt={item.itemName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src =
                      'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
                  }}
                />
              </div>

              {/* Status Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
                <span className="px-3.5 py-1.5 text-[11px] font-black uppercase tracking-wider rounded-full shadow-sm bg-[#E6B19A] text-white">
                  PUBLIC LOST REPORT
                </span>
                {isOwner && (
                  <span className="px-3 py-1.5 text-[11px] font-extrabold rounded-full bg-[#315E55] text-white shadow-sm flex items-center gap-1">
                    <User className="w-3 h-3" />
                    <span>YOUR REPORT</span>
                  </span>
                )}
              </div>

              {/* Status Pill on Top Right */}
              <div className="absolute top-4 right-4">
                <span
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-full shadow-sm ${
                    isResolved
                      ? 'bg-[#8DBF9E] text-white'
                      : 'bg-[#FFFCF7]/95 backdrop-blur-md text-[#315E55] border border-[#E7E0D5]'
                  }`}
                >
                  {isResolved ? '✓ Resolved' : 'Active'}
                </span>
              </div>

              {/* Resolved Banner Overlay */}
              {isResolved && (
                <div className="absolute inset-0 bg-[#263330]/65 backdrop-blur-xs flex items-center justify-center p-6 text-center text-white">
                  <div className="space-y-2 bg-[#FFFCF7] text-[#263330] p-6 rounded-3xl shadow-premium border border-[#E7E0D5] max-w-xs mx-auto">
                    <div className="w-12 h-12 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-black text-[#263330]">✓ Item Found & Resolved</h3>
                    <p className="text-xs text-[#69736F]">
                      This report has been resolved and archived from the active public noticeboard.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Item Metadata, Description & Direct Actions */}
          <div className="lg:col-span-6 space-y-6">
            
            {/* Header Details */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#DDEBE5] text-[#315E55] text-xs font-extrabold tracking-wide">
                  <Tag className="w-3.5 h-3.5 text-[#5F9688]" />
                  <span>{item.category || 'General Item'}</span>
                </span>
                <span className="text-xs text-[#69736F] font-mono">
                  #{item.id}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-[#263330] tracking-tight leading-tight capitalize">
                {item.itemName}
              </h1>

              {/* Time & Location Chips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="flex items-center gap-2.5 p-3.5 bg-[#FFFCF7] rounded-2xl border border-[#E7E0D5] shadow-sm text-xs font-semibold text-[#263330]">
                  <div className="w-8 h-8 rounded-xl bg-[#F3EEE5] flex items-center justify-center text-[#5F9688] flex-shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-[#69736F]">Location</span>
                    <span className="font-bold truncate">{item.locationLabel}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3.5 bg-[#FFFCF7] rounded-2xl border border-[#E7E0D5] shadow-sm text-xs font-semibold text-[#263330]">
                  <div className="w-8 h-8 rounded-xl bg-[#F3EEE5] flex items-center justify-center text-[#5F9688] flex-shrink-0">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] uppercase font-bold text-[#69736F]">Date & Time</span>
                    <span className="font-bold truncate">
                      {item.lostDate || 'Recently'} {item.lostTime ? `(${item.lostTime})` : ''}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Public Description Card */}
            <div className="bg-[#FFFCF7] p-6 sm:p-7 rounded-3xl border border-[#E7E0D5] shadow-premium space-y-4">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#69736F] mb-1.5">
                  Public Description
                </h3>
                <p className="text-sm text-[#263330] leading-relaxed font-medium">
                  {item.publicDescription || item.description || 'No detailed description provided.'}
                </p>
              </div>

              <div className="pt-4 border-t border-[#E7E0D5] flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 text-[#69736F]">
                  <User className="w-3.5 h-3.5 text-[#5F9688]" />
                  <span>Reported by: <strong className="text-[#263330]">{item.userName || 'Campus Member'}</strong></span>
                </div>
                <span
                  className={`px-2.5 py-1 text-[11px] font-extrabold rounded-lg ${
                    isResolved
                      ? 'bg-[#DDEBE5] text-[#315E55]'
                      : 'bg-[#F3EEE5] text-[#315E55]'
                  }`}
                >
                  {isResolved ? 'Resolved' : 'Active Listing'}
                </span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-2">
              {!isResolved ? (
                isOwner ? (
                  /* OWNER ACTION PANEL */
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setIsFoundSelfModalOpen(true)}
                      className="w-full py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>I FOUND MY ITEM (Mark as Recovered)</span>
                    </button>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setIsEditModalOpen(true)}
                        className="py-3 px-4 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#263330] border border-[#E7E0D5] font-bold text-xs rounded-2xl transition flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Edit className="w-4 h-4 text-[#69736F]" />
                        <span>Edit Details</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setIsDeleteModalOpen(true)}
                        className="py-3 px-4 bg-[#FDF2F2] hover:bg-[#FBE3E3] text-[#D9534F] border border-[#F5C6CB] font-bold text-xs rounded-2xl transition flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Trash2 className="w-4 h-4 text-[#D9534F]" />
                        <span>Delete Report</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  /* PUBLIC USER ACTION PANEL */
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      onClick={() => {
                        if (!currentUser) {
                          navigate(`/login?redirect=/items/${item.id}`);
                        } else {
                          setIsFoundModalOpen(true);
                        }
                      }}
                      className="py-4 px-5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                    >
                      <Search className="w-4 h-4" />
                      <span>I FOUND THIS ITEM</span>
                    </button>

                    <Link
                      to={currentUser ? '/messages' : `/login?redirect=/items/${item.id}`}
                      className="py-4 px-5 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#263330] border border-[#E7E0D5] font-bold text-xs sm:text-sm rounded-2xl transition flex items-center justify-center gap-2 shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4 text-[#5F9688]" />
                      <span>Verification Chat</span>
                    </Link>
                  </div>
                )
              ) : (
                /* RESOLVED STATE BANNER */
                <div className="p-4 bg-[#DDEBE5] border border-[#AFC7BE] rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#315E55]">
                    <Check className="w-4 h-4" />
                    <span>This item was marked as resolved and safely returned.</span>
                  </div>
                  {isOwner && (
                    <button
                      onClick={() => setIsDeleteModalOpen(true)}
                      className="px-3 py-1 text-xs text-[#D9534F] font-bold hover:underline"
                    >
                      Delete
                    </button>
                  )}
                </div>
              )}
            </div>

          </div>

        </div>
      </main>

      <Footer />

      {/* Found Confirmation Modal for I FOUND THIS */}
      <FoundConfirmationModal
        lostItem={item}
        isOpen={isFoundModalOpen}
        onClose={() => setIsFoundModalOpen(false)}
      />

      {/* Confirmation Modal: "I Found My Item" */}
      <ConfirmModal
        isOpen={isFoundSelfModalOpen}
        onClose={() => setIsFoundSelfModalOpen(false)}
        onConfirm={() => markLostItemAsFoundSelf(item.id)}
        title="Found your item?"
        message="Marking this report as recovered will update its status to RESOLVED and remove it from active campus feeds."
        confirmText="Yes, Mark as Recovered"
        cancelText="Cancel"
        type="success"
      />

      {/* Confirmation Modal: "Delete Lost Report" */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
        }}
        onConfirm={async () => {
          await deleteLostReport(item.id);
          setIsDeleteModalOpen(false);
          navigate('/browse');
        }}
        title="Delete this lost report?"
        message="This action is permanent and will remove this report from your active listings."
        confirmText="Delete Report"
        cancelText="Cancel"
        type="danger"
      />

      {/* Edit Modal */}
      <EditLostReportModal
        lostItem={item}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
    </div>
  );
};

export default ItemDetailsPage;
