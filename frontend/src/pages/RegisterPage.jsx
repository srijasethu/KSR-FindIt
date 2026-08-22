import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Building2,
  Mail,
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  AlertCircle,
  Eye,
  EyeOff,
  IdCard,
  Building,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirectPath = searchParams.get('redirect') || '/';

  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [collegeId, setCollegeId] = useState('');
  const [dept, setDept] = useState('Computer Science & Engineering');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [isDuplicate, setIsDuplicate] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setIsDuplicate(false);

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);

    try {
      await register({
        name,
        email,
        collegeId: collegeId || undefined,
        department: dept,
        password,
        confirmPassword,
      });

      navigate(redirectPath);
    } catch (err) {
      const errMsg = err?.message || 'Registration failed. Please check your details.';
      setError(errMsg);
      if (err?.data?.error?.code === 'EMAIL_EXISTS' || errMsg.includes('already exists')) {
        setIsDuplicate(true);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF] text-[#263330] flex flex-col font-sans selection:bg-[#DDEBE5] selection:text-[#315E55]">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 py-12">
        <div className="max-w-md w-full bg-[#FFFCF7] border border-[#E7E0D5] rounded-3xl p-8 sm:p-10 shadow-premium space-y-6">
          
          {/* Header & Badges */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#DDEBE5] text-[#315E55] text-[11px] font-extrabold tracking-wider uppercase mb-1">
              <Building2 className="w-3.5 h-3.5" />
              <span>College Identity Required</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[#263330]">
              Create your account
            </h1>
            <p className="text-xs sm:text-sm text-[#69736F] font-medium">
              Use your official college email to join the campus Lost & Found community.
            </p>
          </div>

          {/* College Only Protection Notice (Section 11) */}
          <div className="p-3 bg-[#F3EEE5] border border-[#E7E0D5] rounded-2xl flex items-center gap-2.5 text-xs text-[#315E55] font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#5F9688] flex-shrink-0" />
            <span>🔒 KSR-FindIt is restricted to verified college accounts (@ksrce.ac.in).</span>
          </div>

          {/* Error Alert Box */}
          {error && (
            <div className="p-3.5 bg-[#FDF2F2] border border-[#F5C6CB] rounded-2xl space-y-2 text-xs text-[#D9534F] animate-shake">
              <div className="flex items-start gap-2.5">
                <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
              {isDuplicate && (
                <div className="pt-1 pl-6">
                  <Link
                    to={`/login${redirectPath !== '/' ? `?redirect=${encodeURIComponent(redirectPath)}` : ''}`}
                    className="inline-flex items-center gap-1 text-[#315E55] font-extrabold hover:underline"
                  >
                    <span>Sign in with this account instead →</span>
                  </Link>
                </div>
              )}
            </div>
          )}

          {/* Main Registration Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Full Name <span className="text-[#D9534F]">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Srija Sethu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs text-[#263330] font-medium focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 transition"
                />
                <User className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* College Email */}
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-[#263330]">
                  College Email <span className="text-[#D9534F]">*</span>
                </label>
                <span className="text-[10px] font-semibold text-[#5F9688]">
                  @ksrce.ac.in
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

            {/* College Roll / Student ID & Department (Section 14 & 49) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">
                  Student ID <span className="text-[10px] text-[#69736F] font-normal">(Optional)</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="22CSE088"
                    value={collegeId}
                    onChange={(e) => setCollegeId(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs text-[#263330] font-medium focus:outline-none transition"
                  />
                  <IdCard className="w-4 h-4 text-[#69736F] absolute left-3 top-3.5" />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#263330] mb-1">Department</label>
                <div className="relative">
                  <select
                    value={dept}
                    onChange={(e) => setDept(e.target.value)}
                    className="w-full pl-9 pr-3 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs text-[#263330] font-medium focus:outline-none transition"
                  >
                    <option value="Computer Science & Engineering">CSE & IT</option>
                    <option value="Information Technology">Information Tech</option>
                    <option value="Electronics & Communication">ECE & EEE</option>
                    <option value="Mechanical Engineering">Mechanical Eng</option>
                    <option value="Civil Engineering">Civil Engineering</option>
                    <option value="MBA / Management">MBA / Management</option>
                    <option value="General Engineering">General Science</option>
                  </select>
                  <Building className="w-4 h-4 text-[#69736F] absolute left-3 top-3.5" />
                </div>
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Password <span className="text-[#D9534F]">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="At least 6 characters"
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

            {/* Confirm Password */}
            <div>
              <label className="block text-xs font-bold text-[#263330] mb-1">
                Confirm Password <span className="text-[#D9534F]">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Repeat your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#F8F5EF] border border-[#E7E0D5] focus:border-[#5F9688] rounded-2xl text-xs text-[#263330] font-medium focus:outline-none focus:ring-2 focus:ring-[#5F9688]/20 transition"
                />
                <Lock className="w-4 h-4 text-[#69736F] absolute left-3.5 top-3.5" />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-[#5F9688] hover:bg-[#315E55] disabled:bg-[#AFC7BE] text-white font-bold text-xs sm:text-sm rounded-2xl shadow-premium hover:shadow-premium-lg hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 group"
            >
              {loading ? (
                <span>Creating Account...</span>
              ) : (
                <>
                  <span>CREATE ACCOUNT</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          {/* Login Footer */}
          <div className="text-center text-xs text-[#69736F] pt-3 border-t border-[#E7E0D5]">
            Already have a college account?{' '}
            <Link
              to={`/login${redirectPath !== '/' ? `?redirect=${encodeURIComponent(redirectPath)}` : ''}`}
              className="text-[#315E55] font-bold hover:text-[#5F9688] hover:underline"
            >
              Sign In →
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RegisterPage;
