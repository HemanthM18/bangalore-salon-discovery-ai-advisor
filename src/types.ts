export interface Salon {
  id: string;
  name: string;
  location: string;
  address: string;
  distance: string;
  rating: number;
  reviewsCount: number;
  priceRange: string;
  priceLevel: number;
  services: string[];
  tags: string[];
  badge: string;
  image: string;
  description: string;
}

export interface Message {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface Booking {
  id: string;
  salonId: string;
  salonName: string;
  service: string;
  professional: string;
  date: string;
  timeSlot: string;
  customerName: string;
  customerEmail: string;
}
