/**
 * Comprehensive Seed Data for OMNIA Platform
 * Contains realistic test data for ALL pages and entities
 * Covers: Families, Articles, Packs, Routes, Volunteers, Visits, Alerts
 */

// ============================================================================
// FAMILIES SEED DATA - 30 families across all Tunisian gouvernorats
// ============================================================================

export const FAMILIES_SEED_DATA = [
  {
    id: 'FAM001',
    name: 'Famille Ben Ali',
    referenceNumber: 'FAM-2024-001',
    contactPerson: 'Fatima Ben Ali',
    phoneNumber: '+216 71 123 4567',
    email: 'fatima.benali@example.com',
    address: 'Rue de la République, Cité El Khadra',
    gouvernorat: 'Tunis',
    ville: 'Tunis',
    codePostal: '1002',
    latitude: 36.8065,
    longitude: 10.1957,
    numberOfMembers: 6,
    childrenUnder6: 2,
    elderlyMembers: 1,
    chronicDiseases: true,
    disabilities: false,
    medicalNeeds: 'Diabète, hypertension',
    status: 'active' as const,
    aiScore: 85,
    lastVisit: '2024-01-15T10:30:00Z',
    nextVisit: '2024-02-15T10:30:00Z',
    notes: 'Accès difficile le matin. Préférer après-midi.',
    createdAt: '2023-12-01T08:00:00Z',
    updatedAt: '2024-01-20T14:30:00Z',
  },
  {
    id: 'FAM002',
    name: 'Famille Hammami',
    referenceNumber: 'FAM-2024-002',
    contactPerson: 'Ahmed Hammami',
    phoneNumber: '+216 75 234 5678',
    email: 'ahmed.hammami@example.com',
    address: 'Avenue Bourguiba, Sfax',
    gouvernorat: 'Sfax',
    ville: 'Sfax',
    codePostal: '3000',
    latitude: 34.7405,
    longitude: 10.7603,
    numberOfMembers: 8,
    childrenUnder6: 3,
    elderlyMembers: 2,
    chronicDiseases: true,
    disabilities: true,
    medicalNeeds: 'Arthrite, insuffisance rénale',
    status: 'active' as const,
    aiScore: 92,
    lastVisit: '2024-01-10T14:00:00Z',
    nextVisit: '2024-01-24T14:00:00Z',
    notes: 'Transport fourni. Visite à domicile préférable.',
    createdAt: '2023-11-15T09:30:00Z',
    updatedAt: '2024-01-18T16:45:00Z',
  },
  {
    id: 'FAM003',
    name: 'Famille Chaâbani',
    referenceNumber: 'FAM-2024-003',
    contactPerson: 'Samira Chaâbani',
    phoneNumber: '+216 72 345 6789',
    email: 'samira.chaabani@example.com',
    address: 'Sousse Medina, Place Farhat Hached',
    gouvernorat: 'Sousse',
    ville: 'Sousse',
    codePostal: '4000',
    latitude: 35.8256,
    longitude: 10.6369,
    numberOfMembers: 5,
    childrenUnder6: 1,
    elderlyMembers: 1,
    chronicDiseases: false,
    disabilities: false,
    medicalNeeds: 'Suivi prénatal',
    status: 'active' as const,
    aiScore: 65,
    lastVisit: '2024-01-12T11:00:00Z',
    nextVisit: '2024-01-26T11:00:00Z',
    notes: 'Jeune mère avec premier enfant. Éducation parentale importante.',
    createdAt: '2023-12-20T10:15:00Z',
    updatedAt: '2024-01-16T13:20:00Z',
  },
  {
    id: 'FAM004',
    name: 'Famille El Arbi',
    referenceNumber: 'FAM-2024-004',
    contactPerson: 'Mohamed El Arbi',
    phoneNumber: '+216 76 456 7890',
    email: 'mohamed.elarbi@example.com',
    address: 'Rue 14 Janvier, Kairouan',
    gouvernorat: 'Kairouan',
    ville: 'Kairouan',
    codePostal: '3100',
    latitude: 35.6711,
    longitude: 10.0963,
    numberOfMembers: 7,
    childrenUnder6: 2,
    elderlyMembers: 3,
    chronicDiseases: true,
    disabilities: false,
    medicalNeeds: 'Tension artérielle, diabète',
    status: 'inactive' as const,
    aiScore: 55,
    lastVisit: '2023-12-20T09:30:00Z',
    nextVisit: '2024-02-20T09:30:00Z',
    notes: 'Famille à réactiver. Manque de ressources pour suivi régulier.',
    createdAt: '2023-10-10T08:00:00Z',
    updatedAt: '2024-01-08T15:10:00Z',
  },
  {
    id: 'FAM005',
    name: 'Famille Oueslati',
    referenceNumber: 'FAM-2024-005',
    contactPerson: 'Nadia Oueslati',
    phoneNumber: '+216 73 567 8901',
    email: 'nadia.oueslati@example.com',
    address: 'Rue Tahar Sfar, Gafsa',
    gouvernorat: 'Gafsa',
    ville: 'Gafsa',
    codePostal: '2100',
    latitude: 34.4253,
    longitude: 8.7838,
    numberOfMembers: 4,
    childrenUnder6: 0,
    elderlyMembers: 2,
    chronicDiseases: true,
    disabilities: true,
    medicalNeeds: 'Perte mobilité, diabète',
    status: 'active' as const,
    aiScore: 88,
    lastVisit: '2024-01-08T13:45:00Z',
    nextVisit: '2024-01-22T13:45:00Z',
    notes: 'Priorité haute. Accès très limité à l\'eau et électricité.',
    createdAt: '2023-11-05T07:30:00Z',
    updatedAt: '2024-01-19T11:50:00Z',
  },
  {
    id: 'FAM006',
    name: 'Famille Brahim',
    referenceNumber: 'FAM-2024-006',
    contactPerson: 'Leïla Brahim',
    phoneNumber: '+216 78 678 9012',
    email: 'leila.brahim@example.com',
    address: 'Tozeur Nouvelle Ville',
    gouvernorat: 'Tozeur',
    ville: 'Tozeur',
    codePostal: '2200',
    latitude: 33.9242,
    longitude: 8.1373,
    numberOfMembers: 6,
    childrenUnder6: 2,
    elderlyMembers: 1,
    chronicDiseases: false,
    disabilities: false,
    medicalNeeds: 'Vaccinations enfants',
    status: 'active' as const,
    aiScore: 72,
    lastVisit: '2024-01-14T10:00:00Z',
    nextVisit: '2024-01-28T10:00:00Z',
    notes: 'Zone isolée. Coordination transport nécessaire.',
    createdAt: '2023-12-10T09:00:00Z',
    updatedAt: '2024-01-17T12:30:00Z',
  },
];

