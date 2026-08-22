import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, RefreshCcw, Lock, User, Globe, PlusCircle } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import { campusLandmarks, itemCategories } from '../data/ksrCampusData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ItemCard from '../components/items/ItemCard';
import FoundConfirmationModal from '../components/common/FoundConfirmationModal';

const BrowseItemsPage = () => {
  const { lostReports, fetchAllData, loading } = useItems();
  const { currentUser } = useAuth();
  const [searchParams] = useSearchParams();

  const [activeScope, setActiveScope] = useState(searchParams.get('scope') === 'my' ? 'MY_REPORTS' : 'ALL'); // ALL, MY_REPORTS
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [locationFilter, setLocationFilter] = useState('All Locations');
  const [statusFilter, setStatusFilter] = useState('ACTIVE'); // ALL, ACTIVE, RESOLVED

  const [selectedLostForModal, setSelectedLostForModal] = useState(null);
  const [isFoundModalOpen, setIsFoundModalOpen] = useState(false);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl);
    }
  }, [searchParams]);

  // Total counts
  const myReportsCount = useMemo(() => {
    if (!currentUser?.id) return 0;
    return lostReports.filter((item) => {
      const statusUpper = (item.status || '').toUpperCase();
      return String(item.userId) === String(currentUser.id) && statusUpper !== 'DELETED';
    }).length;
  }, [lostReports, currentUser]);

  const totalCampusActiveCount = useMemo(() => {
    return lostReports.filter((item) => {
      const statusUpper = (item.status || '').toUpperCase();
      return statusUpper !== 'DELETED' && statusUpper !== 'RESOLVED' && item.status !== 'Resolved';
    }).length;
  }, [lostReports]);

  // Filter public lost reports strictly
  const filteredLostItems = useMemo(() => {
    return lostReports.filter((item) => {
      const statusUpper = (item.status || '').toUpperCase();
      // Soft-deleted items are never shown
      if (statusUpper === 'DELETED') return false;

      // Scope Filter: My Reports vs All
      if (activeScope === 'MY_REPORTS') {
        if (!currentUser?.id || String(item.userId) !== String(currentUser.id)) {
          return false;
        }
      }

      // Status Filter: ACTIVE only shows non-resolved items
      if (statusFilter === 'ACTIVE' && (statusUpper === 'RESOLVED' || item.status === 'Resolved')) return false;
      if (statusFilter === 'RESOLVED' && statusUpper !== 'RESOLVED' && item.status !== 'Resolved') return false;

      // Category Filter
      if (categoryFilter !== 'All Categories' && item.category !== categoryFilter) return false;

      // Location Filter
      if (locationFilter !== 'All Locations' && item.landmarkId !== locationFilter && !item.locationLabel?.includes(locationFilter)) {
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
  }, [lostReports, activeScope, currentUser, statusFilter, categoryFilter, locationFilter, searchTerm]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setCategoryFilter('All Categories');
    setLocationFilter('All Locations');
    setStatusFilter('ACTIVE');
  };

  const handleFoundThis = (lostItem) => {
    setSelectedLostForModal(lostItem);
    setIsFoundModalOpen(true);
  };

  const hasActiveFilters = searchTerm.trim() !== '' || categoryFilter !== 'All Categories' || locationFilter !== 'All Locations' || statusFilter !== 'ACTIVE';

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-[1600px] mx-auto px-2 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
              Public Campus Noticeboard
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">Browse Lost Items</h1>
            <p className="text-xs sm:text-sm text-[#69736F] mt-1">
              Search and explore active lost items across KSR campus zones to help connect items with owners.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/report/lost"
              className="px-5 py-3 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-2xl shadow-sm transition flex items-center gap-1.5"
            >
              <span>🔴 Report Lost Item</span>
            </Link>
            <Link
              to="/report/found"
              className="px-5 py-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-2xl shadow-sm transition flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Report Found Item</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Search & Filters Bar */}
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 py-8 w-full flex-grow space-y-6">
        
        {/* Scope Tabs: All Campus Items vs My Reported Listings */}
        {currentUser && (
          <div className="flex items-center justify-between flex-wrap gap-4 border-b border-[#E7E0D5] pb-4">
            <div className="flex items-center gap-2 p-1.5 bg-[#FFFCF7] rounded-2xl border border-[#E7E0D5] shadow-sm">
              <button
                type="button"
                onClick={() => setActiveScope('ALL')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-2 ${
                  activeScope === 'ALL'
                    ? 'bg-[#5F9688] text-white shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F3EEE5]'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>All Campus Lost Items</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeScope === 'ALL' ? 'bg-[#315E55] text-white' : 'bg-[#E7E0D5] text-[#263330]'
                }`}>
                  {totalCampusActiveCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveScope('MY_REPORTS')}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition flex items-center gap-2 ${
                  activeScope === 'MY_REPORTS'
                    ? 'bg-[#315E55] text-white shadow-sm'
                    : 'text-[#69736F] hover:text-[#263330] hover:bg-[#F3EEE5]'
                }`}
              >
                <User className="w-3.5 h-3.5 text-[#E6B19A]" />
                <span>My Reported Listings</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  activeScope === 'MY_REPORTS' ? 'bg-[#5F9688] text-white' : 'bg-[#E7E0D5] text-[#263330]'
                }`}>
                  {myReportsCount}
                </span>
              </button>
            </div>

            {activeScope === 'MY_REPORTS' && (
              <span className="text-xs font-semibold text-[#315E55] bg-[#DDEBE5] px-3.5 py-1.5 rounded-xl border border-[#AFC7BE]/40">
                👑 Showing listings reported by <strong>{currentUser.name}</strong>
              </span>
            )}
          </div>
        )}

        {/* Filter Controls Bar */}
        <div className="bg-[#FFFCF7] p-6 rounded-3xl border border-[#E7E0D5] shadow-premium space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search lost items (e.g. AirPods, Calculator)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-2xl text-xs font-medium text-[#263330] placeholder-[#69736F] focus:outline-none focus:border-[#5F9688]"
              />
              <Search className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
            </div>

            {/* Category Filter */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-2xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
            >
              <option value="All Categories">All Categories</option>
              {itemCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Location Filter */}
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-2xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
            >
              <option value="All Locations">All Campus Locations</option>
              {campusLandmarks.map((lm) => (
                <option key={lm.id} value={lm.id}>
                  {lm.name}
                </option>
              ))}
            </select>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="flex-1 px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-2xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
              >
                <option value="ACTIVE">Active Lost Items</option>
                <option value="RESOLVED">Resolved / Recovered</option>
                <option value="ALL">All Statuses</option>
              </select>

              <button
                type="button"
                onClick={handleResetFilters}
                className="p-3 bg-[#F8F5EF] hover:bg-[#E7E0D5] text-[#69736F] rounded-2xl transition flex items-center gap-1 text-xs font-semibold"
                title="Reset Filters"
              >
                <RefreshCcw className="w-4 h-4" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>

          </div>
        </div>

        {/* Results Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-[#69736F]">
            <span>
              Showing <strong className="text-[#263330]">{filteredLostItems.length}</strong> {activeScope === 'MY_REPORTS' ? 'of your reported' : 'campus'} lost listings
            </span>
            <span className="flex items-center gap-1.5 text-[#315E55] font-bold">
              <span className="w-2 h-2 rounded-full bg-[#5F9688] animate-pulse"></span>
              Real-Time Feed
            </span>
          </div>

          {filteredLostItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLostItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onFoundThisClick={handleFoundThis}
                />
              ))}
            </div>
          ) : activeScope === 'MY_REPORTS' ? (
            /* Empty State for My Listings */
            <div className="bg-[#FFFCF7] rounded-3xl p-12 text-center border border-[#E7E0D5] shadow-premium space-y-4 max-w-lg mx-auto my-6">
              <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto text-2xl shadow-sm">
                📦
              </div>
              <h3 className="text-xl font-black text-[#263330]">You have not reported any lost items</h3>
              <p className="text-xs sm:text-sm text-[#69736F] max-w-md mx-auto font-medium">
                Did you misplace something on campus? Create a lost report to list it on the noticeboard and activate matching!
              </p>
              <div className="pt-3 flex items-center justify-center gap-3">
                <Link
                  to="/report/lost"
                  className="px-6 py-3 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-2xl shadow-sm transition"
                >
                  🔴 Report a Lost Item
                </Link>
                <button
                  onClick={() => setActiveScope('ALL')}
                  className="px-6 py-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-2xl shadow-sm transition"
                >
                  View All Campus Items
                </button>
              </div>
            </div>
          ) : hasActiveFilters ? (
            /* Empty State with Filters Active */
            <div className="bg-[#FFFCF7] rounded-3xl p-12 text-center border border-[#E7E0D5] shadow-premium space-y-4 max-w-lg mx-auto">
              <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-full flex items-center justify-center mx-auto text-2xl">
                🔍
              </div>
              <h3 className="text-xl font-bold text-[#263330]">No matching lost items found</h3>
              <p className="text-xs text-[#69736F] max-w-sm mx-auto">
                Try adjusting your search keywords or clearing your active filters.
              </p>
              <button
                onClick={handleResetFilters}
                className="px-5 py-2.5 bg-[#5F9688] text-white font-bold text-xs rounded-2xl shadow-sm hover:bg-[#315E55] transition"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            /* Empty State for General Clean Database */
            <div className="bg-[#FFFCF7] rounded-3xl p-12 text-center border border-[#E7E0D5] shadow-premium space-y-4 max-w-lg mx-auto my-6">
              <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto text-2xl shadow-sm">
                📦
              </div>
              <h3 className="text-xl font-black text-[#263330]">No active lost items in database</h3>
              <p className="text-xs sm:text-sm text-[#69736F] max-w-md mx-auto font-medium">
                The database is clean. When campus members report lost items with photos and descriptions, they will appear here live.
              </p>
              <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3">
                <Link
                  to="/report/lost"
                  className="w-full sm:w-auto px-6 py-3 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-2xl shadow-sm transition text-center"
                >
                  🔴 Report a Lost Item
                </Link>
                <Link
                  to="/report/found"
                  className="w-full sm:w-auto px-6 py-3 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-2xl shadow-sm transition text-center flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Report a Found Item</span>
                </Link>
              </div>
            </div>
          )}
        </div>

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
