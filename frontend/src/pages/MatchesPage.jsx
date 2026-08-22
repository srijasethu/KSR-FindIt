import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Check, ArrowRight, MapPin, Calendar } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MatchesPage = () => {
  const navigate = useNavigate();
  const { items } = useItems();

  const topMatchLost = items.find((i) => i.id === 'item-3') || items[0];
  const topMatchFound = items.find((i) => i.id === 'item-1') || items[1];

  const secondaryMatches = [
    {
      id: 'm2',
      score: 78,
      lostTitle: 'AirPods Charging Case',
      foundTitle: 'White Wireless Earbuds Case',
      location: 'Cafeteria',
      date: '2026-08-22',
      lostId: 'item-5',
    },
    {
      id: 'm3',
      score: 62,
      lostTitle: 'Blue Engineering Notebook',
      foundTitle: 'Blue Notebook with Notes',
      location: 'Seminar Hall',
      date: '2026-08-21',
      lostId: 'item-4',
    },
    {
      id: 'm4',
      score: 54,
      lostTitle: 'Fastrack Smartwatch',
      foundTitle: 'Digital Wrist Watch',
      location: 'Basketball Court',
      date: '2026-08-20',
      lostId: 'item-10',
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2F3A38] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EDE2] text-[#2F3A38] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E8E1D6]">
        <div className="max-w-7xl mx-auto text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-[#FDF3E3] text-[#2F3A38] rounded-full border border-[#E7B86A] text-xs font-bold mb-2">
            <Sparkles className="w-4 h-4 text-[#E7B86A]" /> Smart Match Engine
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold">Possible Matches</h1>
          <p className="text-[#6F7773] text-sm mt-1 max-w-xl">
            We found a few items that may be connected to your report.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-12">
        
        {/* FEATURED TOP MATCH */}
        <div>
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5E9F8D] mb-4">
            Highest Confidence Match
          </h2>

          <div className="bg-[#FFFCF7] rounded-3xl p-6 sm:p-10 shadow-soft border-2 border-[#E7B86A] relative overflow-hidden">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Score Indicator */}
              <div className="lg:col-span-3 text-center flex flex-col items-center justify-center border-b lg:border-b-0 lg:border-r border-[#E8E1D6] pb-6 lg:pb-0 lg:pr-6">
                <div className="relative w-32 h-32 flex items-center justify-center rounded-full bg-[#FFF8EC] border-4 border-[#E7B86A] shadow-sm">
                  <div className="text-center">
                    <span className="text-3xl font-extrabold text-[#2F3A38]">87%</span>
                    <span className="block text-[10px] font-bold text-[#6F7773] uppercase tracking-wider">Match</span>
                  </div>
                </div>
                <span className="mt-3 text-xs font-bold text-[#3F7F70] bg-[#DDEDE6] px-3 py-1 rounded-full border border-[#C5DFD6]">
                  High Probability
                </span>
              </div>

              {/* Match Comparison */}
              <div className="lg:col-span-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  {/* Lost Item */}
                  <div className="bg-[#FDF5F2] p-4 rounded-2xl border border-[#F4DCD5]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E9A28C]">Your Lost Report</span>
                    <h4 className="text-sm font-bold text-[#2F3A38] mt-1 line-clamp-1">{topMatchLost.title}</h4>
                    <p className="text-[11px] text-[#6F7773] mt-1">{topMatchLost.location}</p>
                  </div>

                  {/* Found Item */}
                  <div className="bg-[#EEF7F2] p-4 rounded-2xl border border-[#C5DFD6]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#78AE9A]">Found Listing</span>
                    <h4 className="text-sm font-bold text-[#2F3A38] mt-1 line-clamp-1">{topMatchFound.title}</h4>
                    <p className="text-[11px] text-[#6F7773] mt-1">{topMatchFound.location}</p>
                  </div>
                </div>

                {/* Match Breakdown */}
                <div className="bg-[#FAF7F0] p-4 rounded-2xl border border-[#E8E1D6]">
                  <h5 className="text-xs font-bold text-[#2F3A38] mb-2">Why it matched:</h5>
                  <div className="grid grid-cols-2 gap-2 text-xs text-[#6F7773]">
                    <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#5E9F8D]" /> Same category ({topMatchLost.category})</div>
                    <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#5E9F8D]" /> Similar color ({topMatchLost.color})</div>
                    <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#5E9F8D]" /> Same campus area</div>
                    <div className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[#5E9F8D]" /> Reported within 24 hours</div>
                  </div>
                </div>
              </div>

              {/* Action Column */}
              <div className="lg:col-span-3 flex flex-col justify-center gap-3">
                <button
                  onClick={() => navigate(`/items/${topMatchFound.id}`)}
                  className="w-full py-3.5 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft transition flex items-center justify-center gap-2"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>
        </div>

        {/* SECONDARY MATCHES LIST */}
        <div>
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6F7773] mb-4">
            Other Potential Matches
          </h3>

          <div className="space-y-4">
            {secondaryMatches.map((m) => (
              <div
                key={m.id}
                className="bg-[#FFFCF7] rounded-2xl p-6 border border-[#E8E1D6] shadow-soft hover:shadow-soft-lg transition flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#FDF3E3] border border-[#E7B86A]/40 flex items-center justify-center flex-shrink-0">
                    <span className="text-base font-bold text-[#2F3A38]">{m.score}%</span>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#2F3A38]">
                      {m.lostTitle} <span className="text-[#6F7773] font-normal">↔</span> {m.foundTitle}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-[#6F7773] mt-1">
                      <span className="flex items-center gap-1"><MapPin className="w-3 h-3 text-[#5E9F8D]" /> {m.location}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3 text-[#6F7773]" /> {m.date}</span>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/items/${m.lostId}`}
                  className="px-4 py-2.5 bg-[#DDEDE6] hover:bg-[#5E9F8D] hover:text-white text-[#3F7F70] text-xs font-bold rounded-full transition flex items-center justify-center gap-1.5 border border-[#C5DFD6]"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default MatchesPage;
