import { motion } from 'framer-motion';
import { Plus, Trash2, Receipt, Tag } from 'lucide-react';
import { Trip } from '../types/trip';

interface ExpensesSectionProps {
  trip: Trip;
  onOpenAddExpense: () => void;
  onDeleteExpense: (expenseId: string) => void;
}

export function ExpensesSection({ trip, onOpenAddExpense, onDeleteExpense }: ExpensesSectionProps) {
  const getMemberName = (id: string) => trip.members.find((m) => m.id === id)?.name || 'Unknown';

  return (
    <section className="glass-card rounded-3xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A]">Group Expenses</h3>
          <p className="text-xs text-[#64748B]">
            Track shared costs for <span className="text-[#0F172A] font-medium">{trip.title}</span>
          </p>
        </div>
        <button
          onClick={onOpenAddExpense}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/25 hover:brightness-110 transition-all"
        >
          <Plus className="h-4 w-4" />
          <span>Add Expense</span>
        </button>
      </div>

      {trip.expenses.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD5E1] py-10 text-center">
          <Receipt className="mx-auto h-8 w-8 text-[#94A3B8] mb-2" />
          <p className="text-sm text-[#64748B]">No expenses logged yet.</p>
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {trip.expenses.map((exp, idx) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04 }}
              className="group flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 hover:border-[#3B82F6] hover:bg-white transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[10px] font-medium text-[#2563EB] border border-[#BFDBFE]">
                    <Tag className="h-2.5 w-2.5" />
                    {exp.category}
                  </span>
                  <h4 className="mt-2 text-sm font-semibold text-[#0F172A]">{exp.title}</h4>
                </div>
                <button
                  onClick={() => onDeleteExpense(exp.id)}
                  className="rounded-lg p-1.5 text-[#94A3B8] opacity-70 hover:bg-red-50 hover:text-red-500 hover:opacity-100 transition-colors"
                  aria-label="Delete expense"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-4 flex items-end justify-between border-t border-[#E2E8F0] pt-3">
                <div className="text-xs text-[#64748B]">
                  <p>
                    Paid by <span className="text-[#0F172A] font-medium">{getMemberName(exp.paidBy)}</span>
                  </p>
                  <p className="text-[11px] mt-0.5">{exp.date}</p>
                </div>
                <div className="text-right">
                  <span className="text-base font-bold text-[#0F172A]">
                    ${Number(exp.amount).toLocaleString()}
                  </span>
                  <p className="text-[10px] uppercase tracking-wider text-[#64748B]">{exp.splitType} split</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}
