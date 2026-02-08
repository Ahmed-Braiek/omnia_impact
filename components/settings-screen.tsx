'use client';

import { useState } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { Settings, Globe, Eye, Type, Volume2, Moon } from 'lucide-react';

export function SettingsScreen() {
  const { language, setLanguage, darkMode, setDarkMode, highContrast, setHighContrast, theme, setTheme, logout } = useApp();
  const t = useTranslation();
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'extraLarge'>(
    'normal'
  );
  const [reduceMotion, setReduceMotion] = useState(false);

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-3 md:px-4 pt-4 md:pt-6 pb-8 max-w-3xl mx-auto">
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-1 md:mb-2">
          {t('settings.title')}
        </h1>
        <p className="text-sm md:text-base text-muted-foreground mb-6 md:mb-8">
          Personnalisez votre expérience OMNIA
        </p>

        {/* Language Settings */}
        <div className="mb-6 md:mb-8 bg-white dark:bg-card rounded-2xl shadow-sm border border-border p-4 md:p-6">
          <div className="flex items-center gap-3 mb-6">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="text-xl font-bold text-foreground">
              {t('settings.language')}
            </h2>
          </div>

          <div className="space-y-3">
            {(['fr', 'en', 'ar'] as const).map((lang) => (
              <button
                key={lang}
                onClick={() => setLanguage(lang)}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                  language === lang
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-foreground">
                      {lang === 'fr' && 'Français'}
                      {lang === 'en' && 'English'}
                      {lang === 'ar' && 'العربية'}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {lang === 'fr' && 'Langue par défaut'}
                      {lang === 'en' && 'English language'}
                      {lang === 'ar' && 'اللغة العربية - RTL'}
                    </p>
                  </div>
                  {language === lang && (
                    <div className="w-5 h-5 rounded-full bg-primary" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {/* Language Preview */}
          <div className="mt-6 p-4 bg-background rounded-lg border border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">
              Aperçu
            </p>
            <div className={language === 'ar' ? 'text-right' : 'text-left'}>
              {language === 'fr' && (
                <p className="text-foreground">
                  Bienvenue dans OMNIA - Plateforme de suivi humanitaire
                </p>
              )}
              {language === 'en' && (
                <p className="text-foreground">
                  Welcome to OMNIA - Humanitarian Tracking Platform
                </p>
              )}
              {language === 'ar' && (
                <p className="text-foreground">
                  أهلا بك في أومنيا - منصة المتابعة الإنسانية
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Accessibility Settings */}
        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-border p-6">
          <div className="flex items-center gap-3 mb-6">
            <Eye className="w-6 h-6 text-secondary" />
            <h2 className="text-xl font-bold text-foreground">
              {t('settings.accessibility')}
            </h2>
          </div>

          {/* Text Size */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Type className="w-5 h-5 text-foreground" />
              <p className="font-semibold text-foreground">{t('settings.textSize')}</p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {(
                [
                  { value: 'normal', label: t('settings.normal') },
                  { value: 'large', label: t('settings.large') },
                  {
                    value: 'extraLarge',
                    label: t('settings.extraLarge'),
                  },
                ] as const
              ).map((size) => (
                <button
                  key={size.value}
                  onClick={() => setTextSize(size.value)}
                  className={`p-3 rounded-lg border-2 transition-all ${
                    textSize === size.value
                      ? 'border-primary bg-primary/10'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <p
                    className={`font-medium text-foreground ${
                      size.value === 'normal' ? 'text-sm' : ''
                    } ${size.value === 'large' ? 'text-base' : ''} ${
                      size.value === 'extraLarge' ? 'text-lg' : ''
                    }`}
                  >
                    {size.label}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* High Contrast Toggle */}
          <div className="mb-6 p-4 rounded-lg bg-background flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">
                {t('settings.highContrast')}
              </p>
              <p className="text-sm text-muted-foreground">
                Améliore la visibilité des éléments
              </p>
            </div>
            <button
              onClick={() => setHighContrast(!highContrast)}
              className={`w-14 h-8 rounded-full transition-colors ${
                highContrast ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full bg-white transition-transform ${
                  highContrast ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>

          {/* Reduce Motion Toggle */}
          <div className="p-4 rounded-lg bg-background flex items-center justify-between">
            <div>
              <p className="font-semibold text-foreground">
                {t('settings.reduceMotion')}
              </p>
              <p className="text-sm text-muted-foreground">
                Réduit les animations et transitions
              </p>
            </div>
            <button
              onClick={() => setReduceMotion(!reduceMotion)}
              className={`w-14 h-8 rounded-full transition-colors ${
                reduceMotion ? 'bg-primary' : 'bg-muted'
              }`}
            >
              <div
                className={`w-7 h-7 rounded-full bg-white transition-transform ${
                  reduceMotion ? 'translate-x-6' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Appearance Settings */}
        <div className="mb-8 bg-white dark:bg-card rounded-2xl shadow-sm border border-border p-4 md:p-6">
          <div className="flex items-center gap-3 mb-6">
            <Moon className="w-6 h-6 text-success" />
            <h2 className="text-lg md:text-xl font-bold text-foreground">
              {t('settings.theme')}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
            {(
              [
                {
                  value: false,
                  label: 'Mode clair',
                  description: 'Thème clair (recommandé)',
                },
                {
                  value: true,
                  label: 'Mode sombre',
                  description: 'Thème sombre',
                },
              ] as const
            ).map((themeOption) => (
              <button
                key={String(themeOption.value)}
                onClick={() => setDarkMode(themeOption.value)}
                className={`p-3 md:p-4 rounded-lg border-2 transition-all text-left ${
                  darkMode === themeOption.value
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground text-sm md:text-base">
                      {themeOption.label}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {themeOption.description}
                    </p>
                  </div>
                  {darkMode === themeOption.value && (
                    <div className="w-5 h-5 rounded-full bg-primary flex-shrink-0 ml-2" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Account Section */}
        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-border p-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Compte</h2>
          <div className="space-y-3">
            <button className="w-full p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-background transition-all text-left">
              <p className="font-semibold text-foreground">
                Modifier le profil
              </p>
              <p className="text-sm text-muted-foreground">
                Mettre à jour vos informations personnelles
              </p>
            </button>
            <button className="w-full p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-background transition-all text-left">
              <p className="font-semibold text-foreground">
                Modifier le mot de passe
              </p>
              <p className="text-sm text-muted-foreground">
                Changer votre mot de passe en toute sécurité
              </p>
            </button>
            <button className="w-full p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-background transition-all text-left">
              <p className="font-semibold text-foreground">
                Notifications
              </p>
              <p className="text-sm text-muted-foreground">
                Gérer vos préférences d'alertes
              </p>
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <div>
          <Button
            onClick={() => logout()}
            className="w-full bg-critical hover:bg-critical/90 text-white"
          >
            {t('nav.logout')}
          </Button>
          <p className="text-xs text-muted-foreground mt-4 text-center">
            Vous serez déconnecté et devrez vous reconnecter lors de votre prochaine visite.
          </p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
