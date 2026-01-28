import { create } from 'zustand';
import { persist } from 'zustand/middleware';

/**
 * Available theme options
 */
export type Theme = 'mono' | 'dark' | 'light' | 'color';

/**
 * Available locale options
 */
export type Locale = 'fa' | 'en';

/**
 * UI store interface for managing application UI state
 */
interface UIStore {
  /** Current theme */
  theme: Theme;
  /** Current locale */
  locale: Locale;
  /** Whether sidebar is open */
  sidebarOpen: boolean;
  /** Accent color for theming */
  accentColor: string;
  /** Set the current theme */
  setTheme: (theme: Theme) => void;
  /** Set the current locale */
  setLocale: (locale: Locale) => void;
  /** Toggle sidebar open/closed */
  toggleSidebar: () => void;
  /** Set the accent color */
  setAccentColor: (color: string) => void;
}

/**
 * Zustand store for UI state management
 * Persists theme, locale, sidebar state, and accent color to localStorage
 */
export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'mono',
      locale: 'fa',
      sidebarOpen: true,
      accentColor: '#2563EB',
      
      setTheme: (theme) => {
        set({ theme });
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('data-theme', theme);
        }
      },
      
      setLocale: (locale) => {
        set({ locale });
        if (typeof document !== 'undefined') {
          document.documentElement.setAttribute('dir', locale === 'fa' ? 'rtl' : 'ltr');
          document.documentElement.setAttribute('lang', locale);
        }
      },
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      setAccentColor: (color) => {
        set({ accentColor: color });
        if (typeof document !== 'undefined') {
          document.documentElement.style.setProperty('--accent-active', color);
        }
      },
    }),
    { name: 'ui-storage' }
  )
);
