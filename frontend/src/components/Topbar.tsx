import { useState } from 'react';
import { Menu, Search, ChevronDown, User, LogIn, UserPlus, LogOut } from 'lucide-react';
import { AuthUser } from '../types/trip';

interface TopbarProps {
  onToggleSidebar: () => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  user: AuthUser | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onLogout: () => void;
}

export function Topbar({
  onToggleSidebar,
  searchQuery,
  onSearchChange,
  user,
  onOpenAuth,
  onLogout
}: TopbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-white/85 px-4 py-3 backdrop-blur-md lg:px-8">
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          onClick={onToggleSidebar}
          className="rounded-xl border border-[#E2E8F0] bg-white p-2 text-[#475569] hover:text-[#2563EB] hover:border-[#BFDBFE] lg:hidden"
          aria-label="Toggle sidebar"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#94A3B8]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search destinations, trips, or expenses..."
            className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-10 pr-4 text-sm text-[#0F172A] placeholder-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 relative">
        <button
          onClick={() => setProfileOpen((p) => !p)}
          className="flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white py-1.5 pl-1.5 pr-3 hover:border-[#2563EB]/50 transition-colors"
        >
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"
            alt="Traveler"
            className="h-7 w-7 rounded-lg object-cover"
          />
          <span className="hidden sm:inline text-xs font-medium text-[#0F172A]">
            {user ? user.name : 'Traveler'}
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
        </button>

        {profileOpen && (
          <div className="absolute right-0 top-12 w-52 rounded-xl border border-[#E2E8F0] bg-white p-1.5 shadow-xl">
            {user ? (
              <>
                <div className="flex items-center gap-2 px-3 py-2 text-xs text-[#64748B] border-b border-[#E2E8F0]">
                  <User className="h-3.5 w-3.5 text-[#2563EB]" />
                  <div className="truncate">
                    <p className="font-semibold text-[#0F172A] truncate">{user.name}</p>
                    <p className="text-[11px] truncate">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLogout();
                    setProfileOpen(false);
                  }}
                  className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <div className="flex items-center gap-2 px-3 py-2 text-xs text-[#64748B] border-b border-[#E2E8F0]">
                  <User className="h-3.5 w-3.5 text-[#2563EB]" />
                  <span>Traveler Account</span>
                </div>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenAuth('login');
                  }}
                  className="mt-1 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  <span>Login</span>
                </button>
                <button
                  onClick={() => {
                    setProfileOpen(false);
                    onOpenAuth('register');
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-xs font-medium text-[#0F172A] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
                >
                  <UserPlus className="h-3.5 w-3.5" />
                  <span>Register</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
