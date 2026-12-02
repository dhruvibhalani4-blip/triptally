import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock } from 'lucide-react';
import { Trip } from '../types/trip';

interface SettlementsSectionProps {
  trip: Trip;
  onToggleSettlement: (from: string, to: string, amount: number) => void;
}

export function SettlementsSection({ trip, onToggleSettlement }: SettlementsSectionProps) {
  const getMember = (id: string) => trip.members.find((m) => m.id === id);

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="mb-5">
        <h3 className="text-lg font-bold text-[#0F172A]">Who Owes Whom</h3>
        <p className="text-xs text-[#64748B]">
          Automatic group settlement summary for {trip.title}
        </p>
      </div>

      {trip.settlements.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD5E1] py-8 text-center">
          <CheckCircle2 className="mx-auto h-8 w-8 text-[#2563EB] mb-2" />
          <p className="text-sm text-[#64748B]">All settled up! No pending balances.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {trip.settlements.map((s, idx) => {
            const payer = getMember(s.from);
            const receiver = getMember(s.to);
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={
                      payer?.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(payer?.name || 'U')}&background=2563EB&color=fff`
                    }
                    alt={payer?.name}
                    className="h-9 w-9 rounded-full object-cover border border-[#CBD5E1]"
                  />
                  <div className="flex items-center gap-2 text-sm">
                    <span className="font-semibold text-[#0F172A]">{payer?.name || 'Member'}</span>
                    <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                    <span className="font-semibold text-[#0F172A]">{receiver?.name || 'Member'}</span>
                  </div>
                  <img
                    src={
                      receiver?.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(receiver?.name || 'U')}&background=4F46E5&color=fff`
                    }
                    alt={receiver?.name}
                    className="h-9 w-9 rounded-full object-cover border border-[#CBD5E1]"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-base font-bold text-[#0F172A]">
                    ${s.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  <button
                    onClick={() => onToggleSettlement(s.from, s.to, s.amount)}
                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      s.settled
                        ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE]'
                        : 'bg-gradient-to-r from-[#2563EB] to-[#4F46E5] text-white shadow-md shadow-blue-500/20 hover:brightness-110'
                    }`}
                  >
                    {s.settled ? (
                      <>
                        <CheckCircle2 className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>Settled</span>
                      </>
                    ) : (
                      <>
                        <Clock className="h-3.5 w-3.5" />
                        <span>Mark Settled</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
