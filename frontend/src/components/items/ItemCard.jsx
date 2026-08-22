import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Tag,
  Search,
  Sparkles,
  Settings,
  Edit,
  CheckCircle2,
  Trash2,
  User,
  Crown,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useItems } from '../../context/ItemContext';
import ConfirmModal from '../common/ConfirmModal';
import EditLostReportModal from '../common/EditLostReportModal';

const ItemCard = ({ item, onFoundThisClick }) => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const { markLostItemAsFoundSelf, deleteLostReport } = useItems();

  const [menuOpen, setMenuOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isFoundSelfModalOpen, setIsFoundSelfModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  const isOwner = currentUser?.id && String(item.userId) === String(currentUser.id);
  const isResolved = (item.status || '').toUpperCase() === 'RESOLVED';
  const hasPossibleMatch = (item.status || '').toUpperCase() === 'POSSIBLE_MATCH' || item.status === 'Possible Match';

  return (
    <div
      className={`bg-[#FFFCF7] rounded-[24px] overflow-hidden shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group relative ${
        isOwner
          ? 'border-2 border-[#5F9688] ring-4 ring-[#5F9688]/10'
          : 'border border-[#E7E0D5] hover:border-[#5F9688]'
      }`}
    >
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 w-full bg-[#F3EEE5] overflow-hidden">
        <img
          src={item.publicImage || item.image}
          alt={item.itemName || item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Top Left Badges */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
          <span className="px-3 py-1 bg-[#E6B19A] text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-sm">
            LOST ITEM
          </span>
          {hasPossibleMatch && (
            <span className="px-2.5 py-1 bg-[#FFF8EC] text-[#263330] border border-[#E7B86A] text-[10px] font-bold rounded-full shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#E7B86A]" /> Match Signal
            </span>
          )}
        </div>

        {/* Top Right: Owner Pill / Status */}
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5">
          {isOwner && (
            <span className="px-3 py-1 text-[10px] font-black rounded-full bg-[#315E55] text-white shadow-sm flex items-center gap-1">
              <Crown className="w-3 h-3 text-[#E6B19A]" />
              <span>YOUR LISTING</span>
            </span>
          )}

          <span
            className={`px-3 py-1 text-[10px] font-bold rounded-full shadow-sm ${
              isResolved
                ? 'bg-[#8DBF9E] text-white'
                : 'bg-[#FFFCF7]/95 text-[#315E55] backdrop-blur-sm border border-[#E7E0D5]'
            }`}
          >
            {isResolved ? '✓ Resolved' : 'Active'}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center justify-between gap-1.5 text-xs font-semibold text-[#5F9688] mb-1.5">
            <div className="flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5" />
              <span>{item.category}</span>
            </div>
            {isOwner && (
              <span className="text-[11px] font-bold text-[#315E55] bg-[#DDEBE5] px-2 py-0.5 rounded-md">
                Posted by You
              </span>
            )}
          </div>

          <h3 className="text-base font-bold text-[#263330] group-hover:text-[#315E55] transition-colors line-clamp-1 capitalize">
            {item.itemName || item.title}
          </h3>

          <p className="text-xs text-[#69736F] line-clamp-2 mt-1.5 leading-relaxed font-medium">
            {item.publicDescription || item.description}
          </p>
        </div>

        {/* Location & Time Info */}
        <div className="pt-3 border-t border-[#E7E0D5] space-y-1.5 text-xs text-[#69736F]">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" />
            <span className="truncate font-medium text-[#263330]">
              {item.locationLabel || item.location}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Calendar className="w-3.5 h-3.5 text-[#69736F] flex-shrink-0" />
            <span>
              {item.lostDate || item.date} • {item.lostTime || item.time || 'Morning'}
            </span>
          </div>
        </div>

        {/* Action Buttons: Clear distinction between Owner and Public User */}
        <div className="pt-2 flex items-center gap-2 relative">
          {!isResolved ? (
            isOwner ? (
              /* REPORT OWNER VIEW: "MANAGE REPORT" */
              <div className="w-full flex items-center gap-2">
                <div className="relative flex-1">
                  <button
                    type="button"
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="w-full py-2.5 px-3 bg-[#315E55] hover:bg-[#263330] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>MANAGE REPORT</span>
                  </button>

                  {/* Dropdown Options for Owner */}
                  {menuOpen && (
                    <div className="absolute left-0 bottom-full mb-2 w-48 bg-[#FFFCF7] rounded-2xl shadow-premium-lg border border-[#E7E0D5] py-2 z-30 animate-fadeIn text-xs">
                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          setIsFoundSelfModalOpen(true);
                        }}
                        className="w-full px-4 py-2 text-left font-bold text-[#315E55] hover:bg-[#DDEBE5] flex items-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#5F9688]" />
                        <span>I Found My Item</span>
                      </button>

                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          setIsEditModalOpen(true);
                        }}
                        className="w-full px-4 py-2 text-left font-semibold text-[#263330] hover:bg-[#F3EEE5] flex items-center gap-2"
                      >
                        <Edit className="w-4 h-4 text-[#69736F]" />
                        <span>Edit Details</span>
                      </button>

                      <div className="border-t border-[#E7E0D5] my-1" />

                      <button
                        onClick={() => {
                          setMenuOpen(false);
                          setIsDeleteModalOpen(true);
                        }}
                        className="w-full px-4 py-2 text-left font-semibold text-[#D9534F] hover:bg-[#FDF5F2] flex items-center gap-2"
                      >
                        <Trash2 className="w-4 h-4 text-[#D9534F]" />
                        <span>Delete Report</span>
                      </button>
                    </div>
                  )}
                </div>

                <Link
                  to={`/items/${item.id}`}
                  className="py-2.5 px-3.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#315E55] text-xs font-bold rounded-xl transition text-center"
                >
                  View
                </Link>
              </div>
            ) : (
              /* PUBLIC USER VIEW: "I FOUND THIS" */
              <>
                <button
                  type="button"
                  onClick={() => {
                    if (!currentUser) {
                      navigate(`/login?redirect=/report/found`);
                    } else if (onFoundThisClick) {
                      onFoundThisClick(item);
                    }
                  }}
                  className="flex-1 py-2.5 px-3 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
                >
                  <Search className="w-3.5 h-3.5" />
                  <span>I FOUND THIS</span>
                </button>

                <Link
                  to={`/items/${item.id}`}
                  className="py-2.5 px-3.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#315E55] text-xs font-bold rounded-xl transition text-center"
                >
                  Details
                </Link>
              </>
            )
          ) : (
            <Link
              to={`/items/${item.id}`}
              className="w-full py-2.5 px-3 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#315E55] text-xs font-bold rounded-xl transition text-center"
            >
              View Resolved Listing
            </Link>
          )}
        </div>

      </div>

      {/* Confirmation Modal: "I Found My Item" */}
      <ConfirmModal
        isOpen={isFoundSelfModalOpen}
        onClose={() => setIsFoundSelfModalOpen(false)}
        onConfirm={() => markLostItemAsFoundSelf(item.id)}
        title="Found your item?"
        message="Marking this report as found will update its status to RESOLVED and remove it from active campus feeds."
        confirmText="Yes, I Found It"
        cancelText="Cancel"
        type="success"
      />

      {/* Confirmation Modal: "Delete Lost Report" */}
      <ConfirmModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => deleteLostReport(item.id)}
        title="Delete this lost report?"
        message="This will remove the report from your active listings and stop matching for this item."
        confirmText="Delete Report"
        cancelText="Cancel"
        type="danger"
      />

      {/* Edit Lost Report Modal */}
      <EditLostReportModal
        lostItem={item}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
      />
    </div>
  );
};

export default ItemCard;
