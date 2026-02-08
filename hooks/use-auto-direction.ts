'use client';

import { useEffect, useState, useCallback } from 'react';
import { useTranslation } from './use-translation';

export type TextDirection = 'rtl' | 'ltr' | 'auto';

interface UseAutoDirectionOptions {
  autoDetect?: boolean;
  language?: string;
}

/**
 * Detects if text is in a right-to-left language
 * Supports Arabic, Hebrew, and other RTL languages
 */
function isRTLText(text: string): boolean {
  if (!text) return false;

  // RTL Unicode ranges
  const rtlRanges = [
    /[\u0590-\u08FF]/,        // Hebrew, Arabic, Syriac, Thaana, Devanagari, Arabic Supplement
    /[\uFB1D-\uFDFD]/,        // Hebrew and Arabic Presentation Forms
    /[\uFE70-\uFEFC]/,        // Arabic Presentation Forms-B
  ];

  // Check if text contains RTL characters
  for (const range of rtlRanges) {
    if (range.test(text)) {
      return true;
    }
  }

  return false;
}

/**
 * Get direction for language code
 */
function getDirectionForLanguage(lang: string): TextDirection {
  const rtlLanguages = [
    'ar', 'ar-SA', 'ar-TN', 'ar-EG', 'ar-DZ', 'ar-MA', 'ar-KW', 'ar-AE', 'ar-BH', 'ar-OM', 'ar-QA', 'ar-YE',
    'ar-JO', 'ar-LB', 'ar-SY', 'ar-PS', 'ar-IR', 'ar-IQ',
    'he', 'he-IL',
    'yi', 'iw',  // Yiddish, Hebrew (alternative codes)
    'ur', 'ur-PK', 'ur-IN',  // Urdu
    'fa', 'fa-IR',  // Persian/Farsi
    'ps', 'ps-AF',  // Pashto
  ];

  return rtlLanguages.some(rtl => lang.toLowerCase().startsWith(rtl.toLowerCase())) ? 'rtl' : 'ltr';
}

/**
 * Hook for automatic text direction detection and management
 * Detects RTL/LTR based on text content and language
 */
export function useAutoDirection(
  text?: string,
  options?: UseAutoDirectionOptions
): TextDirection {
  const { autoDetect = true, language } = options || {};
  const [direction, setDirection] = useState<TextDirection>('ltr');
  const { currentLanguage } = useTranslation();

  const detectDirection = useCallback(() => {
    // 1. If language is explicitly provided, use it
    if (language) {
      setDirection(getDirectionForLanguage(language));
      return;
    }

    // 2. If text is provided, detect from content
    if (text && autoDetect) {
      if (isRTLText(text)) {
        setDirection('rtl');
      } else {
        setDirection('ltr');
      }
      return;
    }

    // 3. Fall back to current language
    if (currentLanguage) {
      setDirection(getDirectionForLanguage(currentLanguage));
      return;
    }

    // 4. Default to LTR
    setDirection('ltr');
  }, [text, autoDetect, language, currentLanguage]);

  useEffect(() => {
    detectDirection();
  }, [detectDirection]);

  // Also apply direction to document root
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = direction;
      document.documentElement.lang = language || currentLanguage || 'en';
    }
  }, [direction, language, currentLanguage]);

  return direction;
}

/**
 * Hook to set direction on entire document
 */
export function useDocumentDirection(initialLanguage?: string) {
  const { currentLanguage } = useTranslation();
  const language = initialLanguage || currentLanguage;
  const direction = useAutoDirection(undefined, { language });

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.dir = direction;
      if (language) {
        document.documentElement.lang = language;
      }
      
      // Apply direction-aware styles
      if (direction === 'rtl') {
        document.documentElement.style.direction = 'rtl';
        document.body.style.direction = 'rtl';
      } else {
        document.documentElement.style.direction = 'ltr';
        document.body.style.direction = 'ltr';
      }
    }
  }, [direction, language]);

  return direction;
}

/**
 * Utility function to get RTL/LTR aware margin/padding
 * Useful for inline styles
 */
export function getDirectionAwareStyle(
  direction: TextDirection,
  left: string | number,
  right: string | number
): Record<string, string | number> {
  if (direction === 'rtl') {
    return { marginRight: left, marginLeft: right };
  }
  return { marginLeft: left, marginRight: right };
}

/**
 * Utility function to detect if should use RTL based on text content
 */
export function shouldUseRTL(text: string): boolean {
  return isRTLText(text);
}

/**
 * Get appropriate flex direction based on text direction
 */
export function getFlexDirection(direction: TextDirection): 'row' | 'row-reverse' {
  return direction === 'rtl' ? 'row-reverse' : 'row';
}
