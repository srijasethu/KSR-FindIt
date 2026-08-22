import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Layers, Sparkles, CheckCircle2, Bookmark, Check } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const MySpacePage = () => {
  const navigate = useNavigate();
  const { items, resolveItem, savedItemIds } = useItems();
  const [activeTab, setActiveTab] = useState('reports');

  const myReports = items.filter((i) => i.reportedBy.includes('Srija'));
  const activeReports = myReports.filter((i) => i.status === 'Active');
  const resolvedReports = items.filter((i) => i.status === 'Resolved');
  const savedItems = items.filter((i) => savedItemIds.includes(i.id));

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2F3A38] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EDE2] text-[#2F3A38] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E8E1D6]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5E9F8D]">
              Personal Campus Dashboard
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">Good morning, Srija 👋</h1>
            <p className="text-[#6F7773] text-sm mt-1">
              Here's what's happening with your reports.
            </p>
          </div>

          <Link
            to="/report"
            className="px-5 py-3 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft transition"
          >
            + Report New Item
          </Link>
        </div>
      </section>

      {/* Main Dashboard Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-8">
        
        {/* 4 Pastel Statistic Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          
          {/* Active Reports */}
          <div className="bg-[#FDF5F2] p-5 rounded-3xl border border-[#F4DCD5] shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#F9E4DD] text-[#E9A28C] flex items-center justify-center font-bold">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#2F3A38]">{activeReports.length}</div>
              <div className="text-xs font-semibold text-[#6F7773]">Active Reports</div>
            </div>
          </div>

          {/* Possible Matches */}
          <div className="bg-[#FDF3E3] p-5 rounded-3xl border border-[#E7B86A]/40 shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF8EC] text-[#E7B86A] flex items-center justify-center font-bold">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#2F3A38]">4</div>
              <div className="text-xs font-semibold text-[#6F7773]">Possible Matches</div>
            </div>
          </div>

          {/* Items Recovered */}
          <div className="bg-[#EEF7F2] p-5 rounded-3xl border border-[#C5DFD6] shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#DDEDE6] text-[#3F7F70] flex items-center justify-center font-bold">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#2F3A38]">{resolvedReports.length}</div>
              <div className="text-xs font-semibold text-[#6F7773]">Items Recovered</div>
            </div>
          </div>

          {/* Saved Items */}
          <div className="bg-[#F3EDE2] p-5 rounded-3xl border border-[#E8E1D6] shadow-soft flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF7F0] text-[#5E9F8D] flex items-center justify-center font-bold">
              <Bookmark className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-[#2F3A38]">{savedItemIds.length}</div>
              <div className="text-xs font-semibold text-[#6F7773]">Saved Items</div>
            </div>
          </div>

        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-[#E8E1D6] pb-2">
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-5 py-2.5 text-xs font-bold rounded-full transition ${
              activeTab === 'reports'
                ? 'bg-[#5E9F8D] text-white shadow-sm'
                : 'text-[#6F7773] hover:bg-[#F3EDE2]'
            }`}
          >
            My Reports ({myReports.length})
          </button>
          
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-5 py-2.5 text-xs font-bold rounded-full transition flex items-center gap-1.5 ${
              activeTab === 'matches'
                ? 'bg-[#5E9F8D] text-white shadow-sm'
                : 'text-[#6F7773] hover:bg-[#F3EDE2]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#E7B86A]" /> Matches (4)
          </button>

          <button
            onClick={() => setActiveTab('saved')}
            className={`px-5 py-2.5 text-xs font-bold rounded-full transition ${
              activeTab === 'saved'
                ? 'bg-[#5E9F8D] text-white shadow-sm'
                : 'text-[#6F7773] hover:bg-[#F3EDE2]'
            }`}
          >
            Saved ({savedItems.length})
          </button>

          <button
            onClick={() => setActiveTab('resolved')}
            className={`px-5 py-2.5 text-xs font-bold rounded-full transition ${
              activeTab === 'resolved'
                ? 'bg-[#5E9F8D] text-white shadow-sm'
                : 'text-[#6F7773] hover:bg-[#F3EDE2]'
            }`}
          >
            Resolved ({resolvedReports.length})
          </button>
        </div>

        {/* Tab 1: My Reports */}
        {activeTab === 'reports' && (
          <div className="space-y-4">
            {myReports.length > 0 ? (
              myReports.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#FFFCF7] rounded-3xl p-6 border border-[#E8E1D6] shadow-soft flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-full ${
                            item.type === 'LOST' ? 'bg-[#F9E4DD] text-[#E9A28C]' : 'bg-[#DDEDE6] text-[#3F7F70]'
                          }`}
                        >
                          {item.type}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
                            item.status === 'Resolved'
                              ? 'bg-[#8DBF9E] text-white'
                              : 'bg-[#DDEDE6] text-[#3F7F70] border border-[#C5DFD6]'
                          }`}
                        >
                          {item.status}
                        </span>
                      </div>

                      <h3 className="text-base font-bold text-[#2F3A38] mt-1">{item.title}</h3>
                      <p className="text-xs text-[#6F7773] mt-0.5">{item.location} • {item.date}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                    {item.status === 'Active' ? (
                      <>
                        <Link
                          to="/matches"
                          className="px-3.5 py-2 bg-[#FDF3E3] text-[#2F3A38] border border-[#E7B86A]/50 text-xs font-bold rounded-full hover:bg-[#FDF3E3]/80 transition flex items-center gap-1"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#E7B86A]" />
                          <span>2 Matches</span>
                        </Link>

                        <button
                          onClick={() => {
                            resolveItem(item.id);
                            alert(`"${item.title}" marked as resolved! 🎉`);
                          }}
                          className="px-4 py-2 bg-[#78AE9A] hover:bg-[#3F7F70] text-white text-xs font-bold rounded-full shadow-sm transition flex items-center gap-1.5"
                        >
                          <Check className="w-4 h-4" />
                          <span>✓ Mark as Resolved</span>
                        </button>
                      </>
                    ) : (
                      <span className="px-4 py-2 bg-[#DDEDE6] text-[#3F7F70] text-xs font-bold rounded-full border border-[#C5DFD6]">
                        ✓ Item Recovered & Resolved
                      </span>
                    )}

                    <Link
                      to={`/items/${item.id}`}
                      className="px-3.5 py-2 bg-[#FAF7F0] text-[#2F3A38] text-xs font-bold rounded-full border border-[#E8E1D6] hover:bg-[#F3EDE2] transition"
                    >
                      View Details
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-[#6F7773] py-8 text-center">No reports yet.</p>
            )}
          </div>
        )}

        {/* Tab 2: Matches */}
        {activeTab === 'matches' && (
          <div className="bg-[#FFFCF7] rounded-3xl p-8 border border-[#E8E1D6] text-center">
            <h3 className="text-lg font-bold text-[#2F3A38] mb-2">4 Match Suggestions Found</h3>
            <p className="text-xs text-[#6F7773] mb-6">Our match engine found high probability matches for your lost scientific calculator.</p>
            <Link
              to="/matches"
              className="inline-block px-6 py-3 bg-[#5E9F8D] text-white font-bold text-xs rounded-full shadow-soft hover:bg-[#3F7F70] transition"
            >
              Explore Matches Page →
            </Link>
          </div>
        )}

        {/* Tab 3: Saved */}
        {activeTab === 'saved' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {savedItems.map((item) => (
              <div key={item.id} className="bg-[#FFFCF7] p-4 rounded-2xl border border-[#E8E1D6] flex items-center gap-3">
                <img src={item.image} alt={item.title} className="w-12 h-12 rounded-xl object-cover" />
                <div className="flex-grow">
                  <h4 className="text-xs font-bold text-[#2F3A38]">{item.title}</h4>
                  <p className="text-[11px] text-[#6F7773]">{item.location}</p>
                </div>
                <Link to={`/items/${item.id}`} className="px-3 py-1.5 bg-[#DDEDE6] text-[#3F7F70] text-xs font-bold rounded-full hover:bg-[#5E9F8D] hover:text-white transition">
                  View
                </Link>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Resolved */}
        {activeTab === 'resolved' && (
          <div className="space-y-4">
            {resolvedReports.map((item) => (
              <div key={item.id} className="bg-[#FFFCF7] rounded-2xl p-4 border border-[#E8E1D6] flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#DDEDE6] text-[#3F7F70] rounded-xl flex items-center justify-center font-bold">
                    ✓
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#2F3A38]">{item.title}</h4>
                    <p className="text-[11px] text-[#6F7773]">Recovered on {item.date}</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-[#8DBF9E] text-white text-xs font-bold rounded-full shadow-sm">
                  Resolved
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
