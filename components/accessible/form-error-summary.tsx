'use client';

import { useEffect, useRef } from 'react';
import { AlertCircle } from 'lucide-react';

interface FormErrorSummaryProps {
  errors: Record<string, string>;
  onFieldClick?: (fieldName: string) => void;
}

/**
 * Accessible form error summary component
 * Shows all form errors at the top and can focus on individual field errors
 */
export function FormErrorSummary({
  errors,
  onFieldClick,
}: FormErrorSummaryProps) {
  const summaryRef = useRef<HTMLDivElement>(null);
  const hasErrors = Object.keys(errors).length > 0;

  // Focus and announce errors when they appear
  useEffect(() => {
    if (hasErrors && summaryRef.current) {
      summaryRef.current.focus();
      // Announce to screen readers
      const announcer = document.createElement('div');
      announcer.setAttribute('role', 'alert');
      announcer.setAttribute('aria-live', 'assertive');
      announcer.className = 'sr-only';
      announcer.textContent = `Erreurs de formulaire: ${Object.values(errors).join(', ')}`;
      document.body.appendChild(announcer);
      setTimeout(() => announcer.remove(), 1000);
    }
  }, [errors, hasErrors]);

  if (!hasErrors) {
    return null;
  }

  const errorList = Object.entries(errors);

  return (
    <div
      ref={summaryRef}
      role="alert"
      aria-live="assertive"
      aria-atomic="true"
      tabIndex={-1}
      className="mb-6 rounded-lg border border-red-200 bg-red-50 p-4"
    >
      <div className="flex items-start gap-3">
        <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-semibold text-red-900 mb-2">
            Veuillez corriger les champs suivants:
          </h3>
          <ul className="space-y-1.5">
            {errorList.map(([fieldName, message]) => (
              <li key={fieldName}>
                <button
                  type="button"
                  onClick={() => {
                    onFieldClick?.(fieldName);
                    // Focus the field if it exists
                    const field = document.getElementById(fieldName);
                    if (field) {
                      field.focus();
                    }
                  }}
                  className="text-sm text-red-700 hover:text-red-800 hover:underline font-medium text-left"
                >
                  {message}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