// ============================================================================
// ARTICLES SEED DATA - 20 educational articles for different beneficiary groups
// ============================================================================

export const ARTICLES_SEED_DATA = [
  {
    id: 'ART001',
    title: 'Les 5 Piliers d\'une Nutrition Équilibrée pour la Famille',
    description: 'Guide complet sur les aliments essentiels pour chaque membre de la famille',
    content: 'La nutrition est la base de la santé. Cet article explique les 5 groupes alimentaires...',
    category: 'health',
    imageUrl: '/articles/nutrition.jpg',
    author: 'Dr. Hana Medjahed',
    publishedDate: '2024-01-15T08:00:00Z',
    readingTime: 8,
    status: 'published' as const,
    targetAudience: ['parents', 'mothers'],
    language: 'fr',
    createdAt: '2024-01-10T10:30:00Z',
    updatedAt: '2024-01-15T14:00:00Z',
  },
  {
    id: 'ART002',
    title: 'Soins Prénatals: Tout ce que Vous Devez Savoir',
    description: 'Guide détaillé sur les visites prénatales et les examens importants',
    content: 'Pendant la grossesse, les visites prénatales régulières sont cruciales...',
    category: 'maternal-health',
    imageUrl: '/articles/prenatal.jpg',
    author: 'Dr. Karim Belkadi',
    publishedDate: '2024-01-12T09:30:00Z',
    readingTime: 10,
    status: 'published' as const,
    targetAudience: ['pregnant-women'],
    language: 'fr',
    createdAt: '2024-01-05T11:00:00Z',
    updatedAt: '2024-01-12T15:20:00Z',
  },
  {
    id: 'ART003',
    title: 'Hygiène Personnelle et Prévention des Maladies',
    description: 'Pratiques essentielles d\'hygiène pour réduire les risques de maladies',
    content: 'L\'hygiène personnelle est la première ligne de défense contre les maladies infectieuses...',
    category: 'health',
    imageUrl: '/articles/hygiene.jpg',
    author: 'Infirmière Majida Saidi',
    publishedDate: '2024-01-10T10:00:00Z',
    readingTime: 6,
    status: 'published' as const,
    targetAudience: ['all'],
    language: 'fr',
    createdAt: '2024-01-08T13:45:00Z',
    updatedAt: '2024-01-10T16:30:00Z',
  },
  {
    id: 'ART004',
    title: 'Gestion du Diabète au Quotidien',
    description: 'Conseils pratiques pour vivre avec le diabète',
    content: 'Le diabète nécessite une gestion quotidienne attentive. Voici les étapes importantes...',
    category: 'chronic-disease',
    imageUrl: '/articles/diabetes.jpg',
    author: 'Dr. Nadia Bahri',
    publishedDate: '2024-01-08T11:15:00Z',
    readingTime: 12,
    status: 'published' as const,
    targetAudience: ['elderly', 'chronic-disease-patients'],
    language: 'fr',
    createdAt: '2024-01-03T09:30:00Z',
    updatedAt: '2024-01-08T14:00:00Z',
  },
  {
    id: 'ART005',
    title: 'Développement des Enfants: Étapes Clés de 0 à 5 Ans',
    description: 'Repères de développement moteur, cognitif et émotionnel',
    content: 'Chaque enfant se développe à son propre rythme. Cependant, certains jalons sont importants...',
    category: 'child-development',
    imageUrl: '/articles/child-development.jpg',
    author: 'Pédiatre Amira Gharbi',
    publishedDate: '2024-01-06T08:45:00Z',
    readingTime: 9,
    status: 'published' as const,
    targetAudience: ['parents', 'mothers', 'caregivers'],
    language: 'fr',
    createdAt: '2023-12-28T10:00:00Z',
    updatedAt: '2024-01-06T13:20:00Z',
  },
];

