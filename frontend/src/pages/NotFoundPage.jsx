import React from 'react';
import { Link } from 'react-router-dom';
import { PackageCheck, ArrowRight, Home } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 my-12">
        <div className="max-w-md w-full bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl p-8 shadow-premium text-center space-y-4">
          <div className="w-16 h-16 bg-[#DDEBE5] text-[#315E55] rounded-2xl flex items-center justify-center mx-auto text-2xl font-black">
            404
          </div>
          <h1 className="text-2xl font-extrabold text-[#263330]">Page Not Found</h1>
          <p className="text-xs text-[#69736F] leading-relaxed">
            The page you are looking for has been moved or does not exist. Let's get you back to the campus dashboard.
          </p>
          <div className="pt-2">
            <Link
              to="/home"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium transition"
            >
              <Home className="w-4 h-4" />
              <span>Back to Campus Home</span>
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
