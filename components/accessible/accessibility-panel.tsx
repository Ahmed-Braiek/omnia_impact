'use client';

import { useState } from 'react';
import { useFontSize, useTextToSpeech } from '@/hooks/use-accessibility';
import { usePageReader, PageReaderLanguage } from '@/hooks/use-page-reader';
import { Button } from '@/components/ui/button';
import { Volume2, X, Type, Speaker, Play, Pause, StopCircle } from 'lucide-react';

interface AccessibilityPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Comprehensive accessibility settings panel with font size, page reading, and language controls
 */
export function AccessibilityPanel({
  isOpen,
  onClose,
}: AccessibilityPanelProps) {
  const { fontSize, updateFontSize } = useFontSize();
  const {
    readPage,
    pause,
    resume,
    stop,
    isReading,
    isPaused,
    currentLanguage,
    setCurrentLanguage,
  } = usePageReader({ defaultLanguage: 'ar' });
  const [selectedLanguage, setSelectedLanguage] = useState<PageReaderLanguage>('ar');

  const languages: { label: string; value: PageReaderLanguage }[] = [
    { label: 'العربية (Arabe - Défaut)', value: 'ar' },
    { label: 'Français (FR)', value: 'fr' },
    { label: 'English (EN)', value: 'en' },
    { label: 'تلقائي (Auto-Détection)', value: 'auto' },
  ];

  const handleReadPage = () => {
    readPage(selectedLanguage);
  };

  const handleLanguageChange = (lang: PageReaderLanguage) => {
    setSelectedLanguage(lang);
    setCurrentLanguage(lang);
    localStorage.setItem('accessibility-language', lang);
  };

  if (!isOpen) {
    return null;
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40"
        onClick={onClose}
        role="presentation"
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="fixed right-0 top-0 bottom-0 w-full max-w-sm bg-background shadow-lg z-50 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="accessibility-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 id="accessibility-title" className="text-lg font-semibold">
            Accessibilité
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Fermer le panneau"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Font Size Control */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Type className="w-5 h-5 text-foreground" />
              <h3 className="font-semibold text-foreground">
                Taille de la police
              </h3>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => updateFontSize('normal')}
                className={`w-full px-4 py-3 rounded-lg transition-colors font-medium text-sm ${
                  fontSize === 'normal'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                aria-pressed={fontSize === 'normal'}
              >
                A Normale
              </button>

              <button
                onClick={() => updateFontSize('large')}
                className={`w-full px-4 py-3 rounded-lg transition-colors font-medium text-base ${
                  fontSize === 'large'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                aria-pressed={fontSize === 'large'}
              >
                A+ Grande
              </button>

              <button
                onClick={() => updateFontSize('xlarge')}
                className={`w-full px-4 py-3 rounded-lg transition-colors font-medium text-lg ${
                  fontSize === 'xlarge'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
                aria-pressed={fontSize === 'xlarge'}
              >
                A++ Très grande
              </button>

              <p className="text-xs text-muted-foreground mt-2">
                Les changements seront appliqués à toute la page.
              </p>
            </div>
          </div>

          {/* Page Reader with Language Selection */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Speaker className="w-5 h-5 text-foreground" />
              <h3 className="font-semibold text-foreground">
                Lire la page
              </h3>
            </div>

            {/* Language Selection */}
            <div className="mb-4">
              <label className="text-xs font-medium text-muted-foreground block mb-2">
                Langue de lecture:
              </label>
              <div className="space-y-2">
                {languages.map((lang) => (
                  <button
                    key={lang.value}
                    onClick={() => handleLanguageChange(lang.value)}
                    className={`w-full px-3 py-2 rounded text-sm transition-colors ${
                      selectedLanguage === lang.value
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                    aria-pressed={selectedLanguage === lang.value}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Page Reader Controls */}
            <div className="space-y-2">
              {!isReading && !isPaused && (
                <Button
                  onClick={handleReadPage}
                  className="w-full"
                  variant="default"
                  size="sm"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Lire la page
                </Button>
              )}

              {isReading && !isPaused && (
                <Button
                  onClick={pause}
                  className="w-full"
                  variant="secondary"
                  size="sm"
                >
                  <Pause className="w-4 h-4 mr-2" />
                  Pause
                </Button>
              )}

              {isPaused && (
                <Button
                  onClick={resume}
                  className="w-full"
                  variant="secondary"
                  size="sm"
                >
                  <Play className="w-4 h-4 mr-2" />
                  Reprendre
                </Button>
              )}

              {(isReading || isPaused) && (
                <Button
                  onClick={stop}
                  className="w-full"
                  variant="destructive"
                  size="sm"
                >
                  <StopCircle className="w-4 h-4 mr-2" />
                  Arrêter
                </Button>
              )}
            </div>

            <p className="text-xs text-muted-foreground mt-3">
              La page sera lue de façon cohérente et fluide. Les sections, formulaires et erreurs seront lus dans un paragraphe naturel.
            </p>
          </div>

          {/* Info */}
          <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-900 dark:text-blue-200">
              La traduction utilise des services externes gratuits. Ces paramètres sont enregistrés dans votre navigateur.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
