import type { Family, AIPriority, PriorityFactor, AIDecision } from "@/lib/types";
import { generateId } from "@/lib/db";

/**
 * AI-driven family prioritization system.
 *
 * Transparent, explainable, ethically safe.
 * - Uses ONLY socioeconomic / vulnerability indicators.
 * - Never uses race, religion, politics, or any protected attribute.
 * - Provides full factor breakdown so humans can audit and override.
 */

// Factor definitions with weights
const FACTORS = {
  householdSize: { weight: 0.08, max: 10 },
  childrenUnder6: { weight: 0.12, max: 5 },
  elderlyMembers: { weight: 0.10, max: 5 },
  chronicDiseases: { weight: 0.10, max: 1 },
  disabilities: { weight: 0.10, max: 1 },
  incomeLevel: { weight: 0.10, max: 3 },
  housingCondition: { weight: 0.08, max: 3 },
  foodInsecurity: { weight: 0.12, max: 3 },
  urgentNeeds: { weight: 0.08, max: 5 },
  daysSinceLastVisit: { weight: 0.07, max: 180 },
  domesticInstability: { weight: 0.05, max: 1 },
};

function normalizeValue(value: number, max: number): number {
  return Math.min(value / max, 1);
}

function getIncomeLevelScore(level?: string): number {
  switch (level) {
    case "none": return 3;
    case "very_low": return 2.5;
    case "low": return 1.5;
    case "medium": return 0.5;
    default: return 1.5; // default to mid if missing
  }
}

function getHousingScore(condition?: string): number {
  switch (condition) {
    case "homeless_risk": return 3;
    case "unsafe": return 2;
    case "rent": return 1;
    case "owned": return 0;
    default: return 1; // default to mid if missing
  }
}

function getFoodInsecurityScore(level?: string): number {
  switch (level) {
    case "severe": return 3;
    case "moderate": return 2;
    case "mild": return 1;
    case "none": return 0;
    default: return 1.5; // default if missing
  }
}

