import React, { useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import {
  Sparkles,
  Check,
  ArrowRight,
  MapPin,
  Calendar,
  Lock,
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  Tag,
  AlertCircle,
  Eye,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import { compareReports } from '../services/matchingEngine';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MatchesPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const {
    lostReports,
    foundReports,
    linkFoundToLostReport,
    startConversation,
  } = useItems();
  const { currentUser } = useAuth();

  const selectedFoundId = searchParams.get('foundId');
  const selectedLostId = searchParams.get('lostId');

  // Find target found report if finder came from report submission
  const targetFoundReport = foundReports.find((f) => f.id === selectedFoundId) || foundReports[0];

  // Compute all potential matches across active lost and found reports
  const allComputedMatches = [];

  foundReports.forEach((found) => {
    lostReports.forEach((lost) => {
      if (lost.status === 'Resolved' || found.status === 'Returned') return;
      const comp = compareReports(lost, found);
      if (comp) {
        allComputedMatches.push(comp);
      }
    });
  });

  // Sort by highest confidence score
  allComputedMatches.sort((a, b) => b.overallScore - a.overallScore);

  // Top featured match
  const topMatch = allComputedMatches[0];
  const secondaryMatches = allComputedMatches.slice(1);

  const [linkedSuccessLostId, setLinkedSuccessLostId] = useState(null);

  // Handle Finder selecting "FOUND THIS ITEM" (Section 19)
  const handleFinderSelectMatch = async (foundId, lostId) => {
    const conv = await linkFoundToLostReport(foundId, lostId);
    setLinkedSuccessLostId(lostId);
    setTimeout(() => {
      navigate(`/messages?conv=${conv?.id || ''}`);
    }, 1200);
  };

  // Handle User clicking "PING" (Message the person who lost it)
  const handlePing = async (lostId, foundId, lostReportObj, foundReportObj) => {
    const targetLost =
      lostReportObj ||
      lostReports.find((l) => String(l.id) === String(lostId)) ||
      topMatch?.lostReport;
    const targetFound =
      foundReportObj ||
      foundReports.find((f) => String(f.id) === String(foundId)) ||
      topMatch?.foundReport;

    const conv = await startConversation(lostId, foundId, currentUser, targetLost, targetFound);
    if (conv?.id) {
      navigate(`/messages?conv=${conv.id}`);
    } else {
      navigate('/messages');
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FFF8EC] text-[#263330] rounded-full border border-[#E7B86A] text-xs font-bold mb-2">
              <Sparkles className="w-4 h-4 text-[#C9A76B]" />
              <span>Multi-Factor Proximity & Signature Engine</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Intelligent Match Hub
            </h1>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1 max-w-2xl">
              Our system compares campus geographic distance, report timing, categories, and visual features to discover likely connections.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#69736F] bg-[#FFFCF7] px-3.5 py-2 rounded-xl border border-[#E7E0D5]">
              Active Finder: <strong>{currentUser?.name}</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-12">
        
        {/* TOP FEATURED MATCH CARD (Section 18) */}
        {topMatch ? (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5F9688] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#C9A76B]" />
                <span>Highest Confidence Connection</span>
              </h2>
              <span className="text-xs text-[#69736F] font-semibold">
                Status: {topMatch.lostReport.status}
              </span>
            </div>

            <div className="bg-[#FFFCF7] rounded-3xl p-6 sm:p-10 shadow-premium border-2 border-[#E7B86A] relative overflow-hidden">
              
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                
                {/* 1. Score Gauge */}
                <div className="lg:col-span-3 text-center flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E7E0D5] pb-6 lg:pb-0 lg:pr-6">
                  <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-[#FFF8EC] border-4 border-[#E7B86A] shadow-sm">
                    <div className="text-center">
                      <span className="text-3xl font-black text-[#263330]">
                        {topMatch.overallScore}%
                      </span>
                      <span className="block text-[10px] font-extrabold text-[#69736F] uppercase tracking-wider">
                        Match Score
                      </span>
                    </div>
                  </div>

                  <div className="mt-3">
                    <span
                      className={`px-3 py-1 text-xs font-bold rounded-full border ${topMatch.confidenceBadge.colorClass}`}
                    >
                      {topMatch.confidenceBadge.indicator} {topMatch.confidenceBadge.label}
                    </span>
                  </div>
                  <p className="text-[10px] text-[#69736F] mt-2 max-w-[180px]">
                    {topMatch.confidenceBadge.summary}
                  </p>
                </div>

                {/* 2. Match Details & Public Lost Item Card */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="bg-[#F8F5EF] p-4 rounded-2xl border border-[#E7E0D5] flex items-start gap-4">
                    <img
                      src={topMatch.lostReport.publicImage}
                      alt={topMatch.lostReport.itemName}
                      className="w-20 h-20 rounded-xl object-cover border border-[#E7E0D5] flex-shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2 py-0.5 bg-[#E6B19A] text-white text-[9px] font-extrabold uppercase rounded-full">
                          Public Lost Report
                        </span>
                        <span className="text-[11px] text-[#69736F]">
                          by {topMatch.lostReport.userName}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#263330] mt-1 line-clamp-1 capitalize">
                        {topMatch.lostReport.itemName}
                      </h3>
                      <p className="text-xs text-[#69736F] mt-0.5 line-clamp-1">
                        📍 {topMatch.lostReport.locationLabel} • 🕐 {topMatch.lostReport.lostTime}
                      </p>
                      <p className="text-xs text-[#263330] mt-1 line-clamp-2 italic">
                        "{topMatch.lostReport.publicDescription}"
                      </p>
                    </div>
                  </div>

                  {/* Why it matched breakdown */}
                  <div className="bg-[#F8F5EF] p-4 rounded-2xl border border-[#E7E0D5]">
                    <h4 className="text-xs font-bold text-[#263330] mb-2 flex items-center gap-1">
                      <Check className="w-3.5 h-3.5 text-[#5F9688]" /> Signal Breakdown:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#69736F]">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#5F9688]">✓</span>
                        <span>Item Identity: {topMatch.scores.itemIdentity}%</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#5F9688]">✓</span>
                        <span>Location: {topMatch.locationSummary}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#5F9688]">✓</span>
                        <span>Time: {topMatch.timeDifferenceText}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[#5F9688]">✓</span>
                        <span>Category: {topMatch.lostReport.category}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Finder / Lost User Action Box */}
                <div className="lg:col-span-3 flex flex-col justify-center gap-3">
                  
                  {/* Action depending on user role */}
                  {linkedSuccessLostId === topMatch.lostReport.id ? (
                    <div className="p-4 bg-[#DDEBE5] text-[#315E55] rounded-2xl text-center text-xs font-bold space-y-1">
                      <CheckCircle2 className="w-6 h-6 mx-auto" />
                      <div>Match Linked!</div>
                      <div className="text-[11px] font-normal">Opening private chat...</div>
                    </div>
                  ) : (
                    <>
                      {/* FINDER ACTION: "FOUND THIS ITEM" */}
                      <button
                        onClick={() =>
                          handleFinderSelectMatch(topMatch.foundReport.id, topMatch.lostReport.id)
                        }
                        className="w-full py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-2xl shadow-premium hover:shadow-premium-lg transition flex items-center justify-center gap-2"
                      >
                        <ShieldCheck className="w-4 h-4" />
                        <span>FOUND THIS ITEM</span>
                      </button>

                      {/* PING ACTION: "PING" */}
                      <button
                        onClick={() =>
                          handlePing(
                            topMatch.lostReport.id,
                            topMatch.foundReport.id,
                            topMatch.lostReport,
                            topMatch.foundReport
                          )
                        }
                        className="w-full py-3.5 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#315E55] border border-[#AFC7BE] font-bold text-xs rounded-2xl transition flex items-center justify-center gap-2"
                      >
                        <MessageSquare className="w-4 h-4 text-[#5F9688]" />
                        <span>Ping</span>
                      </button>
                    </>
                  )}

                  <div className="text-[10px] text-center text-[#69736F] space-y-0.5">
                    <p className="flex items-center justify-center gap-1">
                      <Lock className="w-3 h-3 text-[#5F9688]" />
                      <span>Found photo is kept private</span>
                    </p>
                  </div>
                </div>

              </div>

            </div>
          </div>
        ) : (
          <div className="bg-[#FFFCF7] rounded-3xl p-12 text-center border border-[#E7E0D5] shadow-premium space-y-4 max-w-lg mx-auto my-8">
            <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto text-2xl shadow-sm">
              ✨
            </div>
            <h3 className="text-xl font-bold text-[#263330]">No active matching items found</h3>
            <p className="text-xs sm:text-sm text-[#69736F] max-w-md mx-auto font-medium">
              The matching engine strictly prevents false positives. When two reports realistically describe the same item, they will appear here.
            </p>
            <div className="pt-2 flex items-center justify-center gap-3">
              <Link
                to="/browse"
                className="px-5 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-2xl shadow-sm transition"
              >
                Browse Lost Items
              </Link>
            </div>
          </div>
        )}

        {/* SECONDARY MATCHES LIST */}
        {secondaryMatches.length > 0 && (
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#69736F] mb-4">
              Other Potential Matches in System
            </h3>

            <div className="space-y-4">
              {secondaryMatches.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFCF7] rounded-2xl p-6 border border-[#E7E0D5] shadow-sm hover:shadow-premium transition flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-14 h-14 rounded-2xl bg-[#FFF8EC] border border-[#E7B86A]/40 flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-extrabold text-[#263330]">{m.overallScore}%</span>
                    </div>

                    <img
                      src={m.lostReport.publicImage}
                      alt={m.lostReport.itemName}
                      className="w-12 h-12 rounded-xl object-cover border border-[#E7E0D5] flex-shrink-0"
                    />

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold text-[#E6B19A] uppercase">
                          {m.lostReport.category}
                        </span>
                        <span className="text-[10px] text-[#69736F]">• {m.distanceMeters}m proximity</span>
                      </div>

                      <h4 className="text-sm font-bold text-[#263330] truncate capitalize">
                        {m.lostReport.itemName}
                      </h4>

                      <p className="text-xs text-[#69736F] truncate">
                        📍 {m.lostReport.locationLabel} • 🕐 {m.lostReport.lostTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 justify-end">
                    <button
                      onClick={() => handleFinderSelectMatch(m.foundReport.id, m.lostReport.id)}
                      className="px-4 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-2xl transition flex items-center gap-1.5"
                    >
                      <span>FOUND THIS ITEM</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() =>
                        handlePing(m.lostReport.id, m.foundReport.id, m.lostReport, m.foundReport)
                      }
                      className="px-3.5 py-2.5 bg-[#FFFCF7] hover:bg-[#F3EEE5] text-[#315E55] border border-[#AFC7BE] font-bold text-xs rounded-2xl transition flex items-center gap-1.5"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#5F9688]" />
                      <span>Ping</span>
                    </button>
                    <Link
                      to={`/items/${m.lostReport.id}`}
                      className="px-3.5 py-2.5 bg-[#F8F5EF] text-[#263330] hover:bg-[#E7E0D5] text-xs font-bold rounded-2xl transition"
                    >
                      View Card
                    </Link>
                  </div>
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

export default MatchesPage;
