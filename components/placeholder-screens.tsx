'use client';

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { Map, BarChart3, User, AlertCircle, Brain } from 'lucide-react';

export function MapScreen() {
  const { language } = useApp();
  const t = useTranslation();

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />
      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          {t('nav.map')}
        </h1>
        
        {/* AI Legend Preview */}
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-primary" />
            <p className="text-sm font-semibold text-foreground">AI Marker Legend</p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-critical" />
              <span className="text-foreground">🔴 {t('priority.critical')} - Situation critique</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-high" />
              <span className="text-foreground">🟠 {t('priority.high')} - Aide recommandée</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-4 h-4 rounded-full bg-normal" />
              <span className="text-foreground">🟢 {t('priority.normal')} - Suivi régulier</span>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-12 shadow-sm border border-border flex flex-col items-center justify-center h-96">
          <Map className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-2">
            {t('nav.map')}
          </p>
          <p className="text-muted-foreground">
            Feature coming soon - Interactive map with AI-prioritized family locations
          </p>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export function DashboardScreen() {
  const { language } = useApp();
  const t = useTranslation();

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />
      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          {t('nav.dashboard')}
        </h1>
        
        {/* AI Critical Families Preview */}
        <div className="bg-critical/10 border border-critical/20 rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertCircle className="w-5 h-5 text-critical" />
            <p className="text-sm font-semibold text-foreground">{t('ai.criticalFamilies')}</p>
          </div>
          <p className="text-sm text-foreground mb-3">
            Placeholder: 3 families detected by AI analysis require immediate attention
          </p>
          <div className="space-y-2">
            <div className="p-3 bg-white rounded-lg text-sm">
              <span className="font-medium">Famille Ahmed</span> - Situation critique
            </div>
            <div className="p-3 bg-white rounded-lg text-sm">
              <span className="font-medium">Famille Zahira</span> - Aide médicale urgente
            </div>
            <div className="p-3 bg-white rounded-lg text-sm">
              <span className="font-medium">Famille Dounia</span> - Suivi prioritaire
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-2xl p-12 shadow-sm border border-border flex flex-col items-center justify-center h-96">
          <BarChart3 className="w-16 h-16 text-muted-foreground mb-4" />
          <p className="text-lg font-medium text-foreground mb-2">
            {t('nav.dashboard')}
          </p>
          <p className="text-muted-foreground">
            Feature coming soon - AI-powered analytics, statistics, and intervention recommendations
          </p>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}

export function ProfileScreen() {
  const { language, user } = useApp();
  const t = useTranslation();

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />
      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
          {t('nav.profile')}
        </h1>
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
          <div className="flex flex-col items-center text-center mb-8">
            <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center text-3xl font-bold text-primary-foreground mb-4">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <p className="text-2xl font-bold text-foreground">{user?.name}</p>
            <p className="text-muted-foreground">{user?.email}</p>
            <div className="mt-4 px-4 py-2 bg-primary/10 text-primary rounded-lg font-medium text-sm">
              {user?.role === 'administrator' ? 'Administrateur' : 'Bénévole'}
            </div>
          </div>

          <div className="space-y-4 pt-8 border-t border-border">
            <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
              <span className="font-medium text-foreground">Langue</span>
              <span className="text-muted-foreground">Via le sélecteur en haut</span>
            </div>
            <div className="flex justify-between items-center p-4 bg-muted rounded-lg">
              <span className="font-medium text-foreground">Notifications</span>
              <span className="text-muted-foreground">À configurer</span>
            </div>
          </div>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
