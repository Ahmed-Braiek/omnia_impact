'use client';

import React, { forwardRef, useId } from 'react';
import { useAutoDirection } from '@/hooks/use-accessibility';
import { FieldVoiceControls } from './field-voice-complete';
import { cn } from '@/lib/utils';

interface AccessibleTextareaProps
  extends React.ComponentPropsWithoutRef<'textarea'> {
  label: string;
  helperText?: string;
  error?: string;
  required?: boolean;
  description?: string;
  withVoiceControls?: boolean;
  language?: string;
}

/**
 * Accessible textarea component with label, helper text, error handling, voice controls, and auto-direction
 */
export const AccessibleTextarea = forwardRef<
  HTMLTextAreaElement,
  AccessibleTextareaProps
>(
  (
    {
      label,
      helperText,
      error,
      required,
      description,
      value,
      onChange,
      className,
      withVoiceControls = true,
      language = 'ar-TN',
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
      } as React.ChangeEvent<HTMLTextAreaElement>;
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
          {withVoiceControls && (
            <FieldVoiceControls
              fieldId={inputId}
              fieldValue={String(value || '')}
              fieldLabel={label}
              fieldError={error}
              fieldHelper={helperText}
              onValueChange={handleValueChange}
              language={language}
            />
          )}
        </div>

        <textarea
          ref={ref}
          id={inputId}
          className={cn(
            'flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none md:text-sm',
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
          <p id={descId} className="mt-1.5 text-xs text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    );
  },
);

AccessibleTextarea.displayName = 'AccessibleTextarea';
