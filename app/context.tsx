'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import type { Language } from '@/lib/i18n';

type UserRole = 'volunteer' | 'administrator';
type FontSize = 'normal' | 'large' | 'xlarge';

interface User {
  id: string;
  name: string;
  role: UserRole;
  email: string;
}

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  user: User | null;
  setUser: (user: User | null) => void;
  isLoggedIn: boolean;
  currentPage: string;
  setCurrentPage: (page: string) => void;
  focusedFamilyId: string | null;
  setFocusedFamilyId: (id: string | null) => void;
  accessibilityPanelOpen: boolean;
  setAccessibilityPanelOpen: (open: boolean) => void;
  fontSize: FontSize;
  setFontSize: (size: FontSize) => void;
  refreshFamilies: () => void;
  familiesRefreshKey: number;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  highContrast: boolean;
  setHighContrast: (contrast: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('fr');
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [focusedFamilyId, setFocusedFamilyId] = useState<string | null>(null);
  const [accessibilityPanelOpen, setAccessibilityPanelOpen] = useState(false);
  const [fontSize, setFontSize] = useState<FontSize>('normal');
  const [familiesRefreshKey, setFamiliesRefreshKey] = useState(0);
  const [darkMode, setDarkModeState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('omnia-dark-mode');
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });
  const [highContrast, setHighContrastState] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('omnia-high-contrast');
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });

  const isLoggedIn = user !== null;

  const refreshFamilies = () => {
    setFamiliesRefreshKey((prev) => prev + 1);
  };

  const setDarkMode = (dark: boolean) => {
    setDarkModeState(dark);
    if (typeof window !== 'undefined') {
      localStorage.setItem('omnia-dark-mode', JSON.stringify(dark));
      if (dark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  };

  const setHighContrast = (contrast: boolean) => {
    setHighContrastState(contrast);
    if (typeof window !== 'undefined') {
      localStorage.setItem('omnia-high-contrast', JSON.stringify(contrast));
      if (contrast) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
    }
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        user,
        setUser,
        isLoggedIn,
        currentPage,
        setCurrentPage,
        focusedFamilyId,
        setFocusedFamilyId,
        accessibilityPanelOpen,
        setAccessibilityPanelOpen,
        fontSize,
        setFontSize,
        refreshFamilies,
        familiesRefreshKey,
        darkMode,
        setDarkMode,
        highContrast,
        setHighContrast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
