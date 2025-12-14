import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Room, Restaurant, BlogPost, Reservation, SiteSettings, MenuCategory } from '../types';
import { INITIAL_ROOMS, INITIAL_RESTAURANTS, INITIAL_POSTS, INITIAL_SETTINGS, FULL_MENU } from '../constants';

interface DataContextType {
  rooms: Room[];
  restaurants: Restaurant[];
  menu: MenuCategory[];
  posts: BlogPost[];
  settings: SiteSettings;
  reservations: Reservation[];
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  updateSettings: (settings: SiteSettings) => void;
  addReservation: (reservation: Reservation) => void;
  updateReservationStatus: (id: string, status: 'confirmed' | 'cancelled') => void;
  addRoom: (room: Room) => void;
  deleteRoom: (id: string) => void;
  addPost: (post: BlogPost) => void;
  deletePost: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children?: ReactNode }) => {
  const [rooms, setRooms] = useState<Room[]>(INITIAL_ROOMS);
  const [restaurants, setRestaurants] = useState<Restaurant[]>(INITIAL_RESTAURANTS);
  const [menu] = useState<MenuCategory[]>(FULL_MENU);
  const [posts, setPosts] = useState<BlogPost[]>(INITIAL_POSTS);
  const [settings, setSettings] = useState<SiteSettings>(INITIAL_SETTINGS);
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = () => setIsAuthenticated(true);
  const logout = () => setIsAuthenticated(false);

  const updateSettings = (newSettings: SiteSettings) => setSettings(newSettings);

  const addReservation = (reservation: Reservation) => {
    setReservations((prev) => [...prev, reservation]);
  };

  const updateReservationStatus = (id: string, status: 'confirmed' | 'cancelled') => {
    setReservations((prev) => prev.map(r => r.id === id ? { ...r, status } : r));
  };

  const addRoom = (room: Room) => setRooms(prev => [...prev, room]);
  const deleteRoom = (id: string) => setRooms(prev => prev.filter(r => r.id !== id));

  const addPost = (post: BlogPost) => setPosts(prev => [...prev, post]);
  const deletePost = (id: string) => setPosts(prev => prev.filter(p => p.id !== id));

  return (
    <DataContext.Provider value={{
      rooms, restaurants, menu, posts, settings, reservations, isAuthenticated,
      login, logout, updateSettings, addReservation, updateReservationStatus,
      addRoom, deleteRoom, addPost, deletePost
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};