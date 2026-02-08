'use client';

import { useApp } from '@/app/context';
import { Heart, Globe, LogOut } from 'lucide-react';

export function TopBar() {
  const { user, setUser, language, setLanguage, setCurrentPage, accessibilityPanelOpen, setAccessibilityPanelOpen } = useApp();

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('login');
  };

  return (
    <div className="bg-white border-b border-border shadow-sm sticky top-0 z-40">
      <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <Heart className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">OMNIA</h1>
            <p className="text-xs text-muted-foreground">
              {user?.role === 'administrator' ? 'Admin' : 'Volunteer'}
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {/* User Info */}
          <div className="hidden sm:block text-right">
            <p className="text-sm font-medium text-foreground">{user?.name}</p>
            <p className="text-xs text-muted-foreground">{user?.email}</p>
          </div>

          {/* Language Selector */}
          <div className="flex gap-1 border border-border rounded-lg p-1">
            <button
              onClick={() => setLanguage('fr')}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                language === 'fr'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted'
              }`}
              aria-pressed={language === 'fr'}
            >
              FR
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                language === 'en'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted'
              }`}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
            <button
              onClick={() => setLanguage('ar')}
              className={`px-2 py-1 rounded text-xs font-medium transition-all ${
                language === 'ar'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted'
              }`}
              aria-pressed={language === 'ar'}
            >
              AR
            </button>
          </div>

          {/* Accessibility Button */}
          <button
            onClick={() => setAccessibilityPanelOpen(!accessibilityPanelOpen)}
            className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
            title="Paramètres d'accessibilité"
            aria-label="Ouvrir les paramètres d'accessibilité"
            aria-pressed={accessibilityPanelOpen}
          >
            <Globe className="w-5 h-5" />
          </button>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-muted rounded-lg transition-colors text-muted-foreground hover:text-foreground"
            title="Logout"
            aria-label="Déconnexion"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
