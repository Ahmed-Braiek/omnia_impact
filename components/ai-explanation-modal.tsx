'use client';

import { useTranslation } from '@/hooks/use-translation';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AIExplanationModalProps {
  isOpen: boolean;
  onClose: () => void;
  familyId?: string;
}

export function AIExplanationModal({
  isOpen,
  onClose,
  familyId,
}: AIExplanationModalProps) {
  const t = useTranslation();

  if (!isOpen) return null;

  // Mock factors with weights for visualization
  const factors = [
    { label: t('ai.medicalNeeds'), weight: 35, bar: 'bg-critical' },
    { label: t('ai.daysSinceVisit'), weight: 25, bar: 'bg-high' },
    { label: t('ai.familySize'), weight: 15, bar: 'bg-secondary' },
    { label: t('ai.vulnerablePeople'), weight: 20, bar: 'bg-high' },
    { label: t('ai.manualFlagging'), weight: 5, bar: 'bg-muted' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-foreground">
            {t('ai.howCalculated')}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-foreground" />
          </button>
        </div>

        {/* Explanation Text */}
        <p className="text-muted-foreground mb-8">
          {t('ai.scoreExplanation')}
        </p>

        {/* Contributing Factors */}
        <div className="mb-8">
          <h3 className="text-lg font-semibold text-foreground mb-6">
            {t('ai.contributingFactors')}
          </h3>

          <div className="space-y-6">
            {factors.map((factor, index) => (
              <div key={index}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">
                    {factor.label}
                  </span>
                  <span className="text-sm font-bold text-primary">
                    {factor.weight}%
                  </span>
                </div>
                <div className="w-full h-3 bg-muted rounded-full overflow-hidden">
                  <div
                    className={`h-full ${factor.bar} rounded-full transition-all`}
                    style={{ width: `${factor.weight}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ethical Disclaimer */}
        <div className="bg-muted/50 border border-border rounded-xl p-4 mb-6">
          <p className="text-sm text-foreground leading-relaxed">
            {t('ai.ethicalDisclaimer')}
          </p>
        </div>

        {/* Close Button */}
        <Button
          onClick={onClose}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold h-12"
        >
          {t('common.close')}
        </Button>
      </div>
    </div>
  );
}
