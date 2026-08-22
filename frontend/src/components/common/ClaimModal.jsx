import React, { useState } from 'react';
import { X, CheckCircle2, ShieldCheck, Send } from 'lucide-react';
import { useItems } from '../../context/ItemContext';

const ClaimModal = ({ item, isOpen, onClose }) => {
  const { submitClaim } = useItems();
  const [featureDetail, setFeatureDetail] = useState('');
  const [locationDetail, setLocationDetail] = useState('');
  const [additionalDetail, setAdditionalDetail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !item) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    submitClaim(item.id, { featureDetail, locationDetail, additionalDetail });
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setFeatureDetail('');
    setLocationDetail('');
    setAdditionalDetail('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#2F3A38]/40 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFCF7] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-soft-lg border border-[#E8E1D6] relative overflow-hidden text-[#2F3A38]">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 p-2 text-[#6F7773] hover:text-[#2F3A38] rounded-full hover:bg-[#F3EDE2] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-[#DDEDE6] border border-[#C5DFD6] flex items-center justify-center text-[#3F7F70]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#2F3A38]">Is this item yours?</h3>
                <p className="text-xs text-[#6F7773]">Help verify that this item belongs to you.</p>
              </div>
            </div>

            <div className="mb-6 p-3.5 bg-[#F3EDE2] rounded-2xl border border-[#E8E1D6] flex items-center gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 rounded-xl object-cover"
              />
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#5E9F8D]">
                  {item.type} • {item.category}
                </span>
                <h4 className="text-xs font-bold text-[#2F3A38] line-clamp-1">{item.title}</h4>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  1. Can you describe a unique feature of this item? *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Scratches, inner writing, serial sticker, specific contents..."
                  value={featureDetail}
                  onChange={(e) => setFeatureDetail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  2. Where & when do you think you lost/found it? *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Around 11 AM near Central Library 2nd floor..."
                  value={locationDetail}
                  onChange={(e) => setLocationDetail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  3. Add an additional detail only the owner may know
                </label>
                <textarea
                  rows="2"
                  placeholder="Any extra proof or identifying marks..."
                  value={additionalDetail}
                  onChange={(e) => setAdditionalDetail(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20 resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft hover:scale-[1.01] transition flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Claim Request</span>
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Success State */
          <div className="text-center py-6">
            <div className="w-16 h-16 bg-[#DDEDE6] rounded-full flex items-center justify-center mx-auto mb-4 text-[#3F7F70]">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-[#2F3A38] mb-2">Claim Request Sent ✓</h3>
            <p className="text-xs text-[#6F7773] mb-6 leading-relaxed">
              The finder has been notified with your verification answers. You will receive an in-app message once verified!
            </p>
            <button
              onClick={handleResetAndClose}
              className="px-6 py-3 bg-[#2F3A38] text-white font-bold text-xs rounded-full shadow-sm hover:bg-[#3F7F70] transition"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClaimModal;
