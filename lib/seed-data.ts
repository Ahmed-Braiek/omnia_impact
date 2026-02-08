import { generateId } from "@/lib/db";
import { computePriority, createAIDecisionRecord } from "@/lib/ai/prioritization";
import type { Family, Visit, Route, Article, Pack, Volunteer, Alert, Database } from "@/lib/types";

// Real Tunisian gouvernorats, villes, and coordinates
const TUNISIAN_LOCATIONS = [
  { gouvernorat: "Tunis", ville: "La Marsa", lat: 36.8788, lng: 10.3247 },
  { gouvernorat: "Tunis", ville: "Le Bardo", lat: 36.8089, lng: 10.1347 },
  { gouvernorat: "Tunis", ville: "Carthage", lat: 36.8528, lng: 10.3306 },
  { gouvernorat: "Ariana", ville: "Ariana", lat: 36.8625, lng: 10.1956 },
  { gouvernorat: "Ariana", ville: "Raoued", lat: 36.9447, lng: 10.1847 },
  { gouvernorat: "Ben Arous", ville: "Ben Arous", lat: 36.7472, lng: 10.2281 },
  { gouvernorat: "Ben Arous", ville: "Hammam Lif", lat: 36.7333, lng: 10.3333 },
  { gouvernorat: "Manouba", ville: "Manouba", lat: 36.8078, lng: 10.0975 },
  { gouvernorat: "Nabeul", ville: "Nabeul", lat: 36.4561, lng: 10.7375 },
  { gouvernorat: "Nabeul", ville: "Hammamet", lat: 36.4000, lng: 10.6167 },
  { gouvernorat: "Sousse", ville: "Sousse", lat: 35.8256, lng: 10.6369 },
  { gouvernorat: "Sousse", ville: "Msaken", lat: 35.7297, lng: 10.5814 },
  { gouvernorat: "Sfax", ville: "Sfax", lat: 34.7406, lng: 10.7603 },
  { gouvernorat: "Sfax", ville: "Sakiet Ezzit", lat: 34.7833, lng: 10.8000 },
  { gouvernorat: "Bizerte", ville: "Bizerte", lat: 37.2744, lng: 9.8739 },
  { gouvernorat: "Kairouan", ville: "Kairouan", lat: 35.6781, lng: 10.0963 },
  { gouvernorat: "Gabès", ville: "Gabès", lat: 33.8814, lng: 10.0982 },
  { gouvernorat: "Médenine", ville: "Médenine", lat: 33.3500, lng: 10.5050 },
  { gouvernorat: "Gafsa", ville: "Gafsa", lat: 34.4250, lng: 8.7842 },
  { gouvernorat: "Kasserine", ville: "Kasserine", lat: 35.1676, lng: 8.8365 },
  { gouvernorat: "Sidi Bouzid", ville: "Sidi Bouzid", lat: 35.0382, lng: 9.4858 },
  { gouvernorat: "Jendouba", ville: "Jendouba", lat: 36.5011, lng: 8.7803 },
  { gouvernorat: "Béja", ville: "Béja", lat: 36.7256, lng: 9.1817 },
  { gouvernorat: "Kef", ville: "Le Kef", lat: 36.1747, lng: 8.7097 },
  { gouvernorat: "Siliana", ville: "Siliana", lat: 36.0844, lng: 9.3708 },
  { gouvernorat: "Zaghouan", ville: "Zaghouan", lat: 36.4028, lng: 10.1428 },
  { gouvernorat: "Monastir", ville: "Monastir", lat: 35.7775, lng: 10.8264 },
  { gouvernorat: "Mahdia", ville: "Mahdia", lat: 35.5047, lng: 11.0622 },
  { gouvernorat: "Tozeur", ville: "Tozeur", lat: 33.9197, lng: 8.1339 },
  { gouvernorat: "Kébili", ville: "Kébili", lat: 33.7050, lng: 8.9650 },
  { gouvernorat: "Tataouine", ville: "Tataouine", lat: 32.9211, lng: 10.4519 },
];

