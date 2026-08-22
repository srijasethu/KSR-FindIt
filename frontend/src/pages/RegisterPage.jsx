import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PackageCheck, Mail, Lock, User, ArrowRight, Building } from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dept, setDept] = useState('Computer Science & Engineering');
  const [password, setPassword] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    navigate('/my-space');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F0] text-[#2F3A38] flex flex-col font-sans">
      <Navbar />

      <div className="flex-grow flex items-center justify-center p-6 my-8">
        <div className="max-w-md w-full bg-[#FFFCF7] border border-[#E8E1D6] rounded-3xl p-8 shadow-soft space-y-6">
          
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#DDEDE6] border border-[#C5DFD6] flex items-center justify-center mx-auto text-[#3F7F70] shadow-sm">
              <PackageCheck className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#2F3A38]">Create Account</h2>
            <p className="text-xs text-[#6F7773]">Join the KSR Campus Community Lost & Found network</p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#2F3A38] mb-1">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Srija Sethu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20"
                />
                <User className="w-4 h-4 text-[#6F7773] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2F3A38] mb-1">Campus Email</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="student@ksr.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20"
                />
                <Mail className="w-4 h-4 text-[#6F7773] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2F3A38] mb-1">Department</label>
              <div className="relative">
                <select
                  value={dept}
                  onChange={(e) => setDept(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none"
                >
                  <option value="Computer Science & Engineering">Computer Science & Engineering</option>
                  <option value="Electronics & Communication">Electronics & Communication</option>
                  <option value="Electrical & Electronics">Electrical & Electronics</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Information Technology">Information Technology</option>
                </select>
                <Building className="w-4 h-4 text-[#6F7773] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#2F3A38] mb-1">Password</label>
              <div className="relative">
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF7F0] border border-[#E8E1D6] focus:border-[#5E9F8D] rounded-xl text-xs text-[#2F3A38] focus:outline-none focus:ring-2 focus:ring-[#5E9F8D]/20"
                />
                <Lock className="w-4 h-4 text-[#6F7773] absolute left-3.5 top-3.5" />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#5E9F8D] hover:bg-[#3F7F70] text-white font-bold text-xs rounded-full shadow-soft hover:scale-[1.01] transition flex items-center justify-center gap-2"
            >
              <span>Register Account</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center text-xs text-[#6F7773] pt-2 border-t border-[#E8E1D6]">
            Already have an account?{' '}
            <Link to="/login" className="text-[#3F7F70] font-bold hover:underline">
              Sign In
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </div>
  );
};

export default RegisterPage;
