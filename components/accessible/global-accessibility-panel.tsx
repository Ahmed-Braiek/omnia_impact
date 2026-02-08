'use client';

import React, { useEffect, useState } from 'react';
import { Volume2, Pause, Play, Square, Globe, X, Languages } from 'lucide-react';
import { usePageReader } from '@/hooks/use-page-reader';
import { Button } from '@/components/ui/button';

const LANGUAGE_OPTIONS = [
  { value: 'ar-TN', label: 'Arabe (Tunisie/Derja)', flag: 'AR' },
  { value: 'fr-FR', label: 'Francais', flag: 'FR' },
  { value: 'en-US', label: 'English', flag: 'EN' },
  { value: 'auto', label: 'Auto (detecter)', flag: 'A' },
] as const;

export function GlobalAccessibilityPanel() {
  const { readPage, pause, resume, stop, isReading, isPaused, extractPageContent } =
    usePageReader();
  const [isOpen, setIsOpen] = useState(false);
  const [autoReadErrors, setAutoReadErrors] = useState(false);
  const [language, setLanguage] = useState<string>('ar-TN');

  // Load preferences on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedAutoRead = localStorage.getItem('auto-read-errors');
      if (savedAutoRead === 'true') setAutoReadErrors(true);
      
      const savedLang = localStorage.getItem('accessibility-language');
      if (savedLang) setLanguage(savedLang);
    }
  }, []);

  // Store preferences
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auto-read-errors', autoReadErrors.toString());
    }
  }, [autoReadErrors]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('accessibility-language', language);
    }
  }, [language]);

  const handleReadPage = () => {
    const readLang = language === 'auto' ? detectLanguage() : language;
    readPage(readLang);
  };

  const detectLanguage = (): string => {
    const content = extractPageContent();
    const arabicRegex = /[\u0600-\u06FF]/g;
    const arabicChars = content.match(arabicRegex);
    const arabicPercentage = arabicChars ? (arabicChars.length / content.length) * 100 : 0;
    if (arabicPercentage > 20) return 'ar-TN';
    return 'fr-FR';
  };

  return (
    <>
      {/* Floating Accessibility Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-20 right-4 md:bottom-8 md:right-8 w-12 h-12 bg-primary text-primary-foreground rounded-full shadow-lg hover:bg-primary/90 transition-all z-40 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        aria-label="Ouvrir les parametres d'accessibilite"
        title="Accessibilite"
      >
        <Globe className="w-6 h-6" />
      </button>

      {/* Accessibility Panel */}
      {isOpen && (
        <div className="fixed bottom-32 right-3 sm:bottom-24 sm:right-4 md:bottom-24 md:right-8 bg-card rounded-xl shadow-xl border border-border p-3 sm:p-4 w-11/12 sm:w-80 max-h-[32rem] sm:max-h-[28rem] overflow-y-auto z-50">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground text-sm sm:text-base">Accessibilite</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 sm:p-1.5 hover:bg-muted rounded-lg transition-colors"
              aria-label="Fermer"
            >
              <X className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
            </button>
          </div>

          {/* Language Selection */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-foreground">
              <Languages className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
              <span className="truncate">Langue de lecture</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setLanguage(option.value)}
                  className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-lg text-xs font-medium transition-all text-left ${
                    language === option.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-border'
                  }`}
                  aria-pressed={language === option.value}
                >
                  <span className="font-bold block">{option.flag}</span>
                  <span className="block mt-0.5 opacity-80 text-xs truncate">{option.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Read Page Controls */}
          <div className="space-y-3 pt-4 border-t border-border">
            <h4 className="text-sm font-medium text-foreground">Lire la page</h4>

            {isReading ? (
              <div className="space-y-2">
                {isPaused ? (
                  <Button
                    onClick={resume}
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    size="sm"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Reprendre
                  </Button>
                ) : (
                  <Button
                    onClick={pause}
                    variant="outline"
                    className="w-full justify-start bg-transparent"
                    size="sm"
                  >
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                )}
                <Button
                  onClick={stop}
                  variant="destructive"
                  className="w-full justify-start"
                  size="sm"
                >
                  <Square className="w-4 h-4 mr-2" />
                  Stop
                </Button>
              </div>
            ) : (
              <Button
                onClick={handleReadPage}
                className="w-full justify-start"
                size="sm"
              >
                <Volume2 className="w-4 h-4 mr-2" />
                Lire la page
              </Button>
            )}

            {isReading && !isPaused && (
              <div className="flex items-center gap-2 text-xs text-primary font-medium">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Lecture en cours...
              </div>
            )}
          </div>

          {/* Auto-read errors toggle */}
          <div className="pt-4 mt-4 border-t border-border space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={autoReadErrors}
                onChange={(e) => setAutoReadErrors(e.target.checked)}
                className="w-4 h-4 rounded accent-primary"
              />
              <span className="text-sm text-foreground">
                Lire les erreurs automatiquement
              </span>
            </label>
          </div>

          {/* Content preview */}
          <details className="pt-4 mt-4 border-t border-border">
            <summary className="text-xs font-medium text-muted-foreground cursor-pointer hover:text-foreground">
              Apercu du contenu lu
            </summary>
            <div className="mt-2 p-2 bg-muted rounded-lg text-xs text-muted-foreground max-h-32 overflow-y-auto break-words leading-relaxed">
              {extractPageContent().substring(0, 300)}...
            </div>
          </details>
        </div>
      )}
    </>
  );
}