const TUNISIAN_FAMILY_NAMES = [
  "Ben Ali", "Trabelsi", "Gharbi", "Bouzid", "Khelifi", "Jebali", "Mejri",
  "Hamdi", "Chaari", "Sassi", "Bouazizi", "Dridi", "Hammami", "Mbarki",
  "Zouari", "Khalfallah", "Ferchichi", "Belhaj", "Maalej", "Riahi",
  "Abidi", "Gharsalli", "Bouchoucha", "Sayhi", "Mansouri", "Chouchane",
  "Ghanmi", "Jelassi", "Chérif", "Haddad", "Nasri", "Souissi",
  "Ayari", "Boujelben", "Lahmar", "Jaziri", "Tlili", "Rouissi",
  "Ammar", "Bouzgarrou", "Guedri", "Kouki", "Mhiri", "Turki",
  "Aloui", "Rjeb", "Mestiri", "Ouerghi",
];

const TUNISIAN_FIRST_NAMES = [
  "Mohamed", "Ahmed", "Fatma", "Aisha", "Youssef", "Nour", "Salma",
  "Khaled", "Leila", "Omar", "Mariem", "Ali", "Sarra", "Hichem",
  "Ines", "Tarek", "Amina", "Rami", "Hana", "Sami", "Rim",
  "Walid", "Dorra", "Habib", "Mouna", "Nizar", "Samia", "Fathi",
];

const STREET_NAMES = [
  "Rue de la Liberté", "Avenue Habib Bourguiba", "Rue Ibn Khaldoun",
  "Avenue de Carthage", "Rue de Marseille", "Avenue de Paris",
  "Rue du 1er Juin", "Avenue Farhat Hached", "Rue Mongi Slim",
  "Avenue Mohamed V", "Rue de la Kasbah", "Rue 20 Mars",
  "Rue de l'Indépendance", "Avenue de la République", "Rue Tahar Sfar",
  "Avenue Kheireddine Pacha", "Rue du Pacha", "Rue de Bizerte",
];

const MEDICAL_CONDITIONS = [
  "Diabète type 2", "Hypertension artérielle", "Asthme chronique",
  "Insuffisance rénale", "Maladie cardiaque", "Épilepsie",
  "Arthrite rhumatoïde", "Anémie sévère", "Thyroïdie",
  "Diabète + Hypertension",
];

const URGENT_NEEDS_OPTIONS = [
  "Nourriture", "Médicaments", "Logement d'urgence", "Vêtements d'hiver",
  "Fournitures scolaires", "Lait infantile", "Couches bébé",
  "Aide médicale urgente", "Assistance juridique", "Matelas/literie",
];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const shuffled = [...arr].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, n);
}

function randomDate(daysBack: number): string {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysBack));
  return d.toISOString();
}

function randomFutureDate(daysAhead: number): string {
  const d = new Date();
  d.setDate(d.getDate() + Math.floor(Math.random() * daysAhead) + 1);
  return d.toISOString();
}

