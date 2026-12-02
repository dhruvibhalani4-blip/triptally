import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { Member } from '../types/trip';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  members: Member[];
  onAddExpense: (payload: {
    title: string;
    category: string;
    amount: number;
    paidBy: string;
    date: string;
    splitType: 'equal' | 'custom';
    splits: { memberId: string; amount: number }[];
  }) => void;
}

const CATEGORIES = ['Accommodation', 'Food & Dining', 'Transport', 'Activities', 'Shopping', 'General'];

export function AddExpenseModal({ isOpen, onClose, members, onAddExpense }: AddExpenseModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Food & Dining');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState(members[0]?.id || '');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [splitType, setSplitType] = useState<'equal' | 'custom'>('equal');
  const [customSplits, setCustomSplits] = useState<Record<string, string>>({});

  useEffect(() => {
    if (members.length > 0 && !paidBy) {
      setPaidBy(members[0].id);
    }
  }, [members, paidBy]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!title.trim() || !numAmount || numAmount <= 0) return;

    let splits: { memberId: string; amount: number }[] = [];
    if (splitType === 'equal') {
      const share = Math.round((numAmount / Math.max(members.length, 1)) * 100) / 100;
      splits = members.map((m) => ({ memberId: m.id, amount: share }));
    } else {
      splits = members.map((m) => ({
        memberId: m.id,
        amount: Number(customSplits[m.id] || 0)
      }));
    }

    onAddExpense({
      title: title.trim(),
      category,
      amount: numAmount,
      paidBy: paidBy || members[0]?.id,
      date,
      splitType,
      splits
    });

    setTitle('');
    setAmount('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.94, opacity: 0 }}
            className="w-full max-w-md rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-[#0F172A]">Add Group Expense</h3>
              <button
                onClick={onClose}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#EFF6FF] hover:text-[#2563EB]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-sm">
              <div>
                <label className="block text-xs text-[#64748B] mb-1">Expense Name</label>
                <input
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Lakeside Dinner"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#64748B] mb-1">Amount ($)</label>
                  <input
                    required
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="120.00"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#64748B] mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#64748B] mb-1">Paid By</label>
                  <select
                    value={paidBy}
                    onChange={(e) => setPaidBy(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  >
                    {members.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-[#64748B] mb-1">Date</label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-[#64748B] mb-1">Split Method</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSplitType('equal')}
                    className={`rounded-xl py-2 text-xs font-semibold border transition-colors ${
                      splitType === 'equal'
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
                    }`}
                  >
                    Equal Split
                  </button>
                  <button
                    type="button"
                    onClick={() => setSplitType('custom')}
                    className={`rounded-xl py-2 text-xs font-semibold border transition-colors ${
                      splitType === 'custom'
                        ? 'bg-[#2563EB] border-[#2563EB] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]'
                    }`}
                  >
                    Custom Amounts
                  </button>
                </div>
              </div>

              {splitType === 'custom' && (
                <div className="space-y-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
                  {members.map((m) => (
                    <div key={m.id} className="flex items-center justify-between gap-3">
                      <span className="text-xs text-[#0F172A]">{m.name}</span>
                      <input
                        type="number"
                        min="0"
                        step="0.01"
                        placeholder="0.00"
                        value={customSplits[m.id] || ''}
                        onChange={(e) =>
                          setCustomSplits((prev) => ({ ...prev, [m.id]: e.target.value }))
                        }
                        className="w-28 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-right text-xs text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  ))}
                </div>
              )}

              <button
                type="submit"
                className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all"
              >
                Save Expense
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
