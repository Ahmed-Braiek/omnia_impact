'use client';

import React, { forwardRef, useState, useEffect } from 'react';
import { FieldVoiceControls } from './field-voice-complete';
import { useAutoDirection } from '@/hooks/use-auto-direction';

interface AccessibleInputEnhancedProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label?: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  language?: string;
  hideVoiceControls?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export const AccessibleInputEnhanced = forwardRef<
  HTMLInputElement,
  AccessibleInputEnhancedProps
>(
  (
    {
      id,
      label,
      helperText,
      error,
      required,
      language = 'ar-TN',
      hideVoiceControls = false,
      value = '',
      onChange,
      className = '',
      type = 'text',
      ...props
    },
    ref
  ) => {
    const [internalValue, setInternalValue] = useState(value);
    const direction = useAutoDirection(internalValue.toString());

    // Sync with external value
    useEffect(() => {
      setInternalValue(value);
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setInternalValue(newValue);
      if (onChange) {
        onChange(e);
      }
    };

    const handleValueChange = (transcript: string) => {
      setInternalValue(transcript);
      const event = {
        target: {
          value: transcript,
        },
      } as React.ChangeEvent<HTMLInputElement>;
      if (onChange) {
        onChange(event);
      }
    };

    const isPassword = type === 'password';

    return (
      <div className="space-y-1">
        {label && (
          <div className="flex items-center justify-between">
            <label
              htmlFor={id}
              className="block text-sm font-medium text-foreground"
            >
              {label}
              {required && <span className="text-red-600 ml-1">*</span>}
              {required && (
                <span className="sr-only">Champ obligatoire</span>
              )}
            </label>

            {/* Voice Controls - always shown unless explicitly hidden */}
            {!hideVoiceControls && (
              <FieldVoiceControls
                fieldId={id}
                fieldValue={internalValue.toString()}
                fieldLabel={label}
                fieldError={error}
                fieldHelper={helperText}
                onValueChange={handleValueChange}
                hideVoiceRecognition={false}
                isPassword={isPassword}
                language={language}
              />
            )}
          </div>
        )}

        {helperText && (
          <p id={`${id}-helper`} className="text-xs text-muted-foreground">{helperText}</p>
        )}

        <input
          ref={ref}
          id={id}
          type={type}
          value={internalValue}
          onChange={handleChange}
          dir={direction}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={
            [
              helperText ? `${id}-helper` : null,
              error ? `${id}-error` : null,
            ]
              .filter(Boolean)
              .join(' ') || undefined
          }
          className={`flex-1 w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
            error
              ? 'border-red-500 bg-red-50'
              : 'border-input bg-background'
          } ${className}`}
          {...props}
        />

        {/* Error Message */}
        {error && (
          <div
            id={`${id}-error`}
            role="alert"
            className="text-xs text-red-600 mt-1 font-medium"
            aria-live="polite"
          >
            {error}
          </div>
        )}
      </div>
    );
  }
);

AccessibleInputEnhanced.displayName = 'AccessibleInputEnhanced';
