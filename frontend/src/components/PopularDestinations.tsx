import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { POPULAR_DESTINATIONS, DestinationItem } from '../data/destinations';

interface PopularDestinationsProps {
  onSelectDestination: (dest: DestinationItem) => void;
  searchQuery?: string;
}

export function PopularDestinations({ onSelectDestination, searchQuery = '' }: PopularDestinationsProps) {
  const filtered = POPULAR_DESTINATIONS.filter(
    (d) =>
      d.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      d.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <section>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A]">Popular Destinations</h3>
          <p className="text-xs text-[#64748B]">Click any destination to start planning a group trip</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {filtered.map((dest, idx) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.35 }}
            whileHover={{ y: -6 }}
            onClick={() => onSelectDestination(dest)}
            className="group relative h-52 cursor-pointer overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm hover:shadow-xl hover:shadow-blue-500/15 transition-shadow"
          >
            <img
              src={dest.image}
              alt={dest.name}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/30 to-transparent" />

            <div className="absolute bottom-0 left-0 right-0 p-3.5">
              <div className="flex items-center gap-1 text-[11px] text-[#93C5FD]">
                <MapPin className="h-3 w-3" />
                <span>{dest.country}</span>
              </div>
              <h4 className="mt-0.5 text-sm font-bold text-white/90 group-hover:text-white transition-colors">
                {dest.name}
              </h4>
              <p className="mt-1 line-clamp-2 text-[11px] text-[#E2E8F0] leading-snug">
                {dest.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
