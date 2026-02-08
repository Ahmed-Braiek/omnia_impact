'use client';

import { useState, useEffect } from 'react';
import { Zap, AlertTriangle, TrendingDown, TrendingUp, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AIPredictionModalProps {
  isOpen: boolean;
  onClose: () => void;
  familyData?: {
    numberOfMembers: number;
    childrenUnder6: number;
    elderlyMembers: number;
    chronicDiseases: boolean;
    disabilities: boolean;
  };
}

type RiskLevel = 'critical' | 'high' | 'normal';

interface PredictionResult {
  riskLevel: RiskLevel;
  score: number;
  factors: string[];
}

const getRiskColor = (level: RiskLevel): string => {
  switch (level) {
    case 'critical':
      return '#EF4444';
    case 'high':
      return '#F97316';
    case 'normal':
      return '#22C55E';
  }
};

const getRiskLabel = (level: RiskLevel): string => {
  switch (level) {
    case 'critical':
      return 'Critique';
    case 'high':
      return 'Élevé';
    case 'normal':
      return 'Normal';
  }
};

const getRiskIcon = (level: RiskLevel) => {
  switch (level) {
    case 'critical':
      return <AlertTriangle className="w-8 h-8" />;
    case 'high':
      return <TrendingUp className="w-8 h-8" />;
    case 'normal':
      return <TrendingDown className="w-8 h-8" />;
  }
};

export function AIPredictionModal({
  isOpen,
  onClose,
  familyData = {
    numberOfMembers: 4,
    childrenUnder6: 1,
    elderlyMembers: 1,
    chronicDiseases: false,
    disabilities: false,
  },
}: AIPredictionModalProps) {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setIsAnalyzing(true);
      setPrediction(null);
      return;
    }

    // Simulate AI analysis with delay
    const timer = setTimeout(() => {
      const result = calculateAIPrediction(familyData);
      setPrediction(result);
      setIsAnalyzing(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isOpen, familyData]);

  const calculateAIPrediction = (data: typeof familyData): PredictionResult => {
    let score = 50; // Base score
    const factors: string[] = [];

    // Age vulnerability
    if (data.elderlyMembers > 0) {
      score += data.elderlyMembers * 15;
      factors.push(`${data.elderlyMembers} membre(s) âgé(s)`);
    }

    // Children vulnerability
    if (data.childrenUnder6 > 0) {
      score += data.childrenUnder6 * 12;
      factors.push(`${data.childrenUnder6} enfant(s) en bas âge`);
    }

    // Health conditions
    if (data.chronicDiseases) {
      score += 20;
      factors.push('Maladies chroniques présentes');
    }

    // Disabilities
    if (data.disabilities) {
      score += 15;
      factors.push('Personnes en situation de handicap');
    }

    // Family size
    if (data.numberOfMembers > 6) {
      score += 10;
      factors.push('Famille nombreuse');
    }

    // Determine risk level
    let riskLevel: RiskLevel = 'normal';
    if (score >= 80) {
      riskLevel = 'critical';
    } else if (score >= 60) {
      riskLevel = 'high';
    }

    return {
      riskLevel,
      score: Math.min(100, score),
      factors: factors.length > 0 ? factors : ['Situation stable'],
    };
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-sm w-full shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-primary/80 px-6 py-8 text-white">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-6 h-6" />
            <h2 className="text-2xl font-bold">Analyse IA en cours</h2>
          </div>
          <p className="text-sm text-white/90">Évaluation du niveau de priorité</p>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          {isAnalyzing ? (
            <div className="flex flex-col items-center justify-center py-12">
              <div className="relative w-16 h-16 mb-6">
                <Loader2 className="w-16 h-16 text-primary animate-spin" />
              </div>
              <p className="text-lg font-medium text-foreground mb-2">Analyse en cours</p>
              <p className="text-sm text-muted-foreground text-center">
                Évaluation des facteurs de vulnérabilité...
              </p>
            </div>
          ) : prediction ? (
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Risk Score */}
              <div className="flex items-center justify-center gap-4">
                <div
                  className="w-24 h-24 rounded-full flex items-center justify-center text-white font-bold text-3xl"
                  style={{ backgroundColor: getRiskColor(prediction.riskLevel) }}
                >
                  {prediction.score}
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Niveau de priorité</p>
                  <div className="flex items-center gap-2">
                    <div style={{ color: getRiskColor(prediction.riskLevel) }}>
                      {getRiskIcon(prediction.riskLevel)}
                    </div>
                    <p
                      className="text-2xl font-bold"
                      style={{ color: getRiskColor(prediction.riskLevel) }}
                    >
                      {getRiskLabel(prediction.riskLevel)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Factors */}
              <div className="bg-muted rounded-xl p-4">
                <h3 className="text-sm font-semibold text-foreground mb-3">
                  Facteurs pris en compte:
                </h3>
                <ul className="space-y-2">
                  {prediction.factors.map((factor, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary font-bold text-lg leading-none mt-0.5">
                        •
                      </span>
                      <span className="text-sm text-foreground">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Recommendation */}
              <div
                className="p-4 rounded-xl border-2"
                style={{
                  backgroundColor: `${getRiskColor(prediction.riskLevel)}15`,
                  borderColor: getRiskColor(prediction.riskLevel),
                }}
              >
                <p className="text-sm font-medium" style={{ color: getRiskColor(prediction.riskLevel) }}>
                  {prediction.riskLevel === 'critical' &&
                    'Visite urgente recommandée. Priorité maximale.'}
                  {prediction.riskLevel === 'high' &&
                    'Visite planifiée bientôt recommandée. Suivi régulier.'}
                  {prediction.riskLevel === 'normal' &&
                    'Situation stable. Suivi standard suffisant.'}
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="bg-muted px-6 py-4 flex gap-3">
          <Button
            onClick={onClose}
            className="flex-1 bg-primary hover:bg-primary/90"
          >
            Continuer
          </Button>
          {isAnalyzing && (
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Annuler
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