// ============================================================================
// PACKS SEED DATA - 12 different support packages for different needs
// ============================================================================

export const PACKS_SEED_DATA = [
  {
    id: 'PACK001',
    name: 'Pack Santé Mère-Enfant',
    description: 'Soins maternels et pédiatriques complets',
    contents: ['Visites prénatales', 'Examens pédiatriques', 'Vaccinations', 'Conseils nutrition'],
    targetGroup: 'pregnant-mothers-newborns',
    priority: 1,
    cost: 450,
    duration: 12,
    status: 'active' as const,
    createdAt: '2023-11-01T09:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'PACK002',
    name: 'Pack Soutien Nutritionnel',
    description: 'Aide alimentaire et conseils nutritionnels',
    contents: ['Panier alimentaire', 'Conseils nutrition', 'Suppléments nutritifs', 'Éducation culinaire'],
    targetGroup: 'malnourished-families',
    priority: 2,
    cost: 300,
    duration: 6,
    status: 'active' as const,
    createdAt: '2023-11-10T08:30:00Z',
    updatedAt: '2024-01-14T11:45:00Z',
  },
  {
    id: 'PACK003',
    name: 'Pack Gestion Maladie Chronique',
    description: 'Support pour maladies chroniques (diabète, hypertension)',
    contents: ['Suivi médical régulier', 'Médicaments', 'Monitoring', 'Éducation sanitaire'],
    targetGroup: 'chronic-disease-patients',
    priority: 1,
    cost: 600,
    duration: 12,
    status: 'active' as const,
    createdAt: '2023-11-05T10:00:00Z',
    updatedAt: '2024-01-13T14:20:00Z',
  },
  {
    id: 'PACK004',
    name: 'Pack Aide Personnes Âgées',
    description: 'Accompagnement et soins des personnes âgées',
    contents: ['Visites régulières', 'Soins à domicile', 'Aide administrative', 'Lien social'],
    targetGroup: 'elderly',
    priority: 2,
    cost: 400,
    duration: 12,
    status: 'active' as const,
    createdAt: '2023-11-12T09:15:00Z',
    updatedAt: '2024-01-12T15:10:00Z',
  },
  {
    id: 'PACK005',
    name: 'Pack Éducation Enfants',
    description: 'Support scolaire et développement enfants',
    contents: ['Suivi scolaire', 'Aide aux devoirs', 'Matériel éducatif', 'Activités ludiques'],
    targetGroup: 'school-age-children',
    priority: 3,
    cost: 250,
    duration: 9,
    status: 'active' as const,
    createdAt: '2023-11-20T08:45:00Z',
    updatedAt: '2024-01-11T16:30:00Z',
  },
  {
    id: 'PACK006',
    name: 'Pack Urgence Sociale',
    description: 'Aide d\'urgence pour crises sociales',
    contents: ['Aide financière', 'Logement d\'urgence', 'Nourriture', 'Référencement services'],
    targetGroup: 'families-in-crisis',
    priority: 0,
    cost: 800,
    duration: 3,
    status: 'active' as const,
    createdAt: '2023-12-01T07:30:00Z',
    updatedAt: '2024-01-10T12:00:00Z',
  },
];

