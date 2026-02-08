'use client';

import { AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ConfirmModeSwitchModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

/**
 * Modal for confirming mode switch with data loss warning
 * Prevents accidental loss of user selection when switching between
 * auto and manual selection modes
 */
export function ConfirmModeSwitchModal({
  isOpen,
  onConfirm,
  onCancel,
}: ConfirmModeSwitchModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl max-w-sm w-full mx-4 p-6 space-y-4">
        {/* Icon */}
        <div className="flex items-center justify-center">
          <div className="w-12 h-12 bg-warning/10 rounded-full flex items-center justify-center">
            <AlertCircle className="w-6 h-6 text-warning" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold text-center text-foreground">
          Changer le mode de sélection ?
        </h2>

        {/* Message */}
        <p className="text-sm text-muted-foreground text-center">
          Changer le mode effacera la sélection actuelle. Cette action ne peut pas être annulée.
        </p>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onCancel} className="flex-1 bg-transparent">
            Annuler
          </Button>
          <Button onClick={onConfirm} className="flex-1">
            Confirmer
          </Button>
        </div>
      </div>
    </div>
  );
}
