// Single source of truth for mock packs (5 standard packs)
export interface PackItem {
  articleId: string;
  quantity: number;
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

export const MOCK_PACKS: Pack[] = [
  {
    id: 'PACK001',
    name: 'Pack Nourriture',
    description: 'Pack d\'aliments essentiels pour une famille de 5 personnes (1 mois)',
    category: 'nourriture',
    items: [
      { articleId: 'ART001', quantity: 1 }, // Riz blanc 5kg
      { articleId: 'ART002', quantity: 1 }, // Huile d'olive
      { articleId: 'ART003', quantity: 2 }, // Pâtes
      { articleId: 'ART004', quantity: 1 }, // Lait en poudre
      { articleId: 'ART005', quantity: 1 }, // Sucre
      { articleId: 'ART007', quantity: 2 }, // Conserves tomate
      { articleId: 'ART008', quantity: 1 }, // Farine
      { articleId: 'ART009', quantity: 1 }, // Lentilles
      { articleId: 'ART010', quantity: 2 }, // Thon
    ],
    status: 'actif',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'PACK002',
    name: 'Pack Bébé',
    description: 'Pack complet pour nouveau-né et jeune enfant',
    category: 'bébé',
    items: [
      { articleId: 'ART021', quantity: 2 }, // Couches T4
      { articleId: 'ART022', quantity: 2 }, // Lingettes
      { articleId: 'ART023', quantity: 2 }, // Biberons
      { articleId: 'ART024', quantity: 1 }, // Lait infantile
      { articleId: 'ART026', quantity: 1 }, // Crème change
      { articleId: 'ART027', quantity: 1 }, // Savon bébé
      { articleId: 'ART004', quantity: 1 }, // Lait en poudre supplémentaire
    ],
    status: 'actif',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'PACK003',
    name: 'Pack Hygiène',
    description: 'Kit d\'hygiène essentiels pour la maison',
    category: 'hygiène',
    items: [
      { articleId: 'ART011', quantity: 2 }, // Savon liquide
      { articleId: 'ART012', quantity: 2 }, // Papier toilette
      { articleId: 'ART013', quantity: 2 }, // Dentifrice
      { articleId: 'ART014', quantity: 1 }, // Shampoing
      { articleId: 'ART015', quantity: 2 }, // Brosses à dents
      { articleId: 'ART016', quantity: 1 }, // Désinfectant
      { articleId: 'ART018', quantity: 3 }, // Savon de toilette
      { articleId: 'ART017', quantity: 1 }, // Serviettes hygiéniques
    ],
    status: 'actif',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'PACK004',
    name: 'Pack Hiver',
    description: 'Pack vêtements et accessoires pour la saison froide',
    category: 'vêtements',
    items: [
      { articleId: 'ART029', quantity: 1 }, // Couverture laine
      { articleId: 'ART030', quantity: 2 }, // Chaussettes épaisses
    ],
    status: 'actif',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
  {
    id: 'PACK005',
    name: 'Pack Urgence',
    description: 'Pack d\'urgence pour cas critique - nourriture + hygiène minimale',
    category: 'autre',
    items: [
      { articleId: 'ART001', quantity: 1 }, // Riz blanc 5kg
      { articleId: 'ART004', quantity: 1 }, // Lait en poudre
      { articleId: 'ART005', quantity: 1 }, // Sucre
      { articleId: 'ART011', quantity: 1 }, // Savon liquide
      { articleId: 'ART012', quantity: 1 }, // Papier toilette
      { articleId: 'ART013', quantity: 1 }, // Dentifrice
      { articleId: 'ART021', quantity: 1 }, // Couches si enfant
    ],
    status: 'actif',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-15',
  },
];

export function getPackById(id: string): Pack | undefined {
  return MOCK_PACKS.find(p => p.id === id);
}

export function getActivePacks(): Pack[] {
  return MOCK_PACKS.filter(p => p.status === 'actif');
}

export function getPacksByCategory(category: string): Pack[] {
  return MOCK_PACKS.filter(p => p.category === category);
}

export function calculatePackTotalItems(pack: Pack): number {
  return pack.items.reduce((total, item) => total + item.quantity, 0);
}

export function calculatePackItemCount(pack: Pack): number {
  return pack.items.length;
}