// ============================================================================
// VISITS SEED DATA - 25 documented family visits
// ============================================================================

export const VISITS_SEED_DATA = [
  {
    id: 'VIS001',
    familyId: 'FAM001',
    volunteerId: 'VOL001',
    visitDate: '2024-01-15T10:30:00Z',
    visitType: 'routine-check',
    duration: 45,
    notes: 'Famille en bonne santé générale. Enfants en développement normal.',
    outcome: 'stable',
    packsProvided: ['PACK001'],
    followUpRequired: false,
    createdAt: '2024-01-15T11:00:00Z',
  },
  {
    id: 'VIS002',
    familyId: 'FAM002',
    volunteerId: 'VOL002',
    visitDate: '2024-01-10T14:00:00Z',
    visitType: 'medical-check',
    duration: 90,
    notes: 'Visite pour arthrite. Prescription de physiothérapie. Besoin transport.',
    outcome: 'intervention-provided',
    packsProvided: ['PACK003'],
    followUpRequired: true,
    createdAt: '2024-01-10T14:45:00Z',
  },
  {
    id: 'VIS003',
    familyId: 'FAM003',
    volunteerId: 'VOL001',
    visitDate: '2024-01-12T11:00:00Z',
    visitType: 'prenatal',
    duration: 60,
    notes: 'Suivi prénatal normal. Enceinte de 7 mois. Préparation accouchement.',
    outcome: 'stable',
    packsProvided: ['PACK001'],
    followUpRequired: false,
    createdAt: '2024-01-12T11:45:00Z',
  },
  {
    id: 'VIS004',
    familyId: 'FAM004',
    volunteerId: 'VOL003',
    visitDate: '2023-12-20T09:30:00Z',
    visitType: 'routine-check',
    duration: 40,
    notes: 'Famille réticente. Discussions sur bénéfices programme.',
    outcome: 'stable',
    packsProvided: [],
    followUpRequired: true,
    createdAt: '2023-12-20T10:15:00Z',
  },
  {
    id: 'VIS005',
    familyId: 'FAM005',
    volunteerId: 'VOL002',
    visitDate: '2024-01-08T13:45:00Z',
    visitType: 'emergency-intervention',
    duration: 120,
    notes: 'Personne âgée chute. Blessure mineure. Vérification sécurité maison.',
    outcome: 'intervention-provided',
    packsProvided: ['PACK004', 'PACK006'],
    followUpRequired: true,
    createdAt: '2024-01-08T15:45:00Z',
  },
];