function generateFamilies(count: number): Family[] {
  const families: Family[] = [];
  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    let familyName: string;
    do {
      familyName = `Famille ${pick(TUNISIAN_FAMILY_NAMES)}`;
    } while (usedNames.has(familyName) && usedNames.size < TUNISIAN_FAMILY_NAMES.length);
    usedNames.add(familyName);

    const loc = pick(TUNISIAN_LOCATIONS);
    const numberOfMembers = Math.floor(Math.random() * 8) + 2;
    const childrenUnder6 = Math.min(Math.floor(Math.random() * 4), numberOfMembers - 1);
    const elderlyMembers = Math.min(Math.floor(Math.random() * 3), numberOfMembers - childrenUnder6);
    const hasChronicDiseases = Math.random() < 0.4;
    const hasDisabilities = Math.random() < 0.15;
    const hasDomesticInstability = Math.random() < 0.1;
    const incomeLevels: Family["incomeLevel"][] = ["none", "very_low", "low", "medium"];
    const housingConditions: Family["housingCondition"][] = ["homeless_risk", "unsafe", "rent", "owned"];
    const foodLevels: Family["foodInsecurity"][] = ["severe", "moderate", "mild", "none"];
    const statuses: Family["status"][] = ["active", "active", "active", "active", "inactive", "paused"];

    const hadVisit = Math.random() < 0.7;
    const lastVisit = hadVisit ? randomDate(120) : undefined;
    const urgentNeedCount = Math.random() < 0.3 ? Math.floor(Math.random() * 3) + 1 : 0;

    // slight GPS jitter to spread pins
    const latJitter = (Math.random() - 0.5) * 0.03;
    const lngJitter = (Math.random() - 0.5) * 0.03;

    const family: Family = {
      id: generateId(),
      name: familyName,
      referenceNumber: `FAM-${String(i + 1).padStart(4, "0")}`,
      contactPerson: `${pick(TUNISIAN_FIRST_NAMES)} ${familyName.replace("Famille ", "")}`,
      phoneNumber: `+216 ${Math.floor(Math.random() * 90000000 + 10000000)}`,
      email: Math.random() < 0.3 ? `${familyName.replace("Famille ", "").toLowerCase().replace(/\s/g, "")}@email.tn` : undefined,
      address: `${Math.floor(Math.random() * 150) + 1}, ${pick(STREET_NAMES)}`,
      gouvernorat: loc.gouvernorat,
      ville: loc.ville,
      codePostal: String(Math.floor(Math.random() * 9000) + 1000),
      latitude: loc.lat + latJitter,
      longitude: loc.lng + lngJitter,
      numberOfMembers,
      childrenUnder6,
      elderlyMembers,
      chronicDiseases: hasChronicDiseases,
      disabilities: hasDisabilities,
      medicalNeeds: hasChronicDiseases ? pick(MEDICAL_CONDITIONS) : "Aucun",
      status: pick(statuses),
      lastVisit,
      nextVisit: hadVisit ? randomFutureDate(30) : undefined,
      notes: "",
      createdAt: randomDate(365),
      updatedAt: randomDate(30),
      incomeLevel: pick(incomeLevels),
      employmentStatus: pick(["unemployed", "informal", "part_time", "employed"]),
      housingCondition: pick(housingConditions),
      foodInsecurity: pick(foodLevels),
      urgentNeeds: urgentNeedCount > 0 ? pickN(URGENT_NEEDS_OPTIONS, urgentNeedCount) : [],
      domesticInstability: hasDomesticInstability,
      members: [],
      selectedPacks: [],
    };

    // Compute AI priority
    family.aiPriority = computePriority(family);
    families.push(family);
  }

  return families;
}

function generateVisits(families: Family[], volunteers: Volunteer[]): Visit[] {
  const visits: Visit[] = [];
  const visitedFamilies = families.filter((f) => f.lastVisit);

  for (const family of visitedFamilies) {
    const visitCount = Math.floor(Math.random() * 4) + 1;
    for (let i = 0; i < visitCount; i++) {
      const vol = pick(volunteers);
      const visit: Visit = {
        id: generateId(),
        familyId: family.id,
        familyName: family.name,
        volunteerId: vol.id,
        volunteerName: vol.name,
        date: randomDate(120),
        type: pick(["regular", "urgent", "follow_up", "initial"]),
        status: pick(["completed", "completed", "completed", "planned", "missed"]),
        aidType: pick(["Alimentaire", "Médical", "Vestimentaire", "Scolaire", "Mixte"]),
        packsDelivered: Math.random() < 0.6 ? pickN(["Pack Alimentaire", "Pack Hygiène", "Pack Scolaire", "Pack Bébé"], Math.floor(Math.random() * 2) + 1) : [],
        notes: pick([
          "Visite effectuée sans problème",
          "Famille en difficulté, suivi recommandé",
          "Aide bien reçue, remerciements",
          "Besoin de suivi médical",
          "Enfants scolarisés, bonne évolution",
          "",
        ]),
        duration: Math.floor(Math.random() * 45) + 15,
        createdAt: randomDate(120),
        updatedAt: randomDate(30),
      };
      visits.push(visit);
    }
  }

  return visits;
}

