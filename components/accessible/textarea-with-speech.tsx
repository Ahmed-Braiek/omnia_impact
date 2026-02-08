'use client';

import React, { forwardRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { SpeechButton } from './speech-button';
import { cn } from '@/lib/utils';

interface TextareaWithSpeechProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
  enableSpeech?: boolean;
  speechLanguage?: string;
}

export const TextareaWithSpeech = forwardRef<
  HTMLTextAreaElement,
  TextareaWithSpeechProps
>(
  (
    {
      label,
      helperText,
      error,
      enableSpeech = true,
      speechLanguage,
      className,
      value,
      id,
      ...props
    },
    ref
  ) => {
    return (
      <div className="space-y-1">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-foreground"
          >
            {label}
            {props.required && <span className="text-red-600 ml-1">*</span>}
          </label>
        )}

        <div className="relative">
          <Textarea
            ref={ref}
            id={id}
            value={value}
            className={cn(
              'flex-1 bg-muted border-0 rounded-xl text-base pr-12',
              error && 'ring-2 ring-red-500',
              className
            )}
            aria-invalid={!!error}
            aria-describedby={error ? `${id}-error` : helperText ? `${id}-helper` : undefined}
            {...props}
          />

          {enableSpeech && (
            <div className="absolute top-2 right-2">
              <SpeechButton
                fieldLabel={label}
                fieldValue={String(value || '')}
                errorText={error}
                helperText={helperText}
                language={speechLanguage}
              />
            </div>
          )}
        </div>

        {helperText && !error && (
          <p id={`${id}-helper`} className="text-xs text-muted-foreground">
            {helperText}
          </p>
        )}

        {error && (
          <p id={`${id}-error`} className="text-xs text-red-600 font-medium">
            {error}
          </p>
        )}
      </div>
    );
  }
);

TextareaWithSpeech.displayName = 'TextareaWithSpeech';
