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
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MySpacePage = () => {
  const navigate = useNavigate();
  const { lostReports, foundReports, conversations } = useItems();
  const { currentUser } = useAuth();
  const [activeTab, setActiveTab] = useState('lost');

  // Filter current user's reports
  const myLost = lostReports.filter((l) => l.userId === currentUser?.id);
  const myFound = foundReports.filter((f) => f.finderId === currentUser?.id);
  const myConvs = conversations.filter(
    (c) => c.finderId === currentUser?.id || c.claimantId === currentUser?.id
  );

  const resolvedReports = [
    ...lostReports.filter((l) => l.userId === currentUser?.id && l.status === 'Resolved'),
    ...foundReports.filter((f) => f.finderId === currentUser?.id && f.status === 'Returned'),
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
              Personal Campus Dashboard
            </span>
            <h1 className="text-3xl font-extrabold mt-1">My Reports & Activity</h1>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              Track your active lost listings, confidential found items, and match progress.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/report/lost"
              className="px-4 py-2.5 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-xl shadow-sm transition"
            >
              + Report Lost
            </Link>
            <Link
              to="/report/found"
              className="px-4 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-xl shadow-sm transition flex items-center gap-1"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>+ Report Found</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-8">
        
        {/* Metric Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          {/* Lost Reports */}
          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F9E4DD] text-[#E6B19A] flex items-center justify-center font-bold text-lg">
              🔴
            </div>
            <div>
              <div className="text-2xl font-black text-[#263330]">{myLost.length}</div>
              <div className="text-xs font-semibold text-[#69736F]">Lost Reports</div>
            </div>
          </div>

          {/* Private Found Reports */}
          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center font-bold">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#263330]">{myFound.length}</div>
              <div className="text-xs font-semibold text-[#69736F]">Private Found</div>
            </div>
          </div>

          {/* Active Verification Chats */}
          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8EC] text-[#C9A76B] flex items-center justify-center font-bold">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#263330]">{myConvs.length}</div>
              <div className="text-xs font-semibold text-[#69736F]">Active Chats</div>
            </div>
          </div>

          {/* Resolved Returns */}
          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#E8F4EC] text-[#315E55] flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#263330]">{resolvedReports.length}</div>
              <div className="text-xs font-semibold text-[#69736F]">Items Resolved</div>
            </div>
          </div>

        </div>

        {/* Tabs Bar */}
        <div className="flex items-center gap-2 border-b border-[#E7E0D5] pb-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('lost')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition whitespace-nowrap ${
              activeTab === 'lost'
                ? 'bg-[#E6B19A] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            My Lost Items ({myLost.length})
          </button>

          <button
            onClick={() => setActiveTab('found')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'found'
                ? 'bg-[#5F9688] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>My Private Found ({myFound.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('chats')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition whitespace-nowrap flex items-center gap-1.5 ${
              activeTab === 'chats'
                ? 'bg-[#315E55] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Conversations ({myConvs.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('resolved')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition whitespace-nowrap ${
              activeTab === 'resolved'
                ? 'bg-[#8DBF9E] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            Resolved History ({resolvedReports.length})
          </button>
        </div>

        {/* TAB 1: MY LOST ITEMS */}
        {activeTab === 'lost' && (
          <div className="space-y-4">
            {myLost.length > 0 ? (
              myLost.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFCF7] rounded-3xl p-6 border border-[#E7E0D5] shadow-premium flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <img
                      src={item.publicImage}
                      alt={item.itemName}
                      className="w-16 h-16 rounded-2xl object-cover border border-[#E7E0D5] flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-[#F9E4DD] text-[#E6B19A] text-[9px] font-extrabold uppercase rounded-full">
                          {item.category}
                        </span>
                        <span
                          className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                            item.status === 'Resolved'
                              ? 'bg-[#8DBF9E] text-white'
                              : 'bg-[#DDEBE5] text-[#315E55]'
                          }`}
                        >
                          Status: {item.status}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#263330] truncate">
                        {item.itemName}
                      </h3>
                      <p className="text-xs text-[#69736F] mt-0.5">
                        📍 {item.locationLabel} • 🕐 {item.lostDate} ({item.lostTime})
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <Link
                      to="/matches"
                      className="px-4 py-2.5 bg-[#FFF8EC] text-[#8C6219] border border-[#E7B86A] text-xs font-bold rounded-xl hover:bg-[#FFECC7] transition flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>View Matches</span>
                    </Link>

                    <Link
                      to={`/items/${item.id}`}
                      className="px-4 py-2.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] text-xs font-bold rounded-xl transition"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center bg-[#FFFCF7] rounded-3xl border border-[#E7E0D5] text-[#69736F]">
                <p className="text-sm font-semibold">You haven't reported any lost items yet.</p>
                <Link
                  to="/report/lost"
                  className="mt-3 inline-block px-5 py-2.5 bg-[#E6B19A] text-white font-bold text-xs rounded-xl"
                >
                  Report an Item Lost
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MY PRIVATE FOUND REPORTS */}
        {activeTab === 'found' && (
          <div className="space-y-4">
            {myFound.length > 0 ? (
              myFound.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFCF7] rounded-3xl p-6 border-2 border-[#5F9688]/30 shadow-premium flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-16 h-16 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center font-bold flex-shrink-0 relative overflow-hidden">
                      <img
                        src={item.privateImage}
                        alt="Private preview"
                        className="w-full h-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-[#263330]/40 flex items-center justify-center">
                        <Lock className="w-5 h-5 text-white" />
                      </div>
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 bg-[#DDEBE5] text-[#315E55] text-[9px] font-extrabold uppercase rounded-full flex items-center gap-1">
                          <Lock className="w-2.5 h-2.5" /> Private Found Report
                        </span>
                        <span className="text-[10px] text-[#69736F]">Status: {item.status}</span>
                      </div>

                      <h3 className="text-base font-bold text-[#263330] truncate">{item.itemName}</h3>
                      <p className="text-xs text-[#69736F] mt-0.5">
                        📍 Found at {item.locationLabel} on {item.foundDate}
                      </p>
                      <p className="text-[11px] text-[#C9A76B] font-semibold mt-1 truncate">
                        🔒 Secret marks recorded: {item.secretIdentifyingMarks || 'Standard details'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    <Link
                      to={`/matches?foundId=${item.id}`}
                      className="px-4 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-[#C9A76B]" />
                      <span>Finder's Match Hub</span>
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-12 text-center bg-[#FFFCF7] rounded-3xl border border-[#E7E0D5] text-[#69736F]">
                <p className="text-sm font-semibold">You haven't reported any found items yet.</p>
                <Link
                  to="/report/found"
                  className="mt-3 inline-block px-5 py-2.5 bg-[#5F9688] text-white font-bold text-xs rounded-xl"
                >
                  Report a Found Item
                </Link>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: CONVERSATIONS */}
        {activeTab === 'chats' && (
          <div className="space-y-4">
            {myConvs.map((conv) => (
              <div
                key={conv.id}
                className="bg-[#FFFCF7] rounded-2xl p-5 border border-[#E7E0D5] flex items-center justify-between gap-4"
              >
                <div>
                  <h4 className="text-sm font-bold text-[#263330]">{conv.lostItemName}</h4>
                  <p className="text-xs text-[#69736F] mt-0.5">
                    Between {conv.finderName} and {conv.claimantName} • {conv.messages.length} messages
                  </p>
                </div>

                <Link
                  to={`/messages?conv=${conv.id}`}
                  className="px-4 py-2 bg-[#315E55] text-white text-xs font-bold rounded-xl transition flex items-center gap-1"
                >
                  <span>Open Verification Chat</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: RESOLVED HISTORY */}
        {activeTab === 'resolved' && (
          <div className="space-y-4">
            {resolvedReports.map((item, idx) => (
              <div
                key={idx}
                className="bg-[#FFFCF7] rounded-2xl p-5 border border-[#8DBF9E] flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#E8F4EC] text-[#315E55] flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#263330]">{item.itemName}</h4>
                    <p className="text-xs text-[#69736F]">
                      Safe campus handover completed & marked resolved.
                    </p>
                  </div>
                </div>

                <span className="px-3 py-1 bg-[#8DBF9E] text-white text-xs font-bold rounded-full">
                  ✓ Resolved
                </span>
              </div>
            ))}
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
};

export default MySpacePage;
