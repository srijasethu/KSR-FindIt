import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Building2,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const LoginPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/';

  const { login, switchUser, availableUsers } = useAuth();

  const [email, setEmail] = useState('vignesh.student@ksrce.ac.in');
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Forgot password modal state
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotMessage, setForgotMessage] = useState('');
  const [forgotLoading, setForgotLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(email, password);
      navigate(redirectPath);
    } catch (err) {
      setError(
        err?.message ||
          'Incorrect email or password. Please verify your college credentials.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemoLogin = async (userId) => {
    setError('');
    setLoading(true);
    try {
      await switchUser(userId);
      navigate(redirectPath);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPasswordSubmit = async (e) => {
    e.preventDefault();
    setForgotLoading(true);
    try {
      const res = await authApi.forgotPassword(forgotEmail);
      setForgotMessage(
        res?.message ||
          "If an account exists for this college email, password reset instructions have been dispatched."
      );
    } catch (err) {
      setForgotMessage("If an account exists for this college email, password reset instructions have been dispatched.");
    } finally {
      setForgotLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans selection:bg-[#DDEBE5] selection:text-[#315E55]">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 py-12">
        <div className="max-w-md w-full bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl p-8 sm:p-10 shadow-premium space-y-6">
          
          {/* Header & Emblem */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DDEBE5] text-[#315E55] text-[11px] font-extrabold tracking-wider uppercase mb-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>KSR Educational Institutions</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#263330]">
              Welcome back 👋
            </h1>
            <p className="text-xs sm:text-sm text-[#69736F] font-medium">
              Sign in to continue helping your campus community.
            </p>
          </div>

          {/* Error Alert Box */}
          {error && (
            <div className="p-3.5 bg-[#FDF2F2] border border-[#F5C6CB] rounded-2xl flex items-start gap-2.5 text-xs text-[#D9534F] animate-shake">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Main Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* College Email */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#263330]">
                  College Email <span className="text-[#D9534F]">*</span>
                </label>
                <span className="text-[10px] font-semibold text-[#5F9688]">
                  🔒 @ksrce.ac.in
                </span>
              </div>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="student@ksrce.ac.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs text-[#263330] font-medium focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 transition"
                />
                <Mail className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#263330]">
                  Password <span className="text-[#D9534F]">*</span>
                </label>
                <button
                  type="button"
                  onClick={() => setForgotModalOpen(true)}
                  className="text-[11px] font-bold text-[#315E55] hover:text-[#5F9688] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs text-[#263330] font-medium focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 transition"
                />
                <Lock className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3.5 text-[#69736F] hover:text-[#263330]"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#5F9688] hover:bg-[#315E55] disabled:bg-[#AFC7BE] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <span>Signing in...</span>
              ) : (
                <>
                  <span>LOGIN</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Quick Demo Login Personas */}
          <div className="pt-2">
            <div className="p-3.5 bg-[#F3EEE5]/80 rounded-2xl border border-[#E7E0D5] space-y-2">
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#69736F] block text-center">
                ⚡ 1-Click Evaluation Accounts
              </span>
              <div className="grid grid-cols-2 gap-2">
                {availableUsers.slice(0, 4).map((u) => (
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
          </div>

          {/* Registration Footer */}
          <div className="text-center text-xs text-[#69736F] pt-3 border-t border-[#E7E0D5]">
            Don't have an account?{' '}
            <Link
              to={`/register${redirectPath !== '/' ? `?redirect=${encodeURIComponent(redirectPath)}` : ''}`}
              className="text-[#315E55] font-bold hover:text-[#5F9688] hover:underline inline-flex items-center gap-1"
            >
              <span>Create your college account</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>

        </div>
      </div>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-premium space-y-4 animate-in fade-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-[#263330]">Reset Password</h3>
            <p className="text-xs text-[#69736F]">
              Enter your official college email address and we will dispatch password reset instructions.
            </p>

            {forgotMessage ? (
              <div className="p-3 bg-[#DDEBE5] text-[#315E55] rounded-2xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                <span>{forgotMessage}</span>
              </div>
            ) : (
              <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
                <input
                  type="email"
                  required
                  placeholder="student@ksr.edu"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] rounded-2xl text-xs text-[#263330] focus:outline-none focus:border-[#5F9688]"
                />
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setForgotModalOpen(false);
                      setForgotMessage('');
                    }}
                    className="px-4 py-2 text-xs font-bold text-[#69736F] hover:bg-[#F3EEE5] rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={forgotLoading}
                    className="px-5 py-2 bg-[#5F9688] text-white text-xs font-bold rounded-xl shadow-sm hover:bg-[#315E55]"
                  >
                    {forgotLoading ? 'Sending...' : 'Send Reset Link'}
                  </button>
                </div>
              </form>
            )}

            {forgotMessage && (
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => {
                    setForgotModalOpen(false);
                    setForgotMessage('');
                  }}
                  className="px-4 py-2 bg-[#5F9688] text-white text-xs font-bold rounded-xl"
                >
                  Close
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default LoginPage;
