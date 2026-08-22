import React, { useState } from 'react';
import {
  Shield,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Eye,
  X,
  Check,
  Search,
  Users,
  Layers,
  Sparkles,
  FileText,
  UserX,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const AdminPage = () => {
  const { lostReports, foundReports, conversations, adminResolveDispute } = useItems();
  const { currentUser, isAdmin, availableUsers } = useAuth();

  const [activeTab, setActiveTab] = useState('disputes');
  const [selectedPrivateFound, setSelectedPrivateFound] = useState(null);
  const [adminActionFeedback, setAdminActionFeedback] = useState('');

  // Disputed or escalated cases
  const disputedConvs = conversations.filter(
    (c) => c.status === 'DISPUTED' || c.verificationRating === 'DISPUTED' || c.status === 'IN_PROGRESS'
  );

  const handleResolve = (convId, decision) => {
    adminResolveDispute(convId, decision);
    setAdminActionFeedback(`Dispute ${convId} successfully resolved by Admin as ${decision}!`);
    setTimeout(() => setAdminActionFeedback(''), 3500);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#263330] text-[#FAF7F0] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#384A46]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#FFF8EC] text-[#8C6219] rounded-full text-xs font-bold mb-2">
              <Shield className="w-4 h-4 text-[#C9A76B]" />
              <span>Campus Security & Admin Authority</span>
            </div>
            <h1 className="text-3xl font-black">Lost & Found Oversight Portal</h1>
            <p className="text-xs sm:text-sm text-[#A4B3AF] mt-1">
              Manage disputed claims, review confidential found data, and supervise campus handovers.
            </p>
          </div>

          <div className="p-3 bg-[#31433E] rounded-2xl border border-[#445E56] text-xs">
            <span className="text-[#A4B3AF]">Active Officer:</span>{' '}
            <strong className="text-white">{currentUser?.name}</strong>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-8">
        
        {adminActionFeedback && (
          <div className="p-4 bg-[#DDEBE5] border border-[#AFC7BE] text-[#315E55] text-xs font-bold rounded-2xl animate-fadeIn flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
            <span>{adminActionFeedback}</span>
          </div>
        )}

        {/* 4 Summary Counters */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium">
            <div className="text-xs font-bold text-[#69736F] uppercase">Public Lost Reports</div>
            <div className="text-3xl font-black text-[#263330] mt-1">{lostReports.length}</div>
            <div className="text-[11px] text-[#5F9688] font-semibold mt-1">Active on campus</div>
          </div>

          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium">
            <div className="text-xs font-bold text-[#69736F] uppercase">Private Found Items</div>
            <div className="text-3xl font-black text-[#263330] mt-1">{foundReports.length}</div>
            <div className="text-[11px] text-[#315E55] font-semibold mt-1">🔒 Confidential database</div>
          </div>

          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium">
            <div className="text-xs font-bold text-[#69736F] uppercase">Active Match Threads</div>
            <div className="text-3xl font-black text-[#263330] mt-1">{conversations.length}</div>
            <div className="text-[11px] text-[#C9A76B] font-semibold mt-1">Chat verification</div>
          </div>

          <div className="bg-[#FFFCF7] p-5 rounded-3xl border border-[#E7E0D5] shadow-premium">
            <div className="text-xs font-bold text-[#69736F] uppercase">Handover Desk</div>
            <div className="text-3xl font-black text-[#263330] mt-1">
              {conversations.filter((c) => c.status === 'RESOLVED').length}
            </div>
            <div className="text-[11px] text-[#8DBF9E] font-semibold mt-1">✓ Resolved returns</div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-[#E7E0D5] pb-2">
          <button
            onClick={() => setActiveTab('disputes')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition ${
              activeTab === 'disputes'
                ? 'bg-[#263330] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            Disputes & Verification Queue ({disputedConvs.length})
          </button>

          <button
            onClick={() => setActiveTab('privateFound')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'privateFound'
                ? 'bg-[#263330] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Admin Private Found Vault ({foundReports.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('users')}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-1.5 ${
              activeTab === 'users'
                ? 'bg-[#263330] text-white shadow-sm'
                : 'text-[#69736F] hover:bg-[#F3EEE5]'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>Student Accounts & Trust ({availableUsers.length})</span>
          </button>
        </div>

        {/* TAB 1: DISPUTES QUEUE (Section 23 & 30) */}
        {activeTab === 'disputes' && (
          <div className="space-y-4">
            {disputedConvs.map((conv) => (
              <div
                key={conv.id}
                className="bg-[#FFFCF7] rounded-3xl p-6 sm:p-8 border border-[#E7E0D5] shadow-premium space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E7E0D5] pb-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 bg-[#FFF8EC] text-[#8C6219] border border-[#E7B86A] text-[10px] font-bold rounded-full">
                        Dispute Review Required
                      </span>
                      <span className="text-xs text-[#69736F]">Thread ID: #{conv.id}</span>
                    </div>
                    <h3 className="text-base font-bold text-[#263330] mt-1">
                      {conv.lostItemName}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#69736F]">
                    <span>Finder: <strong className="text-[#263330]">{conv.finderName}</strong></span>
                    <span>•</span>
                    <span>Claimant: <strong className="text-[#263330]">{conv.claimantName}</strong></span>
                  </div>
                </div>

                {/* Chat History Excerpt for Admin */}
                <div className="bg-[#F8F5EF] p-4 rounded-2xl border border-[#E7E0D5] space-y-2">
                  <span className="text-[10px] font-bold text-[#69736F] uppercase">
                    Verification Chat Log:
                  </span>
                  {conv.messages.map((m) => (
                    <div key={m.id} className="text-xs">
                      <strong className="text-[#263330]">{m.senderName}:</strong>{' '}
                      <span className="text-[#69736F]">{m.text}</span>
                    </div>
                  ))}
                </div>

                {/* Admin Actions */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <div className="text-xs text-[#69736F]">
                    Location: <strong>{conv.handoverDetails.locationName}</strong>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleResolve(conv.id, 'APPROVE')}
                      className="px-4 py-2 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve Claimant Ownership</span>
                    </button>

                    <button
                      onClick={() => handleResolve(conv.id, 'REJECT')}
                      className="px-4 py-2 bg-[#E6B19A] hover:bg-[#D99A80] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>Reject / Dismiss Claim</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: ADMIN PRIVATE FOUND VAULT (Section 30 & 31) */}
        {activeTab === 'privateFound' && (
          <div className="space-y-4">
            <div className="p-4 bg-[#FFF8EC] border border-[#E7B86A] rounded-2xl text-xs text-[#8C6219] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#C9A76B] flex-shrink-0" />
              <span>
                <strong>Confidential Admin Access:</strong> Private found photos and secret identifying marks are accessible only to campus security officers to resolve disputed cases.
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {foundReports.map((found) => (
                <div
                  key={found.id}
                  className="bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl p-5 shadow-premium space-y-3"
                >
                  <div className="relative h-44 rounded-2xl overflow-hidden bg-[#F3EEE5]">
                    <img
                      src={found.privateImage}
                      alt={found.itemName}
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2.5 py-0.5 bg-[#263330] text-white text-[9px] font-bold uppercase rounded-full">
                      🔒 Vault ID #{found.id}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-[#263330]">{found.itemName}</h3>
                  <p className="text-xs text-[#69736F]">
                    Finder: <strong>{found.finderName}</strong> ({found.locationLabel})
                  </p>

                  <div className="p-3 bg-[#F8F5EF] rounded-xl border border-[#E7E0D5] text-xs">
                    <span className="font-bold text-[#C9A76B] block mb-0.5">Secret Marks:</span>
                    <span className="text-[#263330]">{found.secretIdentifyingMarks}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: USERS & TRUST SCORES */}
        {activeTab === 'users' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {availableUsers.map((user) => (
                <div
                  key={user.id}
                  className="bg-[#FFFCF7] rounded-3xl p-5 border border-[#E7E0D5] shadow-premium flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-12 h-12 rounded-2xl object-cover border border-[#E7E0D5]"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-[#263330]">{user.name}</h4>
                      <p className="text-xs text-[#69736F]">{user.email} • {user.collegeId}</p>
                      <span className="text-[10px] font-bold text-[#5F9688] bg-[#DDEBE5] px-2 py-0.5 rounded-full mt-1 inline-block">
                        {user.trustScore} (Items Returned: {user.itemsReturned})
                      </span>
                    </div>
                  </div>

                  <span className="px-3 py-1 bg-[#F8F5EF] text-[#263330] text-xs font-bold rounded-xl border border-[#E7E0D5]">
                    {user.role}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      <Footer />
    </div>
  );
};

export default AdminPage;
