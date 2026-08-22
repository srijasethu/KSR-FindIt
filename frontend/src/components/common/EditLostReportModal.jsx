import React, { useState, useEffect } from 'react';
import { X, UploadCloud, MapPin, Calendar, Clock, Sparkles, Check } from 'lucide-react';
import { useItems } from '../../context/ItemContext';
import { campusLandmarks, itemCategories } from '../../data/ksrCampusData';

const EditLostReportModal = ({ lostItem, isOpen, onClose }) => {
  const { editLostReport } = useItems();

  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [publicDescription, setPublicDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [landmarkId, setLandmarkId] = useState('canteen');
  const [lostDate, setLostDate] = useState('');
  const [lostTime, setLostTime] = useState('');

  useEffect(() => {
    if (lostItem) {
      setItemName(lostItem.itemName || '');
      setCategory(lostItem.category || 'Electronics');
      setPublicDescription(lostItem.publicDescription || '');
      setPhotoUrl(lostItem.publicImage || '');
      setLandmarkId(lostItem.landmarkId || 'canteen');
      setLostDate(lostItem.lostDate || new Date().toISOString().split('T')[0]);
      setLostTime(lostItem.lostTime || '10:30 AM');
    }
  }, [lostItem]);

  if (!isOpen || !lostItem) return null;

  const selectedLandmark = campusLandmarks.find((l) => l.id === landmarkId) || campusLandmarks[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    editLostReport(lostItem.id, {
      itemName,
      category,
      publicImage: photoUrl || lostItem.publicImage,
      publicDescription,
      locationLabel: selectedLandmark.name,
      landmarkId: selectedLandmark.id,
      latitude: selectedLandmark.lat,
      longitude: selectedLandmark.lng,
      lostDate,
      lostTime,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#263330]/50 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#FFFCF7] rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-premium-lg border border-[#E7E0D5] relative max-h-[90vh] overflow-y-auto text-[#263330] space-y-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 text-[#69736F] hover:text-[#263330] rounded-full hover:bg-[#F3EEE5] transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F9E4DD] text-[#E6B19A] rounded-full text-xs font-bold mb-2">
            <span>✏️ Edit Public Lost Report</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#263330]">
            Update Report Details
          </h2>
          <p className="text-xs text-[#69736F] mt-0.5">
            Changes will automatically trigger a re-run of the proximity and match engine.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#263330] mb-1">Item Name / Title *</label>
              <input
                type="text"
                required
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl font-medium text-[#263330] focus:outline-none focus:border-[#5F9688]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#263330] mb-1">Category *</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl font-semibold text-[#263330] focus:outline-none focus:border-[#5F9688]"
              >
                {itemCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Photo */}
          <div>
            <label className="block font-bold text-[#263330] mb-1">Item Photo</label>
            <div className="flex items-center gap-3 p-3 bg-[#F8F5EF] rounded-2xl border border-[#E7E0D5]">
              <img
                src={photoUrl || lostItem.publicImage}
                alt="Preview"
                className="w-14 h-14 rounded-xl object-cover border border-[#E7E0D5]"
              />
              <div className="flex-grow space-y-1">
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setPhotoUrl(URL.createObjectURL(file));
                  }}
                  className="text-xs file:mr-2 file:py-1 file:px-3 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#DDEBE5] file:text-[#315E55] hover:file:bg-[#AFC7BE]"
                />
                <p className="text-[10px] text-[#69736F]">Upload a new photo to replace</p>
              </div>
            </div>
          </div>

          <div>
            <label className="block font-bold text-[#263330] mb-1">Description *</label>
            <textarea
              rows="3"
              required
              value={publicDescription}
              onChange={(e) => setPublicDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl font-medium text-[#263330] focus:outline-none focus:border-[#5F9688] resize-none"
            />
          </div>

          <div>
            <label className="block font-bold text-[#263330] mb-1">Approximate Location *</label>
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

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-bold text-[#263330] mb-1">Date Lost</label>
              <input
                type="date"
                required
                value={lostDate}
                onChange={(e) => setLostDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-[#263330] focus:outline-none focus:border-[#5F9688]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#263330] mb-1">Approximate Time</label>
              <input
                type="text"
                value={lostTime}
                onChange={(e) => setLostTime(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-[#263330] focus:outline-none focus:border-[#5F9688]"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#E7E0D5] flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 bg-[#F3EEE5] hover:bg-[#E7E0D5] text-[#263330] font-bold text-xs rounded-full transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-sm transition flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save & Re-run Matching</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};

export default EditLostReportModal;
