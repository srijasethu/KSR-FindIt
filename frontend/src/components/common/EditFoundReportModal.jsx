import React, { useState, useEffect } from 'react';
import { X, Lock, Check } from 'lucide-react';
import { useItems } from '../../context/ItemContext';
import { campusLandmarks, itemCategories } from '../../data/ksrCampusData';

const EditFoundReportModal = ({ foundItem, isOpen, onClose }) => {
  const { editFoundReport } = useItems();

  const [itemName, setItemName] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [privateDescription, setPrivateDescription] = useState('');
  const [secretIdentifyingMarks, setSecretIdentifyingMarks] = useState('');
  const [landmarkId, setLandmarkId] = useState('canteen');
  const [foundDate, setFoundDate] = useState('');
  const [foundTime, setFoundTime] = useState('');

  useEffect(() => {
    if (foundItem) {
      setItemName(foundItem.itemName || '');
      setCategory(foundItem.category || 'Electronics');
      setPrivateDescription(foundItem.privateDescription || '');
      setSecretIdentifyingMarks(foundItem.secretIdentifyingMarks || '');
      setLandmarkId(foundItem.landmarkId || 'canteen');
      setFoundDate(foundItem.foundDate || new Date().toISOString().split('T')[0]);
      setFoundTime(foundItem.foundTime || '11:00 AM');
    }
  }, [foundItem]);

  if (!isOpen || !foundItem) return null;

  const selectedLandmark = campusLandmarks.find((l) => l.id === landmarkId) || campusLandmarks[0];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!itemName.trim()) return;

    editFoundReport(foundItem.id, {
      itemName,
      category,
      privateDescription,
      secretIdentifyingMarks,
      locationLabel: selectedLandmark.name,
      landmarkId: selectedLandmark.id,
      latitude: selectedLandmark.lat,
      longitude: selectedLandmark.lng,
      foundDate,
      foundTime,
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
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#DDEBE5] text-[#315E55] rounded-full text-xs font-bold mb-2">
            <Lock className="w-3.5 h-3.5" />
            <span>🔒 Edit Private Found Report</span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-[#263330]">
            Update Confidential Found Details
          </h2>
          <p className="text-xs text-[#69736F] mt-0.5">
            Your found details remain strictly confidential and are only used for matching.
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

          <div>
            <label className="block font-bold text-[#263330] mb-1">Private Description *</label>
            <textarea
              rows="3"
              required
              value={privateDescription}
              onChange={(e) => setPrivateDescription(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl font-medium text-[#263330] focus:outline-none focus:border-[#5F9688] resize-none"
            />
          </div>

          <div>
            <label className="block font-bold text-[#263330] mb-1">
              Secret Identifying Marks <span className="text-[#C9A76B] font-semibold">(Verification Key)</span>
            </label>
            <textarea
              rows="2"
              required
              value={secretIdentifyingMarks}
              onChange={(e) => setSecretIdentifyingMarks(e.target.value)}
              className="w-full px-3.5 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl font-medium text-[#263330] focus:outline-none focus:border-[#5F9688] resize-none"
            />
          </div>

          <div>
            <label className="block font-bold text-[#263330] mb-1">Campus Location *</label>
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
              <label className="block font-bold text-[#263330] mb-1">Date Found</label>
              <input
                type="date"
                required
                value={foundDate}
                onChange={(e) => setFoundDate(e.target.value)}
                className="w-full px-3 py-2 bg-[#F8F5EF] border border-[#E7E0D5] rounded-xl text-[#263330] focus:outline-none focus:border-[#5F9688]"
              />
            </div>

            <div>
              <label className="block font-bold text-[#263330] mb-1">Time Found</label>
              <input
                type="text"
                value={foundTime}
                onChange={(e) => setFoundTime(e.target.value)}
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

export default EditFoundReportModal;
