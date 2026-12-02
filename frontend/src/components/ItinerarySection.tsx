import { useState } from 'react';
import { CalendarDays, CheckCircle2, Circle, MapPin, Plus } from 'lucide-react';
import { Trip } from '../types/trip';

interface ItinerarySectionProps {
  trip: Trip;
  onAddStop: (payload: { day: number; time: string; title: string; location: string }) => void;
  onToggleStop: (itemId: string) => void;
  isAuthenticated?: boolean;
  onRequireAuth?: () => void;
}

export function ItinerarySection({
  trip,
  onAddStop,
  onToggleStop,
  isAuthenticated = true,
  onRequireAuth
}: ItinerarySectionProps) {
  const [day, setDay] = useState(1);
  const [time, setTime] = useState('10:00 AM');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAuthenticated && onRequireAuth) {
      onRequireAuth();
      return;
    }
    if (!title.trim()) return;
    onAddStop({ day, time, title: title.trim(), location: location.trim() });
    setTitle('');
    setLocation('');
  };

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-[#0F172A]">Travel Itinerary</h3>
        <p className="text-xs text-[#64748B]">Day-by-day schedule for {trip.title}</p>
      </div>

      <form onSubmit={handleSubmit} className="mb-5 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
        <input
          type="number"
          min={1}
          value={day}
          onChange={(e) => setDay(Number(e.target.value))}
          placeholder="Day"
          className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        <input
          type="text"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          placeholder="Time"
          className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Activity title..."
          className="sm:col-span-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Location..."
          className="sm:col-span-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] placeholder-[#94A3B8] focus:border-[#2563EB] focus:bg-white focus:outline-none"
        />
        <button
          type="submit"
          className="sm:col-span-2 inline-flex items-center justify-center gap-1 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-3 py-2 text-xs font-semibold text-white hover:brightness-110"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add</span>
        </button>
      </form>

      {trip.itinerary.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD5E1] py-8 text-center">
          <CalendarDays className="mx-auto h-8 w-8 text-[#94A3B8] mb-2" />
          <p className="text-sm text-[#64748B]">No itinerary stops yet. Add your first activity above.</p>
        </div>
      ) : (
        <div className="space-y-2.5">
          {trip.itinerary.map((item) => (
            <div
              key={item.id}
              onClick={() => onToggleStop(item.id)}
              className="flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 hover:border-[#2563EB] hover:bg-white transition-all"
            >
              <div className="flex items-center gap-3">
                {item.completed ? (
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2563EB]" />
                ) : (
                  <Circle className="h-5 w-5 shrink-0 text-[#94A3B8]" />
                )}
                <div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-md bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                      Day {item.day} • {item.time}
                    </span>
                    <h4
                      className={`text-sm font-medium ${
                        item.completed ? 'line-through text-[#94A3B8]' : 'text-[#0F172A]'
                      }`}
                    >
                      {item.title}
                    </h4>
                  </div>
                  {item.location && (
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-[#64748B]">
                      <MapPin className="h-3 w-3 text-[#2563EB]" />
                      {item.location}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
