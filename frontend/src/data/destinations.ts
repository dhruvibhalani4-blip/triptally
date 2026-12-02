export interface DestinationItem {
  id: string;
  name: string;
  country: string;
  description: string;
  image: string;
  suggestedBudget: number;
}

export const POPULAR_DESTINATIONS: DestinationItem[] = [
  {
    id: 'switzerland',
    name: 'Switzerland',
    country: 'Europe',
    description: 'Snow-capped Alpine peaks, emerald lakes, and scenic train routes.',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?auto=format&fit=crop&w=900&q=80',
    suggestedBudget: 4800
  },
  {
    id: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    description: 'Lush rice terraces, cliffside temples, and tranquil ocean sunsets.',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80',
    suggestedBudget: 2400
  },
  {
    id: 'kashmir',
    name: 'Kashmir',
    country: 'India',
    description: 'Serene Dal Lake houseboats, pine valleys, and Himalayan vistas.',
    image: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?auto=format&fit=crop&w=900&q=80',
    suggestedBudget: 1800
  },
  {
    id: 'iceland',
    name: 'Iceland',
    country: 'Nordic',
    description: 'Dramatic waterfalls, black sand beaches, and northern lights.',
    image: 'https://images.unsplash.com/photo-1504829857797-ddff29c27927?auto=format&fit=crop&w=900&q=80',
    suggestedBudget: 5200
  },
  {
    id: 'maldives',
    name: 'Maldives',
    country: 'Indian Ocean',
    description: 'Crystal-clear lagoons, coral reefs, and overwater bungalows.',
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=900&q=80',
    suggestedBudget: 4500
  },
  {
    id: 'new-zealand',
    name: 'New Zealand',
    country: 'Oceania',
    description: 'Fjords, glacier-carved valleys, and unforgettable road trips.',
    image: 'https://images.unsplash.com/photo-1469521669194-babb45599def?auto=format&fit=crop&w=900&q=80',
    suggestedBudget: 5500
  }
];
