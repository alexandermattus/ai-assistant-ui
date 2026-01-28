import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Role } from '../permissions/types';

/**
 * User interface for authentication
 */
export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
}

/**
 * Authentication store interface
 */
interface AuthStore {
  user: User | null;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  logout: () => void;
}

/**
 * Zustand store for authentication state
 * Persists user data to localStorage
 */
export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      
      setUser: (user) => {
        set({ user, isAuthenticated: !!user });
      },
      
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    { name: 'auth-storage' }
  )
);
