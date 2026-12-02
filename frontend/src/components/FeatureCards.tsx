import { motion } from 'framer-motion';
import { Briefcase, Receipt, CalendarDays } from 'lucide-react';
import { NavSection } from '../types/trip';

interface FeatureCardsProps {
  onNavigate: (section: NavSection) => void;
  tripCount: number;
  expenseCount: number;
  itineraryCount: number;
}

export function FeatureCards({
  onNavigate,
  tripCount,
  expenseCount,
  itineraryCount
}: FeatureCardsProps) {
  const cards: {
    id: NavSection;
    title: string;
    desc: string;
    stat: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      id: 'trips',
      title: 'My Trips',
      desc: 'Manage group adventures',
      stat: `${tripCount} active`,
      icon: Briefcase
    },
    {
      id: 'expenses',
      title: 'Expenses',
      desc: 'Track & split bills',
      stat: `${expenseCount} logged`,
      icon: Receipt
    },
    {
      id: 'itinerary',
      title: 'Itinerary',
      desc: 'Day-by-day plans',
      stat: `${itineraryCount} stops`,
      icon: CalendarDays
    }
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.button
            key={card.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.06, duration: 0.35 }}
            whileHover={{ y: -4 }}
            onClick={() => onNavigate(card.id)}
            className="glass-card group flex flex-col items-start rounded-2xl p-4 text-left transition-all hover:border-[#3B82F6] hover:shadow-md hover:shadow-blue-500/10"
          >
            <div className="flex w-full items-center justify-between">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                <Icon className="h-4 w-4" />
              </div>
              <span className="text-[11px] font-medium text-[#64748B]">{card.stat}</span>
            </div>
            <h3 className="mt-3 text-sm font-semibold text-[#0F172A]">{card.title}</h3>
            <p className="mt-0.5 text-xs text-[#64748B]">{card.desc}</p>
          </motion.button>
        );
      })}
    </div>
  );
}