function generateArticles(): Article[] {
  const articles: Article[] = [
    { id: generateId(), name: "Riz 5kg", category: "nourriture", description: "Sac de riz blanc 5kg", stock: 150, minStock: 50, status: "actif", price: 8.5, unit: "sac", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Huile végétale 1L", category: "nourriture", description: "Bouteille d'huile végétale", stock: 200, minStock: 80, status: "actif", price: 3.2, unit: "bouteille", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Sucre 1kg", category: "nourriture", description: "Paquet de sucre blanc", stock: 180, minStock: 60, status: "actif", price: 2.1, unit: "kg", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Farine 1kg", category: "nourriture", description: "Farine de blé", stock: 120, minStock: 40, status: "actif", price: 1.8, unit: "kg", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Couscous 1kg", category: "nourriture", description: "Couscous fin tunisien", stock: 100, minStock: 30, status: "actif", price: 2.5, unit: "kg", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Lait UHT 1L", category: "nourriture", description: "Lait demi-écrémé longue conservation", stock: 250, minStock: 100, status: "actif", price: 1.6, unit: "litre", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Tomates concentrées", category: "nourriture", description: "Double concentré de tomates 800g", stock: 90, minStock: 30, status: "actif", price: 2.8, unit: "boîte", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Harissa 380g", category: "nourriture", description: "Harissa tunisienne en tube", stock: 80, minStock: 25, status: "actif", price: 1.9, unit: "tube", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Thon en conserve", category: "nourriture", description: "Boîte de thon à l'huile 160g", stock: 45, minStock: 50, status: "actif", price: 3.5, unit: "boîte", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Savon de toilette", category: "hygiène", description: "Savon corps 100g", stock: 300, minStock: 100, status: "actif", price: 0.8, unit: "pièce", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Shampooing 250ml", category: "hygiène", description: "Shampooing familial", stock: 150, minStock: 50, status: "actif", price: 2.5, unit: "bouteille", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Dentifrice", category: "hygiène", description: "Tube de dentifrice 75ml", stock: 200, minStock: 80, status: "actif", price: 1.5, unit: "tube", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Serviettes hygiéniques", category: "hygiène", description: "Paquet de 10 serviettes", stock: 100, minStock: 40, status: "actif", price: 2.0, unit: "paquet", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Couches bébé taille M", category: "bébé", description: "Paquet de 30 couches", stock: 60, minStock: 30, status: "actif", price: 12.0, unit: "paquet", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Lait infantile 1er âge", category: "bébé", description: "Boîte de lait en poudre 400g", stock: 35, minStock: 20, status: "actif", price: 15.0, unit: "boîte", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Petits pots légumes", category: "bébé", description: "Lot de 4 petits pots", stock: 40, minStock: 20, status: "actif", price: 5.0, unit: "lot", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Manteau enfant", category: "vêtements", description: "Manteau chaud enfant", stock: 20, minStock: 15, status: "actif", price: 25.0, unit: "pièce", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Couverture polaire", category: "vêtements", description: "Couverture 200x150cm", stock: 50, minStock: 20, status: "actif", price: 15.0, unit: "pièce", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Paracétamol 500mg", category: "médical", description: "Boîte de 20 comprimés", stock: 15, minStock: 30, status: "actif", price: 1.2, unit: "boîte", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Pansements", category: "médical", description: "Boîte de 20 pansements", stock: 100, minStock: 40, status: "actif", price: 2.0, unit: "boîte", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Cahiers scolaires", category: "éducation", description: "Lot de 5 cahiers 96 pages", stock: 80, minStock: 30, status: "actif", price: 4.0, unit: "lot", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Stylos bille", category: "éducation", description: "Lot de 10 stylos bleus", stock: 120, minStock: 50, status: "actif", price: 2.5, unit: "lot", createdAt: randomDate(180), updatedAt: randomDate(7) },
    { id: generateId(), name: "Cartable scolaire", category: "éducation", description: "Sac à dos résistant", stock: 10, minStock: 15, status: "actif", price: 18.0, unit: "pièce", createdAt: randomDate(180), updatedAt: randomDate(7) },
  ];
  // Recompute status based on stock
  return articles.map((a) => ({
    ...a,
    status: a.stock <= 0 ? "rupture" as const : a.stock <= a.minStock ? "actif" as const : "actif" as const,
  }));
}

