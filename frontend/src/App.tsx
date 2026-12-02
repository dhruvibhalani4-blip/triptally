import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, UserPlus, Users, Camera, MapPin, Calendar } from 'lucide-react';
import { NavSection, Trip, TravelMemory, AuthUser } from './types/trip';
import { DestinationItem } from './data/destinations';
import * as api from './api/client';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { FeatureCards } from './components/FeatureCards';
import { HeroSection } from './components/HeroSection';
import { UpcomingTripCard } from './components/UpcomingTripCard';
import { PopularDestinations } from './components/PopularDestinations';
import { ExpensesSection } from './components/ExpensesSection';
import { ItinerarySection } from './components/ItinerarySection';
import { TripsModal } from './components/TripsModal';
import { AddExpenseModal } from './components/AddExpenseModal';
import { AuthModal } from './components/AuthModal';

export default function App() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [selectedTripId, setSelectedTripId] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [tripModalOpen, setTripModalOpen] = useState(false);
  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [prefillDest, setPrefillDest] = useState<DestinationItem | null>(null);
  const [newMemberName, setNewMemberName] = useState('');
  const [authUser, setAuthUser] = useState<AuthUser | null>(() => {
    const saved = localStorage.getItem('triptally_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [memories, setMemories] = useState<TravelMemory[]>([
    {
      id: 'mem-1',
      title: 'Sunrise Over Lauterbrunnen',
      location: 'Switzerland',
      date: '2026-06-15',
      image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'mem-2',
      title: 'Emerald Rice Terraces',
      location: 'Ubud, Bali',
      date: '2026-05-04',
      image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'mem-3',
      title: 'Golden Hour at Dal Lake',
      location: 'Kashmir, India',
      date: '2026-04-19',
      image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'mem-4',
      title: 'Skógafoss Waterfall',
      location: 'Iceland',
      date: '2026-03-11',
      image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=1000&q=85'
    }
  ]);
  const [memTitle, setMemTitle] = useState('');
  const [memLocation, setMemLocation] = useState('');
  const [memImage, setMemImage] = useState('');

  useEffect(() => {
    api
      .fetchTrips(authUser?.id)
      .then((data) => {
        setTrips(data);
        setSelectedTripId(data.length > 0 ? data[0]._id : null);
      })
      .catch((err) => console.error('Failed to load trips:', err));
  }, [authUser?.id]);

  const activeTrip = trips.find((t) => t._id === selectedTripId) || trips[0] || null;

  const updateTripInState = (updated: Trip) => {
    setTrips((prev) => prev.map((t) => (t._id === updated._id ? updated : t)));
  };

  const requireAuth = (onAuthenticated: () => void) => {
    if (!authUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    onAuthenticated();
  };

  const handleCreateTrip = async (payload: Parameters<typeof api.createTrip>[0]) => {
    const created = await api.createTrip({
      ...payload,
      userId: authUser?.id || 'default'
    } as Parameters<typeof api.createTrip>[0]);
    setTrips((prev) => [created, ...prev]);
    setSelectedTripId(created._id);
    setPrefillDest(null);
  };

  const handleDeleteTrip = async (id: string) => {
    if (!authUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    await api.deleteTrip(id);
    const remaining = trips.filter((t) => t._id !== id);
    setTrips(remaining);
    if (selectedTripId === id) {
      setSelectedTripId(remaining[0]?._id || null);
    }
  };

  const handleAddMember = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    if (!activeTrip || !newMemberName.trim()) return;
    const updated = await api.addMember(activeTrip._id, newMemberName.trim());
    updateTripInState(updated);
    setNewMemberName('');
  };

  const handleAddExpense = async (payload: Parameters<typeof api.addExpense>[1]) => {
    if (!authUser || !activeTrip) return;
    const updated = await api.addExpense(activeTrip._id, payload);
    updateTripInState(updated);
  };

  const handleDeleteExpense = async (expenseId: string) => {
    if (!authUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    if (!activeTrip) return;
    const updated = await api.deleteExpense(activeTrip._id, expenseId);
    updateTripInState(updated);
  };

  const handleAddStop = async (payload: Parameters<typeof api.addItineraryItem>[1]) => {
    if (!authUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    if (!activeTrip) return;
    const updated = await api.addItineraryItem(activeTrip._id, payload);
    updateTripInState(updated);
  };

  const handleToggleStop = async (itemId: string) => {
    if (!authUser) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }
    if (!activeTrip) return;
    const updated = await api.toggleItineraryItem(activeTrip._id, itemId);
    updateTripInState(updated);
  };

  const handleSelectDestination = (dest: DestinationItem) => {
    requireAuth(() => {
      setPrefillDest(dest);
      setTripModalOpen(true);
    });
  };

  const DEFAULT_SHOWCASE_TRIP: Trip = {
    _id: 'default-showcase',
    title: 'Sample Alpine Escape',
    destination: 'Switzerland',
    country: 'Europe',
    startDate: '2026-06-14',
    endDate: '2026-06-22',
    budget: 4800,
    status: 'Upcoming',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=1200&q=80',
    members: [
      { id: 'm1', name: 'Aarav', avatar: '' },
      { id: 'm2', name: 'Maya', avatar: '' },
      { id: 'm3', name: 'Liam', avatar: '' }
    ],
    expenses: [
      {
        id: 'def-e1',
        title: 'Mountain Chalet Stay',
        category: 'Accommodation',
        amount: 1200,
        paidBy: 'm1',
        date: '2026-06-14',
        splitType: 'equal',
        splits: []
      },
      {
        id: 'def-e2',
        title: 'Swiss Travel Pass',
        category: 'Transport',
        amount: 540,
        paidBy: 'm2',
        date: '2026-06-15',
        splitType: 'equal',
        splits: []
      },
      {
        id: 'def-e3',
        title: 'Lakeside Fondue Dinner',
        category: 'Food & Dining',
        amount: 180,
        paidBy: 'm3',
        date: '2026-06-16',
        splitType: 'equal',
        splits: []
      }
    ],
    itinerary: [
      { id: 'def-i1', day: 1, time: '10:00 AM', title: 'Arrive in Zurich & Train to Interlaken', location: 'Interlaken Ost', completed: true },
      { id: 'def-i2', day: 2, time: '08:30 AM', title: 'Jungfraujoch Top of Europe Excursion', location: 'Jungfraujoch', completed: false },
      { id: 'def-i3', day: 3, time: '02:00 PM', title: 'Lake Brienz Kayaking & Sunset', location: 'Lake Brienz', completed: false }
    ],
    settlements: [],
    totalSpent: 1920
  };

  const displayTrip = authUser ? activeTrip : activeTrip || DEFAULT_SHOWCASE_TRIP;

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar
        activeSection={activeSection}
        onSelect={setActiveSection}
        isOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        onPlanTrip={() => {
          requireAuth(() => {
            setPrefillDest(null);
            setTripModalOpen(true);
          });
        }}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <Topbar
          onToggleSidebar={() => setSidebarOpen((o) => !o)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          user={authUser}
          onOpenAuth={(mode) => {
            setAuthMode(mode);
            setAuthModalOpen(true);
          }}
          onLogout={() => {
            localStorage.removeItem('triptally_user');
            setAuthUser(null);
          }}
        />

        <main className="flex-1 px-4 py-6 lg:px-8 space-y-6 max-w-[1440px] w-full mx-auto">
          <AnimatePresence mode="wait">
            {activeSection === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                {/* Greeting */}
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                      Hello, Traveler! ✈️
                    </h1>
                    <p className="mt-1 text-sm text-[#64748B]">
                      Let&apos;s plan your next adventure.
                    </p>
                  </div>

                  {trips.length > 1 && (
                    <select
                      value={activeTrip?._id || ''}
                      onChange={(e) => setSelectedTripId(e.target.value)}
                      className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-medium text-[#0F172A] focus:border-[#2563EB] focus:outline-none"
                    >
                      {trips.map((t) => (
                        <option key={t._id} value={t._id}>
                          {t.title} ({t.destination})
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* 3 Compact Feature Cards */}
                <FeatureCards
                  onNavigate={setActiveSection}
                  tripCount={trips.length}
                  expenseCount={displayTrip?.expenses.length || 0}
                  itineraryCount={displayTrip?.itinerary.length || 0}
                />

                {/* Hero + Upcoming Trip */}
                <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="lg:col-span-8">
                    <HeroSection
                      onPlanTrip={() => {
                        requireAuth(() => {
                          setPrefillDest(null);
                          setTripModalOpen(true);
                        });
                      }}
                    />
                  </div>
                  <div className="lg:col-span-4">
                    <UpcomingTripCard
                      trip={displayTrip}
                      onSelectTrips={() => {
                        requireAuth(() => {
                          setPrefillDest(null);
                          setTripModalOpen(true);
                        });
                      }}
                    />
                  </div>
                </div>

                {/* Popular Destinations */}
                <PopularDestinations
                  onSelectDestination={handleSelectDestination}
                  searchQuery={searchQuery}
                />

                {/* Active Trip Expenses */}
                {displayTrip && (
                  <ExpensesSection
                    trip={displayTrip}
                    onOpenAddExpense={() => {
                      requireAuth(() => {
                        if (!activeTrip) {
                          setTripModalOpen(true);
                        } else {
                          setExpenseModalOpen(true);
                        }
                      });
                    }}
                    onDeleteExpense={handleDeleteExpense}
                  />
                )}
              </motion.div>
            )}

            {activeSection === 'trips' && (
              <motion.div
                key="trips"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-[#0F172A]">My Trips</h2>
                    <p className="text-xs text-[#64748B]">Create, select, and manage group members</p>
                  </div>
                  <button
                    onClick={() => {
                      requireAuth(() => {
                        setPrefillDest(null);
                        setTripModalOpen(true);
                      });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-2 text-xs font-semibold text-white"
                  >
                    <Plus className="h-4 w-4" />
                    <span>New Trip</span>
                  </button>
                </div>

                {!authUser && (
                  <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-xs text-[#1E40AF]">
                    Viewing default sample trip. <strong>Login or Register</strong> to create and manage your own trips.
                  </div>
                )}

                {authUser && trips.length === 0 && (
                  <div className="glass-card rounded-3xl p-8 text-center">
                    <p className="text-sm text-[#64748B]">
                      You don&apos;t have any trips yet. Click <strong>New Trip</strong> above to plan your first adventure!
                    </p>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {trips.map((trip) => (
                    <div
                      key={trip._id}
                      onClick={() => setSelectedTripId(trip._id)}
                      className={`glass-card cursor-pointer overflow-hidden rounded-2xl transition-all ${
                        activeTrip?._id === trip._id
                          ? 'ring-2 ring-[#2563EB]'
                          : 'hover:border-[#2563EB]/60'
                      }`}
                    >
                      <div className="relative h-36">
                        <img src={trip.image} alt={trip.destination} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 to-transparent" />
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteTrip(trip._id);
                          }}
                          className="absolute right-3 top-3 rounded-lg bg-white/80 p-1.5 text-[#475569] hover:text-red-500"
                          aria-label="Delete trip"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <div className="absolute bottom-3 left-3">
                          <h3 className="text-base font-bold text-white">{trip.title}</h3>
                          <p className="text-xs text-[#E2E8F0]">{trip.destination}</p>
                        </div>
                      </div>
                      <div className="p-4 flex items-center justify-between text-xs text-[#64748B]">
                        <span>{trip.members.length} travelers</span>
                        <span className="font-semibold text-[#0F172A]">
                          ${trip.totalSpent.toLocaleString()} / ${trip.budget.toLocaleString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {activeTrip && (
                  <div className="glass-card rounded-3xl p-5">
                    <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2 mb-3">
                      <Users className="h-4 w-4 text-[#2563EB]" />
                      <span>Members in {activeTrip.title}</span>
                    </h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {activeTrip.members.map((m) => (
                        <span
                          key={m.id}
                          className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-medium text-[#2563EB]"
                        >
                          {m.name}
                        </span>
                      ))}
                    </div>
                    <form onSubmit={handleAddMember} className="flex gap-2 max-w-sm">
                      <input
                        value={newMemberName}
                        onChange={(e) => setNewMemberName(e.target.value)}
                        placeholder="Add traveler name..."
                        className="flex-1 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="inline-flex items-center gap-1 rounded-xl bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                    </form>
                  </div>
                )}
              </motion.div>
            )}

            {activeSection === 'itinerary' && (
              <motion.div key="itinerary" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {displayTrip ? (
                  <ItinerarySection
                    trip={displayTrip}
                    onAddStop={handleAddStop}
                    onToggleStop={handleToggleStop}
                    isAuthenticated={Boolean(authUser)}
                    onRequireAuth={() => {
                      setAuthMode('login');
                      setAuthModalOpen(true);
                    }}
                  />
                ) : (
                  <div className="glass-card rounded-3xl p-8 text-center">
                    <p className="text-sm text-[#64748B]">No trips yet. Create your first trip to plan your itinerary!</p>
                    <button
                      onClick={() => setTripModalOpen(true)}
                      className="mt-3 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white"
                    >
                      + New Trip
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeSection === 'expenses' && (
              <motion.div key="expenses" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {displayTrip ? (
                  <ExpensesSection
                    trip={displayTrip}
                    onOpenAddExpense={() => {
                      requireAuth(() => {
                        if (!activeTrip) {
                          setTripModalOpen(true);
                        } else {
                          setExpenseModalOpen(true);
                        }
                      });
                    }}
                    onDeleteExpense={handleDeleteExpense}
                  />
                ) : (
                  <div className="glass-card rounded-3xl p-8 text-center">
                    <p className="text-sm text-[#64748B]">No trips yet. Create your first trip to track expenses!</p>
                    <button
                      onClick={() => setTripModalOpen(true)}
                      className="mt-3 rounded-xl bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white"
                    >
                      + New Trip
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeSection === 'destinations' && (
              <motion.div key="destinations" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <PopularDestinations
                  onSelectDestination={handleSelectDestination}
                  searchQuery={searchQuery}
                />
              </motion.div>
            )}

            {activeSection === 'memories' && (
              <motion.div
                key="memories"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="space-y-6"
              >
                <div className="glass-card rounded-3xl p-6">
                  <div className="flex items-center gap-2.5 mb-1">
                    <Camera className="h-5 w-5 text-[#2563EB]" />
                    <h2 className="text-xl font-bold text-[#0F172A]">Travel Memories</h2>
                  </div>
                  <p className="text-xs text-[#64748B] mb-5">
                    Capture and share your favorite moments from every group adventure
                  </p>

                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!memTitle.trim() || !memLocation.trim()) return;
                      const newMem: TravelMemory = {
                        id: `mem-${Date.now()}`,
                        title: memTitle.trim(),
                        location: memLocation.trim(),
                        date: new Date().toISOString().slice(0, 10),
                        image:
                          memImage.trim() ||
                          'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=85'
                      };
                      setMemories((prev) => [newMem, ...prev]);
                      setMemTitle('');
                      setMemLocation('');
                      setMemImage('');
                    }}
                    className="grid grid-cols-1 gap-3 sm:grid-cols-12 mb-6"
                  >
                    <input
                      required
                      value={memTitle}
                      onChange={(e) => setMemTitle(e.target.value)}
                      placeholder="Memory title (e.g. Sunset Cruise)"
                      className="sm:col-span-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    <input
                      required
                      value={memLocation}
                      onChange={(e) => setMemLocation(e.target.value)}
                      placeholder="Location (e.g. Maldives)"
                      className="sm:col-span-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    <input
                      value={memImage}
                      onChange={(e) => setMemImage(e.target.value)}
                      placeholder="Photo URL (optional)"
                      className="sm:col-span-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2 text-xs text-[#0F172A] focus:border-[#2563EB] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="sm:col-span-2 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#4F46E5] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-500/20 hover:brightness-110"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Memory</span>
                    </button>
                  </form>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {memories.map((mem, idx) => (
                      <motion.div
                        key={mem.id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ y: -5 }}
                        className="group relative overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-sm hover:shadow-xl hover:shadow-blue-500/15 transition-all"
                      >
                        <div className="relative h-56 overflow-hidden">
                          <img
                            src={mem.image}
                            alt={mem.title}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent" />
                          <div className="absolute bottom-3 left-3 right-3">
                            <h4 className="text-sm font-bold text-white leading-snug">{mem.title}</h4>
                            <div className="mt-1 flex items-center justify-between text-[11px] text-[#E2E8F0]">
                              <span className="flex items-center gap-1">
                                <MapPin className="h-3 w-3 text-[#93C5FD]" />
                                {mem.location}
                              </span>
                              <span className="flex items-center gap-1 text-[#CBD5E1]">
                                <Calendar className="h-3 w-3" />
                                {mem.date}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>

      <TripsModal
        isOpen={tripModalOpen}
        onClose={() => setTripModalOpen(false)}
        onCreateTrip={handleCreateTrip}
        prefill={prefillDest}
      />

      {activeTrip && (
        <AddExpenseModal
          isOpen={expenseModalOpen}
          onClose={() => setExpenseModalOpen(false)}
          members={activeTrip.members}
          onAddExpense={handleAddExpense}
        />
      )}

      <AuthModal
        isOpen={authModalOpen}
        initialMode={authMode}
        onClose={() => setAuthModalOpen(false)}
        onSuccess={(user) => {
          localStorage.setItem('triptally_user', JSON.stringify(user));
          setAuthUser(user);
        }}
      />
    </div>
  );
}
