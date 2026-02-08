'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

export type RecognitionLanguage = 'ar' | 'ar-TN' | 'fr' | 'fr-FR' | 'en' | 'en-US';

interface RecognitionOptions {
  language?: RecognitionLanguage;
  continuous?: boolean;
  interimResults?: boolean;
  onTranscript?: (transcript: string, isFinal: boolean) => void;
  maxResults?: number;
}

interface UseSpeechRecognitionReturn {
  startListening: (options?: RecognitionOptions) => void;
  stopListening: () => void;
  abort: () => void;
  resetTranscript: () => void;
  transcript: string;
  interimTranscript: string;
  isListening: boolean;
  isSupported: boolean;
  currentLanguage: RecognitionLanguage;
  setLanguage: (lang: RecognitionLanguage) => void;
  error: string | null;
}

export function useSpeechRecognition(): UseSpeechRecognitionReturn {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(true);
  const [currentLanguage, setCurrentLanguageState] = useState<RecognitionLanguage>('ar');
  const [error, setError] = useState<string | null>(null);
  const recognitionRef = useRef<any>(null);
  const interimRef = useRef('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition =
        window.SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (!SpeechRecognition) {
        setIsSupported(false);
        return;
      }

      recognitionRef.current = new SpeechRecognition();
      
      // Load language preference from localStorage
      const savedLanguage = localStorage.getItem('accessibility-language') as RecognitionLanguage | null;
      if (savedLanguage) {
        setCurrentLanguageState(savedLanguage);
      }
    }
  }, []);

  /**
   * Map internal language codes to SpeechRecognition API codes
   */
  const mapLanguageCode = useCallback((lang: RecognitionLanguage): string => {
    const langMap: Record<RecognitionLanguage, string> = {
      ar: 'ar-SA',
      'ar-TN': 'ar-TN',
      fr: 'fr-FR',
      'fr-FR': 'fr-FR',
      en: 'en-US',
      'en-US': 'en-US',
    };
    return langMap[lang] || 'en-US';
  }, []);

  const setLanguage = useCallback((lang: RecognitionLanguage) => {
    setCurrentLanguageState(lang);
    localStorage.setItem('accessibility-language', lang);
  }, []);

  const startListening = useCallback(
    (options: RecognitionOptions = {}) => {
      if (!recognitionRef.current || !isSupported) {
        setError('Speech recognition is not supported in your browser');
        return;
      }

      setError(null);
      const {
        language = currentLanguage,
        continuous = false,
        interimResults = true,
      } = options;

      const langCode = mapLanguageCode(language);

      recognitionRef.current.language = langCode;
      recognitionRef.current.continuous = continuous;
      recognitionRef.current.interimResults = interimResults;
      recognitionRef.current.maxAlternatives = 1;

      interimRef.current = '';

      recognitionRef.current.onstart = () => {
        setIsListening(true);
        setTranscript('');
        setInterimTranscript('');
        setError(null);
      };

      recognitionRef.current.onresult = (event: any) => {
        interimRef.current = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptSegment = event.results[i][0].transcript;

          if (event.results[i].isFinal) {
            setTranscript((prev) => {
              const updated = prev + (prev && !prev.endsWith(' ') ? ' ' : '') + transcriptSegment;
              if (options.onTranscript) {
                options.onTranscript(updated, true);
              }
              return updated;
            });
          } else {
            interimRef.current += transcriptSegment;
          }
        }

        setInterimTranscript(interimRef.current);
      };

      recognitionRef.current.onerror = (event: any) => {
        console.error('[useSpeechRecognition] Error:', event.error);
        setError(`Speech recognition error: ${event.error}`);
        setIsListening(false);
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
        setInterimTranscript('');
      };

      try {
        recognitionRef.current.start();
      } catch (err) {
        console.error('[useSpeechRecognition] Failed to start:', err);
        setError('Failed to start speech recognition');
      }
    },
    [isSupported, currentLanguage, mapLanguageCode]
  );

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (err) {
        console.error('[useSpeechRecognition] Error stopping:', err);
      }
      setIsListening(false);
    }
  }, []);

  const abort = useCallback(() => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (err) {
        console.error('[useSpeechRecognition] Error aborting:', err);
      }
      setIsListening(false);
      setTranscript('');
      setInterimTranscript('');
    }
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript('');
    setInterimTranscript('');
    interimRef.current = '';
  }, []);

  return {
    startListening,
    stopListening,
    abort,
    resetTranscript,
    transcript,
    interimTranscript,
    isListening,
    isSupported,
    currentLanguage,
    setLanguage,
    error,
  };
}
