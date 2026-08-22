import React from 'react';
import { Link } from 'react-router-dom';
import { PackageCheck, MapPin, Mail, Phone, ShieldCheck, Lock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#F3EEE5] text-[#69736F] border-t border-[#E7E0D5] pt-16 pb-20 lg:pb-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1: Brand */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#5F9688] text-white flex items-center justify-center shadow-sm">
                <PackageCheck className="w-5 h-5" />
              </div>
              <span className="text-lg font-extrabold text-[#263330]">KSR-FindIt</span>
            </div>
            <p className="text-xs leading-relaxed text-[#69736F]">
              Privacy-First Campus Lost & Found Platform. Connecting students to recover lost belongings safely through intelligent multi-factor matching and human verification.
            </p>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330] mb-4">Navigation</h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><Link to="/home" className="hover:text-[#5F9688] transition">Home Dashboard</Link></li>
              <li><Link to="/browse" className="hover:text-[#5F9688] transition">Browse Lost Items</Link></li>
              <li><Link to="/report/lost" className="hover:text-[#E6B19A] transition">Report Lost Item 🔴</Link></li>
              <li><Link to="/report/found" className="hover:text-[#5F9688] transition">Report Found Item 🔒</Link></li>
              <li><Link to="/matches" className="hover:text-[#5F9688] transition">Intelligent Matches</Link></li>
              <li><Link to="/messages" className="hover:text-[#5F9688] transition">Verification Chat</Link></li>
              <li><Link to="/admin" className="hover:text-[#8C6219] transition">Campus Security Admin</Link></li>
            </ul>
          </div>

          {/* Col 3: Safe Handover Spots */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330] mb-4">Safe Handover Hubs</h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" /> Main Campus Security Gate (24/7)</li>
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" /> Admin Block Lost & Found Desk</li>
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" /> Central Library Circulation Desk</li>
              <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#5F9688] flex-shrink-0" /> lostandfound@ksr.edu</li>
            </ul>
          </div>

          {/* Col 4: Privacy Principle */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330] mb-4">Privacy Architecture</h3>
            <p className="text-xs text-[#69736F] mb-4 leading-relaxed">
              Found item photos and secret identifying marks are 100% confidential to prevent fake claims.
            </p>
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#DDEBE5] text-[#315E55] text-xs font-bold rounded-xl border border-[#AFC7BE]/40">
              <Lock className="w-3.5 h-3.5 text-[#5F9688]" />
              <span>Zero Leakage Protected</span>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-[#E7E0D5] flex flex-col sm:flex-row items-center justify-between text-xs text-[#69736F] gap-4">
          <p>© {new Date().getFullYear()} KSR-FindIt. All rights reserved. KSR Educational Complex, Tiruchengode.</p>
          <p className="flex items-center gap-1.5 text-[#263330] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#5F9688]" /> Verified Campus Lost & Found System
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
