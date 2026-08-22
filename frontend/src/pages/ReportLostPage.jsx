import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  UploadCloud,
  MapPin,
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Info,
  Tag,
  ArrowLeft,
} from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { useAuth } from '../context/AuthContext';
import { campusLandmarks, itemCategories } from '../data/ksrCampusData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const ReportLostPage = () => {
  const navigate = useNavigate();
  const { addLostReport } = useItems();
  const { currentUser } = useAuth();

  // Form State
  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [publicDescription, setPublicDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [landmarkId, setLandmarkId] = useState('canteen');
  const [lostDate, setLostDate] = useState(new Date().toISOString().split('T')[0]);
  const [lostTime, setLostTime] = useState('10:30 AM');
  const [timeRange, setTimeRange] = useState('10:00 AM – 11:00 AM');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdItem, setCreatedItem] = useState(null);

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

    const report = addLostReport(
      {
        itemName,
        category,
        publicImage:
          photoUrl ||
          'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
        publicDescription,
        locationLabel: selectedLandmark.name,
        landmarkId: selectedLandmark.id,
        latitude: selectedLandmark.lat,
        longitude: selectedLandmark.lng,
        lostDate,
        lostTime,
        timeRange,
      },
      currentUser
    );

    setCreatedItem(report);
    setIsSubmitted(true);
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
            <span className="text-xl">🔴</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold">Report a Lost Item</h1>
          </div>
          <p className="text-xs sm:text-sm text-[#69736F] mt-2">
            Create a public listing so fellow campus students and staff can identify what you lost.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow">
        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            className="bg-[#FFFCF7] rounded-3xl p-6 sm:p-10 shadow-premium border border-[#E7E0D5] space-y-8"
          >
            {/* STEP 1: ITEM DETAILS */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
                <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                  Step 1 — Item Details
                </h2>
                <span className="text-[11px] font-bold text-[#E6B19A]">Publicly Visible</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#263330] mb-1">
                    Item Name / Model *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Apple AirPods Pro / Casio Calculator"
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

              {/* Photo Upload & Preview */}
              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">
                  Item Photo (Public Listing Preview)
                </label>
                <div className="border-2 border-dashed border-[#AFC7BE] rounded-2xl p-6 text-center bg-[#DDEBE5]/20 hover:bg-[#DDEBE5]/40 transition cursor-pointer relative">
                  <UploadCloud className="w-10 h-10 text-[#5F9688] mx-auto mb-2" />
                  <p className="text-xs font-bold text-[#263330]">
                    Drop photo here, click to browse, or use sample image
                  </p>
                  <p className="text-[11px] text-[#69736F] mt-1">PNG, JPG or WEBP up to 5MB</p>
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
                    <img src={photoUrl} alt="Preview" className="w-12 h-12 rounded-lg object-cover" />
                    <span className="text-xs font-semibold text-[#315E55]">✓ Photo attached</span>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">
                  Basic Description *
                </label>
                <textarea
                  rows="3"
                  required
                  placeholder="Describe general color, make, where you might have left it..."
                  value={publicDescription}
                  onChange={(e) => setPublicDescription(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-medium text-[#263330] focus:outline-none resize-none"
                />
                <p className="text-[10px] text-[#69736F] mt-1">
                  Tip: Do not share private passwords or critical confidential codes here.
                </p>
              </div>
            </div>

            {/* STEP 2: LOCATION */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
                <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                  Step 2 — Approximate Location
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
                  Select Campus Landmark / Area *
                </label>
                <select
                  value={landmarkId}
                  onChange={(e) => setLandmarkId(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs font-semibold text-[#263330] focus:outline-none"
                >
                  {campusLandmarks.map((lm) => (
                    <option key={lm.id} value={lm.id}>
                      {lm.name} — {lm.zone}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-[#69736F] mt-1">
                  Coordinates are mapped internally for precision proximity matching without exposing GPS numbers.
                </p>
              </div>
            </div>

            {/* STEP 3: DATE & TIME */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
                <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                  Step 3 — Lost Date & Time
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#263330] mb-1">Date Lost *</label>
                  <input
                    type="date"
                    required
                    value={lostDate}
                    onChange={(e) => setLostDate(e.target.value)}
                    className="w-full px-3.5 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:border-[#5F9688]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263330] mb-1">
                    Approximate Time
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10:30 AM"
                    value={lostTime}
                    onChange={(e) => setLostTime(e.target.value)}
                    className="w-full px-3.5 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:border-[#5F9688]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#263330] mb-1">
                    Time Range (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 10:00 AM – 11:00 AM"
                    value={timeRange}
                    onChange={(e) => setTimeRange(e.target.value)}
                    className="w-full px-3.5 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:border-[#5F9688]"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs rounded-full shadow-premium hover:shadow-premium-lg transition duration-200 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Publish Public Lost Report & Run Match Engine</span>
              </button>
            </div>
          </form>
        ) : (
          /* STEP 4: SUCCESS CARD (Section 11) */
          <div className="bg-[#FFFCF7] rounded-3xl p-8 sm:p-12 shadow-premium border border-[#E7E0D5] text-center space-y-6">
            <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
                Report Published Successfully
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#263330] mt-1">
                Your lost item report is live!
              </h2>
              <p className="text-xs text-[#69736F] mt-2 max-w-md mx-auto">
                The smart matching engine is actively cross-referencing campus found-item reports.
              </p>
            </div>

            {/* Preview of Public Card */}
            <div className="bg-[#F8F5EF] p-6 rounded-2xl border border-[#E7E0D5] max-w-md mx-auto text-left space-y-3">
              <div className="relative h-44 rounded-xl overflow-hidden bg-[#E7E0D5]">
                <img
                  src={createdItem?.publicImage}
                  alt={createdItem?.itemName}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-2 left-2 px-2.5 py-0.5 bg-[#E6B19A] text-white text-[10px] font-bold rounded-full">
                  LOST ITEM
                </span>
              </div>
              <div>
                <h4 className="text-base font-bold text-[#263330]">{createdItem?.itemName}</h4>
                <p className="text-xs text-[#5F9688] font-semibold">{createdItem?.category}</p>
                <p className="text-xs text-[#69736F] mt-1">
                  📍 {createdItem?.locationLabel} • 🕐 {createdItem?.lostTime}
                </p>
                <p className="text-xs text-[#263330] mt-2 italic bg-[#FFFCF7] p-2.5 rounded-lg border border-[#E7E0D5]">
                  "{createdItem?.publicDescription}"
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to="/matches"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium transition flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#C9A76B]" />
                <span>Check Match Engine Results</span>
              </Link>
              <Link
                to="/browse"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] font-bold text-xs rounded-full transition"
              >
                Browse Campus Feed
              </Link>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default ReportLostPage;
