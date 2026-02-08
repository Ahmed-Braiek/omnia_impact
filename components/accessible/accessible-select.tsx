'use client';

import React, { forwardRef, useId } from 'react';
import { Volume2 } from 'lucide-react';
import { useSpeechSynthesis } from '@/hooks/use-speech-synthesis';
import { cn } from '@/lib/utils';

interface AccessibleSelectProps
  extends React.ComponentPropsWithoutRef<'select'> {
  label: string;
  options: Array<{ value: string; label: string }>;
  helperText?: string;
  error?: string;
  required?: boolean;
  placeholder?: string;
  withVoiceControls?: boolean;
  language?: string;
}

/**
 * Accessible select component with label, helper text, error handling, and speaker button
 */
export const AccessibleSelect = forwardRef<
  HTMLSelectElement,
  AccessibleSelectProps
>(
  (
    {
      label,
      options,
      helperText,
      error,
      required,
      placeholder,
      className,
      withVoiceControls = true,
      language = 'ar-TN',
      value,
      ...props
    },
    ref,
  ) => {
    const inputId = useId();
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    const { speak, stop: stopSpeaking, isSpeaking } = useSpeechSynthesis();

    const ariaDescribedBy = [
      helperText ? helperId : null,
      error ? errorId : null,
    ]
      .filter(Boolean)
      .join(' ');

    const handleReadField = () => {
      if (isSpeaking) {
        stopSpeaking();
        return;
      }
      const parts: string[] = [];
      parts.push(label);
      // Find selected option label
      const selectedOpt = options.find((o) => o.value === value);
      if (selectedOpt) {
        parts.push(`valeur selectionnee : ${selectedOpt.label}`);
      }
      if (helperText) parts.push(helperText);
      if (error) parts.push(`erreur : ${error}`);

      const textToRead = parts.join('. ');
      if (textToRead) {
        speak(textToRead, { language });
      }
    };

    return (
      <div className="w-full">
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-foreground"
          >
            {label}
            {required && (
              <span className="ml-1 text-red-600" aria-label="champ obligatoire">
                *
              </span>
            )}
          </label>

          {withVoiceControls && (
            <button
              type="button"
              onClick={handleReadField}
              className={`p-1.5 rounded-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isSpeaking
                  ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                  : 'bg-muted text-muted-foreground hover:bg-border hover:text-foreground'
              }`}
              title={isSpeaking ? 'Arreter la lecture' : `Lire ${label}`}
              aria-label={isSpeaking ? 'Arreter la lecture' : `Lire ${label}`}
            >
              <Volume2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <select
          ref={ref}
          id={inputId}
          value={value}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            error && 'border-red-500 focus-visible:ring-red-500',
            className,
          )}
          required={required}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={ariaDescribedBy || undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {helperText && !error && (
          <p id={helperId} className="mt-1.5 text-xs text-muted-foreground">
            {helperText}
          </p>
        )}

        {error && (
          <p
            id={errorId}
            className="mt-1.5 text-xs text-red-600 font-medium"
            role="alert"
          >
            {error}
          </p>
        )}
      </div>
    );
  },
);

AccessibleSelect.displayName = 'AccessibleSelect';
