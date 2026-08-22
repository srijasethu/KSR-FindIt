import React from 'react';
import { Sparkles, ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SuccessModal = ({ isOpen, createdItem, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen || !createdItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F3A38]/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFCF7] rounded-3xl max-w-md w-full p-8 shadow-soft-lg border border-[#E8E1D6] text-center relative text-[#2F3A38]">
        <div className="w-16 h-16 bg-[#DDEDE6] text-[#3F7F70] rounded-2xl flex items-center justify-center mx-auto mb-4 border border-[#C5DFD6]">
          <CheckCircle className="w-10 h-10" />
        </div>

        <h3 className="text-2xl font-black text-[#2F3A38] mb-1">
          Report Published Successfully! 🎉
        </h3>
        <p className="text-xs text-[#5E9F8D] font-bold mb-6 flex items-center justify-center gap-1">
          <Sparkles className="w-4 h-4 text-[#E7B86A]" /> We'll help you discover possible matches.
        </p>

        <div className="p-4 bg-[#F3EDE2] rounded-2xl border border-[#E8E1D6] mb-6 text-left space-y-1">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#6F7773]">
            {createdItem.type} • {createdItem.category}
          </span>
          <h4 className="text-sm font-bold text-[#2F3A38] line-clamp-1">{createdItem.title}</h4>
          <p className="text-xs text-[#6F7773]">Location: {createdItem.location}</p>
        </div>

        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => {
              onClose();
              navigate(`/items/${createdItem.id}`);
            }}
            className="w-full py-3 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft transition flex items-center justify-center gap-2"
          >
            <span>View My Report</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => {
              onClose();
              navigate('/browse');
            }}
            className="w-full py-3 bg-[#DDEDE6] hover:bg-[#F3EDE2] text-[#3F7F70] font-bold text-xs rounded-full border border-[#C5DFD6] transition"
          >
            Browse All Campus Items
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;
