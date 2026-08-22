import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, ArrowRight, Tag, Sparkles } from 'lucide-react';

const ItemCard = ({ item }) => {
  const isLost = item.type === 'LOST';

  return (
    <div className="group bg-[#FFFDF9] rounded-2xl border border-[#E5DED3] shadow-premium hover:shadow-premium-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between">
      <div>
        {/* Card Image Header */}
        <div className="relative h-48 w-full overflow-hidden bg-[#EFE9DE]">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#263330]/40 via-transparent to-transparent" />

          {/* Status Badges */}
          <div className="absolute top-3 left-3 flex gap-2 items-center">
            <span
              className={`px-3 py-1 text-[11px] font-bold tracking-wider rounded-full shadow-sm uppercase ${
                isLost
                  ? 'bg-[#E4937D] text-white'
                  : 'bg-[#6FA293] text-white'
              }`}
            >
              {item.type}
            </span>
            {item.matchScore > 80 && (
              <span className="px-2.5 py-1 bg-[#C9A76B] text-white font-bold text-[10px] rounded-full flex items-center gap-1 shadow-sm">
                <Sparkles className="w-3 h-3 text-white" /> {item.matchScore}% Match
              </span>
            )}
          </div>

          {/* Resolved badge */}
          {item.status === 'Resolved' && (
            <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#7EB594] text-white text-[10px] font-bold rounded-full shadow-sm">
              Resolved ✓
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="p-5">
          <div className="flex items-center gap-1.5 text-[#5F9688] text-xs font-semibold mb-1.5">
            <Tag className="w-3.5 h-3.5" />
            <span>{item.category}</span>
          </div>

          <h3 className="text-base font-bold text-[#263330] group-hover:text-[#315E55] transition-colors line-clamp-1 mb-2">
            {item.title}
          </h3>

          <p className="text-xs text-[#69736F] line-clamp-2 mb-4 leading-relaxed">
            {item.description}
          </p>

          <div className="space-y-1.5 text-xs text-[#69736F] pt-3 border-t border-[#E5DED3]">
            <div className="flex items-center gap-1.5 text-[#263330]">
              <MapPin className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" />
              <span className="font-medium truncate">{item.location}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#69736F]">
              <Calendar className="w-3.5 h-3.5 text-[#69736F] flex-shrink-0" />
              <span>{item.date} {item.time ? `• ${item.time}` : ''}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Card Action */}
      <div className="px-5 pb-5 pt-1">
        <Link
          to={`/items/${item.id}`}
          className="w-full py-2.5 px-4 bg-[#DCEBE5] hover:bg-[#5F9688] text-[#315E55] hover:text-white text-xs font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 group/btn border border-[#AFC7BE]/30"
        >
          <span>View Details</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
};

export default ItemCard;
