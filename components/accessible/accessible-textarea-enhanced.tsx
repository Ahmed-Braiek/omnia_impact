'use client';

import React, { forwardRef, useState } from 'react';
import { FieldVoiceControls } from './field-voice-controls';
import { useAutoDirection } from '@/hooks/use-auto-direction';

interface AccessibleTextareaEnhancedProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  language?: string;
  hideVoiceControls?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const AccessibleTextareaEnhanced = forwardRef<
  HTMLTextAreaElement,
  AccessibleTextareaEnhancedProps
>(
  (
    {
      id,
      label,
      helperText,
      error,
      required,
      language = 'fr-FR',
      hideVoiceControls = false,
      value = '',
      onChange,
      className = '',
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(value);
    const direction = useAutoDirection(internalValue.toString());

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      const newValue = e.target.value;
      setInternalValue(newValue);
      if (onChange) {
        onChange(e);
      }
    };

    const handleSpeechResult = (transcript: string) => {
      const newValue = internalValue ? `${internalValue} ${transcript}` : transcript;
      setInternalValue(newValue);
      const event = {
        target: {
          value: newValue,
        },
      } as React.ChangeEvent<HTMLTextAreaElement>;
      if (onChange) {
        onChange(event);
      }
    };

    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-gray-900"
          >
            {label}
            {required && <span className="text-red-600 ml-1">*</span>}
            {required && (
              <span className="sr-only">Champ obligatoire</span>
            )}
          </label>
        )}

        {helperText && (
          <p className="text-xs text-gray-600">{helperText}</p>
        )}

        <div className="flex gap-2 relative">
          <textarea
            ref={ref}
            id={id}
            value={internalValue}
            onChange={handleChange}
            dir={direction}
            aria-required={required}
            aria-invalid={!!error}
            aria-describedby={`${id}-helper ${id}-error`}
            className={`flex-1 px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none ${
              error
                ? 'border-red-500 bg-red-50'
                : 'border-gray-300 bg-white'
            } ${className}`}
            {...props}
          />

          {/* Voice Controls - positioned on the right */}
          {!hideVoiceControls && (
            <div className="flex flex-col justify-start pt-0 sticky top-0">
              <FieldVoiceControls
                fieldId={id}
                fieldLabel={label}
                fieldValue={internalValue.toString()}
                errorMessage={error}
                language={language}
                onSpeechResult={handleSpeechResult}
              />
            </div>
          )}
        </div>

        {/* Error Message */}
        {error && (
          <div
            id={`${id}-error`}
            role="alert"
            className="text-xs text-red-600 mt-1"
            aria-live="polite"
          >
            {error}
          </div>
        )}
      </div>
    );
  }
);

AccessibleTextareaEnhanced.displayName = 'AccessibleTextareaEnhanced';
