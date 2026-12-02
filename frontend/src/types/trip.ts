export interface Member {
  id: string;
  name: string;
  avatar: string;
}

export interface Split {
  memberId: string;
  amount: number;
}

export interface Expense {
  id: string;
  title: string;
  category: string;
  amount: number;
  paidBy: string;
  date: string;
  splitType: 'equal' | 'custom';
  splits: Split[];
}

export interface ItineraryItem {
  id: string;
  day: number;
  time: string;
  title: string;
  location: string;
  completed: boolean;
}

export interface Settlement {
  id: string;
  from: string;
  to: string;
  amount: number;
  settled: boolean;
}

export interface Trip {
  _id: string;
  title: string;
  destination: string;
  country: string;
  startDate: string;
  endDate: string;
  budget: number;
  status: 'Upcoming' | 'Ongoing' | 'Completed';
  image: string;
  members: Member[];
  expenses: Expense[];
  itinerary: ItineraryItem[];
  settlements: Settlement[];
  totalSpent: number;
}

export type NavSection =
  | 'dashboard'
  | 'trips'
  | 'itinerary'
  | 'expenses'
  | 'destinations'
  | 'memories';

export interface TravelMemory {
  id: string;
  title: string;
  location: string;
  date: string;
  image: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}
