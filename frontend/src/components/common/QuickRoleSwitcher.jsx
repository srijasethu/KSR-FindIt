import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { UserCheck, Sparkles, Shield, User } from 'lucide-react';

const QuickRoleSwitcher = () => {
  const { currentUser, switchUser, availableUsers, logout } = useAuth();

  return (
    <aside aria-label="Interactive Demo Role Switcher" className="bg-[#263330] text-[#FAF7F0] border-b border-[#384A46] text-xs py-2 px-4 sticky top-0 z-[60] shadow-sm">
      <div className="max-w-[1600px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#78AE9A] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#78AE9A]"></span>
          </span>
          <span className="font-bold text-[#DDEBE5] flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#E7B86A]" /> Interactive Demo Mode:
          </span>
          <span className="text-[#A4B3AF] hidden md:inline">
            Switch user perspective to test reporting, matching, verification chat & safe handover:
          </span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto py-0.5">
          {availableUsers.map((user) => {
            const isActive = currentUser?.id === user.id;
            const isSecAdmin = user.role === 'ADMIN';

            return (
              <button
                key={user.id}
                onClick={() => switchUser(user.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-semibold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
                  isActive
                    ? 'bg-[#5F9688] text-white shadow-sm ring-1 ring-white/30 font-bold scale-[1.02]'
                    : 'bg-[#31433E] text-[#DDEBE5] hover:bg-[#3E554F]'
                }`}
                title={`Switch to ${user.name} (${user.roleTitle})`}
              >
                {isSecAdmin ? (
                  <Shield className="w-3 h-3 text-[#E7B86A]" />
                ) : (
                  <User className="w-3 h-3 text-[#AFC7BE]" />
                )}
                <span>{user.name.split(' ')[0]}</span>
                <span className="text-[10px] opacity-70 hidden lg:inline">
                  ({user.roleTitle.split(' ')[0]})
                </span>
                {isActive && <UserCheck className="w-3 h-3 text-white ml-0.5" />}
              </button>
            );
          })}

          {currentUser && (
            <button
              onClick={() => logout()}
              className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#4A2828] text-[#FFA8A8] hover:bg-[#5C3030] transition ml-1"
              title="Sign out to test unauthenticated state"
            >
              Sign Out
            </button>
          )}
        </div>
      </div>
    </aside>
  );
};

export default QuickRoleSwitcher;
