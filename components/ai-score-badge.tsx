'use client';

import { useState } from 'react';
import {
  getAIScoreInfo,
  getAIScoreIcon,
  type AIScoreLevel,
} from '@/lib/utils/ai-score';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';
import { AlertCircle, TrendingUp } from 'lucide-react';

interface AIScoreBadgeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
  showTooltip?: boolean;
  className?: string;
  factors?: string[];
}

export function AIScoreBadge({
  score,
  size = 'md',
  showLabel = true,
  showTooltip = true,
  className = '',
  factors,
}: AIScoreBadgeProps) {
  const [showDetails, setShowDetails] = useState(false);
  const info = getAIScoreInfo(score);
  const icon = getAIScoreIcon(info.level);

  const sizeClasses = {
    sm: 'text-xs px-2 py-1',
    md: 'text-sm px-3 py-2',
    lg: 'text-base px-4 py-3',
  };

  const Badge = (
    <div
      className={`inline-flex items-center gap-2 rounded-full font-semibold transition-all cursor-pointer ${info.bgColor} ${info.color} border ${info.borderColor} ${sizeClasses[size]} ${className}`}
    >
      <span>{icon}</span>
      <span>
        {score}
        {showLabel && <span className="ml-1 font-medium">{info.label}</span>}
      </span>
      {size === 'lg' && <TrendingUp className="w-4 h-4" />}
    </div>
  );

  if (!showTooltip) {
    return Badge;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>{Badge}</TooltipTrigger>
        <TooltipContent side="right" className="max-w-xs">
          <div className="space-y-2">
            <div className="font-bold text-base">{info.label} Priorité</div>
            <p className="text-sm">{info.description}</p>
            {factors && factors.length > 0 && (
              <div className="mt-3 pt-3 border-t border-white/20">
                <p className="text-xs font-semibold mb-2">Facteurs:</p>
                <ul className="text-xs space-y-1">
                  {factors.slice(0, 4).map((factor, i) => (
                    <li key={i} className="flex gap-2">
                      <span>•</span>
                      <span>{factor}</span>
                    </li>
                  ))}
                  {factors.length > 4 && (
                    <li className="text-white/70">
                      +{factors.length - 4} autre(s)
                    </li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}

/**
 * Score legend component showing all levels
 */
export function AIScoreLegend() {
  const levels: AIScoreLevel[] = ['faible', 'modéré', 'élevé', 'critique'];
  const ranges = [
    { range: '0-30', level: 'faible' },
    { range: '31-60', level: 'modéré' },
    { range: '61-85', level: 'élevé' },
    { range: '86-100', level: 'critique' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {ranges.map(({ range, level }) => {
        const info = getAIScoreInfo(parseInt(range.split('-')[0]));
        return (
          <div
            key={level}
            className={`rounded-lg p-3 text-center border ${info.bgColor} ${info.borderColor}`}
          >
            <p className={`text-xs font-semibold ${info.color} mb-1`}>
              {info.label}
            </p>
            <p className="text-xs text-muted-foreground">{range}</p>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Detailed score card with analysis
 */
interface AIScoreCardProps {
  score: number;
  factors?: string[];
  showRecommendation?: boolean;
}

export function AIScoreCard({
  score,
  factors = [],
  showRecommendation = true,
}: AIScoreCardProps) {
  const info = getAIScoreInfo(score);

  return (
    <div
      className={`rounded-xl p-6 border ${info.bgColor} ${info.borderColor} space-y-4`}
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-bold text-lg">Score IA</h3>
          <p className={`text-sm ${info.color}`}>{info.label} priorité</p>
        </div>
        <div className={`text-4xl font-bold ${info.color}`}>{score}</div>
      </div>

      {/* Description */}
      <p className="text-sm text-foreground">{info.description}</p>

      {/* Factors */}
      {factors.length > 0 && (
        <div className="space-y-2">
          <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Facteurs de risque
          </h4>
          <ul className="text-sm space-y-1">
            {factors.map((factor, i) => (
              <li key={i} className="flex gap-2 text-muted-foreground">
                <span className="text-primary">•</span>
                <span>{factor}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Recommendation */}
      {showRecommendation && (
        <div className="bg-white/50 rounded-lg p-3 text-sm">
          <p className="font-semibold text-foreground mb-1">Recommandation:</p>
          <p className="text-muted-foreground">
            {info.priority === 'critical' &&
              'Visite hebdomadaire requise. Coordination avec services sociaux.'}
            {info.priority === 'high' &&
              'Visite mensuelle minimale. Suivi médical recommandé.'}
            {info.priority === 'medium' &&
              'Visite trimestrielle. Aide alimentaire régulière.'}
            {info.priority === 'low' &&
              'Suivi annuel. Situation stable mais à maintenir.'}
          </p>
        </div>
      )}

      {/* Visual Score Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-xs font-medium">
          <span>Progression</span>
          <span>{score}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              info.priority === 'critical'
                ? 'bg-destructive'
                : info.priority === 'high'
                  ? 'bg-orange-500'
                  : info.priority === 'medium'
                    ? 'bg-blue-500'
                    : 'bg-green-500'
            }`}
            style={{ width: `${score}%` }}
          />
        </div>
      </div>
    </div>
  );
}