function getDaysSinceLastVisit(lastVisit?: string): number {
  if (!lastVisit) return 180; // no visit ever => max
  const now = new Date();
  const visit = new Date(lastVisit);
  const diff = Math.floor((now.getTime() - visit.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(0, diff);
}

export function computePriority(family: Family): AIPriority {
  const factors: PriorityFactor[] = [];
  let totalScore = 0;
  let missingFields = 0;
  const fairnessNotes: string[] = [];
  const explanation: string[] = [];

  // 1. Household size
  const hSize = normalizeValue(family.numberOfMembers, FACTORS.householdSize.max);
  const hSizeContrib = hSize * FACTORS.householdSize.weight * 100;
  totalScore += hSizeContrib;
  factors.push({
    name: "Taille du ménage",
    weight: FACTORS.householdSize.weight,
    value: family.numberOfMembers,
    contribution: Math.round(hSizeContrib * 10) / 10,
    description: `${family.numberOfMembers} membres dans le foyer`,
  });
  if (family.numberOfMembers >= 6) {
    explanation.push(`Grande famille (${family.numberOfMembers} membres) nécessitant plus de ressources`);
  }

  // 2. Children under 6
  const childScore = normalizeValue(family.childrenUnder6, FACTORS.childrenUnder6.max);
  const childContrib = childScore * FACTORS.childrenUnder6.weight * 100;
  totalScore += childContrib;
  factors.push({
    name: "Enfants de moins de 6 ans",
    weight: FACTORS.childrenUnder6.weight,
    value: family.childrenUnder6,
    contribution: Math.round(childContrib * 10) / 10,
    description: `${family.childrenUnder6} enfant(s) en bas âge`,
  });
  if (family.childrenUnder6 >= 2) {
    explanation.push(`${family.childrenUnder6} enfants en bas âge requièrent une attention particulière`);
  }

  // 3. Elderly members
  const elderScore = normalizeValue(family.elderlyMembers, FACTORS.elderlyMembers.max);
  const elderContrib = elderScore * FACTORS.elderlyMembers.weight * 100;
  totalScore += elderContrib;
  factors.push({
    name: "Membres âgés",
    weight: FACTORS.elderlyMembers.weight,
    value: family.elderlyMembers,
    contribution: Math.round(elderContrib * 10) / 10,
    description: `${family.elderlyMembers} personne(s) âgée(s)`,
  });
  if (family.elderlyMembers >= 1) {
    explanation.push(`Présence de ${family.elderlyMembers} personne(s) âgée(s) vulnérable(s)`);
  }

  // 4. Chronic diseases
  const diseaseVal = family.chronicDiseases ? 1 : 0;
  const diseaseContrib = diseaseVal * FACTORS.chronicDiseases.weight * 100;
  totalScore += diseaseContrib;
  factors.push({
    name: "Maladies chroniques",
    weight: FACTORS.chronicDiseases.weight,
    value: diseaseVal,
    contribution: Math.round(diseaseContrib * 10) / 10,
    description: family.chronicDiseases ? `Présence de maladies chroniques: ${family.medicalNeeds}` : "Aucune maladie chronique signalée",
  });
  if (family.chronicDiseases) {
    explanation.push(`Besoins médicaux chroniques: ${family.medicalNeeds}`);
  }

  // 5. Disabilities
  const disabVal = family.disabilities ? 1 : 0;
  const disabContrib = disabVal * FACTORS.disabilities.weight * 100;
  totalScore += disabContrib;
  factors.push({
    name: "Handicaps",
    weight: FACTORS.disabilities.weight,
    value: disabVal,
    contribution: Math.round(disabContrib * 10) / 10,
    description: family.disabilities ? "Présence de handicap(s) dans le foyer" : "Aucun handicap signalé",
  });
  if (family.disabilities) {
    explanation.push("Famille avec membre(s) en situation de handicap");
  }

  // 6. Income level
  const incomeVal = getIncomeLevelScore(family.incomeLevel);
  const incomeContrib = normalizeValue(incomeVal, FACTORS.incomeLevel.max) * FACTORS.incomeLevel.weight * 100;
  totalScore += incomeContrib;
  factors.push({
    name: "Niveau de revenu",
    weight: FACTORS.incomeLevel.weight,
    value: incomeVal,
    contribution: Math.round(incomeContrib * 10) / 10,
    description: family.incomeLevel
      ? `Niveau: ${family.incomeLevel}`
      : "Non renseigné (valeur par défaut utilisée)",
  });
  if (!family.incomeLevel) missingFields++;
  if (family.incomeLevel === "none" || family.incomeLevel === "very_low") {
    explanation.push("Revenus très faibles ou inexistants");
  }

  // 7. Housing condition
  const housingVal = getHousingScore(family.housingCondition);
  const housingContrib = normalizeValue(housingVal, FACTORS.housingCondition.max) * FACTORS.housingCondition.weight * 100;
  totalScore += housingContrib;
  factors.push({
    name: "Condition de logement",
    weight: FACTORS.housingCondition.weight,
    value: housingVal,
    contribution: Math.round(housingContrib * 10) / 10,
    description: family.housingCondition
      ? `Logement: ${family.housingCondition}`
      : "Non renseigné (valeur par défaut utilisée)",
  });
  if (!family.housingCondition) missingFields++;
  if (family.housingCondition === "homeless_risk") {
    explanation.push("Risque d'absence de logement identifié");
  }

  // 8. Food insecurity
  const foodVal = getFoodInsecurityScore(family.foodInsecurity);
  const foodContrib = normalizeValue(foodVal, FACTORS.foodInsecurity.max) * FACTORS.foodInsecurity.weight * 100;
  totalScore += foodContrib;
  factors.push({
    name: "Insécurité alimentaire",
    weight: FACTORS.foodInsecurity.weight,
    value: foodVal,
    contribution: Math.round(foodContrib * 10) / 10,
    description: family.foodInsecurity
      ? `Niveau: ${family.foodInsecurity}`
      : "Non renseigné (valeur par défaut utilisée)",
  });
  if (!family.foodInsecurity) missingFields++;
  if (family.foodInsecurity === "severe") {
    explanation.push("Insécurité alimentaire sévère détectée");
  }

  // 9. Urgent needs
  const urgentCount = family.urgentNeeds?.length || 0;
  const urgentContrib = normalizeValue(urgentCount, FACTORS.urgentNeeds.max) * FACTORS.urgentNeeds.weight * 100;
  totalScore += urgentContrib;
  factors.push({
    name: "Besoins urgents",
    weight: FACTORS.urgentNeeds.weight,
    value: urgentCount,
    contribution: Math.round(urgentContrib * 10) / 10,
    description: urgentCount > 0
      ? `${urgentCount} besoin(s) urgent(s): ${family.urgentNeeds?.join(", ")}`
      : "Aucun besoin urgent signalé",
  });
  if (urgentCount > 0) {
    explanation.push(`Besoins urgents identifiés: ${family.urgentNeeds?.join(", ")}`);
  }

  // 10. Days since last visit
  const daysSince = getDaysSinceLastVisit(family.lastVisit);
  const visitContrib = normalizeValue(daysSince, FACTORS.daysSinceLastVisit.max) * FACTORS.daysSinceLastVisit.weight * 100;
  totalScore += visitContrib;
  factors.push({
    name: "Jours depuis dernière visite",
    weight: FACTORS.daysSinceLastVisit.weight,
    value: daysSince,
    contribution: Math.round(visitContrib * 10) / 10,
    description: family.lastVisit
      ? `${daysSince} jour(s) depuis la dernière visite`
      : "Aucune visite enregistrée",
  });
  if (daysSince > 60) {
    explanation.push(`Pas de visite depuis ${daysSince} jours`);
  }

  // 11. Domestic instability
  const domesticVal = family.domesticInstability ? 1 : 0;
  const domesticContrib = domesticVal * FACTORS.domesticInstability.weight * 100;
  totalScore += domesticContrib;
  factors.push({
    name: "Instabilité domestique",
    weight: FACTORS.domesticInstability.weight,
    value: domesticVal,
    contribution: Math.round(domesticContrib * 10) / 10,
    description: family.domesticInstability
      ? "Instabilité domestique signalée"
      : "Pas d'instabilité domestique signalée",
  });

  // Round final score
  const finalScore = Math.round(totalScore);

  // Determine priority level
  let priorityLevel: AIPriority["priorityLevel"];
  if (finalScore >= 65) priorityLevel = "Critical";
  else if (finalScore >= 45) priorityLevel = "High";
  else if (finalScore >= 25) priorityLevel = "Medium";
  else priorityLevel = "Low";

  // Determine confidence based on missing fields
  let confidence: AIPriority["confidence"];
  if (missingFields === 0) confidence = "high";
  else if (missingFields <= 2) confidence = "medium";
  else confidence = "low";

  // Fairness notes
  if (missingFields > 0) {
    fairnessNotes.push(
      `${missingFields} champ(s) manquant(s): des valeurs par défaut ont été utilisées, ce qui peut affecter la précision.`
    );
  }
  fairnessNotes.push("L'évaluation utilise uniquement des critères socio-économiques et de vulnérabilité.");
  fairnessNotes.push("Aucun critère discriminatoire (race, religion, politique) n'est utilisé.");

  if (explanation.length === 0) {
    explanation.push("Situation relativement stable, aucun facteur critique majeur identifié.");
  }

  return {
    priorityLevel,
    score: finalScore,
    explanation,
    factorBreakdown: factors,
    confidence,
    fairnessNotes,
    computedAt: new Date().toISOString(),
  };
}

/**
 * Create an AI decision record when priority is computed or overridden.
 */
export function createAIDecisionRecord(
  family: Family,
  priority: AIPriority
): AIDecision {
  return {
    id: generateId(),
    familyId: family.id,
    familyName: family.name,
    aiSuggestedPriority: priority.priorityLevel,
    aiExplanation: priority.explanation,
    factorBreakdown: priority.factorBreakdown,
    confidence: priority.confidence,
    createdAt: new Date().toISOString(),
  };
}

/**
 * Helper: convert AIPriority level to legacy score (0-100)
 */
export function priorityToScore(priority: AIPriority): number {
  return priority.score;
}

/**
 * Helper: convert legacy score to priority level string
 */
export function scoreToPriorityLevel(score: number): "Critical" | "High" | "Medium" | "Low" {
  if (score >= 65) return "Critical";
  if (score >= 45) return "High";
  if (score >= 25) return "Medium";
  return "Low";
}

export function priorityLevelToLegacy(level: string): "critical" | "high" | "normal" {
  switch (level) {
    case "Critical": return "critical";
    case "High": return "high";
    default: return "normal";
  }
}
