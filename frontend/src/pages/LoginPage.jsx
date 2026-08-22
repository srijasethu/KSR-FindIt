import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PackageCheck, Mail, Lock, ArrowRight, UserCheck, Shield } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LoginPage = () => {
  const navigate = useNavigate();
  const { login, switchUser, availableUsers } = useAuth();
  const [email, setEmail] = useState('vignesh.student@ksr.edu');
  const [password, setPassword] = useState('password123');

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    navigate('/home');
  };

  const handleQuickDemoLogin = (userId) => {
    switchUser(userId);
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 my-8">
        <div className="max-w-md w-full bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl p-8 shadow-premium space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#DDEBE5] border border-[#AFC7BE]/40 flex items-center justify-center mx-auto text-[#315E55] shadow-sm">
              <PackageCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#263330]">Welcome back</h2>
            <p className="text-xs text-[#69736F]">Sign in to your KSR-FindIt campus account</p>
          </div>

          {/* Quick 1-Click Demo Logins */}
          <div className="p-4 bg-[#F3EEE5] rounded-2xl border border-[#E7E0D5] space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#69736F] block text-center">
              ⚡ 1-Click Demo Personas
            </span>
            <div className="grid grid-cols-2 gap-2">
              {availableUsers.map((u) => (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => handleQuickDemoLogin(u.id)}
                  className="p-2 bg-[#FFFCF7] hover:bg-[#DDEBE5] border border-[#E7E0D5] rounded-xl text-left text-xs transition flex items-center gap-2"
                >
                  <img src={u.avatar} alt={u.name} className="w-6 h-6 rounded-lg object-cover" />
                  <div className="truncate">
                    <div className="font-bold text-[#263330] leading-none truncate">{u.name.split(' ')[0]}</div>
                    <div className="text-[9px] text-[#69736F] leading-none mt-0.5 truncate">{u.roleTitle.split(' ')[0]}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">Campus Email / ID</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20"
                />
                <Mail className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-xl text-xs text-[#263330] focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20"
                />
                <Lock className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#5F9688] hover:bg-[#315E55] text-white font-bold text-xs rounded-full shadow-premium hover:scale-[1.01] transition flex items-center justify-center gap-2"
            >
              <span>Sign In to Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center text-xs text-[#69736F] pt-2 border-t border-[#E7E0D5]">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#315E55] font-bold hover:underline">
              Create KSR Account
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default LoginPage;
