import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Briefcase,
  CalendarDays,
  Receipt,
  Compass,
  Camera,
  Plane,
  X
} from 'lucide-react';
import { NavSection } from '../types/trip';

interface SidebarProps {
  activeSection: NavSection;
  onSelect: (section: NavSection) => void;
  isOpen: boolean;
  onCloseMobile: () => void;
  onPlanTrip: () => void;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'trips', label: 'My Trips', icon: Briefcase },
  { id: 'itinerary', label: 'Itinerary', icon: CalendarDays },
  { id: 'expenses', label: 'Expenses', icon: Receipt },
  { id: 'destinations', label: 'Destinations', icon: Compass },
  { id: 'memories', label: 'Travel Memories', icon: Camera }
];

export function Sidebar({ activeSection, onSelect, isOpen, onCloseMobile, onPlanTrip }: SidebarProps) {
  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-[#E2E8F0] px-4 py-5 select-none">
      <div>
        {/* Brand Logo */}
        <div className="flex items-center justify-between px-2 mb-7">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#4F46E5] shadow-md shadow-blue-500/25">
              <Plane className="h-5 w-5 text-white -rotate-12" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-[#0F172A]">TripTally</span>
              <p className="text-[10px] uppercase tracking-widest text-[#64748B]">Group Planner</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="lg:hidden rounded-lg p-1.5 text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onSelect(item.id);
                  onCloseMobile();
                }}
                className={`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white shadow-md shadow-blue-500/25'
                    : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#2563EB]'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-white' : 'text-[#64748B] group-hover:text-[#2563EB]'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Promotional Card */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF] relative group">
        <div className="relative h-28 w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80"
            alt="Plan your next escape"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#EFF6FF] via-[#EFF6FF]/50 to-transparent" />
        </div>
        <div className="p-3.5 pt-0 -mt-3 relative z-10">
          <h4 className="text-sm font-semibold text-[#0F172A]">Plan your next escape</h4>
          <p className="mt-0.5 text-xs text-[#475569]">Make every journey unforgettable.</p>
          <button
            onClick={onPlanTrip}
            className="mt-3 w-full rounded-lg bg-[#2563EB] py-1.5 text-xs font-medium text-white hover:bg-[#1D4ED8] transition-colors shadow-sm"
          >
            + New Trip
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onCloseMobile}
              className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
