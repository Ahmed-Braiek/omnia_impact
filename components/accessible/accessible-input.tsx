'use client';

import React, { forwardRef, useId, useState } from 'react';
import { useAutoDirection } from '@/hooks/use-accessibility';
import { FieldVoiceControls } from './field-voice-complete';
import { cn } from '@/lib/utils';

interface AccessibleInputProps
  extends React.ComponentPropsWithoutRef<'input'> {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  description?: string;
  onReadAloud?: () => void;
  withVoiceControls?: boolean;
  hideVoiceRecognition?: boolean;
  language?: string;
}

/**
 * Accessible input component with label, helper text, error handling, and auto-direction
 */
export const AccessibleInput = forwardRef<HTMLInputElement, AccessibleInputProps>(
  (
    {
      label,
      helperText,
      error,
      required,
      description,
      value,
      onReadAloud,
      onChange,
      className,
      withVoiceControls = true,
      hideVoiceRecognition = false,
      language = 'ar-TN',
      type = 'text',
      ...props
    },
    ref,
  ) => {
    const inputId = useId();
    const errorId = `${inputId}-error`;
    const helperId = `${inputId}-helper`;
    const descId = `${inputId}-desc`;

    const direction = useAutoDirection(String(value || ''));

    const ariaDescribedBy = [
      helperText ? helperId : null,
      error ? errorId : null,
      description ? descId : null,
    ]
      .filter(Boolean)
      .join(' ');

    const handleValueChange = (newValue: string) => {
      const fakeEvent = {
        target: { value: newValue },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(fakeEvent);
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
              <span
                className="ml-1 text-red-600"
                aria-label="champ obligatoire"
              >
                *
              </span>
            )}
          </label>
          {/* Voice Controls */}
          {withVoiceControls && (
            <FieldVoiceControls
              fieldId={inputId}
              fieldValue={String(value || '')}
              fieldLabel={label}
              fieldError={error}
              fieldHelper={helperText}
              onValueChange={handleValueChange}
              hideVoiceRecognition={hideVoiceRecognition || type === 'password'}
              isPassword={type === 'password'}
              language={language}
            />
          )}
          {!withVoiceControls && onReadAloud && (
            <button
              type="button"
              onClick={onReadAloud}
              className="text-xs text-blue-600 hover:text-blue-700 font-medium"
              title="Lire à haute voix"
              aria-label={`Lire le champ ${label} à haute voix`}
            >
              🔊 Lire
            </button>
          )}
        </div>

        <input
          ref={ref}
          id={inputId}
          type={type}
          className={cn(
            'flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm',
            error && 'border-red-500 focus-visible:ring-red-500',
            className,
          )}
          value={value}
          onChange={onChange}
          required={required}
          aria-required={required}
          aria-invalid={!!error}
          aria-describedby={ariaDescribedBy || undefined}
          dir={direction}
          {...props}
        />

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

        {description && (
          <p id={descId} className="mt-1.5 text-xs text-gray-500">
            {description}
          </p>
        )}
      </div>
    );
  },
);

AccessibleInput.displayName = 'AccessibleInput';
