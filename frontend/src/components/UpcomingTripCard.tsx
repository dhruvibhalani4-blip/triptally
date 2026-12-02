import { motion } from 'framer-motion';
import { Calendar, Users, Wallet, MapPin } from 'lucide-react';
import { Trip } from '../types/trip';
import { AnimatedNumber } from './AnimatedNumber';

interface UpcomingTripCardProps {
  trip: Trip | null;
  onSelectTrips: () => void;
}

export function UpcomingTripCard({ trip, onSelectTrips }: UpcomingTripCardProps) {
  if (!trip) {
    return (
      <div className="glass-card flex h-full min-h-[300px] flex-col items-center justify-center rounded-3xl p-6 text-center">
        <p className="text-sm text-[#64748B]">No upcoming trips yet.</p>
        <button
          onClick={onSelectTrips}
          className="mt-3 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white"
        >
          Create First Trip
        </button>
      </div>
    );
  }

  const budgetProgress = trip.budget > 0 ? Math.min((trip.totalSpent / trip.budget) * 100, 100) : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.1 }}
      className="glass-card flex h-full flex-col justify-between overflow-hidden rounded-3xl p-4"
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
            Upcoming Trip
          </span>
          <span className="rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2.5 py-0.5 text-[11px] font-semibold text-[#2563EB]">
            {trip.status}
          </span>
        </div>

        <div className="relative h-36 w-full overflow-hidden rounded-2xl">
          <img src={trip.image} alt={trip.destination} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="text-base font-bold text-white leading-tight">{trip.title}</h3>
            <div className="flex items-center gap-1 text-xs text-[#E2E8F0] mt-0.5">
              <MapPin className="h-3 w-3 text-[#93C5FD]" />
              <span>
                {trip.destination}
                {trip.country ? `, ${trip.country}` : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 space-y-2.5 text-xs">
          <div className="flex items-center justify-between text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#2563EB]" />
              Dates
            </span>
            <span className="font-medium text-[#0F172A]">
              {trip.startDate} → {trip.endDate}
            </span>
          </div>

          <div className="flex items-center justify-between text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5 text-[#2563EB]" />
              Travelers
            </span>
            <span className="font-medium text-[#0F172A]">{trip.members.length} members</span>
          </div>

          <div className="flex items-center justify-between text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <Wallet className="h-3.5 w-3.5 text-[#2563EB]" />
              Budget
            </span>
            <span className="font-semibold text-[#0F172A]">
              <AnimatedNumber value={trip.totalSpent} prefix="$" /> / ${trip.budget.toLocaleString()}
            </span>
          </div>
        </div>
      </div>

      {/* Animated Budget Progress */}
      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-[#EFF6FF]">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${budgetProgress}%` }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#4F46E5]"
          />
        </div>
      </div>
    </motion.div>
  );
}
