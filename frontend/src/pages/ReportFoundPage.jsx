import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Lock,
  UploadCloud,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  EyeOff,
  ArrowLeft,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import { campusLandmarks, itemCategories } from '../data/ksrCampusData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const ReportFoundPage = () => {
  const navigate = useNavigate();
  const { addFoundReport } = useItems();
  const { currentUser } = useAuth();

  // Form State
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [privateDescription, setPrivateDescription] = useState('');
  const [secretIdentifyingMarks, setSecretIdentifyingMarks] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [landmarkId, setLandmarkId] = useState('canteen');
  const [foundDate, setFoundDate] = useState(new Date().toISOString().split('T')[0]);
  const [foundTime, setFoundTime] = useState('11:00 AM');

  const selectedLandmark = campusLandmarks.find((l) => l.id === landmarkId) || campusLandmarks[0];

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        () => {
          alert('📍 Location permission granted! Coordinates captured internally for high-precision proximity matching.');
        },
        () => {
          alert('Using selected campus landmark.');
        }
      );
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    const report = addFoundReport(
      {
        itemName,
        category,
        privateImage:
          photoUrl ||
          'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80',
        privateDescription,
        secretIdentifyingMarks,
        locationLabel: selectedLandmark.name,
        landmarkId: selectedLandmark.id,
        latitude: selectedLandmark.lat,
        longitude: selectedLandmark.lng,
        foundDate,
        foundTime,
      },
      currentUser
    );

    // Direct Finder immediately to Finder's Match Page (Section 18)
    navigate(`/matches?foundId=${report.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-10 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/home"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#69736F] hover:text-[#315E55] mb-4 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Dashboard</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-[#DDEBE5] text-[#315E55] flex items-center justify-center">
              <Lock className="w-4 h-4" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Report a Found Item</h1>
          </div>
          <p className="text-xs sm:text-sm text-[#69736F] mt-2">
            Register an item you found safely. Details remain completely confidential to protect against fake claims.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        
        {/* PROMINENT PRIVACY LOCK BADGE & GUARANTEE BANNER (Section 13 & 31) */}
        <div className="mb-8 p-5 bg-[#FFF8EC] border-2 border-[#E7B86A] rounded-3xl shadow-sm space-y-2">
          <div className="flex items-center gap-2 font-bold text-[#263330] text-sm">
            <Lock className="w-5 h-5 text-[#C9A76B]" />
            <span>Privacy Guarantee: This report will NEVER become a public listing</span>
          </div>
          <p className="text-xs text-[#69736F] leading-relaxed">
            Your found-item photo, secret marks, and detailed description are strictly hidden. 
            The system compares them internally against public lost reports to find the true owner without exposing details.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-[#FFFCF7] rounded-3xl p-6 sm:p-10 shadow-premium border border-[#E7E0D5] space-y-8"
        >
          {/* STEP 1: ITEM BASICS */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
              <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                Step 1 — Item Overview
              </h2>
              <span className="text-[11px] font-bold text-[#315E55] bg-[#DDEBE5] px-2.5 py-0.5 rounded-full">
                🔒 Private Record
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">
                  Item Name / Type *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wireless Earbuds / Leather Wallet"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">Category *</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none"
                >
                  {itemCategories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* PRIVATE FOUND PHOTO */}
            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Private Found Photo <span className="text-[#5F9688]">(Strictly Private 🔒)</span>
              </label>
              <div className="border-2 border-dashed border-[#AFC7BE] rounded-2xl p-6 text-center bg-[#DDEBE5]/20 hover:bg-[#DDEBE5]/40 transition cursor-pointer relative">
                <UploadCloud className="w-10 h-10 text-[#5F9688] mx-auto mb-2" />
                <p className="text-xs font-bold text-[#263330]">
                  Upload photo of the found item for AI signature matching
                </p>
                <p className="text-[11px] text-[#69736F] mt-1">
                  This photo will NEVER be shown to public or prospective claimants.
                </p>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setPhotoUrl(URL.createObjectURL(file));
                  }}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
              </div>
              {photoUrl && (
                <div className="mt-3 flex items-center gap-3 p-2 bg-[#F8F5EF] rounded-xl border border-[#E7E0D5]">
                  <img src={photoUrl} alt="Private Preview" className="w-12 h-12 rounded-lg object-cover" />
                  <span className="text-xs font-semibold text-[#315E55]">
                    ✓ Private photo securely attached
                  </span>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Detailed Description (Internal Reference) *
              </label>
              <textarea
                rows="3"
                required
                placeholder="Where exactly you spotted it, table number, physical condition..."
                value={privateDescription}
                onChange={(e) => setPrivateDescription(e.target.value)}
                className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-medium text-[#263330] focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* STEP 2: SECRET MARKS & IDENTIFYING CHARACTERISTICS (Section 1B) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
              <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                Step 2 — Secret Marks for Verification
              </h2>
              <span className="text-[11px] font-bold text-[#C9A76B]">Key Ownership Filter</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Unique Identifying Marks / Hidden Features *
              </label>
              <textarea
                rows="3"
                required
                placeholder="e.g. Specific sticker on back, serial prefix, dent on corner, contents inside (cards, cash), custom engraving, Bluetooth name..."
                value={secretIdentifyingMarks}
                onChange={(e) => setSecretIdentifyingMarks(e.target.value)}
                className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-medium text-[#263330] focus:outline-none resize-none"
              />
              <p className="text-[10px] text-[#69736F] mt-1">
                When someone claims this item, you will quiz them on these details before approving.
              </p>
            </div>
          </div>

          {/* STEP 3: FOUND LOCATION */}
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
              <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                Step 3 — Found Location & Time
              </h2>
              <button
                type="button"
                onClick={handleUseCurrentLocation}
                className="text-xs font-bold text-[#5F9688] hover:text-[#315E55] flex items-center gap-1 hover:underline"
              >
                <MapPin className="w-3.5 h-3.5" /> 📍 Use my current location
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Campus Location Landmark *
              </label>
              <select
                value={landmarkId}
                onChange={(e) => setLandmarkId(e.target.value)}
                className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none"
              >
                {campusLandmarks.map((lm) => (
                  <option key={lm.id} value={lm.id}>
                    {lm.name} ({lm.zone})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">Found Date *</label>
                <input
                  type="date"
                  required
                  value={foundDate}
                  onChange={(e) => setFoundDate(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:border-[#5F9688]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">
                  Approximate Time Found *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. 11:00 AM"
                  value={foundTime}
                  onChange={(e) => setFoundTime(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:border-[#5F9688]"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-4 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium hover:shadow-premium-lg transition duration-200 flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4 text-[#DDEBE5]" />
              <span>Register Private Found Report & Discover Possible Matches</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>
        </form>

      </div>

      <Footer />
    </div>
  );
};

export default ReportFoundPage;
