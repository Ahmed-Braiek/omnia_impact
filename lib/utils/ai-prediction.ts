export type RiskLevel = 'critical' | 'high' | 'normal';

export interface FamilyVulnerabilityFactors {
  numberOfMembers: number;
  childrenUnder6: number;
  elderlyMembers: number;
  chronicDiseases: boolean;
  disabilities: boolean;
  medicalNeeds?: string;
  distanceKm?: number;
}

export interface PredictionResult {
  riskLevel: RiskLevel;
  score: number;
  factors: string[];
  confidence: number;
}

export function calculateAIPrediction(data: FamilyVulnerabilityFactors): PredictionResult {
  let score = 50; // Base score (neutral)
  const factors: string[] = [];

  // Age vulnerability - elderly
  if (data.elderlyMembers > 0) {
    score += data.elderlyMembers * 15;
    factors.push(`${data.elderlyMembers} membre(s) âgé(s) (+${data.elderlyMembers * 15}pts)`);
  }

  // Age vulnerability - children under 6
  if (data.childrenUnder6 > 0) {
    score += data.childrenUnder6 * 12;
    factors.push(`${data.childrenUnder6} enfant(s) en bas âge (+${data.childrenUnder6 * 12}pts)`);
  }

  // Health conditions
  if (data.chronicDiseases) {
    score += 20;
    factors.push('Maladies chroniques présentes (+20pts)');
  }

  // Disabilities
  if (data.disabilities) {
    score += 15;
    factors.push('Personnes en situation de handicap (+15pts)');
  }

  // Family size
  if (data.numberOfMembers > 6) {
    score += 10;
    factors.push('Famille nombreuse (+10pts)');
  }

  // Medical needs complexity
  if (data.medicalNeeds && data.medicalNeeds.toLowerCase().includes('critique')) {
    score += 10;
    factors.push('Besoins médicaux critiques (+10pts)');
  }

  // Accessibility (distance)
  if (data.distanceKm && data.distanceKm > 50) {
    score += 5;
    factors.push('Zone d\'accès difficile (+5pts)');
  }

  // Ensure score is between 0 and 100
  score = Math.min(100, Math.max(0, score));

  // Determine risk level based on score
  let riskLevel: RiskLevel = 'normal';
  if (score >= 80) {
    riskLevel = 'critical';
  } else if (score >= 60) {
    riskLevel = 'high';
  }

  // Default factors if none identified
  if (factors.length === 0) {
    factors.push('Situation stable');
  }

  // Calculate confidence (higher is better)
  const confidence = Math.min(100, 70 + (Math.abs(score - 50) / 50) * 30);

  return {
    riskLevel,
    score,
    factors,
    confidence: Math.round(confidence),
  };
}

export function getRiskColor(level: RiskLevel): string {
  switch (level) {
    case 'critical':
      return '#EF4444'; // red
    case 'high':
      return '#F97316'; // orange
    case 'normal':
      return '#22C55E'; // green
    default:
      return '#6B7280'; // gray
  }
}

export function getRiskLabel(level: RiskLevel): string {
  switch (level) {
    case 'critical':
      return 'Critique';
    case 'high':
      return 'Élevé';
    case 'normal':
      return 'Normal';
    default:
      return 'Inconnu';
  }
}

export function getRiskDescription(level: RiskLevel): string {
  switch (level) {
    case 'critical':
      return 'Visite urgente recommandée. Priorité maximale pour intervention immédiate.';
    case 'high':
      return 'Visite planifiée bientôt recommandée. Suivi régulier et support augmenté.';
    case 'normal':
      return 'Situation stable. Suivi standard suffisant avec visites périodiques.';
    default:
      return 'Évaluation non disponible.';
  }
}
