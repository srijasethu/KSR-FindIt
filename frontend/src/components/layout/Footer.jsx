import React from 'react';
import { Link } from 'react-router-dom';
import { PackageCheck, MapPin, Mail, Phone, ShieldCheck } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#EFE9DE] text-[#69736F] border-t border-[#E5DED3] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Col 1 */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#5F9688] text-white flex items-center justify-center shadow-sm">
                <PackageCheck className="w-5 h-5" />
              </div>
              <span className="text-lg font-bold text-[#263330]">KSR-FindIt</span>
            </div>
            <p className="text-xs leading-relaxed text-[#69736F]">
              Official Campus Lost & Found Portal for KSR Educational Institutions. Connecting students to recover lost belongings safely and quickly.
            </p>
          </div>

          {/* Col 2 */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330] mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/" className="hover:text-[#5F9688] transition">Home</Link></li>
              <li><Link to="/browse" className="hover:text-[#5F9688] transition">Browse Listings</Link></li>
              <li><Link to="/report" className="hover:text-[#5F9688] transition">Report Lost/Found Item</Link></li>
              <li><Link to="/matches" className="hover:text-[#5F9688] transition">Possible Matches</Link></li>
              <li><Link to="/my-space" className="hover:text-[#5F9688] transition">My Space Dashboard</Link></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330] mb-4">Campus Support</h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5 text-[#5F9688]" /> KSR Educational Complex, Tiruchengode</li>
              <li className="flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-[#5F9688]" /> support@ksrfindit.edu</li>
              <li className="flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-[#5F9688]" /> +91 4288 274741</li>
            </ul>
          </div>

          {/* Col 4 */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#263330] mb-4">KSR Community</h3>
            <p className="text-xs text-[#69736F] mb-4 leading-relaxed">
              Over 840+ items returned to rightful owners this academic year. Help keep our campus connected!
            </p>
            <Link
              to="/report"
              className="inline-block px-4 py-2 bg-[#DCEBE5] hover:bg-[#5F9688] hover:text-white text-[#315E55] text-xs font-bold rounded-xl transition border border-[#AFC7BE]/40"
            >
              Report Item Now
            </Link>
          </div>
        </div>

        <div className="pt-8 border-t border-[#E5DED3] flex flex-col sm:flex-row items-center justify-between text-xs text-[#69736F] gap-4">
          <p>© {new Date().getFullYear()} KSR-FindIt. All rights reserved. KSR Educational Institutions.</p>
          <p className="flex items-center gap-1.5 text-[#263330] font-medium">
            <ShieldCheck className="w-4 h-4 text-[#5F9688]" /> Verified Campus Portal
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
