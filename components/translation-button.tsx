'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Languages, Copy, Check } from 'lucide-react';
import { translate, Language, detectLanguage } from '@/services/translation';
import { toast } from 'sonner';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

interface TranslationButtonProps {
  text: string;
  onTranslate?: (translatedText: string, targetLang: Language) => void;
  sourceLanguage?: Language;
  showLabel?: boolean;
}

/**
 * Translation button component with language selection
 * Translates text to selected language using free APIs
 */
export function TranslationButton({
  text,
  onTranslate,
  sourceLanguage,
  showLabel = false,
}: TranslationButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [showTranslation, setShowTranslation] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const copyTimeoutRef = useRef<NodeJS.Timeout>();

  if (!text || text.trim().length === 0) {
    return null;
  }

  const handleTranslate = async (targetLang: Language) => {
    if (!text) return;

    setIsLoading(true);
    try {
      const sourceLang = sourceLanguage || detectLanguage(text);
      const result = await translate(text, {
        sourceLang,
        targetLang,
      });

      setTranslatedText(result.text);
      setShowTranslation(true);
      onTranslate?.(result.text, targetLang);

      toast.success(`Translated to ${targetLang.toUpperCase()}`);
    } catch (error) {
      console.error('[TranslationButton] Error:', error);
      toast.error('Translation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(translatedText);
      setIsCopied(true);

      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }

      copyTimeoutRef.current = setTimeout(() => {
        setIsCopied(false);
      }, 2000);

      toast.success('Copied to clipboard');
    } catch (error) {
      console.error('[TranslationButton] Copy error:', error);
      toast.error('Failed to copy');
    }
  };

  const languages: { label: string; value: Language }[] = [
    { label: 'عربي (Arabe)', value: 'ar' },
    { label: 'Français (FR)', value: 'fr' },
    { label: 'English (EN)', value: 'en' },
  ];

  return (
    <div className="flex flex-col gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="sm"
            disabled={isLoading}
            className="w-full justify-start bg-transparent"
            aria-label="Translate text"
          >
            <Languages className="w-4 h-4 mr-2" />
            {showLabel ? 'Traduire' : ''}
            {isLoading && <span className="ml-2 animate-spin">⊙</span>}
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent align="end" className="w-40">
          {languages.map((lang) => (
            <DropdownMenuItem
              key={lang.value}
              onClick={() => handleTranslate(lang.value)}
              disabled={isLoading}
              className="cursor-pointer"
            >
              {lang.label}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      {showTranslation && translatedText && (
        <div className="p-3 bg-muted rounded-lg border border-border">
          <div className="text-xs text-muted-foreground mb-2">Traduction:</div>
          <p className="text-sm text-foreground mb-2 break-words">
            {translatedText}
          </p>
          <Button
            size="sm"
            variant="ghost"
            onClick={handleCopy}
            className="text-xs h-7"
          >
            {isCopied ? (
              <>
                <Check className="w-3 h-3 mr-1" />
                Copié
              </>
            ) : (
              <>
                <Copy className="w-3 h-3 mr-1" />
                Copier
              </>
            )}
          </Button>
        </div>
      )}
    </div>
  );
}