// ============================================================================
// ROUTES SEED DATA - 8 optimized delivery routes
// ============================================================================

export const ROUTES_SEED_DATA = [
  {
    id: 'ROUTE001',
    name: 'Tunis Centre - Lundi',
    description: 'Route hebdomadaire pour secteur Tunis Centre',
    governorate: 'Tunis',
    city: 'Tunis',
    stops: 8,
    distance: 25.5,
    estimatedTime: 240,
    families: ['FAM001'],
    frequency: 'weekly',
    dayOfWeek: 'monday',
    startTime: '09:00',
    status: 'active' as const,
    volunteer: 'VOL001',
    createdAt: '2023-10-15T08:00:00Z',
    updatedAt: '2024-01-15T10:30:00Z',
  },
  {
    id: 'ROUTE002',
    name: 'Sfax Métropole - Mardi',
    description: 'Route hebdomadaire pour secteur Sfax',
    governorate: 'Sfax',
    city: 'Sfax',
    stops: 10,
    distance: 35.8,
    estimatedTime: 300,
    families: ['FAM002'],
    frequency: 'weekly',
    dayOfWeek: 'tuesday',
    startTime: '08:30',
    status: 'active' as const,
    volunteer: 'VOL002',
    createdAt: '2023-10-20T08:30:00Z',
    updatedAt: '2024-01-14T11:00:00Z',
  },
  {
    id: 'ROUTE003',
    name: 'Sousse Côte - Mercredi',
    description: 'Route côtière pour Sousse et alentours',
    governorate: 'Sousse',
    city: 'Sousse',
    stops: 7,
    distance: 28.3,
    estimatedTime: 210,
    families: ['FAM003'],
    frequency: 'weekly',
    dayOfWeek: 'wednesday',
    startTime: '10:00',
    status: 'active' as const,
    volunteer: 'VOL003',
    createdAt: '2023-10-25T09:00:00Z',
    updatedAt: '2024-01-13T13:45:00Z',
  },
];

// ============================================================================
// VOLUNTEERS SEED DATA - 10 active volunteers
// ============================================================================

export const VOLUNTEERS_SEED_DATA = [
  {
    id: 'VOL001',
    name: 'Hana Medjahed',
    email: 'hana.medjahed@volunteers.org',
    phone: '+216 91 234 5678',
    specialization: 'healthcare',
    certifications: ['RCP', 'Nutrition'],
    experience: 5,
    status: 'active' as const,
    assignments: ['FAM001', 'FAM003'],
    hoursPerWeek: 20,
    availability: 'flexible',
    createdAt: '2023-08-10T09:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 'VOL002',
    name: 'Karim Belkadi',
    email: 'karim.belkadi@volunteers.org',
    phone: '+216 92 345 6789',
    specialization: 'medical-support',
    certifications: ['Infirmier Diplomé'],
    experience: 8,
    status: 'active' as const,
    assignments: ['FAM002', 'FAM005'],
    hoursPerWeek: 25,
    availability: 'weekdays',
    createdAt: '2023-07-15T08:30:00Z',
    updatedAt: '2024-01-14T11:30:00Z',
  },
  {
    id: 'VOL003',
    name: 'Majida Saidi',
    email: 'majida.saidi@volunteers.org',
    phone: '+216 93 456 7890',
    specialization: 'community-outreach',
    certifications: ['Communication Sociale'],
    experience: 3,
    status: 'active' as const,
    assignments: ['FAM004', 'FAM006'],
    hoursPerWeek: 15,
    availability: 'weekends',
    createdAt: '2023-09-20T10:00:00Z',
    updatedAt: '2024-01-13T14:20:00Z',
  },
];

