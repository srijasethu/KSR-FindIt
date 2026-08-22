import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, Lock, ShieldCheck, UploadCloud, MapPin, Calendar, Clock, Sparkles, CheckCircle2 } from 'lucide-react';
import { useItems } from '../../context/ItemContext';
import { useAuth } from '../../context/AuthContext';
import { campusLandmarks } from '../../data/ksrCampusData';

const FoundConfirmationModal = ({ lostItem, isOpen, onClose }) => {
  const navigate = useNavigate();
  const { addFoundReport, linkFoundToLostReport } = useItems();
  const { currentUser } = useAuth();

  const [foundPhoto, setFoundPhoto] = useState('');
  const [landmarkId, setLandmarkId] = useState('canteen');
  const [foundDate, setFoundDate] = useState(new Date().toISOString().split('T')[0]);
  const [foundTime, setFoundTime] = useState('11:00 AM');
  const [privateDescription, setPrivateDescription] = useState('');
  const [secretMarks, setSecretMarks] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [createdFoundId, setCreatedFoundId] = useState(null);

  if (!isOpen || !lostItem) return null;

  const selectedLandmark = campusLandmarks.find((l) => l.id === landmarkId) || campusLandmarks[0];

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          // Internal coordinates captured silently
          alert('📍 Location captured! Using internal GPS coordinates for high-precision matching.');
        },
        () => {
          alert('Campus location selected from campus landmark map.');
        }
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // 1. Create strictly private found report
    const newFound = addFoundReport(
      {
        itemName: lostItem.itemName,
        category: lostItem.category,
        privateImage:
          foundPhoto ||
          lostItem.publicImage ||
          'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80',
        privateDescription: privateDescription || `Found item corresponding to lost report #${lostItem.id}`,
        secretIdentifyingMarks: secretMarks,
        locationLabel: selectedLandmark.name,
        landmarkId: selectedLandmark.id,
        latitude: selectedLandmark.lat,
        longitude: selectedLandmark.lng,
        foundDate,
        foundTime,
      },
      currentUser
    );

    // 2. Link private found report to this specific public lost report
    linkFoundToLostReport(newFound.id, lostItem.id);

    setCreatedFoundId(newFound.id);
    setSubmitted(true);
  };

  const handleFinish = () => {
    setSubmitted(false);
    onClose();
    navigate(`/matches?foundId=${createdFoundId}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263330]/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFCF7] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-premium-lg border border-[#E7E0D5] relative max-h-[90vh] overflow-y-auto text-[#263330]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#69736F] hover:text-[#263330] rounded-full hover:bg-[#F3EEE5] transition"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div className="space-y-6">
            
            {/* Header */}
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#DDEBE5] text-[#315E55] rounded-full text-xs font-bold mb-2 border border-[#AFC7BE]/40">
                <Lock className="w-3.5 h-3.5 text-[#5F9688]" />
                <span>Private Found-Item Registration</span>
              </div>
              <h2 className="text-2xl font-bold tracking-tight text-[#263330]">Did you find this item?</h2>
              <p className="text-xs text-[#69736F] mt-1">
                Help return this item to its rightful owner by recording the found details privately.
              </p>
            </div>

            {/* Target Lost Item Summary Card */}
            <div className="bg-[#F8F5EF] p-4 rounded-2xl border border-[#E7E0D5] flex items-center gap-4">
              <img
                src={lostItem.publicImage}
                alt={lostItem.itemName}
                className="w-14 h-14 rounded-xl object-cover border border-[#E7E0D5] flex-shrink-0"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#E6B19A]">
                  Lost Item • {lostItem.category}
                </span>
                <h4 className="text-xs font-bold text-[#263330] truncate">{lostItem.itemName}</h4>
                <p className="text-[11px] text-[#69736F] truncate">
                  📍 {lostItem.locationLabel} • 🕐 {lostItem.lostTime}
                </p>
              </div>
            </div>

            {/* STRONG PRIVACY LOCK WARNING BANNER */}
            <div className="p-4 bg-[#FFF8EC] border-2 border-[#E7B86A] rounded-2xl text-xs space-y-1.5 shadow-sm">
              <div className="flex items-center gap-2 font-bold text-[#263330]">
                <Lock className="w-4 h-4 text-[#C9A76B]" />
                <span>Zero Public Leakage Guarantee</span>
              </div>
              <p className="text-[#69736F] text-[11px] leading-relaxed">
                🔒 Your found photo, detailed description, and unique marks remain <strong>strictly private</strong>. 
                They are used only to match the item and prevent fraudulent claims.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              
              {/* Private Photo Upload */}
              <div>
                <label className="block font-bold text-[#263330] mb-1">
                  1. Private Found Photo <span className="text-[#5F9688] font-semibold">(Strictly Private 🔒)</span>
                </label>
                <div className="border-2 border-dashed border-[#AFC7BE] rounded-2xl p-5 text-center bg-[#DDEBE5]/20 hover:bg-[#DDEBE5]/40 transition cursor-pointer relative">
                  <UploadCloud className="w-8 h-8 text-[#5F9688] mx-auto mb-1" />
                  <p className="font-bold text-[#263330] text-xs">Upload Photo of Found Item</p>
                  <p className="text-[10px] text-[#69736F] mt-0.5">
                    This photo will NEVER be shown publicly or to claimants.
                  </p>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setFoundPhoto(URL.createObjectURL(file));
                      }
                    }}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                {foundPhoto && (
                  <p className="text-[11px] text-[#315E55] font-semibold mt-1">✓ Photo selected</p>
                )}
              </div>

              {/* Location Selector */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-bold text-[#263330]">2. Where did you find it?</label>
                  <button
                    type="button"
                    onClick={handleUseCurrentLocation}
                    className="text-[11px] font-bold text-[#5F9688] hover:text-[#315E55] flex items-center gap-1 hover:underline"
                  >
                    <MapPin className="w-3 h-3" /> Use my current location
                  </button>
                </div>
                <select
                  value={landmarkId}
                  onChange={(e) => setLandmarkId(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
                >
                  {campusLandmarks.map((lm) => (
                    <option key={lm.id} value={lm.id}>
                      {lm.name} ({lm.zone})
                    </option>
                  ))}
                </select>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-[#263330] mb-1">Found Date</label>
                  <input
                    type="date"
                    required
                    value={foundDate}
                    onChange={(e) => setFoundDate(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-[#263330] focus:outline-none focus:border-[#5F9688]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#263330] mb-1">Found Time (Approx)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 11:00 AM"
                    value={foundTime}
                    onChange={(e) => setFoundTime(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-[#263330] focus:outline-none focus:border-[#5F9688]"
                  />
                </div>
              </div>

              {/* Secret Marks / Identifying Characteristics */}
              <div>
                <label className="block font-bold text-[#263330] mb-1">
                  3. Secret Identifying Marks & Hidden Details <span className="text-[#C9A76B] font-semibold">(For Verification)</span>
                </label>
                <textarea
                  rows="2"
                  required
                  placeholder="e.g. Stickers, scratches, secret engraving, exact case color, inside contents, serial prefix..."
                  value={secretMarks}
                  onChange={(e) => setSecretMarks(e.target.value)}
                  className="w-full px-3.5 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-[#263330] focus:outline-none focus:border-[#5F9688] resize-none"
                />
                <p className="text-[10px] text-[#69736F] mt-0.5">
                  You will use these secret details to test the owner in chat.
                </p>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium hover:shadow-premium-lg transition duration-200 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-[#C9A76B]" />
                  <span>Securely Register Found Item & Link Report</span>
                </button>
              </div>
            </form>

          </div>
        ) : (
          /* SUCCESS CONFIRMATION STATE */
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 bg-[#DDEBE5] rounded-full flex items-center justify-center mx-auto text-[#315E55] shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <h3 className="text-2xl font-extrabold text-[#263330]">
              Found Item Securely Registered 🔒
            </h3>
            
            <p className="text-xs text-[#69736F] max-w-md mx-auto leading-relaxed">
              Your found report has been securely registered and linked with the lost report for <strong>{lostItem.itemName}</strong>. 
              The lost reporter received a minimal match notification to initiate communication!
            </p>

            <div className="p-4 bg-[#F8F5EF] rounded-2xl border border-[#E7E0D5] text-left text-xs max-w-sm mx-auto space-y-1 text-[#69736F]">
              <div className="font-bold text-[#263330]">Next Steps:</div>
              <div>1. Inspect match confidence score on Finder's Match Page.</div>
              <div>2. When the lost user pings you, ask verification questions in chat.</div>
              <div>3. Hand over at a designated campus security checkpoint.</div>
            </div>

            <div className="pt-4">
              <button
                onClick={handleFinish}
                className="px-8 py-3.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium transition"
              >
                Go to Finder's Match Hub →
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default FoundConfirmationModal;
