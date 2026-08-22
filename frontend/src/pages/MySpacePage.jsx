import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  CheckCircle2,
  Lock,
  MessageSquare,
  ArrowRight,
  Eye,
  PlusCircle,
  Clock,
  MapPin,
  Calendar,
  Check,
  Edit,
  Trash2,
  Settings,
  MoreVertical,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ConfirmModal from '../components/common/ConfirmModal';
import EditLostReportModal from '../components/common/EditLostReportModal';
import EditFoundReportModal from '../components/common/EditFoundReportModal';

const MySpacePage = () => {
  const navigate = useNavigate();
  const { lostReports, foundReports, conversations, markLostItemAsFoundSelf, deleteLostReport, deleteFoundReport } = useItems();
  const { currentUser } = useAuth();
  
  // Tabs: 'lost', 'found', 'resolved' (Section 12)
  const [activeTab, setActiveTab] = useState('lost');

  // Selected item states for Modals
  const [selectedLostItem, setSelectedLostItem] = useState(null);
  const [selectedFoundItem, setSelectedFoundItem] = useState(null);
  const [isEditLostOpen, setIsEditLostOpen] = useState(false);
  const [isEditFoundOpen, setIsEditFoundOpen] = useState(false);
  const [isFoundSelfModalOpen, setIsFoundSelfModalOpen] = useState(false);
  const [isDeleteLostModalOpen, setIsDeleteLostModalOpen] = useState(false);
  const [isDeleteFoundModalOpen, setIsDeleteFoundModalOpen] = useState(false);

  // Filter current user's non-deleted reports
  const myActiveLost = lostReports.filter(
    (l) => l.userId === currentUser?.id && (l.status || '').toUpperCase() !== 'RESOLVED' && (l.status || '').toUpperCase() !== 'DELETED'
  );
  
  const myActiveFound = foundReports.filter(
    (f) => f.finderId === currentUser?.id && (f.status || '').toUpperCase() !== 'RESOLVED' && (f.status || '').toUpperCase() !== 'DELETED'
  );

  const resolvedReports = [
    ...lostReports.filter(
      (l) => l.userId === currentUser?.id && ((l.status || '').toUpperCase() === 'RESOLVED' || l.status === 'Resolved')
    ),
    ...foundReports.filter(
      (f) => f.finderId === currentUser?.id && ((f.status || '').toUpperCase() === 'RESOLVED' || f.status === 'Returned' || f.status === 'Resolved')
    ),
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-[1600px] mx-auto px-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
              Personal Campus Dashboard
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">My Reports & Activity</h1>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              Track your active lost listings, confidential found items, and resolved recoveries.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/report/lost"
              className="px-5 py-3 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-xl shadow-sm transition"
            >
              + Report Lost
            </Link>
            <Link
              to="/report/found"
              className="px-5 py-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>+ Report Found</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-10 w-full flex-grow space-y-8">
        
        {/* Metric Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div
            onClick={() => setActiveTab('lost')}
            className={`p-6 rounded-3xl border shadow-premium cursor-pointer transition flex items-center gap-4 ${
              activeTab === 'lost' ? 'bg-[#FFFCF7] border-[#E6B19A] ring-2 ring-[#E6B19A]/30' : 'bg-[#FFFCF7] border-[#E7E0D5]'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F9E4DD] text-[#E6B19A] flex items-center justify-center font-bold text-xl">
              🔴
            </div>
            <div>
              <div className="text-3xl font-black text-[#263330]">{myActiveLost.length}</div>
              <div className="text-xs font-bold text-[#E6B19A] uppercase tracking-wider mt-0.5">Active Lost Reports</div>
            </div>
          </div>

          <div
            onClick={() => setActiveTab('found')}
            className={`p-6 rounded-3xl border shadow-premium cursor-pointer transition flex items-center gap-4 ${
              activeTab === 'found' ? 'bg-[#FFFCF7] border-[#5F9688] ring-2 ring-[#5F9688]/30' : 'bg-[#FFFCF7] border-[#E7E0D5]'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center font-bold">
              <Lock className="w-7 h-7" />
            </div>
            <div>
              <div className="text-3xl font-black text-[#263330]">{myActiveFound.length}</div>
              <div className="text-xs font-bold text-[#5F9688] uppercase tracking-wider mt-0.5">Private Found Reports</div>
            </div>
          </div>

          <div
            onClick={() => setActiveTab('resolved')}
            className={`p-6 rounded-3xl border shadow-premium cursor-pointer transition flex items-center gap-4 ${
              activeTab === 'resolved' ? 'bg-[#FFFCF7] border-[#8DBF9E] ring-2 ring-[#8DBF9E]/30' : 'bg-[#FFFCF7] border-[#E7E0D5]'
            }`}
          >
            <div className="w-14 h-14 rounded-2xl bg-[#E8F4EC] text-[#315E55] flex items-center justify-center font-bold">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <div>
              <div className="text-3xl font-black text-[#263330]">{resolvedReports.length}</div>
              <div className="text-xs font-bold text-[#315E55] uppercase tracking-wider mt-0.5">Resolved Recoveries</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs (Section 12) */}
        <div className="flex border-b border-[#E7E0D5] gap-3">
          <button
            onClick={() => setActiveTab('lost')}
            className={`pb-4 px-6 font-extrabold text-sm transition relative ${
              activeTab === 'lost'
                ? 'text-[#E6B19A] border-b-2 border-[#E6B19A]'
                : 'text-[#69736F] hover:text-[#263330]'
            }`}
          >
            Lost Reports ({myActiveLost.length})
          </button>

          <button
            onClick={() => setActiveTab('found')}
            className={`pb-4 px-6 font-extrabold text-sm transition relative ${
              activeTab === 'found'
                ? 'text-[#5F9688] border-b-2 border-[#5F9688]'
                : 'text-[#69736F] hover:text-[#263330]'
            }`}
          >
            Found Reports ({myActiveFound.length})
          </button>

          <button
            onClick={() => setActiveTab('resolved')}
            className={`pb-4 px-6 font-extrabold text-sm transition relative ${
              activeTab === 'resolved'
                ? 'text-[#315E55] border-b-2 border-[#315E55]'
                : 'text-[#69736F] hover:text-[#263330]'
            }`}
          >
            Resolved History ({resolvedReports.length})
          </button>
        </div>

        {/* TAB 1: LOST REPORTS */}
        {activeTab === 'lost' && (
          <div className="space-y-4">
            {myActiveLost.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myActiveLost.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#5F9688] rounded-3xl p-6 shadow-premium flex flex-col justify-between space-y-4 group transition duration-300"
                  >
                    <div className="space-y-3">
                      <div className="relative h-44 rounded-2xl overflow-hidden bg-[#F3EEE5]">
                        <img
                          src={item.publicImage}
                          alt={item.itemName}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 bg-[#E6B19A] text-white text-[10px] font-extrabold uppercase rounded-full shadow-sm">
                          PUBLIC LOST
                        </span>
                        <span className="absolute top-3 right-3 px-3 py-1 bg-[#FFFCF7]/95 text-[#315E55] text-[10px] font-bold rounded-full shadow-sm">
                          Active
                        </span>
                      </div>

                      <div>
                        <span className="text-xs font-semibold text-[#5F9688]">{item.category}</span>
                        <h3 className="text-base font-bold text-[#263330] mt-0.5 line-clamp-1">{item.itemName}</h3>
                        <p className="text-xs text-[#69736F] line-clamp-2 mt-1">{item.publicDescription}</p>
                      </div>

                      <div className="pt-2 border-t border-[#E7E0D5] text-xs text-[#69736F] space-y-1">
                        <div className="flex items-center gap-1.5 font-medium text-[#263330]">
                          <MapPin className="w-3.5 h-3.5 text-[#5F9688]" />
                          <span>{item.locationLabel}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.lostDate} • {item.lostTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions: View & Manage (Section 12 & 13) */}
                    <div className="pt-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLostItem(item);
                          setIsFoundSelfModalOpen(true);
                        }}
                        className="flex-1 py-2.5 px-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>I Found My Item</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLostItem(item);
                          setIsEditLostOpen(true);
                        }}
                        className="p-2.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] font-bold text-xs rounded-xl transition"
                        title="Edit Report"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLostItem(item);
                          setIsDeleteLostModalOpen(true);
                        }}
                        className="p-2.5 bg-[#FDF5F2] hover:bg-red-50 text-[#D9534F] font-bold text-xs rounded-xl transition"
                        title="Delete Report"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>

                      <Link
                        to={`/items/${item.id}`}
                        className="py-2.5 px-3 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#315E55] font-bold text-xs rounded-xl transition text-center"
                      >
                        View
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#FFFCF7] p-12 rounded-3xl border border-[#E7E0D5] text-center space-y-4">
                <div className="w-16 h-16 bg-[#F9E4DD] text-[#E6B19A] rounded-2xl flex items-center justify-center mx-auto text-2xl">
                  🔴
                </div>
                <h3 className="text-xl font-bold text-[#263330]">No Active Lost Reports</h3>
                <p className="text-xs text-[#69736F] max-w-sm mx-auto">
                  You do not have any active lost items listed on the campus board right now.
                </p>
                <Link
                  to="/report/lost"
                  className="inline-block px-6 py-3 bg-[#E6B19A] text-white text-xs font-bold rounded-full shadow-sm"
                >
                  Create Lost Report
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: PRIVATE FOUND REPORTS (Section 29) */}
        {activeTab === 'found' && (
          <div className="space-y-4">
            {myActiveFound.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {myActiveFound.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#FFFCF7] border border-[#5F9688]/40 rounded-3xl p-6 shadow-premium flex flex-col justify-between space-y-4 group transition duration-300"
                  >
                    <div className="space-y-3">
                      <div className="relative h-44 rounded-2xl overflow-hidden bg-[#F3EEE5]">
                        <img
                          src={item.privateImage}
                          alt={item.itemName}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 bg-[#5F9688] text-white text-[10px] font-extrabold uppercase rounded-full shadow-sm flex items-center gap-1">
                          <Lock className="w-3 h-3" /> PRIVATE FOUND
                        </span>
                        <span className="absolute top-3 right-3 px-3 py-1 bg-[#FFFCF7]/95 text-[#315E55] text-[10px] font-bold rounded-full shadow-sm">
                          {item.status || 'Matching'}
                        </span>
                      </div>

                      <div>
                        <span className="text-xs font-semibold text-[#5F9688]">{item.category}</span>
                        <h3 className="text-base font-bold text-[#263330] mt-0.5 line-clamp-1">{item.itemName}</h3>
                        <p className="text-xs text-[#69736F] line-clamp-2 mt-1">{item.privateDescription}</p>
                      </div>

                      {item.secretIdentifyingMarks && (
                        <div className="p-2.5 bg-[#FFF8EC] rounded-xl border border-[#E7B86A] text-[11px] text-[#263330]">
                          <span className="font-bold text-[#8C6219]">🔒 Secret Marks: </span>
                          <span>{item.secretIdentifyingMarks}</span>
                        </div>
                      )}

                      <div className="pt-2 border-t border-[#E7E0D5] text-xs text-[#69736F] space-y-1">
                        <div className="flex items-center gap-1.5 font-medium text-[#263330]">
                          <MapPin className="w-3.5 h-3.5 text-[#5F9688]" />
                          <span>{item.locationLabel}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[11px]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{item.foundDate} • {item.foundTime}</span>
                        </div>
                      </div>
                    </div>

                    {/* Actions (Section 29) */}
                    <div className="pt-2 flex items-center gap-2">
                      <Link
                        to={`/matches?foundId=${item.id}`}
                        className="flex-1 py-2.5 px-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-[#C9A76B]" />
                        <span>View Matches</span>
                      </Link>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFoundItem(item);
                          setIsEditFoundOpen(true);
                        }}
                        className="p-2.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] font-bold text-xs rounded-xl transition"
                        title="Edit Found Details"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedFoundItem(item);
                          setIsDeleteFoundModalOpen(true);
                        }}
                        className="p-2.5 bg-[#FDF5F2] hover:bg-red-50 text-[#D9534F] font-bold text-xs rounded-xl transition"
                        title="Delete Found Report"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#FFFCF7] p-12 rounded-3xl border border-[#E7E0D5] text-center space-y-4">
                <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto text-2xl">
                  <Lock className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#263330]">No Active Found Reports</h3>
                <p className="text-xs text-[#69736F] max-w-sm mx-auto">
                  If you found an item on campus, register it privately so our matching engine can connect you with the owner.
                </p>
                <Link
                  to="/report/found"
                  className="inline-block px-6 py-3 bg-[#5F9688] text-white text-xs font-bold rounded-full shadow-sm"
                >
                  + Report Found Item Privately
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: RESOLVED HISTORY (Section 12 & 16) */}
        {activeTab === 'resolved' && (
          <div className="space-y-4">
            {resolvedReports.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resolvedReports.map((item) => (
                  <div
                    key={item.id}
                    className="bg-[#FFFCF7] border border-[#8DBF9E] rounded-3xl p-6 shadow-premium space-y-4"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-[#DDEBE5] text-[#315E55] text-xs font-extrabold rounded-full flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" /> Resolved & Recovered
                      </span>
                      <span className="text-[11px] text-[#69736F]">
                        {item.resolved_at ? new Date(item.resolved_at).toLocaleDateString() : 'August 2026'}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      <img
                        src={item.publicImage || item.privateImage}
                        alt={item.itemName}
                        className="w-16 h-16 rounded-2xl object-cover border border-[#E7E0D5]"
                      />
                      <div>
                        <h4 className="text-base font-bold text-[#263330]">{item.itemName}</h4>
                        <p className="text-xs text-[#5F9688] font-semibold">{item.category}</p>
                        <p className="text-[11px] text-[#69736F] mt-0.5">📍 {item.locationLabel}</p>
                      </div>
                    </div>

                    <div className="p-3 bg-[#F8F5EF] rounded-2xl border border-[#E7E0D5] text-xs text-[#69736F]">
                      <p>
                        {item.resolvedReason === 'FOUND_BY_SELF'
                          ? '✓ Owner marked item as found self.'
                          : '✓ Successfully returned to owner via verified campus handover.'}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#E7E0D5] flex items-center justify-between text-xs">
                      <span className="text-[#69736F]">Archived in your history</span>
                      <button
                        onClick={() => {
                          if (item.userId === currentUser?.id) {
                            setSelectedLostItem(item);
                            setIsDeleteLostModalOpen(true);
                          } else {
                            setSelectedFoundItem(item);
                            setIsDeleteFoundModalOpen(true);
                          }
                        }}
                        className="text-[#D9534F] font-bold hover:underline"
                      >
                        Delete History
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-[#FFFCF7] p-12 rounded-3xl border border-[#E7E0D5] text-center space-y-4">
                <div className="w-16 h-16 bg-[#E8F4EC] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto text-2xl">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-[#263330]">No Resolved Reports Yet</h3>
                <p className="text-xs text-[#69736F] max-w-sm mx-auto">
                  When you or a finder resolve a lost item, it will appear here as part of your successful recoveries.
                </p>
              </div>
            )}
          </div>
        )}

      </div>

      <Footer />

      {/* Confirmation Modal: "I Found My Item" (Section 14) */}
      <ConfirmModal
        isOpen={isFoundSelfModalOpen}
        onClose={() => setIsFoundSelfModalOpen(false)}
        onConfirm={() => selectedLostItem && markLostItemAsFoundSelf(selectedLostItem.id)}
        title="Found your item?"
        message="Marking this report as found will remove it from active Lost Items and stop future matching notifications."
        confirmText="Yes, I Found It"
        cancelText="Cancel"
        type="success"
      />

      {/* Confirmation Modal: "Delete Lost Report" (Section 18) */}
      <ConfirmModal
        isOpen={isDeleteLostModalOpen}
        onClose={() => setIsDeleteLostModalOpen(false)}
        onConfirm={() => selectedLostItem && deleteLostReport(selectedLostItem.id)}
        title="Delete this lost report?"
        message="This will remove the report from your active listings and stop matching for this item."
        confirmText="Delete Report"
        cancelText="Cancel"
        type="danger"
      />

      {/* Confirmation Modal: "Delete Found Report" (Section 30) */}
      <ConfirmModal
        isOpen={isDeleteFoundModalOpen}
        onClose={() => setIsDeleteFoundModalOpen(false)}
        onConfirm={() => selectedFoundItem && deleteFoundReport(selectedFoundItem.id)}
        title="Delete this found report?"
        message="This will stop matching and remove it from your active found reports."
        confirmText="Delete Report"
        cancelText="Cancel"
        type="danger"
      />

      {/* Edit Lost Modal (Section 20) */}
      <EditLostReportModal
        lostItem={selectedLostItem}
        isOpen={isEditLostOpen}
        onClose={() => setIsEditLostOpen(false)}
      />

      {/* Edit Found Modal (Section 29) */}
      <EditFoundReportModal
        foundItem={selectedFoundItem}
        isOpen={isEditFoundOpen}
        onClose={() => setIsEditFoundOpen(false)}
      />
    </div>
  );
};

export default MySpacePage;
