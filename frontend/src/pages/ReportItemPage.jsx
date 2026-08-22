import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HelpCircle, PlusCircle, UploadCloud, Sparkles } from 'lucide-react';
import { useItems } from '../context/ItemContext';
import { campusLocations, itemCategories } from '../data/mockData';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import SuccessModal from '../components/common/SuccessModal';

const ReportItemPage = () => {
  const [searchParams] = useSearchParams();
  const { addItemReport } = useItems();

  const [reportType, setReportType] = useState(searchParams.get('type') === 'FOUND' ? 'FOUND' : 'LOST');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [description, setDescription] = useState('');
  const [color, setColor] = useState('');
  const [location, setLocation] = useState('Central Library');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('10:00 AM');
  const [contactPref, setContactPref] = useState('In-app message');
  const [selectedImage, setSelectedImage] = useState('');
  
  const [createdItem, setCreatedItem] = useState(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  useEffect(() => {
    const typeFromUrl = searchParams.get('type');
    if (typeFromUrl === 'FOUND' || typeFromUrl === 'LOST') {
      setReportType(typeFromUrl);
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem = addItemReport({
      title,
      type: reportType,
      category,
      description,
      color: color || 'Standard',
      location,
      date,
      time,
      contactPref,
      image: selectedImage || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=600&q=80',
    });

    setCreatedItem(newItem);
    setIsSuccessModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2F3A38] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EDE2] text-[#2F3A38] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E8E1D6]">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-[#5E9F8D]">
            KSR Campus Community
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold mt-1">Let’s help bring it back.</h1>
          <p className="text-[#6F7773] text-sm mt-3 max-w-lg mx-auto">
            Share a few details and let the KSR community help connect the dots.
          </p>
        </div>
      </section>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full flex-grow">
        
        {/* Step 1: Select Type */}
        <div className="mb-10">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#6F7773] mb-4 text-center">
            1. What would you like to report?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Card: I Lost Something */}
            <div
              onClick={() => setReportType('LOST')}
              className={`cursor-pointer p-6 rounded-3xl border-2 transition-all duration-300 flex items-start gap-4 ${
                reportType === 'LOST'
                  ? 'bg-[#FDF5F2] border-[#E9A28C] shadow-soft'
                  : 'bg-[#FFFCF7] border-[#E8E1D6] hover:bg-[#FAF7F0]'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl flex-shrink-0 ${
                reportType === 'LOST' ? 'bg-[#E9A28C] text-white' : 'bg-[#F9E4DD] text-[#E9A28C]'
              }`}>
                🔴
              </div>
              <div>
                <h3 className="text-base font-bold text-[#2F3A38]">I Lost Something</h3>
                <p className="text-xs text-[#6F7773] mt-1">
                  "I can't find one of my belongings on campus."
                </p>
              </div>
            </div>

            {/* Card: I Found Something */}
            <div
              onClick={() => setReportType('FOUND')}
              className={`cursor-pointer p-6 rounded-3xl border-2 transition-all duration-300 flex items-start gap-4 ${
                reportType === 'FOUND'
                  ? 'bg-[#EEF7F2] border-[#78AE9A] shadow-soft'
                  : 'bg-[#FFFCF7] border-[#E8E1D6] hover:bg-[#FAF7F0]'
              }`}
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xl flex-shrink-0 ${
                reportType === 'FOUND' ? 'bg-[#78AE9A] text-white' : 'bg-[#DDEDE6] text-[#3F7F70]'
              }`}>
                🟢
              </div>
              <div>
                <h3 className="text-base font-bold text-[#2F3A38]">I Found Something</h3>
                <p className="text-xs text-[#6F7773] mt-1">
                  "I found an item that may belong to someone."
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Step 2: Multi-Section Form */}
        <form onSubmit={handleSubmit} className="bg-[#FFFCF7] rounded-3xl p-8 sm:p-10 shadow-soft border border-[#E8E1D6] space-y-8">
          
          {/* Section: Item Details */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-[#2F3A38] uppercase tracking-wider border-b border-[#E8E1D6] pb-2">
              Item Details
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Item Name / Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Casio Scientific Calculator"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-medium text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-semibold text-[#2F3A38] focus:outline-none"
                >
                  {itemCategories.filter(c => c !== 'All Categories').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Color / Distinguishing feature
                </label>
                <input
                  type="text"
                  placeholder="e.g. Black / Metallic with sticker"
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-medium text-[#2F3A38] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Contact Preference
                </label>
                <select
                  value={contactPref}
                  onChange={(e) => setContactPref(e.target.value)}
                  className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-semibold text-[#2F3A38] focus:outline-none"
                >
                  <option value="In-app message">In-app message (Recommended)</option>
                  <option value="Email">Email Notification</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                Detailed Description *
              </label>
              <textarea
                rows="3"
                required
                placeholder="Describe where it was left, specific contents, scratch marks..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-medium text-[#2F3A38] focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Section: Where & When */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-[#2F3A38] uppercase tracking-wider border-b border-[#E8E1D6] pb-2">
              Where & When
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Campus Location *
                </label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-semibold text-[#2F3A38] focus:outline-none"
                >
                  {campusLocations.filter(l => l !== 'All Locations').map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Date *
                </label>
                <input
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-medium text-[#2F3A38] focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#2F3A38] mb-1">
                  Approximate Time
                </label>
                <input
                  type="text"
                  placeholder="e.g. 10:30 AM"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full px-3.5 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs font-medium text-[#2F3A38] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section: Photo Upload */}
          <div className="space-y-4">
            <h3 className="text-xs font-extrabold text-[#2F3A38] uppercase tracking-wider border-b border-[#E8E1D6] pb-2">
              Add a Photo
            </h3>

            <div className="border-2 border-dashed border-[#C5DFD6] rounded-2xl p-6 text-center bg-[#EEF7F2]/50 hover:bg-[#EEF7F2] transition cursor-pointer relative">
              <UploadCloud className="w-10 h-10 text-[#5E9F8D] mx-auto mb-2" />
              <p className="text-xs font-bold text-[#2F3A38]">
                Drop your photo here or click to upload
              </p>
              <p className="text-[11px] text-[#6F7773] mt-1">
                PNG, JPG or WEBP up to 5MB
              </p>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-4 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft hover:scale-[1.01] transition duration-200 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#E7B86A]" />
              <span>Publish Report</span>
            </button>
          </div>

        </form>
      </div>

      <Footer />

      <SuccessModal
        isOpen={isSuccessModalOpen}
        createdItem={createdItem}
        onClose={() => setIsSuccessModalOpen(false)}
      />
    </div>
  );
};

export default ReportItemPage;