function generatePacks(articles: Article[]): Pack[] {
  return [
    {
      id: generateId(), name: "Pack Alimentaire de Base", description: "Denrées essentielles pour une famille de 4-6 personnes", category: "Alimentaire",
      items: articles.filter((a) => a.category === "nourriture").slice(0, 6).map((a) => ({ articleId: a.id, quantity: 2 })),
      status: "actif", createdAt: randomDate(180), updatedAt: randomDate(7),
    },
    {
      id: generateId(), name: "Pack Hygiène Familial", description: "Produits d'hygiène de base pour toute la famille", category: "Hygiène",
      items: articles.filter((a) => a.category === "hygiène").map((a) => ({ articleId: a.id, quantity: 1 })),
      status: "actif", createdAt: randomDate(180), updatedAt: randomDate(7),
    },
    {
      id: generateId(), name: "Pack Bébé", description: "Essentiels pour nourrisson (couches, lait, alimentation)", category: "Bébé",
      items: articles.filter((a) => a.category === "bébé").map((a) => ({ articleId: a.id, quantity: 2 })),
      status: "actif", createdAt: randomDate(180), updatedAt: randomDate(7),
    },
    {
      id: generateId(), name: "Pack Scolaire", description: "Fournitures pour la rentrée scolaire", category: "��ducation",
      items: articles.filter((a) => a.category === "éducation").map((a) => ({ articleId: a.id, quantity: 1 })),
      status: "actif", createdAt: randomDate(180), updatedAt: randomDate(7),
    },
    {
      id: generateId(), name: "Pack Hiver", description: "Protection contre le froid (vêtements et couvertures)", category: "Vêtements",
      items: articles.filter((a) => a.category === "vêtements").map((a) => ({ articleId: a.id, quantity: 1 })),
      status: "actif", createdAt: randomDate(180), updatedAt: randomDate(7),
    },
    {
      id: generateId(), name: "Pack Médical d'Urgence", description: "Médicaments et premiers soins essentiels", category: "Médical",
      items: articles.filter((a) => a.category === "médical").map((a) => ({ articleId: a.id, quantity: 3 })),
      status: "actif", createdAt: randomDate(180), updatedAt: randomDate(7),
    },
  ];
}

function generateVolunteers(): Volunteer[] {
  const names = [
    "Sami Trabelsi", "Leila Gharbi", "Youssef Khelifi", "Amina Jebali",
    "Khaled Mejri", "Nour Hamdi", "Rami Chaari", "Hana Sassi",
    "Tarek Bouazizi", "Ines Dridi", "Omar Hammami", "Fatma Mbarki",
    "Mohamed Zouari", "Salma Khalfallah", "Walid Ferchichi",
  ];
  return names.map((name, i) => ({
    id: generateId(),
    name,
    email: `${name.toLowerCase().replace(/\s/g, ".")}@omnia.tn`,
    phone: `+216 ${Math.floor(Math.random() * 90000000 + 10000000)}`,
    role: i < 3 ? "coordinator" as const : "volunteer" as const,
    status: Math.random() < 0.85 ? "active" as const : "inactive" as const,
    visitsCompleted: Math.floor(Math.random() * 80) + 5,
    familiesAided: Math.floor(Math.random() * 30) + 3,
    campaignsParticipated: Math.floor(Math.random() * 10) + 1,
    joinDate: randomDate(730),
    createdAt: randomDate(730),
    updatedAt: randomDate(30),
  }));
}

