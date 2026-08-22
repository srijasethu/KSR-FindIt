import React from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Mail,
  Building,
  ShieldCheck,
  Sparkles,
  Layers,
  CheckCircle2,
  Lock,
  ArrowRight,
  Award,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useItems } from '../context/ItemContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const ProfilePage = () => {
  const { currentUser, switchUser, availableUsers } = useAuth();
  const { lostReports, foundReports, conversations } = useItems();

  const userLost = lostReports.filter((l) => l.userId === currentUser?.id);
  const userFound = foundReports.filter((f) => f.finderId === currentUser?.id);
  const userResolved = [
    ...lostReports.filter((l) => l.userId === currentUser?.id && l.status === 'Resolved'),
    ...foundReports.filter((f) => f.finderId === currentUser?.id && f.status === 'Returned'),
  ];

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      {/* Header Banner */}
      <section className="bg-[#F3EEE5] text-[#263330] py-12 px-4 sm:px-6 lg:px-8 border-b border-[#E7E0D5]">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl object-cover border-4 border-[#FFFCF7] shadow-premium flex-shrink-0"
          />

          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#DDEBE5] text-[#315E55] rounded-full text-xs font-bold mb-1">
              <Award className="w-3.5 h-3.5 text-[#5F9688]" />
              <span>{currentUser?.trustScore}</span>
            </div>
            <h1 className="text-3xl font-extrabold">{currentUser?.name}</h1>
            <p className="text-xs sm:text-sm text-[#69736F]">
              {currentUser?.email} • {currentUser?.collegeId}
            </p>
            <p className="text-xs text-[#315E55] font-semibold">
              {currentUser?.department}
            </p>
          </div>
        </div>
      </section>

      {/* Profile Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full flex-grow space-y-8">
        
        {/* Trust & Contribution Card (Section 29) */}
        <div className="bg-[#FFFCF7] p-8 rounded-3xl border border-[#E7E0D5] shadow-premium flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#FFF8EC] text-[#8C6219] flex items-center justify-center font-bold">
              <Sparkles className="w-7 h-7 text-[#C9A76B]" />
            </div>
            <div>
              <span className="text-xs font-bold text-[#69736F] uppercase">
                Campus Good Samaritan Standing
              </span>
              <h3 className="text-xl font-bold text-[#263330]">
                Items Returned to Owners: {currentUser?.itemsReturned}
              </h3>
              <p className="text-xs text-[#69736F] mt-0.5">
                Verified community member with 100% verified campus handovers.
              </p>
            </div>
          </div>

          <Link
            to="/my-space"
            className="px-5 py-2.5 bg-[#5F9688] hover:bg-[#315E55] text-white text-xs font-bold rounded-full shadow-sm transition whitespace-nowrap"
          >
            Manage My Reports →
          </Link>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-[#FFFCF7] p-6 rounded-3xl border border-[#E7E0D5] shadow-premium text-center">
            <div className="text-3xl font-black text-[#263330]">{userLost.length}</div>
            <div className="text-xs font-bold text-[#E6B19A] mt-1">Public Lost Reports</div>
          </div>

          <div className="bg-[#FFFCF7] p-6 rounded-3xl border border-[#E7E0D5] shadow-premium text-center">
            <div className="text-3xl font-black text-[#263330]">{userFound.length}</div>
            <div className="text-xs font-bold text-[#5F9688] mt-1">Private Found Reports</div>
          </div>

          <div className="bg-[#FFFCF7] p-6 rounded-3xl border border-[#E7E0D5] shadow-premium text-center">
            <div className="text-3xl font-black text-[#263330]">{userResolved.length}</div>
            <div className="text-xs font-bold text-[#315E55] mt-1">Resolved Recoveries</div>
          </div>
        </div>

        {/* Switch Persona for Demo */}
        <div className="bg-[#F3EEE5] p-6 rounded-3xl border border-[#E7E0D5] space-y-4">
          <div>
            <h3 className="text-sm font-bold text-[#263330]">Switch User Persona (Demo Tool)</h3>
            <p className="text-xs text-[#69736F]">
              Seamlessly switch accounts to test different roles and permissions.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {availableUsers.map((u) => (
              <button
                key={u.id}
                onClick={() => switchUser(u.id)}
                className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition ${
                  currentUser?.id === u.id
                    ? 'border-[#5F9688] bg-[#FFFCF7] shadow-sm font-bold'
                    : 'border-[#E7E0D5] bg-[#FFFCF7]/70 hover:bg-[#FFFCF7]'
                }`}
              >
                <img src={u.avatar} alt={u.name} className="w-10 h-10 rounded-xl object-cover" />
                <div>
                  <div className="text-xs font-bold text-[#263330]">{u.name}</div>
                  <div className="text-[11px] text-[#69736F]">{u.roleTitle}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

      <Footer />
    </div>
  );
};

export default ProfilePage;
