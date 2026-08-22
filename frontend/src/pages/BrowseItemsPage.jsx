import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, RefreshCcw, Sparkles, MapPin, Tag, PlusCircle, ArrowLeft } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { campusLandmarks, itemCategories } from '../data/ksrCampusData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ItemCard from '../components/items/ItemCard';
import FoundConfirmationModal from '../components/common/FoundConfirmationModal';

const BrowseItemsPage = () => {
  const { lostReports } = useItems();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [statusFilter, setStatusFilter] = useState('ACTIVE'); // ALL, ACTIVE, RESOLVED

  const [selectedLostForModal, setSelectedLostForModal] = useState(null);
  const [isFoundModalOpen, setIsFoundModalOpen] = useState(false);

  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl);
    }
  }, [searchParams]);

  // Filter public lost reports strictly
  const filteredLostItems = useMemo(() => {
    return lostReports.filter((item) => {
      // Status Filter
      if (statusFilter === 'ACTIVE' && item.status === 'Resolved') return false;
      if (statusFilter === 'RESOLVED' && item.status !== 'Resolved') return false;

      // Category Filter
      if (categoryFilter !== 'All Categories' && item.category !== categoryFilter) return false;

      // Location Filter
      if (locationFilter !== 'All Locations' && item.landmarkId !== locationFilter && !item.locationLabel.includes(locationFilter)) {
        return false;
      }

      // Search Query Filter
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchesName = (item.itemName || '').toLowerCase().includes(query);
        const matchesDesc = (item.publicDescription || '').toLowerCase().includes(query);
        const matchesLoc = (item.locationLabel || '').toLowerCase().includes(query);
        const matchesCat = (item.category || '').toLowerCase().includes(query);
        if (!matchesName && !matchesDesc && !matchesLoc && !matchesCat) return false;
      }

      return true;
    });
  }, [lostReports, statusFilter, categoryFilter, locationFilter, searchTerm]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setCategoryFilter('All Categories');
    setLocationFilter('All Locations');
    setStatusFilter('ACTIVE');
  };

  const handleFoundThisClick = (item) => {
    setSelectedLostForModal(item);
    setIsFoundModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
              Public Lost-Item Noticeboard
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">
              Find something you've lost?
            </h1>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1 max-w-xl">
              Browse lost reports from across campus. If you found any of these items, click "I FOUND THIS" to privately notify the owner.
            </p>
          </div>

          <Link
            to="/report/lost"
            className="px-5 py-3 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-2xl shadow-sm transition flex items-center gap-1.5"
          >
            <span>🔴 Report Lost Item</span>
          </Link>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        
        {/* Search & Filter Hub */}
        <div className="bg-[#FFFCF7] rounded-3xl p-6 shadow-premium border border-[#E7E0D5] mb-8 space-y-4">
          
          {/* Top Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by keyword, item name, or location (e.g. AirPods, Canteen, Calculator)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-24 py-4 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs sm:text-sm text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 shadow-inner"
            />
            <Search className="w-5 h-5 text-[#69736F] absolute left-4 top-4" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-3.5 text-xs font-bold text-[#69736F] hover:text-[#263330] bg-[#E7E0D5] px-3 py-1 rounded-full"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Chips Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E7E0D5]">
            
            {/* Status Filter Chips */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#69736F] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Status:
              </span>
              <button
                onClick={() => setStatusFilter('ACTIVE')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition ${
                  statusFilter === 'ACTIVE'
                    ? 'bg-[#5F9688] text-white shadow-sm'
                    : 'bg-[#F8F5EF] text-[#69736F] border border-[#E7E0D5] hover:bg-[#F3EEE5]'
                }`}
              >
                Active Only
              </button>
              <button
                onClick={() => setStatusFilter('ALL')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition ${
                  statusFilter === 'ALL'
                    ? 'bg-[#5F9688] text-white shadow-sm'
                    : 'bg-[#F8F5EF] text-[#69736F] border border-[#E7E0D5] hover:bg-[#F3EEE5]'
                }`}
              >
                All Reports
              </button>
              <button
                onClick={() => setStatusFilter('RESOLVED')}
                className={`px-4 py-1.5 text-xs font-bold rounded-full transition ${
                  statusFilter === 'RESOLVED'
                    ? 'bg-[#8DBF9E] text-white shadow-sm'
                    : 'bg-[#F8F5EF] text-[#69736F] border border-[#E7E0D5] hover:bg-[#F3EEE5]'
                }`}
              >
                Resolved
              </button>
            </div>

            {/* Dropdowns */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-3.5 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
              >
                <option value="All Categories">All Categories</option>
                {itemCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>

              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-3.5 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
              >
                <option value="All Locations">All Campus Locations</option>
                {campusLandmarks.map((lm) => (
                  <option key={lm.id} value={lm.name}>
                    {lm.name}
                  </option>
                ))}
              </select>

              {(searchTerm ||
                categoryFilter !== 'All Categories' ||
                locationFilter !== 'All Locations' ||
                statusFilter !== 'ACTIVE') && (
                <button
                  onClick={handleResetFilters}
                  className="px-3 py-2 text-xs font-bold text-[#315E55] hover:text-[#5F9688] flex items-center gap-1 hover:underline"
                >
                  <RefreshCcw className="w-3.5 h-3.5" /> Reset
                </button>
              )}
            </div>

          </div>
        </div>

        {/* Results Counter */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-xs font-semibold text-[#69736F]">
            Displaying <strong className="text-[#263330] font-bold">{filteredLostItems.length}</strong> public lost reports
          </p>
        </div>

        {/* Item Grid */}
        {filteredLostItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredLostItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                onFoundThisClick={handleFoundThisClick}
              />
            ))}
          </div>
        ) : (
          /* Empty State (Section 34) */
          <div className="bg-[#FFFCF7] rounded-3xl p-12 text-center border border-[#E7E0D5] shadow-premium max-w-md mx-auto my-12 space-y-4">
            <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-[#263330]">No items match your search</h3>
            <p className="text-xs text-[#69736F] leading-relaxed">
              We haven't found any lost reports matching your filters. We'll keep checking as new reports are added.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-6 py-2.5 bg-[#5F9688] text-white font-bold text-xs rounded-full shadow-premium hover:bg-[#315E55] transition"
            >
              Clear All Filters
            </button>
          </div>
        )}

      </div>

      <Footer />

      {/* Found Confirmation Modal for I FOUND THIS */}
      <FoundConfirmationModal
        lostItem={selectedLostForModal}
        isOpen={isFoundModalOpen}
        onClose={() => setIsFoundModalOpen(false)}
      />
    </div>
  );
};

export default BrowseItemsPage;
