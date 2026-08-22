import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Send,
  Lock,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  HelpCircle,
  Building,
  Check,
  X,
  MessageSquare,
  ArrowRight,
  Shield,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import { safeHandoverLocations } from '../data/ksrCampusData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MessagesPage = () => {
  const [searchParams] = useSearchParams();
  const {
    conversations,
    lostReports,
    foundReports,
    sendMessage,
    updateVerification,
    updateHandoverLocation,
    confirmHandover,
  } = useItems();
  const { currentUser } = useAuth();

  const convIdFromUrl = searchParams.get('conv');
  const [activeConvId, setActiveConvId] = useState(convIdFromUrl || conversations[0]?.id);
  const [inputText, setInputText] = useState('');
  const [selectedHandoverSpot, setSelectedHandoverSpot] = useState('sec_office');
  const [isHandoverModalOpen, setIsHandoverModalOpen] = useState(false);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (convIdFromUrl) {
      setActiveConvId(convIdFromUrl);
    } else if (conversations.length > 0 && !activeConvId) {
      setActiveConvId(conversations[0].id);
    }
  }, [convIdFromUrl, conversations, activeConvId]);

  const activeConv =
    conversations.find((c) => String(c.id) === String(activeConvId)) || conversations[0];
  const targetLost = lostReports.find(
    (l) => String(l.id) === String(activeConv?.lostReportId)
  );
  const targetFound = foundReports.find(
    (f) => String(f.id) === String(activeConv?.foundReportId)
  );

  const isFinder =
    currentUser?.id === activeConv?.finderId ||
    currentUser?.name === activeConv?.finderName ||
    (activeConv?.finderName?.toLowerCase().includes('vignesh') && currentUser?.name?.toLowerCase().includes('vignesh'));

  const isClaimant = !isFinder;

  const claimantDisplayName =
    activeConv?.claimantName &&
    activeConv?.claimantName !== activeConv?.finderName &&
    activeConv?.claimantName !== currentUser?.name
      ? activeConv.claimantName
      : targetLost?.userName && targetLost?.userName !== currentUser?.name
      ? targetLost.userName
      : 'Match Test Student';

  const finderDisplayName = activeConv?.finderName || currentUser?.name || 'Vignesh';

  const recipientName = isFinder ? claimantDisplayName : finderDisplayName;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConv?.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim() || !activeConv) return;
    sendMessage(activeConv.id, currentUser, inputText);
    setInputText('');
  };

  const handleSendPromptQuestion = (question) => {
    if (!activeConv) return;
    sendMessage(activeConv.id, currentUser, question, true);
  };

  const handleSetVerificationRating = (rating) => {
    if (!activeConv) return;
    updateVerification(activeConv.id, rating);
  };

  const handleSaveHandoverLocation = (spotId) => {
    const spot = safeHandoverLocations.find((s) => s.id === spotId);
    if (!spot || !activeConv) return;
    setSelectedHandoverSpot(spotId);
    updateHandoverLocation(activeConv.id, spot.id, spot.title);
    setIsHandoverModalOpen(false);
  };

  const handleConfirmHandoverAction = (role) => {
    if (!activeConv) return;
    confirmHandover(activeConv.id, role);
  };

  const isVerified = activeConv?.status === 'VERIFIED' || activeConv?.verificationRating === 'VERIFIED';
  const isHandoverScheduled = activeConv?.status === 'HANDOVER_SCHEDULED';
  const isResolved = activeConv?.status === 'RESOLVED';

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Main Messaging Interface Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full flex-grow flex flex-col">
        
        <div className="bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl shadow-premium overflow-hidden flex-grow flex flex-col lg:grid lg:grid-cols-12 min-h-[640px]">
          
          {/* LEFT COLUMN: Conversation Threads List (4 cols) */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E7E0D5] flex flex-col bg-[#F3EEE5]/40">
            
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-[#E7E0D5] bg-[#F3EEE5] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#315E55]" />
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#263330]">
                  Verification Chats ({conversations.length})
                </h2>
              </div>
              <span className="text-[10px] font-bold text-[#5F9688] bg-[#DDEBE5] px-2 py-0.5 rounded-full">
                🔒 Secure
              </span>
            </div>

            {/* List */}
            <div className="overflow-y-auto divide-y divide-[#E7E0D5]/60 flex-grow max-h-[300px] lg:max-h-none">
              {conversations.map((conv) => {
                const isActive = conv.id === activeConv?.id;
                const isResolvedConv = conv.status === 'RESOLVED';

                return (
                  <div
                    key={conv.id}
                    onClick={() => setActiveConvId(conv.id)}
                    className={`p-4 cursor-pointer transition-all duration-200 flex items-start gap-3 ${
                      isActive ? 'bg-[#FFFCF7] shadow-sm' : 'hover:bg-[#F3EEE5]/60'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-2xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center font-black flex-shrink-0">
                      {isResolvedConv ? '✓' : <ShieldCheck className="w-5 h-5" />}
                    </div>

                    <div className="min-w-0 flex-grow">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-bold text-[#263330] truncate">
                          {conv.lostItemName}
                        </h4>
                        <span className="text-[10px] text-[#69736F]">
                          {conv.messages[conv.messages.length - 1]?.timestamp || 'Today'}
                        </span>
                      </div>

                      <p className="text-[11px] text-[#69736F] truncate mt-0.5">
                        Finder: {conv.finderName} ↔ {conv.claimantName === conv.finderName ? (targetLost?.userName || 'Match Test Student') : conv.claimantName}
                      </p>

                      <div className="flex items-center gap-1.5 mt-1.5">
                        <span
                          className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            isResolvedConv
                              ? 'bg-[#8DBF9E] text-white'
                              : conv.verificationRating === 'STRONG' || conv.status === 'VERIFIED'
                              ? 'bg-[#DDEBE5] text-[#315E55]'
                              : 'bg-[#FFF8EC] text-[#8C6219]'
                          }`}
                        >
                          {isResolvedConv
                            ? '✓ Returned'
                            : conv.verificationRating === 'STRONG'
                            ? '🟢 Verified Match'
                            : '🟡 Verification in Progress'}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Left Column Safe Handover Information Card */}
            <div className="p-4 bg-[#F8F5EF] border-t border-[#E7E0D5] text-xs space-y-2 hidden lg:block">
              <div className="flex items-center gap-1.5 font-bold text-[#263330]">
                <Building className="w-4 h-4 text-[#5F9688]" />
                <span>Safe Campus Handover Rule</span>
              </div>
              <p className="text-[11px] text-[#69736F] leading-relaxed">
                Always exchange items at designated campus spots (e.g. Main Gate Security Office) with faculty/staff presence.
              </p>
            </div>

          </div>

          {/* RIGHT COLUMN: Active Chat & Verification Desk (8 cols) */}
          <div className="lg:col-span-8 flex flex-col bg-[#FFFCF7] h-full justify-between">
            
            {/* Top Match Context Bar (Section 28) */}
            <div className="p-4 bg-[#F3EEE5] border-b border-[#E7E0D5] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#FFFCF7] border border-[#E7E0D5] overflow-hidden flex-shrink-0">
                  <img
                    src={targetLost?.publicImage || 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=200&q=80'}
                    alt="Context"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#315E55] bg-[#DDEBE5] px-2 py-0.5 rounded-full flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Possible Match: {activeConv?.lostItemName}
                    </span>
                    <span className="text-[11px] text-[#69736F]">
                      Finder: <strong>{finderDisplayName} {isFinder ? '(You)' : ''}</strong>
                    </span>
                  </div>
                  <h3 className="text-xs font-bold text-[#263330] mt-0.5">
                    Lost Report by: <strong>{claimantDisplayName}</strong> {isClaimant ? '(You)' : ''}
                  </h3>
                </div>
              </div>

              {/* Status / Handover Badge */}
              <div className="flex items-center gap-2">
                {isResolved ? (
                  <span className="px-3 py-1 bg-[#8DBF9E] text-white text-xs font-bold rounded-full shadow-sm">
                    ✓ Handover Resolved
                  </span>
                ) : isVerified ? (
                  <span className="px-3 py-1 bg-[#5F9688] text-white text-xs font-bold rounded-full shadow-sm flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" /> Ownership Verified
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-[#FFF8EC] text-[#8C6219] border border-[#E7B86A] text-xs font-bold rounded-full">
                    Verification Pending
                  </span>
                )}
              </div>
            </div>

            {/* Chat Safety Notice (Section 28) */}
            <div className="bg-[#FAF7F0] px-4 py-2 border-b border-[#E7E0D5] flex items-center justify-between text-[11px] text-[#69736F]">
              <span className="flex items-center gap-1">
                <Lock className="w-3 h-3 text-[#5F9688]" />
                <span>🔐 Never share passwords, bank details, or private codes in chat.</span>
              </span>
              <span className="text-[10px] font-semibold text-[#315E55]">Confidential Channel</span>
            </div>

            {/* VERIFICATION TOOLBAR FOR FINDER (Section 22 & 23) */}
            {isFinder && !isResolved && (
              <div className="bg-[#FFF8EC] border-b border-[#E7B86A]/40 p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-[#8C6219]" />
                    <span className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                      Finder's Verification Toolkit
                    </span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] font-bold text-[#8C6219]">
                    <span>Evaluation:</span>
                    <select
                      value={activeConv?.verificationRating}
                      onChange={(e) => handleSetVerificationRating(e.target.value)}
                      className="px-2 py-0.5 bg-[#FFFCF7] border border-[#E7B86A] rounded-lg text-xs font-bold text-[#263330] focus:outline-none"
                    >
                      <option value="PENDING">🟡 In Progress</option>
                      <option value="STRONG">🟢 Strong Match</option>
                      <option value="WEAK">🔴 Weak / Doubtful</option>
                      <option value="VERIFIED">✅ Ownership Verified</option>
                      <option value="DISPUTED">⚠️ Disputed Case</option>
                    </select>
                  </div>
                </div>

                {/* Preset Verification Prompts */}
                <div>
                  <span className="text-[10px] font-bold text-[#69736F] uppercase block mb-1">
                    Quick Verification Questions:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() =>
                        handleSendPromptQuestion(
                          'Can you describe any unique scratches, stickers, or distinguishing marks on the item?'
                        )
                      }
                      className="px-2.5 py-1 bg-[#FFFCF7] hover:bg-[#F3EEE5] border border-[#E7B86A]/50 text-[#263330] text-[11px] font-semibold rounded-lg transition"
                    >
                      "Describe unique marks/stickers?"
                    </button>
                    <button
                      onClick={() =>
                        handleSendPromptQuestion(
                          'Where exactly and around what specific hour did you last have it?'
                        )
                      }
                      className="px-2.5 py-1 bg-[#FFFCF7] hover:bg-[#F3EEE5] border border-[#E7B86A]/50 text-[#263330] text-[11px] font-semibold rounded-lg transition"
                    >
                      "Exact time and spot lost?"
                    </button>
                    <button
                      onClick={() =>
                        handleSendPromptQuestion(
                          'Is there any device name, serial number prefix, or specific contents inside?'
                        )
                      }
                      className="px-2.5 py-1 bg-[#FFFCF7] hover:bg-[#F3EEE5] border border-[#E7B86A]/50 text-[#263330] text-[11px] font-semibold rounded-lg transition"
                    >
                      "Device name or inside contents?"
                    </button>
                  </div>
                </div>

                {/* Direct Verification Action */}
                {!isVerified && (
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-[11px] text-[#69736F]">
                      Convinced by the answers?
                    </span>
                    <button
                      onClick={() => handleSetVerificationRating('VERIFIED')}
                      className="px-4 py-1.5 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>✅ Verify Claimant as Legitimate Owner</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* SAFE HANDOVER COORDINATION BANNER (Section 24) */}
            {isVerified && !isResolved && (
              <div className="bg-[#DDEBE5]/40 border-b border-[#AFC7BE] p-4 space-y-3">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#315E55] uppercase">
                      <ShieldCheck className="w-4 h-4" />
                      <span>Safe Handover Coordination</span>
                    </div>
                    <p className="text-xs text-[#263330] mt-0.5">
                      Location: <strong>{activeConv?.handoverDetails?.locationName}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setIsHandoverModalOpen(true)}
                      className="px-3 py-1.5 bg-[#FFFCF7] border border-[#AFC7BE] text-xs font-bold rounded-xl text-[#315E55] hover:bg-[#DDEBE5] transition"
                    >
                      Change Rendezvous Spot
                    </button>
                  </div>
                </div>

                {/* Dual Confirmation Buttons (Section 25) */}
                <div className="pt-2 border-t border-[#AFC7BE]/50 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1.5">
                      <span className={activeConv?.handoverDetails?.finderConfirmed ? 'text-[#315E55] font-bold' : 'text-[#69736F]'}>
                        {activeConv?.handoverDetails?.finderConfirmed ? '✓' : '○'} Finder Handed Over
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={activeConv?.handoverDetails?.ownerConfirmed ? 'text-[#315E55] font-bold' : 'text-[#69736F]'}>
                        {activeConv?.handoverDetails?.ownerConfirmed ? '✓' : '○'} Owner Received
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {isFinder && !activeConv?.handoverDetails?.finderConfirmed && (
                      <button
                        onClick={() => handleConfirmHandoverAction('FINDER')}
                        className="px-4 py-2 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl shadow-sm transition"
                      >
                        ITEM RETURNED ✓
                      </button>
                    )}

                    {isClaimant && !activeConv?.handoverDetails?.ownerConfirmed && (
                      <button
                        onClick={() => handleConfirmHandoverAction('OWNER')}
                        className="px-4 py-2 bg-[#E6B19A] hover:bg-[#D99A80] text-white text-xs font-bold rounded-xl shadow-sm transition"
                      >
                        I RECEIVED MY ITEM ✓
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* RESOLUTION SUCCESS BANNER (Section 25) */}
            {isResolved && (
              <div className="bg-[#E8F4EC] border-b border-[#8DBF9E] p-4 text-center space-y-1">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#315E55] uppercase">
                  <CheckCircle2 className="w-4 h-4 text-[#5F9688]" />
                  <span>Item Successfully Returned & Resolved 🎉</span>
                </div>
                <p className="text-xs text-[#69736F]">
                  Both parties confirmed safe physical handover. This case is archived in My Reports.
                </p>
              </div>
            )}

            {/* Chat Message Scroll Area */}
            <div className="p-4 sm:p-6 overflow-y-auto flex-grow space-y-4 max-h-[380px] sm:max-h-[420px]">
              {activeConv?.messages?.map((msg) => {
                const isMe =
                  msg.senderId === currentUser?.id ||
                  msg.senderName === currentUser?.name ||
                  (isFinder && (msg.senderName === finderDisplayName || msg.senderId === activeConv?.finderId));

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                  >
                    <div className="flex items-center gap-1 text-[10px] text-[#69736F] mb-1 px-1">
                      <span className="font-bold text-[#263330]">
                        {isMe ? `${msg.senderName || currentUser?.name || 'Vignesh'} (You)` : (msg.senderName || claimantDisplayName)}
                      </span>
                      <span>• {msg.timestamp}</span>
                    </div>

                    <div
                      className={`max-w-md p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isMe
                          ? 'bg-[#5F9688] text-white rounded-tr-none shadow-sm'
                          : msg.isVerificationPrompt
                          ? 'bg-[#FFF8EC] border border-[#E7B86A] text-[#263330] rounded-tl-none font-medium'
                          : 'bg-[#F3EEE5] text-[#263330] rounded-tl-none'
                      }`}
                    >
                      {msg.isVerificationPrompt && (
                        <span className="block text-[10px] font-bold text-[#8C6219] uppercase tracking-wider mb-1">
                          🔒 Verification Prompt
                        </span>
                      )}
                      {msg.text}
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input Box */}
            <form onSubmit={handleSend} className="p-4 bg-[#F3EEE5] border-t border-[#E7E0D5] flex gap-2">
              <input
                type="text"
                disabled={isResolved}
                placeholder={
                  isResolved
                    ? 'This report is completed and resolved.'
                    : `Message ${recipientName}...`
                }
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-grow px-4 py-3 bg-[#FFFCF7] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs sm:text-sm text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isResolved || !inputText.trim()}
                className="px-6 py-3 bg-[#5F9688] hover:bg-[#315E55] disabled:opacity-50 text-white font-bold text-xs rounded-2xl shadow-sm transition flex items-center gap-1.5"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>

        </div>

      </div>

      <Footer />

      {/* Safe Handover Location Selector Modal */}
      {isHandoverModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263330]/50 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#FFFCF7] rounded-3xl max-w-md w-full p-6 shadow-premium-lg border border-[#E7E0D5] relative space-y-4">
            <button
              onClick={() => setIsHandoverModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 text-[#69736F] hover:text-[#263330] rounded-full hover:bg-[#F3EEE5]"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#263330]">Select Handover Rendezvous</h3>
                <p className="text-xs text-[#69736F]">Official campus locations for safe transfer.</p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              {safeHandoverLocations.map((spot) => (
                <div
                  key={spot.id}
                  onClick={() => handleSaveHandoverLocation(spot.id)}
                  className={`p-3.5 rounded-2xl border cursor-pointer transition ${
                    selectedHandoverSpot === spot.id
                      ? 'border-[#5F9688] bg-[#DDEBE5]/30'
                      : 'border-[#E7E0D5] hover:bg-[#F3EEE5]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-[#263330]">{spot.title}</h4>
                    {spot.recommended && (
                      <span className="text-[9px] font-bold bg-[#DDEBE5] text-[#315E55] px-2 py-0.5 rounded-full">
                        Recommended
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-[#69736F] mt-1">{spot.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default MessagesPage;
