import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Tag, Search, Sparkles } from 'lucide-react';

const ItemCard = ({ item, onFoundThisClick }) => {
  const isResolved = item.status === 'Resolved';
  const hasPossibleMatch = item.status === 'Possible Match';

  return (
    <div className="bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#5F9688] rounded-[24px] overflow-hidden shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
      
      {/* Image Container */}
      <div className="relative h-48 sm:h-52 w-full bg-[#F3EEE5] overflow-hidden">
        <img
          src={item.publicImage || item.image}
          alt={item.itemName || item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
          }}
        />

        {/* Top Badges */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
          <span className="px-3 py-1 bg-[#E6B19A] text-white text-[10px] font-extrabold uppercase tracking-wider rounded-full shadow-sm">
            LOST ITEM
          </span>
          {hasPossibleMatch && (
            <span className="px-2.5 py-1 bg-[#FFF8EC] text-[#263330] border border-[#E7B86A] text-[10px] font-bold rounded-full shadow-sm flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-[#E7B86A]" /> Match Signal
            </span>
          )}
        </div>

        {/* Status Pill */}
        <div className="absolute top-3.5 right-3.5">
          <span
            className={`px-3 py-1 text-[10px] font-bold rounded-full shadow-sm ${
              isResolved
                ? 'bg-[#8DBF9E] text-white'
                : 'bg-[#FFFCF7]/90 text-[#315E55] backdrop-blur-sm border border-[#E7E0D5]'
            }`}
          >
            {isResolved ? '✓ Resolved' : 'Active'}
          </span>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-6 flex-grow flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#5F9688] mb-1.5">
            <Tag className="w-3.5 h-3.5" />
            <span>{item.category}</span>
          </div>

          <h3 className="text-base font-bold text-[#263330] group-hover:text-[#315E55] transition-colors line-clamp-1">
            {item.itemName || item.title}
          </h3>

          <p className="text-xs text-[#69736F] line-clamp-2 mt-1.5 leading-relaxed">
            {item.publicDescription || item.description}
          </p>
        </div>

        {/* Location & Time Info */}
        <div className="pt-3 border-t border-[#E7E0D5] space-y-1.5 text-xs text-[#69736F]">
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" />
            <span className="truncate font-medium text-[#263330]">
              {item.locationLabel || item.location}
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <Calendar className="w-3.5 h-3.5 text-[#69736F] flex-shrink-0" />
            <span>
              {item.lostDate || item.date} • {item.lostTime || item.time || 'Morning'}
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex items-center gap-2">
          {!isResolved && (
            <button
              onClick={() => onFoundThisClick && onFoundThisClick(item)}
              className="flex-1 py-2.5 px-3 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-xl shadow-sm transition flex items-center justify-center gap-1.5"
            >
              <Search className="w-3.5 h-3.5" />
              <span>I FOUND THIS</span>
            </button>
          )}

          <Link
            to={`/items/${item.id}`}
            className={`py-2.5 px-3 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#315E55] text-xs font-bold rounded-xl transition text-center ${
              isResolved ? 'w-full' : ''
            }`}
          >
            Details
          </Link>
        </div>

      </div>
    </div>
  );
};

export default ItemCard;
