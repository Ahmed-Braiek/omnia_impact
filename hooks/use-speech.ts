'use client';

import { useEffect, useRef, useCallback, useState } from 'react';

export type SpeechLanguage = 'ar' | 'ar-TN' | 'fr' | 'fr-FR' | 'en' | 'en-US' | 'auto';

interface UseSpeechOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  language?: SpeechLanguage;
}

interface UseSpeechReturn {
  speak: (text: string, options?: UseSpeechOptions) => void;
  stop: () => void;
  isSpeaking: () => boolean;
  pause: () => void;
  resume: () => void;
  isSupported: boolean;
  availableVoices: SpeechSynthesisVoice[];
}

export function useSpeech(): UseSpeechReturn {
  const isSpeakingRef = useRef(false);
  const [synth] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.speechSynthesis;
    }
    return null;
  });
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSupported] = useState(() => {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  });

  // Load voices
  useEffect(() => {
    if (!synth) return;

    const loadVoices = () => {
      const voices = synth.getVoices();
      setAvailableVoices(voices);
    };

    // Load immediately
    loadVoices();

    // Some browsers load voices asynchronously
    synth.onvoiceschanged = loadVoices;

    return () => {
      if (synth) {
        synth.onvoiceschanged = null;
      }
    };
  }, [synth]);

  /**
   * Detect language from text
   */
  const detectLanguage = useCallback((text: string): SpeechLanguage => {
    const arabicRegex = /[\u0600-\u06FF]/;
    if (arabicRegex.test(text)) {
      return 'ar-TN';
    }

    const frenchWords = /\b(le|la|les|de|un|une|des|et|ou|mais|est|sont)\b/i;
    if (frenchWords.test(text)) {
      return 'fr-FR';
    }

    return 'en-US';
  }, []);

  /**
   * Get appropriate voice for language
   */
  const getVoiceForLanguage = useCallback(
    (language: SpeechLanguage) => {
      if (!synth || availableVoices.length === 0) return null;

      // Normalize language code
      let searchLang = language;
      if (language === 'ar' || language === 'ar-TN') {
        searchLang = 'ar';
      } else if (language === 'fr' || language === 'fr-FR') {
        searchLang = 'fr';
      } else if (language === 'en' || language === 'en-US') {
        searchLang = 'en';
      } else if (language === 'auto') {
        return availableVoices[0] || null;
      }

      // Try exact match first
      let voice = availableVoices.find((v) =>
        v.lang.toLowerCase().includes(searchLang)
      );

      // Try language code only
      if (!voice) {
        const langCode = searchLang.split('-')[0];
        voice = availableVoices.find((v) =>
          v.lang.toLowerCase().startsWith(langCode)
        );
      }

      // Fallback
      return voice || availableVoices[0] || null;
    },
    [synth, availableVoices]
  );

  const speak = useCallback(
    (text: string, options?: UseSpeechOptions) => {
      if (!synth || !isSupported) {
        console.warn('[useSpeech] Speech synthesis not supported');
        return;
      }

      // Stop any ongoing speech
      synth.cancel();
      isSpeakingRef.current = false;

      if (!text || text.trim().length === 0) {
        return;
      }

      // Determine language
      let language = options?.language || 'auto';
      if (language === 'auto') {
        language = detectLanguage(text);
      }

      // Map language to standard codes
      const langMap: Record<SpeechLanguage, string> = {
        ar: 'ar-SA',
        'ar-TN': 'ar-SA',
        fr: 'fr-FR',
        'fr-FR': 'fr-FR',
        en: 'en-US',
        'en-US': 'en-US',
        auto: 'en-US',
      };

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = options?.rate ?? 1;
      utterance.pitch = options?.pitch ?? 1;
      utterance.volume = options?.volume ?? 1;
      utterance.lang = langMap[language] || 'en-US';

      // Set voice
      const voice = getVoiceForLanguage(language);
      if (voice) {
        utterance.voice = voice;
      }

      // Event handlers
      utterance.onstart = () => {
        isSpeakingRef.current = true;
      };

      utterance.onend = () => {
        isSpeakingRef.current = false;
      };

      utterance.onerror = (event) => {
        console.error('[useSpeech] Error:', event);
        isSpeakingRef.current = false;
      };

      synth.speak(utterance);
    },
    [synth, isSupported, detectLanguage, getVoiceForLanguage]
  );

  const stop = useCallback(() => {
    if (synth) {
      synth.cancel();
      isSpeakingRef.current = false;
    }
  }, [synth]);

  const isSpeaking = useCallback(() => {
    return isSpeakingRef.current || (synth ? synth.speaking : false);
  }, [synth]);

  const pause = useCallback(() => {
    if (synth && synth.paused === false) {
      synth.pause();
    }
  }, [synth]);

  const resume = useCallback(() => {
    if (synth && synth.paused === true) {
      synth.resume();
    }
  }, [synth]);

  return {
    speak,
    stop,
    isSpeaking,
    pause,
    resume,
    isSupported,
    availableVoices,
  };
}
