'use client';

import { useRef, useState, useEffect } from 'react';
import { Mic, Volume2, Loader, Square } from 'lucide-react';
import { useSpeechSynthesis } from '@/hooks/use-speech-synthesis';
import { useSpeechRecognition } from '@/hooks/use-speech-recognition';
import { useAutoDirection } from '@/hooks/use-auto-direction';

interface FieldVoiceControlsProps {
  fieldId: string;
  fieldValue: string;
  fieldLabel?: string;
  fieldError?: string;
  fieldHelper?: string;
  onValueChange: (value: string) => void;
  hideVoiceRecognition?: boolean;
  isPassword?: boolean;
  language?: string;
}

export function FieldVoiceControls({
  fieldId,
  fieldValue,
  fieldLabel = '',
  fieldError = '',
  fieldHelper = '',
  onValueChange,
  hideVoiceRecognition = false,
  isPassword = false,
  language = 'ar-TN',
}: FieldVoiceControlsProps) {
  const { speak, stop: stopSpeaking, isSpeaking } = useSpeechSynthesis();
  const { startListening, stopListening, isListening, isSupported } =
    useSpeechRecognition();
  const direction = useAutoDirection(fieldValue);
  const [showToast, setShowToast] = useState(false);
  const [toastText, setToastText] = useState('');
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Apply auto direction to the field
  useEffect(() => {
    const field = document.getElementById(fieldId);
    if (field) {
      field.setAttribute('dir', direction);
    }
  }, [direction, fieldId]);

  const showMessage = (message: string) => {
    setToastText(message);
    setShowToast(true);
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setShowToast(false);
    }, 3000);
  };

  const handleReadField = () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }
    const parts: string[] = [];
    if (fieldLabel) parts.push(fieldLabel);
    if (fieldHelper) parts.push(fieldHelper);
    if (fieldValue && !isPassword) parts.push(`contient ${fieldValue}`);
    if (fieldError) parts.push(`erreur : ${fieldError}`);

    const textToRead = parts.join('. ');
    if (textToRead) {
      speak(textToRead, { language });
    }
  };

  const handleStartMic = () => {
    if (isListening) {
      stopListening();
      return;
    }

    startListening({
      language: language === 'ar-TN' ? 'ar' : language,
      continuous: false,
      interimResults: true,
      onTranscript: (text: string) => {
        onValueChange(text);
        showMessage('Texte ajoute.');
      },
    });
  };

  // Determine if mic should show (not hidden AND not a non-dictable field)
  const showMic = !hideVoiceRecognition && isSupported;

  return (
    <div className="flex items-center gap-1.5">
      {/* Speaker Button - Read field */}
      <button
        type="button"
        onClick={handleReadField}
        className={`p-1.5 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
          isSpeaking
            ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
            : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
        }`}
        title={isSpeaking ? 'Arreter la lecture' : `Lire ${fieldLabel || 'ce champ'}`}
        aria-label={isSpeaking ? 'Arreter la lecture' : `Lire ${fieldLabel || 'ce champ'}`}
      >
        <Volume2 className="w-4 h-4" />
      </button>

      {/* Microphone Button - Dictation */}
      {showMic && (
        <button
          type="button"
          onClick={handleStartMic}
          className={`p-1.5 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
            isListening
              ? 'bg-red-100 text-red-600 hover:bg-red-200 animate-pulse'
              : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
          }`}
          title={isListening ? "Arreter l'ecoute" : `Dicter pour ${fieldLabel || 'ce champ'}`}
          aria-label={isListening ? "Arreter l'ecoute" : 'Dicter'}
          aria-pressed={isListening}
        >
          {isListening ? (
            <Square className="w-4 h-4" />
          ) : (
            <Mic className="w-4 h-4" />
          )}
        </button>
      )}

      {/* Listening indicator */}
      {isListening && (
        <span className="text-xs text-red-600 font-medium animate-pulse" aria-live="polite">
          Ecoute...
        </span>
      )}

      {/* Toast notification */}
      {showToast && (
        <div
          className="fixed bottom-20 left-1/2 -translate-x-1/2 bg-green-600 text-green-50 px-4 py-2 rounded-lg text-sm font-medium shadow-lg z-[100] animate-in fade-in slide-in-from-bottom-4"
          role="status"
          aria-live="polite"
        >
          {toastText}
        </div>
      )}
    </div>
  );
}