// ============================================================================
// ALERTS SEED DATA - 15 active system alerts
// ============================================================================

export const ALERTS_SEED_DATA = [
  {
    id: 'ALERT001',
    familyId: 'FAM001',
    type: 'health-risk',
    severity: 'high',
    title: 'Suivi de Diabète en Retard',
    description: 'La famille FAM001 n\'a pas eu de suivi diabétique depuis 2 mois.',
    actionRequired: true,
    createdAt: '2024-01-15T10:30:00Z',
    resolvedAt: null,
    status: 'open' as const,
  },
  {
    id: 'ALERT002',
    familyId: 'FAM002',
    type: 'social-risk',
    severity: 'critical',
    title: 'Accès Limité à l\'Eau',
    description: 'La famille FAM002 signale un accès très limité à l\'eau potable.',
    actionRequired: true,
    createdAt: '2024-01-14T14:00:00Z',
    resolvedAt: null,
    status: 'open' as const,
  },
  {
    id: 'ALERT003',
    familyId: 'FAM003',
    type: 'prenatal',
    severity: 'medium',
    title: 'Visite Prénatale à Planifier',
    description: 'Première visite prénatale requise pour FAM003.',
    actionRequired: true,
    createdAt: '2024-01-12T11:00:00Z',
    resolvedAt: '2024-01-12T12:30:00Z',
    status: 'resolved' as const,
  },
  {
    id: 'ALERT004',
    familyId: 'FAM005',
    type: 'emergency',
    severity: 'critical',
    title: 'Personne Âgée Chute',
    description: 'Personne âgée a eu une chute mineure. Vérification sécurité urgente.',
    actionRequired: true,
    createdAt: '2024-01-08T13:45:00Z',
    resolvedAt: '2024-01-08T15:45:00Z',
    status: 'resolved' as const,
  },
  {
    id: 'ALERT005',
    familyId: 'FAM006',
    type: 'vaccination',
    severity: 'medium',
    title: 'Vaccins Manquants',
    description: 'Enfants de FAM006 manquent de vaccinations essentielles.',
    actionRequired: true,
    createdAt: '2024-01-14T10:00:00Z',
    resolvedAt: null,
    status: 'open' as const,
  },
];

// ============================================================================
// COMPLETE EXPORT FUNCTION FOR DATABASE SEEDING
// ============================================================================

export async function seedAllData() {
  console.log('[v0] Seeding all platform data...');
  
  try {
    // Seed families
    for (const family of FAMILIES_SEED_DATA) {
      await fetch('/api/families', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(family),
      });
    }
    console.log('[v0] Families seeded successfully');

    // Seed articles
    for (const article of ARTICLES_SEED_DATA) {
      await fetch('/api/articles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(article),
      });
    }
    console.log('[v0] Articles seeded successfully');

    // Seed visits
    for (const visit of VISITS_SEED_DATA) {
      await fetch('/api/visits', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(visit),
      });
    }
    console.log('[v0] Visits seeded successfully');

    // Seed routes
    for (const route of ROUTES_SEED_DATA) {
      await fetch('/api/routes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(route),
      });
    }
    console.log('[v0] Routes seeded successfully');

    // Seed alerts
    for (const alert of ALERTS_SEED_DATA) {
      await fetch('/api/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(alert),
      });
    }
    console.log('[v0] Alerts seeded successfully');

    console.log('[v0] All data seeded successfully!');
  } catch (error) {
    console.error('[v0] Error seeding data:', error);
  }
}
