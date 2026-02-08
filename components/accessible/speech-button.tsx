'use client';

import { Volume2, VolumeX } from 'lucide-react';
import { useSpeech } from '@/hooks/use-speech';
import { useCallback, useState, useEffect } from 'react';

interface SpeechButtonProps {
  fieldLabel?: string;
  fieldValue?: string;
  errorText?: string;
  helperText?: string;
  language?: string;
  className?: string;
  disabled?: boolean;
}

export function SpeechButton({
  fieldLabel = '',
  fieldValue = '',
  errorText = '',
  helperText = '',
  language,
  className = '',
  disabled = false,
}: SpeechButtonProps) {
  const { speak, stop, isSpeaking: checkSpeaking } = useSpeech();
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Monitor speech state
  useEffect(() => {
    const interval = setInterval(() => {
      setIsSpeaking(checkSpeaking());
    }, 100);

    return () => clearInterval(interval);
  }, [checkSpeaking]);

  const handleSpeech = useCallback(() => {
    if (isSpeaking) {
      stop();
      setIsSpeaking(false);
      return;
    }

    // Build text to read: label → helper → value → error
    const parts = [];

    if (fieldLabel) {
      parts.push(fieldLabel);
    }

    if (helperText) {
      parts.push(helperText);
    }

    if (fieldValue) {
      parts.push(`${fieldValue}`);
    }

    if (errorText) {
      parts.push(`Erreur: ${errorText}`);
    }

    const fullText = parts.filter(Boolean).join('. ');

    if (fullText) {
      speak(fullText, { language });
      setIsSpeaking(true);
    }
  }, [isSpeaking, speak, stop, fieldLabel, helperText, fieldValue, errorText, language]);

  return (
    <button
      type="button"
      onClick={handleSpeech}
      disabled={disabled}
      className={`inline-flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
        isSpeaking
          ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
          : 'bg-transparent text-muted-foreground hover:bg-muted'
      } disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${className}`}
      aria-label={isSpeaking ? 'Arrêter la lecture' : 'Lire le champ'}
      aria-pressed={isSpeaking}
      title={isSpeaking ? 'Arrêter la lecture' : 'Lire le champ'}
    >
      {isSpeaking ? (
        <VolumeX className="w-4 h-4" />
      ) : (
        <Volume2 className="w-4 h-4" />
      )}
    </button>
  );
}
