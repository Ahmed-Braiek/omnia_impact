'use client';

import { useState } from 'react';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { Brain, ChevronRight, Info } from 'lucide-react';
import { PriorityBadge } from '@/components/priority-badge';

interface AIInsightsPanelProps {
  priority: 'critical' | 'high' | 'normal';
  onViewDetails: () => void;
  onManualAdjustment?: (newPriority: 'critical' | 'high' | 'normal') => void;
  isAdministrator?: boolean;
  manuallyAdjusted?: boolean;
}

export function AIInsightsPanel({
  priority,
  onViewDetails,
  onManualAdjustment,
  isAdministrator = false,
  manuallyAdjusted = false,
}: AIInsightsPanelProps) {
  const t = useTranslation();
  const [showAdjustment, setShowAdjustment] = useState(false);

  const getRecommendedAction = () => {
    if (priority === 'critical') {
      return t('ai.medicalAidRecommended');
    }
    return t('ai.medicalAidRecommended');
  };

  return (
    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20 rounded-2xl p-6">
      {/* Header with AI Label */}
      <div className="flex items-start gap-3 mb-6">
        <div className="bg-primary/20 p-2 rounded-lg">
          <Brain className="w-5 h-5 text-primary" />
        </div>
        <div className="flex-1">
          <h3 className="text-lg font-bold text-foreground">
            {t('ai.insights')}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {t('ai.scoreExplanation')}
          </p>
        </div>
      </div>

      {/* Priority Score Card */}
      <div className="bg-white rounded-xl p-4 mb-6 border border-border">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-muted-foreground">
            {t('ai.urgencyScore')}
          </span>
          <span className="text-2xl font-bold text-primary">
            {priority === 'critical' ? '92' : priority === 'high' ? '68' : '42'}
            <span className="text-sm text-muted-foreground">/100</span>
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full ${
              priority === 'critical'
                ? 'bg-critical'
                : priority === 'high'
                  ? 'bg-high'
                  : 'bg-normal'
            }`}
            style={{
              width:
                priority === 'critical' ? '92%' : priority === 'high' ? '68%' : '42%',
            }}
          />
        </div>
      </div>

      {/* Priority Level */}
      <div className="mb-6 pb-6 border-b border-border">
        <p className="text-xs text-muted-foreground mb-3 font-medium">
          {t('priority.critical').toUpperCase()}
        </p>
        <PriorityBadge priority={priority} />
      </div>

      {/* Recommended Action */}
      <div className="bg-white rounded-xl p-4 mb-6 border border-border">
        <p className="text-xs text-muted-foreground mb-2 font-medium">
          {t('ai.recommendedAction')}
        </p>
        <p className="font-semibold text-foreground mb-2">
          {getRecommendedAction()}
        </p>
        <p className="text-sm text-muted-foreground">
          {t('ai.recommendedTimeframe')}
        </p>
      </div>

      {/* View Details Button */}
      <button
        onClick={onViewDetails}
        className="w-full flex items-center justify-between bg-primary/10 hover:bg-primary/20 text-primary font-semibold p-3 rounded-lg transition-colors mb-6"
      >
        <span>{t('ai.viewCalculation')}</span>
        <ChevronRight className="w-4 h-4" />
      </button>

      {/* Human Adjustment Section - Admin Only */}
      {isAdministrator && (
        <>
          <div className="border-t border-border pt-6">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm font-semibold text-foreground">
                ✋ {t('ai.humanAdjustment')}
              </span>
              <Info className="w-4 h-4 text-muted-foreground" />
            </div>

            {manuallyAdjusted && (
              <div className="bg-secondary/20 border border-secondary/30 rounded-lg p-3 mb-4">
                <p className="text-xs text-foreground font-medium">
                  {t('ai.manuallyAdjusted')}
                </p>
              </div>
            )}

            {!showAdjustment ? (
              <Button
                onClick={() => setShowAdjustment(true)}
                variant="outline"
                className="w-full border-primary/30 text-primary hover:bg-primary/10"
              >
                {priority === 'critical'
                  ? t('ai.removeUrgency')
                  : t('ai.markUrgent')}
              </Button>
            ) : (
              <div className="space-y-2">
                <Button
                  onClick={() => {
                    onManualAdjustment?.('critical');
                    setShowAdjustment(false);
                  }}
                  variant={priority === 'critical' ? 'default' : 'outline'}
                  className="w-full bg-critical hover:bg-critical/90 text-white"
                >
                  {t('ai.markUrgent')}
                </Button>
                <Button
                  onClick={() => {
                    onManualAdjustment?.('normal');
                    setShowAdjustment(false);
                  }}
                  variant={priority === 'normal' ? 'default' : 'outline'}
                  className="w-full"
                >
                  {t('ai.removeUrgency')}
                </Button>
                <Button
                  onClick={() => setShowAdjustment(false)}
                  variant="ghost"
                  className="w-full"
                >
                  {t('common.cancel')}
                </Button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
