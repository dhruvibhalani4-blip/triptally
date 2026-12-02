import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onPlanTrip: () => void;
}

export function HeroSection({ onPlanTrip }: HeroSectionProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-3xl border border-[#E2E8F0] min-h-[300px] lg:min-h-[320px] flex items-end p-6 sm:p-8 group shadow-lg shadow-blue-900/10"
    >
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85"
        alt="Explore The World With TripTally"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/85 via-[#1E3A8A]/45 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />

      <div className="relative z-10 max-w-lg">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-md mb-3">
          <Sparkles className="h-3.5 w-3.5 text-[#93C5FD]" />
          <span>Smart Group Trip Planner</span>
        </div>

        <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
          Explore The World
          <br />
          With TripTally
        </h2>

        <p className="mt-2.5 text-sm text-[#E2E8F0] max-w-md">
          Discover beautiful destinations. Plan unforgettable trips together.
        </p>

        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.98 }}
          onClick={onPlanTrip}
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/35 hover:brightness-110 transition-all"
        >
          <span>Plan Your Trip</span>
          <ArrowRight className="h-4 w-4" />
        </motion.button>
      </div>
    </motion.div>
  );
}
