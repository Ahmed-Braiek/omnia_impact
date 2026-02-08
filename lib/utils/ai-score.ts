/**
 * AI Score Utilities
 * Handles calculation, categorization, and visualization of AI priority scores
 */

import type { Family } from '@/data/mockFamilies';

export type AIScoreLevel = 'faible' | 'modéré' | 'élevé' | 'critique';

export interface AIScoreInfo {
  score: number;
  level: AIScoreLevel;
  label: string;
  color: string;
  bgColor: string;
  borderColor: string;
  description: string;
  factors: string[];
  priority: 'low' | 'medium' | 'high' | 'critical';
}

/**
 * Get AI score level based on score value
 */
export function getAIScoreLevel(score: number): AIScoreLevel {
  if (score >= 86) return 'critique';
  if (score >= 61) return 'élevé';
  if (score >= 31) return 'modéré';
  return 'faible';
}

/**
 * Get comprehensive AI score information
 */
export function getAIScoreInfo(score: number): AIScoreInfo {
  const level = getAIScoreLevel(score);

  const infoMap: Record<AIScoreLevel, Omit<AIScoreInfo, 'score' | 'level'>> = {
    faible: {
      label: 'Faible',
      color: 'text-green-700',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      description: 'Situation stable',
      factors: [
        'Famille indépendante',
        'Revenus stables',
        'Pas de handicap majeur',
        'Accès aux services',
      ],
      priority: 'low',
    },
    modéré: {
      label: 'Modéré',
      color: 'text-blue-700',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      description: 'Suivi régulier recommandé',
      factors: [
        'Situation économique faible',
        'Enfants en bas âge',
        'Accès limité aux services',
        'Besoin de soutien occasionnel',
      ],
      priority: 'medium',
    },
    élevé: {
      label: 'Élevé',
      color: 'text-orange-700',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200',
      description: 'Suivi rapproché nécessaire',
      factors: [
        'Maladie chronique présente',
        'Personnes âgées',
        'Handicap ou mobilité réduite',
        'Revenu très faible',
        'Enfants vulnérables',
      ],
      priority: 'high',
    },
    critique: {
      label: 'Critique',
      color: 'text-destructive',
      bgColor: 'bg-destructive/10',
      borderColor: 'border-destructive',
      description: 'Intervention immédiate requise',
      factors: [
        'Situation médicale grave',
        'Handicap multiple',
        'Famille très nombreuse',
        'Précarité extrême',
        'Enfants sans-abri ou malnutris',
        'Situation humanitaire urgente',
      ],
      priority: 'critical',
    },
  };

  return {
    score,
    level,
    ...infoMap[level],
  };
}

/**
 * Calculate AI score factors for a family
 */
export function analyzeFamily(family: Family): string[] {
  const factors: string[] = [];

  // Medical factors
  if (family.chronicDiseases) {
    factors.push('Maladie chronique présente');
  }
  if (family.disabilities) {
    factors.push('Handicap ou mobilité réduite');
  }
  if (family.medicalNeeds && family.medicalNeeds.length > 0) {
    factors.push(`Besoins médicaux: ${family.medicalNeeds}`);
  }

  // Family composition factors
  if (family.childrenUnder6 > 0) {
    factors.push(
      `Enfants en bas âge: ${family.childrenUnder6} enfant(s) < 6 ans`
    );
  }
  if (family.elderlyMembers > 0) {
    factors.push(
      `Personnes âgées: ${family.elderlyMembers} personne(s) âgée(s)`
    );
  }
  if (family.numberOfMembers >= 7) {
    factors.push(`Grande famille: ${family.numberOfMembers} membres`);
  }

  // Status factors
  if (family.status === 'paused') {
    factors.push('Suivis actuellement pausé');
  }
  if (family.status === 'inactive') {
    factors.push('Famille inactive');
  }

  // Location factors
  if (family.gouvernorat === 'Tataouine' || family.gouvernorat === 'Médenine') {
    factors.push('Région isolée (accès difficile)');
  }

  // Visit frequency factors
  if (family.aiScore >= 80) {
    factors.push('Visite hebdomadaire recommandée');
  } else if (family.aiScore >= 60) {
    factors.push('Visite mensuelle recommandée');
  } else if (family.aiScore >= 30) {
    factors.push('Visite trimestrielle');
  }

  return factors;
}

/**
 * Format AI score with label
 */
export function formatAIScore(score: number): string {
  const level = getAIScoreLevel(score);
  return `${score}/100 (${level.charAt(0).toUpperCase() + level.slice(1)})`;
}

/**
 * Get appropriate icon/emoji for score level
 */
export function getAIScoreIcon(level: AIScoreLevel): string {
  const icons: Record<AIScoreLevel, string> = {
    faible: '✅',
    modéré: '⚠️',
    élevé: '🔴',
    critique: '🚨',
  };
  return icons[level];
}

/**
 * Get priority color classes for styling
 */
export function getPriorityClasses(score: number): {
  bg: string;
  text: string;
  border: string;
  badge: string;
} {
  const info = getAIScoreInfo(score);

  return {
    bg: info.bgColor,
    text: info.color,
    border: info.borderColor,
    badge: `${info.bgColor} ${info.color} border ${info.borderColor}`,
  };
}
