const express = require('express');
const router = express.Router();
const Trip = require('../models/Trip');
const { calculateSettlements } = require('../utils/settlements');

// In-memory fallback store if MongoDB is not connected
let memoryTrips = [
  {
    _id: 'trip-swiss-2026',
    userId: 'default',
    title: 'Alpine Escape',
    destination: 'Switzerland',
    country: 'Europe',
    startDate: '2026-06-14',
    endDate: '2026-06-22',
    budget: 4800,
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    members: [
      { id: 'm1', name: 'Aarav', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80' },
      { id: 'm2', name: 'Maya', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
      { id: 'm3', name: 'Liam', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
      { id: 'm4', name: 'Sofia', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80' }
    ],
    expenses: [
      {
        id: 'e1',
        title: 'Mountain Chalet Stay',
        category: 'Accommodation',
        amount: 1440,
        paidBy: 'm1',
        date: '2026-06-14',
        splitType: 'equal',
        splits: [
          { memberId: 'm1', amount: 360 },
          { memberId: 'm2', amount: 360 },
          { memberId: 'm3', amount: 360 },
          { memberId: 'm4', amount: 360 }
        ]
      },
      {
        id: 'e2',
        title: 'Swiss Travel Pass',
        category: 'Transport',
        amount: 640,
        paidBy: 'm2',
        date: '2026-06-15',
        splitType: 'equal',
        splits: [
          { memberId: 'm1', amount: 160 },
          { memberId: 'm2', amount: 160 },
          { memberId: 'm3', amount: 160 },
          { memberId: 'm4', amount: 160 }
        ]
      },
      {
        id: 'e3',
        title: 'Lakeside Fondue Dinner',
        category: 'Food & Dining',
        amount: 220,
        paidBy: 'm3',
        date: '2026-06-16',
        splitType: 'equal',
        splits: [
          { memberId: 'm1', amount: 55 },
          { memberId: 'm2', amount: 55 },
          { memberId: 'm3', amount: 55 },
          { memberId: 'm4', amount: 55 }
        ]
      }
    ],
    itinerary: [
      { id: 'i1', day: 1, time: '10:00 AM', title: 'Arrive in Zurich & Train to Interlaken', location: 'Interlaken Ost', completed: true },
      { id: 'i2', day: 2, time: '08:30 AM', title: 'Jungfraujoch Top of Europe Excursion', location: 'Jungfraujoch', completed: false },
      { id: 'i3', day: 3, time: '02:00 PM', title: 'Lake Brienz Kayaking & Sunset', location: 'Lake Brienz', completed: false }
    ],
    settledRecords: []
  }
];

const isDbReady = () => Trip.db && Trip.db.readyState === 1;

function enrichTrip(trip) {
  const obj = trip.toObject ? trip.toObject() : { ...trip };
  obj.settlements = calculateSettlements(obj.members, obj.expenses, obj.settledRecords);
  obj.totalSpent = (obj.expenses || []).reduce((sum, e) => sum + Number(e.amount || 0), 0);
  return obj;
}

// GET all trips (filtered by userId if logged in, otherwise default showcase)
router.get('/', async (req, res) => {
  try {
    const userId = req.query.userId || 'default';
    if (isDbReady()) {
      const query = userId === 'default'
        ? { $or: [{ userId: 'default' }, { userId: { $exists: false } }] }
        : { userId };
      let trips = await Trip.find(query).sort({ createdAt: -1 });
      if (trips.length === 0 && userId === 'default') {
        const seeded = await Trip.create(memoryTrips[0]);
        trips = [seeded];
      }
      return res.json(trips.map(enrichTrip));
    }
    const filtered = memoryTrips.filter((t) => (t.userId || 'default') === userId);
    return res.json(filtered.map(enrichTrip));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create trip
router.post('/', async (req, res) => {
  try {
    const payload = req.body;
    if (isDbReady()) {
      const created = await Trip.create(payload);
      return res.status(201).json(enrichTrip(created));
    }
    const newTrip = {
      _id: `trip-${Date.now()}`,
      expenses: [],
      itinerary: [],
      settledRecords: [],
      ...payload
    };
    memoryTrips.unshift(newTrip);
    return res.status(201).json(enrichTrip(newTrip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE trip
router.delete('/:id', async (req, res) => {
  try {
    if (isDbReady()) {
      await Trip.findByIdAndDelete(req.params.id);
      return res.json({ success: true });
    }
    memoryTrips = memoryTrips.filter((t) => t._id !== req.params.id);
    return res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST add member
router.post('/:id/members', async (req, res) => {
  try {
    const member = {
      id: `m-${Date.now()}`,
      name: req.body.name,
      avatar: req.body.avatar || ''
    };
    if (isDbReady()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ error: 'Trip not found' });
      trip.members.push(member);
      await trip.save();
      return res.json(enrichTrip(trip));
    }
    const trip = memoryTrips.find((t) => t._id === req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    trip.members.push(member);
    return res.json(enrichTrip(trip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST add expense
router.post('/:id/expenses', async (req, res) => {
  try {
    const { title, category, amount, paidBy, date, splitType, splits } = req.body;
    const expense = {
      id: `exp-${Date.now()}`,
      title,
      category: category || 'General',
      amount: Number(amount),
      paidBy,
      date: date || new Date().toISOString().slice(0, 10),
      splitType: splitType || 'equal',
      splits: splits || []
    };

    if (isDbReady()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ error: 'Trip not found' });
      trip.expenses.unshift(expense);
      await trip.save();
      return res.json(enrichTrip(trip));
    }
    const trip = memoryTrips.find((t) => t._id === req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    trip.expenses.unshift(expense);
    return res.json(enrichTrip(trip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE expense
router.delete('/:id/expenses/:expenseId', async (req, res) => {
  try {
    if (isDbReady()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ error: 'Trip not found' });
      trip.expenses = trip.expenses.filter((e) => e.id !== req.params.expenseId);
      await trip.save();
      return res.json(enrichTrip(trip));
    }
    const trip = memoryTrips.find((t) => t._id === req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    trip.expenses = trip.expenses.filter((e) => e.id !== req.params.expenseId);
    return res.json(enrichTrip(trip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST toggle settlement
router.post('/:id/settlements/toggle', async (req, res) => {
  try {
    const { from, to, amount } = req.body;
    const updateSettled = (trip) => {
      const idx = trip.settledRecords.findIndex((r) => r.from === from && r.to === to);
      if (idx >= 0) {
        trip.settledRecords[idx].settled = !trip.settledRecords[idx].settled;
      } else {
        trip.settledRecords.push({ id: `${from}-${to}`, from, to, amount, settled: true });
      }
    };

    if (isDbReady()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ error: 'Trip not found' });
      updateSettled(trip);
      await trip.save();
      return res.json(enrichTrip(trip));
    }
    const trip = memoryTrips.find((t) => t._id === req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    updateSettled(trip);
    return res.json(enrichTrip(trip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// POST add itinerary item
router.post('/:id/itinerary', async (req, res) => {
  try {
    const item = {
      id: `it-${Date.now()}`,
      day: Number(req.body.day) || 1,
      time: req.body.time || '10:00 AM',
      title: req.body.title,
      location: req.body.location || '',
      completed: false
    };
    if (isDbReady()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ error: 'Trip not found' });
      trip.itinerary.push(item);
      await trip.save();
      return res.json(enrichTrip(trip));
    }
    const trip = memoryTrips.find((t) => t._id === req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    trip.itinerary.push(item);
    return res.json(enrichTrip(trip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// PATCH toggle itinerary item
router.patch('/:id/itinerary/:itemId', async (req, res) => {
  try {
    if (isDbReady()) {
      const trip = await Trip.findById(req.params.id);
      if (!trip) return res.status(404).json({ error: 'Trip not found' });
      const item = trip.itinerary.find((i) => i.id === req.params.itemId);
      if (item) item.completed = !item.completed;
      await trip.save();
      return res.json(enrichTrip(trip));
    }
    const trip = memoryTrips.find((t) => t._id === req.params.id);
    if (!trip) return res.status(404).json({ error: 'Trip not found' });
    const item = trip.itinerary.find((i) => i.id === req.params.itemId);
    if (item) item.completed = !item.completed;
    return res.json(enrichTrip(trip));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
