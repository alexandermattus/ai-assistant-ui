import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Theme = 'mono' | 'dark' | 'light' | 'color';
export type Locale = 'fa' | 'en';

interface UIStore {
  theme: Theme;
  locale: Locale;
  sidebarOpen: boolean;
  accentColor: string;
  setTheme: (theme: Theme) => void;
  setLocale: (locale: Locale) => void;
  toggleSidebar: () => void;
  setAccentColor: (color: string) => void;
}

export const useUIStore = create<UIStore>()(
  persist(
    (set) => ({
      theme: 'mono',
      locale: 'fa',
      sidebarOpen: true,
      accentColor: '#0070F3',
      
      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute('data-theme', theme);
      },
      
      setLocale: (locale) => {
        set({ locale });
        document.documentElement.setAttribute('dir', locale === 'fa' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', locale);
      },
      
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
      
      setAccentColor: (color) => {
        set({ accentColor: color });
        document.documentElement.style.setProperty('--accent-color', color);
      },
    }),
    { name: 'ui-store' }
  )
);
