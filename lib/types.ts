// Shared types for the entire application

export interface Family {
  id: string;
  name: string;
  referenceNumber: string;
  contactPerson: string;
  phoneNumber: string;
  email?: string;
  address: string;
  gouvernorat: string;
  ville: string;
  codePostal?: string;
  latitude: number;
  longitude: number;
  numberOfMembers: number;
  childrenUnder6: number;
  elderlyMembers: number;
  chronicDiseases: boolean;
  disabilities: boolean;
  medicalNeeds: string;
  status: 'active' | 'inactive' | 'paused';
  lastVisit?: string;
  nextVisit?: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
  // Enhanced fields for AI prioritization
  incomeLevel?: 'none' | 'very_low' | 'low' | 'medium';
  employmentStatus?: 'unemployed' | 'informal' | 'part_time' | 'employed';
  housingCondition?: 'homeless_risk' | 'unsafe' | 'rent' | 'owned';
  foodInsecurity?: 'severe' | 'moderate' | 'mild' | 'none';
  urgentNeeds?: string[];
  domesticInstability?: boolean;
  members?: FamilyMember[];
  selectedPacks?: string[];
  // AI Priority
  aiPriority?: AIPriority;
}

export interface FamilyMember {
  name: string;
  age: number;
  relation: string;
}

export interface AIPriority {
  priorityLevel: 'Critical' | 'High' | 'Medium' | 'Low';
  score: number;
  explanation: string[];
  factorBreakdown: PriorityFactor[];
  confidence: 'low' | 'medium' | 'high';
  fairnessNotes: string[];
  computedAt: string;
}

export interface PriorityFactor {
  name: string;
  weight: number;
  value: number;
  contribution: number;
  description: string;
}

export interface Visit {
  id: string;
  familyId: string;
  familyName: string;
  volunteerId?: string;
  volunteerName?: string;
  routeId?: string;
  date: string;
  type: 'regular' | 'urgent' | 'follow_up' | 'initial';
  status: 'planned' | 'completed' | 'cancelled' | 'missed';
  aidType: string;
  packsDelivered?: string[];
  notes: string;
  duration?: number; // minutes
  createdAt: string;
  updatedAt: string;
}

export interface Route {
  id: string;
  name: string;
  description?: string;
  date: string;
  status: 'planned' | 'active' | 'completed' | 'cancelled';
  volunteerId?: string;
  volunteerName?: string;
  stops: RouteStop[];
  totalDistance?: number;
  estimatedDuration?: number;
  mode: 'auto' | 'manual';
  createdAt: string;
  updatedAt: string;
}

export interface RouteStop {
  familyId: string;
  familyName: string;
  address: string;
  latitude: number;
  longitude: number;
  order: number;
  visited: boolean;
  visitId?: string;
}

export interface Article {
  id: string;
  name: string;
  category: 'nourriture' | 'hygiène' | 'bébé' | 'vêtements' | 'médical' | 'éducation' | 'autre';
  description: string;
  stock: number;
  minStock: number;
  status: 'actif' | 'inactif' | 'rupture';
  price?: number;
  unit: string;
  imageUrl?: string; // URL to the article image (Vercel Blob)
  imageKey?: string; // Storage key for the image
  createdAt: string;
  updatedAt: string;
}

export interface Pack {
  id: string;
  name: string;
  description: string;
  category: string;
  items: PackItem[];
  status: 'actif' | 'inactif';
  createdAt: string;
  updatedAt: string;
}

export interface PackItem {
  articleId: string;
  quantity: number;
}

export interface Volunteer {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: 'volunteer' | 'coordinator';
  status: 'active' | 'inactive';
  visitsCompleted: number;
  familiesAided: number;
  campaignsParticipated: number;
  joinDate: string;
  createdAt: string;
  updatedAt: string;
}

export interface Alert {
  id: string;
  familyId: string;
  familyName: string;
  type: 'noVisit' | 'medical' | 'critical' | 'stock' | 'followUp';
  priority: 'critical' | 'high' | 'normal';
  message: string;
  suggestedAction: string;
  read: boolean;
  resolved: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AIDecision {
  id: string;
  familyId: string;
  familyName: string;
  aiSuggestedPriority: 'Critical' | 'High' | 'Medium' | 'Low';
  humanFinalPriority?: 'Critical' | 'High' | 'Medium' | 'Low';
  overrideReason?: string;
  overriddenBy?: string;
  overriddenAt?: string;
  aiExplanation: string[];
  factorBreakdown: PriorityFactor[];
  confidence: 'low' | 'medium' | 'high';
  createdAt: string;
}

export interface AuditLog {
  id: string;
  action: string;
  entityType: 'family' | 'visit' | 'route' | 'article' | 'pack' | 'volunteer' | 'alert' | 'ai_decision';
  entityId: string;
  userId?: string;
  userName?: string;
  details: string;
  previousValue?: string;
  newValue?: string;
  createdAt: string;
}

export interface Notification {
  id: string;
  type: 'info' | 'warning' | 'error' | 'success';
  title: string;
  message: string;
  read: boolean;
  link?: string;
  createdAt: string;
}

export interface Database {
  families: Family[];
  visits: Visit[];
  routes: Route[];
  articles: Article[];
  packs: Pack[];
  volunteers: Volunteer[];
  alerts: Alert[];
  aiDecisions: AIDecision[];
  auditLogs: AuditLog[];
  notifications: Notification[];
  metadata: {
    version: string;
    lastSeeded: string | null;
    recordCounts: Record<string, number>;
  };
}
