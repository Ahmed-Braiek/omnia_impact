'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export type SynthesisLanguage = 'ar' | 'ar-TN' | 'ar-SA' | 'fr' | 'fr-FR' | 'en' | 'en-US' | 'en-GB';

interface SpeechOptions {
  language?: SynthesisLanguage;
  rate?: number;
  pitch?: number;
  volume?: number;
  voice?: SpeechSynthesisVoice;
}

interface VoiceInfo {
  name: string;
  lang: string;
  localService: boolean;
}

export function useSpeechSynthesis() {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentLanguage, setCurrentLanguageState] = useState<SynthesisLanguage>('ar-TN'); // Default to Tunisian Arabic
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [currentRate, setCurrentRate] = useState(1);
  const [currentPitch, setCurrentPitch] = useState(1);
  const synth = useRef<SpeechSynthesis | null>(null);
  const currentUtterance = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      synth.current = window.speechSynthesis;
      
      // Try to load language and rate preferences from localStorage
      const savedLanguage = localStorage.getItem('accessibility-language') as SynthesisLanguage | null;
      const savedRate = localStorage.getItem('accessibility-rate');
      const savedPitch = localStorage.getItem('accessibility-pitch');
      
      if (savedLanguage) {
        setCurrentLanguageState(savedLanguage);
      }
      if (savedRate) {
        setCurrentRate(parseFloat(savedRate));
      }
      if (savedPitch) {
        setCurrentPitch(parseFloat(savedPitch));
      }

      // Load available voices
      const loadVoices = () => {
        const voices = synth.current?.getVoices() || [];
        setAvailableVoices(voices);
      };

      loadVoices();
      synth.current?.addEventListener('voiceschanged', loadVoices);
      
      return () => {
        synth.current?.removeEventListener('voiceschanged', loadVoices);
      };
    }
  }, []);

  /**
   * Map language codes to appropriate speech synthesis language
   */
  const mapLanguageCode = useCallback((lang: SynthesisLanguage): string => {
    const langMap: Record<SynthesisLanguage, string> = {
      ar: 'ar-SA',
      'ar-TN': 'ar-SA', // Tunisian Arabic - closest match
      'ar-SA': 'ar-SA',
      fr: 'fr-FR',
      'fr-FR': 'fr-FR',
      en: 'en-US',
      'en-US': 'en-US',
      'en-GB': 'en-GB',
    };
    return langMap[lang] || 'en-US';
  }, []);

  /**
   * Get best voice for language
   */
  const getBestVoiceForLanguage = useCallback((lang: SynthesisLanguage): SpeechSynthesisVoice | null => {
    if (availableVoices.length === 0) return null;

    const targetLang = mapLanguageCode(lang);
    
    // Try exact match first
    let voice = availableVoices.find((v) => v.lang.toLowerCase() === targetLang.toLowerCase());
    
    // Try language prefix match
    if (!voice) {
      voice = availableVoices.find((v) =>
        v.lang.toLowerCase().startsWith(targetLang.split('-')[0])
      );
    }
    
    // Try partial match
    if (!voice) {
      voice = availableVoices.find((v) =>
        v.lang.toLowerCase().includes(targetLang.split('-')[0])
      );
    }
    
    // Fallback to first available voice
    return voice || availableVoices[0] || null;
  }, [availableVoices, mapLanguageCode]);

  /**
   * Get available voices for a language
   */
  const getVoicesForLanguage = useCallback((lang: SynthesisLanguage): VoiceInfo[] => {
    const targetLang = mapLanguageCode(lang);
    const langPrefix = targetLang.split('-')[0];
    
    return availableVoices
      .filter((voice) => 
        voice.lang.toLowerCase().startsWith(langPrefix)
      )
      .map((voice) => ({
        name: voice.name,
        lang: voice.lang,
        localService: voice.localService,
      }));
  }, [availableVoices, mapLanguageCode]);

  const setLanguage = useCallback((lang: SynthesisLanguage) => {
    setCurrentLanguageState(lang);
    localStorage.setItem('accessibility-language', lang);
  }, []);

  const setRate = useCallback((rate: number) => {
    const clampedRate = Math.max(0.5, Math.min(2, rate)); // Clamp between 0.5 and 2
    setCurrentRate(clampedRate);
    localStorage.setItem('accessibility-rate', clampedRate.toString());
  }, []);

  const setPitch = useCallback((pitch: number) => {
    const clampedPitch = Math.max(0.5, Math.min(2, pitch)); // Clamp between 0.5 and 2
    setCurrentPitch(clampedPitch);
    localStorage.setItem('accessibility-pitch', clampedPitch.toString());
  }, []);

  const speak = useCallback((text: string, options: SpeechOptions = {}) => {
    if (!synth.current) return;

    const {
      language = currentLanguage,
      rate = currentRate,
      pitch = currentPitch,
      volume = 1,
    } = options;

    // Cancel any ongoing speech
    synth.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    const mappedLang = mapLanguageCode(language);
    utterance.lang = mappedLang;
    utterance.rate = Math.max(0.5, Math.min(2, rate));
    utterance.pitch = Math.max(0.5, Math.min(2, pitch));
    utterance.volume = Math.max(0, Math.min(1, volume));

    // Set voice if available
    const voice = getBestVoiceForLanguage(language);
    if (voice) {
      utterance.voice = voice;
    }

    utterance.onstart = () => {
      setIsSpeaking(true);
      setIsPaused(false);
    };

    utterance.onend = () => {
      setIsSpeaking(false);
      setIsPaused(false);
    };

    utterance.onerror = (event) => {
      console.error('[useSpeechSynthesis] Error:', event.error);
      setIsSpeaking(false);
      setIsPaused(false);
    };

    currentUtterance.current = utterance;
    synth.current.speak(utterance);
  }, [currentLanguage, currentRate, currentPitch, mapLanguageCode, getBestVoiceForLanguage]);

  const pause = useCallback(() => {
    if (synth.current && isSpeaking) {
      synth.current.pause();
      setIsPaused(true);
    }
  }, [isSpeaking]);

  const resume = useCallback(() => {
    if (synth.current && isPaused) {
      synth.current.resume();
      setIsPaused(false);
    }
  }, [isPaused]);

  const stop = useCallback(() => {
    if (synth.current) {
      synth.current.cancel();
      setIsSpeaking(false);
      setIsPaused(false);
    }
  }, []);

  return {
    speak,
    pause,
    resume,
    stop,
    isSpeaking,
    isPaused,
    currentLanguage,
    setLanguage,
    currentRate,
    setRate,
    currentPitch,
    setPitch,
    availableVoices,
    getBestVoiceForLanguage,
    getVoicesForLanguage,
  };
}