function generateAlerts(families: Family[]): Alert[] {
  const alerts: Alert[] = [];

  // Families with no recent visit
  const noVisitFamilies = families.filter((f) => {
    if (!f.lastVisit) return true;
    const d = new Date(f.lastVisit);
    const daysAgo = (Date.now() - d.getTime()) / (1000 * 60 * 60 * 24);
    return daysAgo > 45;
  }).slice(0, 8);

  for (const f of noVisitFamilies) {
    alerts.push({
      id: generateId(),
      familyId: f.id,
      familyName: f.name,
      type: "noVisit",
      priority: f.aiPriority?.priorityLevel === "Critical" ? "critical" : "high",
      message: `${f.name} n'a pas été visitée depuis plus de 45 jours`,
      suggestedAction: "Planifier une visite de suivi en priorité",
      read: Math.random() < 0.3,
      resolved: false,
      createdAt: randomDate(14),
      updatedAt: randomDate(7),
    });
  }

  // Critical medical families
  const medicalFamilies = families.filter((f) => f.chronicDiseases && f.aiPriority?.priorityLevel === "Critical").slice(0, 4);
  for (const f of medicalFamilies) {
    alerts.push({
      id: generateId(),
      familyId: f.id,
      familyName: f.name,
      type: "medical",
      priority: "critical",
      message: `${f.name}: besoin médical urgent - ${f.medicalNeeds}`,
      suggestedAction: "Coordonner avec le centre de santé local pour une intervention",
      read: false,
      resolved: false,
      createdAt: randomDate(7),
      updatedAt: randomDate(3),
    });
  }

  // Critical priority families
  const criticalFamilies = families.filter((f) => f.aiPriority?.priorityLevel === "Critical").slice(0, 5);
  for (const f of criticalFamilies) {
    alerts.push({
      id: generateId(),
      familyId: f.id,
      familyName: f.name,
      type: "critical",
      priority: "critical",
      message: `${f.name} classée en priorité critique (score: ${f.aiPriority?.score})`,
      suggestedAction: "Visite urgente et évaluation complète des besoins",
      read: false,
      resolved: false,
      createdAt: randomDate(5),
      updatedAt: randomDate(2),
    });
  }

  return alerts;
}

function generateRoutes(families: Family[], volunteers: Volunteer[]): Route[] {
  const routes: Route[] = [];
  // Group families by gouvernorat and create routes
  const gouvernoratGroups: Record<string, Family[]> = {};
  for (const f of families.filter((f) => f.status === "active")) {
    if (!gouvernoratGroups[f.gouvernorat]) gouvernoratGroups[f.gouvernorat] = [];
    gouvernoratGroups[f.gouvernorat].push(f);
  }

  const entries = Object.entries(gouvernoratGroups).slice(0, 6);
  for (const [gouv, govFamilies] of entries) {
    const stopFamilies = govFamilies.slice(0, Math.min(5, govFamilies.length));
    const vol = pick(volunteers.filter((v) => v.status === "active"));
    routes.push({
      id: generateId(),
      name: `Tournée ${gouv}`,
      description: `Circuit de visite dans le gouvernorat de ${gouv}`,
      date: randomFutureDate(14),
      status: pick(["planned", "planned", "active"]),
      volunteerId: vol.id,
      volunteerName: vol.name,
      stops: stopFamilies.map((f, i) => ({
        familyId: f.id,
        familyName: f.name,
        address: f.address,
        latitude: f.latitude,
        longitude: f.longitude,
        order: i + 1,
        visited: false,
      })),
      totalDistance: Math.floor(Math.random() * 80) + 10,
      estimatedDuration: Math.floor(Math.random() * 180) + 60,
      mode: "manual",
      createdAt: randomDate(7),
      updatedAt: randomDate(3),
    });
  }

  return routes;
}

export function generateSeedData(): Database {
  const families = generateFamilies(48);
  const volunteers = generateVolunteers();
  const visits = generateVisits(families, volunteers);
  const articles = generateArticles();
  const packs = generatePacks(articles);
  const alerts = generateAlerts(families);
  const routes = generateRoutes(families, volunteers);

  // Create AI decision records
  const aiDecisions = families.map((f) => createAIDecisionRecord(f, f.aiPriority!));

  return {
    families,
    visits,
    routes,
    articles,
    packs,
    volunteers,
    alerts,
    aiDecisions,
    auditLogs: [
      {
        id: generateId(),
        action: "seed",
        entityType: "family",
        entityId: "system",
        details: `Base de données initialisée avec ${families.length} familles, ${visits.length} visites, ${volunteers.length} bénévoles`,
        createdAt: new Date().toISOString(),
      },
    ],
    notifications: [
      {
        id: generateId(),
        type: "info",
        title: "Système initialisé",
        message: `Base de données peuplée avec ${families.length} familles tunisiennes et données réalistes.`,
        read: false,
        createdAt: new Date().toISOString(),
      },
    ],
    metadata: {
      version: "1.0.0",
      lastSeeded: new Date().toISOString(),
      recordCounts: {},
    },
  };
}
