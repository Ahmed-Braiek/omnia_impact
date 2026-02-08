'use client';

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import {
  LayoutDashboard,
  Users,
  MapPin,
  FileText,
  Package,
  UserCheck,
  Settings,
  Map,
} from 'lucide-react';

export function BottomNav() {
  const { currentPage, setCurrentPage, user } = useApp();
  const t = useTranslation();
  const isAdmin = user?.role === 'administrator';

  // Professional menu order as per requirements
  // Mobile nav (5 main items for mobile)
  const mobileNavItems = isAdmin
    ? [
        { id: 'dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
        { id: 'families', label: t('nav.families'), icon: Users },
        { id: 'routes', label: 'Tournées', icon: MapPin },
        { id: 'articles', label: 'Articles', icon: FileText },
        { id: 'settings', label: t('settings.title'), icon: Settings },
      ]
    : [
        { id: 'dashboard', label: t('nav.dashboard'), icon: LayoutDashboard },
        { id: 'families', label: t('nav.families'), icon: Users },
        { id: 'routes', label: 'Tournées', icon: MapPin },
        { id: 'map', label: 'Carte', icon: Map },
        { id: 'settings', label: t('settings.title'), icon: Settings },
      ];

  // Desktop nav - Professional order (Full menu)
  const desktopNavItems = isAdmin
    ? [
        {
          id: 'dashboard',
          label: t('nav.dashboard'),
          icon: LayoutDashboard,
          section: 'Accueil',
        },
        {
          id: 'families',
          label: t('nav.families'),
          icon: Users,
          section: 'Gestion',
        },
        {
          id: 'routes',
          label: 'Tournées / Routes',
          icon: MapPin,
          section: 'Gestion',
        },
        { id: 'map', label: 'Carte', icon: Map, section: 'Gestion' },
        {
          id: 'articles',
          label: 'Articles',
          icon: FileText,
          section: 'Inventaire',
        },
        {
          id: 'packs',
          label: 'Packs',
          icon: Package,
          section: 'Inventaire',
        },
        {
          id: 'volunteers',
          label: t('volunteer.title'),
          icon: UserCheck,
          section: 'Équipe',
        },
        {
          id: 'accounts',
          label: 'Comptes & Rôles',
          icon: Users,
          section: 'Paramètres',
        },
        {
          id: 'settings',
          label: t('settings.title'),
          icon: Settings,
          section: 'Paramètres',
        },
      ]
    : [
        {
          id: 'dashboard',
          label: t('nav.dashboard'),
          icon: LayoutDashboard,
          section: 'Accueil',
        },
        {
          id: 'families',
          label: t('nav.families'),
          icon: Users,
          section: 'Gestion',
        },
        {
          id: 'routes',
          label: 'Tournées / Routes',
          icon: MapPin,
          section: 'Gestion',
        },
        { id: 'map', label: 'Carte', icon: Map, section: 'Outils' },
        {
          id: 'settings',
          label: t('settings.title'),
          icon: Settings,
          section: 'Paramètres',
        },
      ];

  return (
    <>
      {/* Mobile Navigation */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-border shadow-lg z-40">
        <div className="flex items-center justify-around">
          {mobileNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`flex-1 py-4 px-2 flex flex-col items-center gap-1 transition-colors ${
                  isActive
                    ? 'text-primary bg-primary/10'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon className="w-6 h-6" />
                <span className="text-xs font-medium truncate text-center">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Desktop Navigation - Professional sidebar */}
      <div className="hidden md:block fixed left-0 top-0 h-screen w-64 bg-white border-r border-border shadow-lg overflow-y-auto z-40">
        <div className="p-6 border-b border-border mb-6">
          <h3 className="font-bold text-lg text-foreground">Navigation</h3>
          <p className="text-xs text-muted-foreground mt-1">
            {isAdmin ? 'Administrateur' : 'Volontaire'}
          </p>
        </div>

        <nav className="px-4 space-y-1">
          {desktopNavItems.map((item, idx) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            const showSection =
              idx === 0 ||
              (idx > 0 &&
                desktopNavItems[idx - 1].section !== item.section);

            return (
              <div key={item.id}>
                {showSection && item.section && (
                  <div className="px-4 py-3 mt-2 mb-1">
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                      {item.section}
                    </p>
                  </div>
                )}
                <button
                  onClick={() => setCurrentPage(item.id)}
                  className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                    isActive
                      ? 'bg-primary/10 text-primary font-semibold border-l-4 border-primary'
                      : 'text-foreground hover:bg-muted border-l-4 border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{item.label}</span>
                </button>
              </div>
            );
          })}
        </nav>
      </div>
    </>
  );
}
