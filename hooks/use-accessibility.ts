'use client';

import { useEffect, useState } from 'react';

/**
 * Hook to detect and respect user's prefers-reduced-motion preference
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    // Check initial preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    // Listen for changes
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * Hook to automatically detect and set RTL/LTR direction based on text content
 */
export function useAutoDirection(text: string) {
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');

  useEffect(() => {
    if (!text) {
      setDirection('ltr');
      return;
    }

    // Arabic/Urdu Unicode ranges
    const arabicRegex = /[\u0600-\u06FF\u0750-\u077F]/g;
    const hasArabic = arabicRegex.test(text);

    setDirection(hasArabic ? 'rtl' : 'ltr');
  }, [text]);

  return direction;
}

/**
 * Hook to manage font size accessibility setting
 */
export function useFontSize() {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');

  useEffect(() => {
    // Load saved preference
    const saved = localStorage.getItem('accessibility-font-size');
    if (saved === 'large' || saved === 'xlarge') {
      setFontSize(saved);
      applyFontSize(saved);
    }
  }, []);

  const updateFontSize = (newSize: 'normal' | 'large' | 'xlarge') => {
    setFontSize(newSize);
    localStorage.setItem('accessibility-font-size', newSize);
    applyFontSize(newSize);
  };

  const applyFontSize = (size: 'normal' | 'large' | 'xlarge') => {
    const root = document.documentElement;
    switch (size) {
      case 'large':
        root.style.fontSize = '18px'; // Base 16px + 12.5%
        break;
      case 'xlarge':
        root.style.fontSize = '20px'; // Base 16px + 25%
        break;
      default:
        root.style.fontSize = '16px';
    }
  };

  return { fontSize, updateFontSize };
}

/**
 * Hook to manage text-to-speech functionality
 */
export function useTextToSpeech() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    // Check if Web Speech API is supported
    const supported = 'speechSynthesis' in window;
    setIsSupported(supported);
  }, []);

  const speak = (text: string, language: 'fr' | 'ar' | 'en' = 'fr') => {
    if (!isSupported) return;

    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    // Set language
    const langMap = {
      fr: 'fr-FR',
      ar: 'ar-SA',
      en: 'en-US',
    };
    utterance.lang = langMap[language];

    // Set properties
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Track speaking state
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    window.speechSynthesis.speak(utterance);
  };

  const stop = () => {
    if (isSupported) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  return { speak, stop, isSpeaking, isSupported };
}

/**
 * Hook for managing form errors with accessibility
 */
export function useFormErrors() {
  const [errors, setErrors] = useState<Record<string, string>>({});

  const addError = (fieldName: string, message: string) => {
    setErrors((prev) => ({ ...prev, [fieldName]: message }));
  };

  const removeError = (fieldName: string) => {
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[fieldName];
      return updated;
    });
  };

  const clearErrors = () => {
    setErrors({});
  };

  const getErrorMessage = (fieldName: string): string | undefined => {
    return errors[fieldName];
  };

  const hasErrors = Object.keys(errors).length > 0;

  const getErrorIds = (): string[] => {
    return Object.keys(errors).map((key) => `${key}-error`);
  };

  return {
    errors,
    addError,
    removeError,
    clearErrors,
    getErrorMessage,
    hasErrors,
    getErrorIds,
  };
}
