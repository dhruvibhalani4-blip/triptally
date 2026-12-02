const mongoose = require('mongoose');

const MemberSchema = new mongoose.Schema({
  id: { type: String, required: true },
  name: { type: String, required: true },
  avatar: { type: String, default: '' }
});

const SplitSchema = new mongoose.Schema({
  memberId: { type: String, required: true },
  amount: { type: Number, required: true }
});

const ExpenseSchema = new mongoose.Schema({
  id: { type: String, required: true },
  title: { type: String, required: true },
  category: { type: String, default: 'General' },
  amount: { type: Number, required: true },
  paidBy: { type: String, required: true },
  date: { type: String, required: true },
  splitType: { type: String, enum: ['equal', 'custom'], default: 'equal' },
  splits: [SplitSchema]
});

const ItineraryItemSchema = new mongoose.Schema({
  id: { type: String, required: true },
  day: { type: Number, required: true },
  time: { type: String, default: '09:00 AM' },
  title: { type: String, required: true },
  location: { type: String, default: '' },
  completed: { type: Boolean, default: false }
});

const SettlementRecordSchema = new mongoose.Schema({
  id: { type: String, required: true },
  from: { type: String, required: true },
  to: { type: String, required: true },
  amount: { type: Number, required: true },
  settled: { type: Boolean, default: false }
});

const TripSchema = new mongoose.Schema(
  {
    userId: { type: String, default: 'default', index: true },
    title: { type: String, required: true },
    destination: { type: String, required: true },
    country: { type: String, default: '' },
    startDate: { type: String, required: true },
    endDate: { type: String, required: true },
    budget: { type: Number, default: 2500 },
    status: { type: String, enum: ['Upcoming', 'Ongoing', 'Completed'], default: 'Upcoming' },
    image: {
      type: String,
      default: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80'
    },
    members: [MemberSchema],
    expenses: [ExpenseSchema],
    itinerary: [ItineraryItemSchema],
    settledRecords: [SettlementRecordSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Trip', TripSchema);
