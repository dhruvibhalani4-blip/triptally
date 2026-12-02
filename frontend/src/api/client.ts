import { Trip, AuthUser } from '../types/trip';

const API_BASE = '/api/trips';

export async function fetchTrips(userId?: string): Promise<Trip[]> {
  const url = userId ? `${API_BASE}?userId=${encodeURIComponent(userId)}` : API_BASE;
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch trips');
  return res.json();
}

export async function createTrip(payload: Partial<Trip>): Promise<Trip> {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to create trip');
  return res.json();
}

export async function deleteTrip(tripId: string): Promise<void> {
  const res = await fetch(`${API_BASE}/${tripId}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete trip');
}

export async function addMember(tripId: string, name: string): Promise<Trip> {
  const res = await fetch(`${API_BASE}/${tripId}/members`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  if (!res.ok) throw new Error('Failed to add member');
  return res.json();
}

export async function addExpense(
  tripId: string,
  payload: {
    title: string;
    category: string;
    amount: number;
    paidBy: string;
    date: string;
    splitType: 'equal' | 'custom';
    splits: { memberId: string; amount: number }[];
  }
): Promise<Trip> {
  const res = await fetch(`${API_BASE}/${tripId}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to add expense');
  return res.json();
}

export async function deleteExpense(tripId: string, expenseId: string): Promise<Trip> {
  const res = await fetch(`${API_BASE}/${tripId}/expenses/${expenseId}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error('Failed to delete expense');
  return res.json();
}

export async function toggleSettlement(
  tripId: string,
  payload: { from: string; to: string; amount: number }
): Promise<Trip> {
  const res = await fetch(`${API_BASE}/${tripId}/settlements/toggle`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to update settlement');
  return res.json();
}

export async function addItineraryItem(
  tripId: string,
  payload: { day: number; time: string; title: string; location: string }
): Promise<Trip> {
  const res = await fetch(`${API_BASE}/${tripId}/itinerary`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Failed to add itinerary item');
  return res.json();
}

export async function toggleItineraryItem(tripId: string, itemId: string): Promise<Trip> {
  const res = await fetch(`${API_BASE}/${tripId}/itinerary/${itemId}`, {
    method: 'PATCH'
  });
  if (!res.ok) throw new Error('Failed to toggle itinerary item');
  return res.json();
}

export async function registerUser(payload: {
  name: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  const res = await fetch('/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Registration failed');
  return data;
}

export async function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthUser> {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Login failed');
  return data;
}
