'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Languages } from 'lucide-react';
import { useTranslation } from '@/hooks/use-translation';
import { Language } from '@/services/translation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface LanguageSelectorProps {
  onLanguageChange?: (lang: Language) => void;
  showLabel?: boolean;
  compact?: boolean;
  ariaLabel?: string;
}

/**
 * Language selector component for global language switching
 * Integrates with translation service and accessibility hooks
 */
export function LanguageSelector({
  onLanguageChange,
  showLabel = false,
  compact = true,
  ariaLabel = 'Select language / اختر اللغة / Sélectionner la langue',
}: LanguageSelectorProps) {
  const { currentLanguage, changeLanguage } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const languages: Array<{ label: string; flag: string; value: Language }> = [
    { label: 'عربي (Tunisien)', flag: '🇹🇳', value: 'ar' },
    { label: 'Français', flag: '🇫🇷', value: 'fr' },
    { label: 'English', flag: '🇬🇧', value: 'en' },
  ];

  const handleLanguageChange = (lang: Language) => {
    changeLanguage(lang);
    onLanguageChange?.(lang);
    setIsOpen(false);
  };

  const currentLang = languages.find((l) => l.value === currentLanguage);

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size={compact ? 'sm' : 'default'}
          className="gap-2 bg-transparent"
          aria-label={ariaLabel}
          title={ariaLabel}
        >
          {currentLang?.flag && <span>{currentLang.flag}</span>}
          <Languages className="w-4 h-4" />
          {!compact && showLabel && (
            <span className="text-xs">{currentLanguage.toUpperCase()}</span>
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="w-48">
        {languages.map((lang) => (
          <DropdownMenuItem
            key={lang.value}
            onClick={() => handleLanguageChange(lang.value)}
            className="cursor-pointer flex items-center gap-2"
            aria-label={`Switch to ${lang.label}`}
          >
            <span>{lang.flag}</span>
            <span>{lang.label}</span>
            {currentLanguage === lang.value && (
              <span className="ml-auto text-xs font-semibold">✓</span>
            )}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
