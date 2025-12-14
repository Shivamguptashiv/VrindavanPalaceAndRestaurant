export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  amenities: string[];
  capacity: number;
  available: boolean;
}

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  description: string;
  hours: string;
  image: string;
  menuLink: string;
}

export interface MenuItem {
  name: string;
  price: number;
  description?: string;
}

export interface MenuCategory {
  id: string;
  title: string;
  items: MenuItem[];
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  category: string;
  image: string;
}

export interface Reservation {
  id: string;
  guestName: string;
  email: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  roomId: string;
  status: 'pending' | 'confirmed' | 'cancelled';
}

export interface SiteSettings {
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  welcomeMessage: string;
}