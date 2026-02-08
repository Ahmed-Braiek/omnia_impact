// lib/google-maps-config.ts
export const GOOGLE_MAPS_CONFIG = {
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'YOUR_API_KEY_HERE',
  libraries: ['places', 'routes', 'geometry', 'marker'] as const,
  mapOptions: {
    zoom: 12,
    center: { lat: 36.8065, lng: 10.1815 }, // Tunis center
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: false,
    zoomControl: true,
    styles: [
      {
        featureType: 'poi',
        elementType: 'labels',
        stylers: [{ visibility: 'off' }],
      },
      {
        featureType: 'transit',
        elementType: 'labels',
        stylers: [{ visibility: 'off' }],
      },
    ],
  },
};

// Define travel modes as constants to avoid google reference
export const TRAVEL_MODES = {
  DRIVING: 'DRIVING',
  WALKING: 'WALKING', 
  BICYCLING: 'BICYCLING',
  TRANSIT: 'TRANSIT',
} as const;

// Travel mode configurations (client-side only)
export const getTravelModeConfig = () => {
  // This function should only be called on client side
  if (typeof window === 'undefined') {
    return [
      { mode: 'DRIVING', label: 'Voiture', icon: '🚗' },
      { mode: 'WALKING', label: 'À pied', icon: '🚶' },
      { mode: 'BICYCLING', label: 'Vélo', icon: '🚴' },
    ];
  }
  
  // On client side, we can use google if available
  return [
    { 
      mode: window.google?.maps?.TravelMode?.DRIVING || 'DRIVING', 
      label: 'Voiture', 
      icon: '🚗' 
    },
    { 
      mode: window.google?.maps?.TravelMode?.WALKING || 'WALKING', 
      label: 'À pied', 
      icon: '🚶' 
    },
    { 
      mode: window.google?.maps?.TravelMode?.BICYCLING || 'BICYCLING', 
      label: 'Vélo', 
      icon: '🚴' 
    },
  ];
};

// Mock families with real Tunis coordinates
export const REAL_FAMILIES = [
  {
    id: '1',
    name: 'Famille Ahmed',
    address: 'Rue de la République, Tunis',
    priority: 'critical' as const,
    position: { lat: 36.7989, lng: 10.1765 },
    members: 5,
    needs: ['Médicaments', 'Nourriture'],
    lastVisit: '2024-01-15',
  },
  {
    id: '2',
    name: 'Famille Zahira',
    address: 'Avenue Habib Bourguiba, Sousse',
    priority: 'critical' as const,
    position: { lat: 35.8256, lng: 10.6084 },
    members: 6,
    needs: ['Couvertures'],
    lastVisit: '2024-02-03',
  },
  {
    id: '3',
    name: 'Famille Karim',
    address: 'Quartier Sidi Mansour, Sfax',
    priority: 'high' as const,
    position: { lat: 34.7406, lng: 10.7603 },
    members: 4,
    needs: ['Médicaments'],
    lastVisit: '2024-01-28',
  },
  {
    id: '4',
    name: 'Famille Dounia',
    address: 'Rue des Artisans, Kairouan',
    priority: 'high' as const,
    position: { lat: 35.6781, lng: 10.0963 },
    members: 3,
    needs: ['Nourriture'],
    lastVisit: '2024-01-28',
  },
  {
    id: '5',
    name: 'Famille Hassan',
    address: 'Route de Matmata, Gabès',
    priority: 'normal' as const,
    position: { lat: 33.8815, lng: 10.0982 },
    members: 4,
    needs: ['Vêtements'],
    lastVisit: '2023-12-15',
  },
];

export type Family = typeof REAL_FAMILIES[0];
export type TravelMode = 'DRIVING' | 'WALKING' | 'BICYCLING' | 'TRANSIT';