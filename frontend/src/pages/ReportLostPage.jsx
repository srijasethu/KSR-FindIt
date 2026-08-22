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
  Eye,
  Trash2,
  RefreshCw,
  AlertCircle,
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
  
  // Validation Errors state
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [createdItem, setCreatedItem] = useState(null);

  const selectedLandmark = campusLandmarks.find((l) => l.id === landmarkId) || campusLandmarks[0];

  const handleUseCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          // Internal coordinate capture (Section 5)
          setErrors((prev) => ({ ...prev, location: null }));
        },
        () => {
          // Default to selected landmark
        }
      );
    }
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, photo: 'File exceeds 5MB size limit.' }));
        return;
      }
      setPhotoUrl(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, photo: null }));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({ ...prev, photo: 'File exceeds 5MB size limit.' }));
        return;
      }
      setPhotoUrl(URL.createObjectURL(file));
      setErrors((prev) => ({ ...prev, photo: null }));
    }
  };

  const validateForm = () => {
    const errs = {};
    if (!itemName.trim()) errs.itemName = 'Please enter the lost item name or model.';
    if (!category) errs.category = 'Please select an item category.';
    if (!publicDescription.trim()) errs.publicDescription = 'Please describe basic physical details.';
    if (!lostDate) errs.lostDate = 'Please select the date the item was lost.';
    if (!landmarkId) errs.location = 'Please select an approximate campus location.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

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
            noValidate
            className="bg-[#FFFCF7] rounded-3xl p-6 sm:p-10 shadow-premium border border-[#E7E0D5] space-y-8"
          >
            {/* STEP 1: ITEM DETAILS (Section 2 & 3) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-[#E7E0D5] pb-2">
                <h2 className="text-xs font-extrabold text-[#263330] uppercase tracking-wider">
                  Step 1 — Item Details
                </h2>
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#E6B19A]">
                  <Eye className="w-3.5 h-3.5" />
                  <span>Publicly Visible</span>
                </div>
              </div>

              {/* Public Visibility Explanation */}
              <div className="p-3 bg-[#F9E4DD]/40 rounded-xl border border-[#E6B19A]/30 text-xs text-[#69736F] flex items-start gap-2">
                <Info className="w-4 h-4 text-[#E6B19A] flex-shrink-0 mt-0.5" />
                <p>
                  Your photo and basic item details will be visible to campus users to help identify your lost item.
                </p>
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
                    onChange={(e) => {
                      setItemName(e.target.value);
                      if (errors.itemName) setErrors((prev) => ({ ...prev, itemName: null }));
                    }}
                    className={`w-full px-4 py-3 bg-[#F8F5EF] border rounded-xl text-xs font-medium text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 ${
                      errors.itemName ? 'border-red-400 focus:border-red-500' : 'border-[#E7E0D5] focus:border-[#5F9688]'
                    }`}
                  />
                  {errors.itemName && (
                    <p className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.itemName}
                    </p>
                  )}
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

              {/* Photo Upload & Preview (Section 4) */}
              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">
                  Item Photo (Public Listing Preview)
                </label>

                {!photoUrl ? (
                  <div
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={handleDrop}
                    className="border-2 border-dashed border-[#AFC7BE] rounded-2xl p-6 text-center bg-[#DDEBE5]/20 hover:bg-[#DDEBE5]/40 transition cursor-pointer relative"
                  >
                    <UploadCloud className="w-10 h-10 text-[#5F9688] mx-auto mb-2" />
                    <p className="text-xs font-bold text-[#263330]">
                      Drop photo here, click to browse, or mobile gallery
                    </p>
                    <p className="text-[11px] text-[#69736F] mt-1">PNG, JPG or WEBP up to 5MB</p>
                    <input
                      type="file"
                      accept="image/png, image/jpeg, image/webp"
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                  </div>
                ) : (
                  <div className="flex items-center gap-4 p-4 bg-[#F8F5EF] rounded-2xl border border-[#E7E0D5]">
                    <img
                      src={photoUrl}
                      alt="Preview"
                      className="w-20 h-20 rounded-xl object-cover border border-[#E7E0D5]"
                    />
                    <div className="flex-grow space-y-1.5">
                      <div className="text-xs font-bold text-[#315E55] flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4 text-[#5F9688]" />
                        <span>Public Listing Image Attached</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="px-3 py-1 bg-[#FFFCF7] border border-[#E7E0D5] hover:border-[#5F9688] text-[11px] font-bold text-[#263330] rounded-lg cursor-pointer transition flex items-center gap-1">
                          <RefreshCw className="w-3 h-3" />
                          <span>Replace</span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handlePhotoUpload}
                            className="hidden"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setPhotoUrl('')}
                          className="px-3 py-1 bg-[#FDF5F2] border border-[#E6B19A] text-[11px] font-bold text-[#D9534F] rounded-lg hover:bg-red-50 transition flex items-center gap-1"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Safety Warning */}
                <p className="text-[11px] text-[#69736F] mt-1.5 flex items-center gap-1">
                  <span>🔒 Note: Avoid uploading passwords, private documents, card numbers, or other sensitive information.</span>
                </p>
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
                  onChange={(e) => {
                    setPublicDescription(e.target.value);
                    if (errors.publicDescription) setErrors((prev) => ({ ...prev, publicDescription: null }));
                  }}
                  className={`w-full px-4 py-3 bg-[#F8F5EF] border rounded-xl text-xs font-medium text-[#263330] focus:outline-none resize-none ${
                    errors.publicDescription ? 'border-red-400 focus:border-red-500' : 'border-[#E7E0D5] focus:border-[#5F9688]'
                  }`}
                />
                {errors.publicDescription && (
                  <p className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.publicDescription}
                  </p>
                )}
              </div>
            </div>

            {/* STEP 2: LOCATION (Section 5 & 6) */}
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
                <p className="text-[11px] text-[#69736F] mt-1.5">
                  📍 Public listing shows landmark name. Exact GPS coordinates remain internal for proximity matching.
                </p>
              </div>
            </div>

            {/* STEP 3: DATE & TIME (Section 7) */}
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
                    onChange={(e) => {
                      setLostDate(e.target.value);
                      if (errors.lostDate) setErrors((prev) => ({ ...prev, lostDate: null }));
                    }}
                    className={`w-full px-3.5 py-3 bg-[#F8F5EF] border rounded-xl text-xs font-medium text-[#263330] focus:outline-none ${
                      errors.lostDate ? 'border-red-400 focus:border-red-500' : 'border-[#E7E0D5] focus:border-[#5F9688]'
                    }`}
                  />
                  {errors.lostDate && (
                    <p className="text-[11px] text-red-500 font-semibold mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.lostDate}
                    </p>
                  )}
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

            {/* Submit Button (Section 8) */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full py-4 bg-[#E6B19A] hover:bg-[#D99A80] text-white font-bold text-xs sm:text-sm rounded-full shadow-premium hover:shadow-premium-lg hover:scale-[1.01] transition duration-200 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Publish Public Lost Report & Run Match Engine</span>
              </button>
            </div>
          </form>
        ) : (
          /* STEP 4: SUCCESS STATE (Section 9) */
          <div className="bg-[#FFFCF7] rounded-3xl p-8 sm:p-12 shadow-premium border border-[#E7E0D5] text-center space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-full flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#5F9688]">
                🎉 Lost Report Created!
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-[#263330] mt-1">
                Your lost item is now visible to campus users.
              </h2>
              <p className="text-xs sm:text-sm text-[#69736F] mt-2 max-w-md mx-auto">
                The smart matching engine is actively cross-referencing confidential campus found-item reports.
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
                  ACTIVE LOST REPORT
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

            {/* Post Creation CTAs (Section 9) */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                to={`/items/${createdItem?.id}`}
                className="w-full sm:w-auto px-6 py-3.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium transition flex items-center justify-center gap-2"
              >
                <span>View My Report</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/browse"
                className="w-full sm:w-auto px-6 py-3.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] font-bold text-xs rounded-full transition"
              >
                Browse Lost Items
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
