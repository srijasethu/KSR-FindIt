import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, RefreshCcw } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { campusLocations, itemCategories } from '../data/mockData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import ItemCard from '../components/items/ItemCard';

const BrowseItemsPage = () => {
  const { items } = useItems();
  const [searchParams] = useSearchParams();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [typeFilter, setTypeFilter] = useState('ALL'); // ALL, LOST, FOUND
  const [categoryFilter, setCategoryFilter] = useState('All Categories');
  const [locationFilter, setLocationFilter] = useState('All Locations');

  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchTerm(searchFromUrl);
    }
  }, [searchParams]);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      if (typeFilter !== 'ALL' && item.type !== typeFilter) return false;
      if (categoryFilter !== 'All Categories' && item.category !== categoryFilter) return false;
      if (locationFilter !== 'All Locations' && item.location !== locationFilter) return false;
      if (searchTerm.trim() !== '') {
        const query = searchTerm.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesDesc = item.description.toLowerCase().includes(query);
        const matchesLoc = item.location.toLowerCase().includes(query);
        const matchesCat = item.category.toLowerCase().includes(query);
        if (!matchesTitle && !matchesDesc && !matchesLoc && !matchesCat) return false;
      }
      return true;
    });
  }, [items, typeFilter, categoryFilter, locationFilter, searchTerm]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setTypeFilter('ALL');
    setCategoryFilter('All Categories');
    setLocationFilter('All Locations');
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#EFE9DE] text-[#263330] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E5DED3]">
        <div className="max-w-7xl mx-auto text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
            Campus Lost & Found Database
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold mt-1">Find what you're looking for</h1>
          <p className="text-[#69736F] text-sm mt-2 max-w-xl">
            Browse lost and found items reported across KSR campus departments, libraries, and grounds.
          </p>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        
        {/* Search & Filter Bar */}
        <div className="bg-[#FFFDF9] rounded-3xl p-6 shadow-premium border border-[#E5DED3] mb-10 space-y-5">
          
          {/* Top Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Search by item name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[#F7F4EE] border border-[#E5DED3] focus:border-[#5F9688] rounded-2xl text-sm text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 shadow-inner"
            />
            <Search className="w-5 h-5 text-[#69736F] absolute left-4 top-4" />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-4 top-4 text-xs font-bold text-[#69736F] hover:text-[#263330] bg-[#E5DED3] px-2.5 py-1 rounded-full"
              >
                Clear
              </button>
            )}
          </div>

          {/* Filter Chips Bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E5DED3]">
            
            {/* Status Filter Chips */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#69736F] mr-1 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" /> Status:
              </span>
              <button
                onClick={() => setTypeFilter('ALL')}
                className={`px-4 py-2 text-xs font-bold rounded-full transition ${
                  typeFilter === 'ALL'
                    ? 'bg-[#5F9688] text-white shadow-sm'
                    : 'bg-[#F7F4EE] text-[#69736F] border border-[#E5DED3] hover:bg-[#EFE9DE]'
                }`}
              >
                All Items
              </button>
              <button
                onClick={() => setTypeFilter('LOST')}
                className={`px-4 py-2 text-xs font-bold rounded-full transition ${
                  typeFilter === 'LOST'
                    ? 'bg-[#E4937D] text-white shadow-sm'
                    : 'bg-[#FDF5F2] text-[#E4937D] border border-[#E5DED3] hover:bg-[#F9E4DD]'
                }`}
              >
                Lost Only
              </button>
              <button
                onClick={() => setTypeFilter('FOUND')}
                className={`px-4 py-2 text-xs font-bold rounded-full transition ${
                  typeFilter === 'FOUND'
                    ? 'bg-[#6FA293] text-white shadow-sm'
                    : 'bg-[#DCEBE5] text-[#315E55] border border-[#AFC7BE]/40 hover:bg-[#DCEBE5]'
                }`}
              >
                Found Only
              </button>
            </div>

            {/* Dropdowns */}
            <div className="flex flex-wrap items-center gap-3">
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="px-4 py-2 bg-[#F7F4EE] border border-[#E5DED3] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
              >
                {itemCategories.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>

              <select
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="px-4 py-2 bg-[#F7F4EE] border border-[#E5DED3] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
              >
                {campusLocations.map((loc) => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>

              {(searchTerm || typeFilter !== 'ALL' || categoryFilter !== 'All Categories' || locationFilter !== 'All Locations') && (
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
            Showing <span className="text-[#263330] font-bold">{filteredItems.length}</span> items
          </p>
        </div>

        {/* Item Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFDF9] rounded-3xl p-12 text-center border border-[#E5DED3] shadow-premium max-w-md mx-auto my-12">
            <div className="w-16 h-16 bg-[#DCEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-[#263330]">No items match your filters</h3>
            <p className="text-xs text-[#69736F] mt-1 mb-6">
              Try adjusting your search terms, status filter, or campus location.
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
    </div>
  );
};

export default BrowseItemsPage;
