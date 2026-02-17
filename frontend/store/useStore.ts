import { create } from "zustand";

export interface User {
  id: string;
  email: string;
  language: string;
  region: string;
  points: number;
  premium: boolean;
}

export interface RouteOption {
  mode: string;
  distance: number;
  co2Kg: number;
  durationMinutes: number;
  costEur: number;
  description: string;
}

export interface RouteResult {
  origin: string;
  destination: string;
  distanceKm: number;
  options: RouteOption[];
  bestOption: RouteOption;
}

interface AppStore {
  token: string | null;
  user: User | null;
  routeResult: RouteResult | null;
  setToken: (token: string | null) => void;
  setUser: (user: User | null) => void;
  setRouteResult: (result: RouteResult | null) => void;
  logout: () => void;
}

export const useStore = create<AppStore>((set) => ({
  token: null,
  user: null,
  routeResult: null,
  setToken: (token) => set({ token }),
  setUser: (user) => set({ user }),
  setRouteResult: (routeResult) => set({ routeResult }),
  logout: () => set({ token: null, user: null }),
}));
