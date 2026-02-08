// Governorate center coordinates for Tunisia
// Used as fallback when family latitude/longitude are not provided

export const GOVERNORATE_COORDINATES: Record<string, { latitude: number; longitude: number }> = {
  'Tunis': { latitude: 36.8065, longitude: 10.1957 },
  'Ariana': { latitude: 36.8647, longitude: 10.1646 },
  'Ben Arous': { latitude: 36.7401, longitude: 10.2262 },
  'Manouba': { latitude: 36.8080, longitude: 10.0965 },
  'Sfax': { latitude: 34.7406, longitude: 10.7603 },
  'Sousse': { latitude: 35.8256, longitude: 10.6369 },
  'Monastir': { latitude: 35.7799, longitude: 10.8106 },
  'Mahdia': { latitude: 35.5047, longitude: 11.0625 },
  'Kairouan': { latitude: 35.6711, longitude: 10.1024 },
  'Kasserine': { latitude: 35.1677, longitude: 8.8330 },
  'Gafsa': { latitude: 34.4254, longitude: 8.7842 },
  'Sidi Bouzid': { latitude: 35.0351, longitude: 9.4969 },
  'Tataouine': { latitude: 33.5616, longitude: 10.4526 },
  'Medenine': { latitude: 33.3572, longitude: 10.5049 },
  'Djerba': { latitude: 33.8081, longitude: 10.9542 },
  'Kebili': { latitude: 33.7075, longitude: 8.9689 },
  'Tozeur': { latitude: 33.9197, longitude: 8.1352 },
  'Nabeul': { latitude: 36.4539, longitude: 10.7367 },
  'Zaghouan': { latitude: 36.4039, longitude: 9.9133 },
  'Jendouba': { latitude: 36.5018, longitude: 8.7789 },
  'Le Kef': { latitude: 36.1712, longitude: 8.7083 },
  'Siliana': { latitude: 36.4862, longitude: 9.3754 },
};

/**
 * Get coordinates for a governorate
 * If governorate name doesn't exist, returns Tunis as default
 */
export function getGovernorateCoordinates(
  governorate: string
): { latitude: number; longitude: number } {
  return GOVERNORATE_COORDINATES[governorate] || GOVERNORATE_COORDINATES['Tunis'];
}

/**
 * Get valid coordinates for display on map
 * Priority: latitude/longitude > governorate fallback
 */
export function getMapCoordinates(
  latitude?: string | number,
  longitude?: string | number,
  governorate?: string
): { latitude: number; longitude: number } | null {
  // If both coordinates are provided and valid, use them
  if (latitude !== undefined && longitude !== undefined && latitude !== '' && longitude !== '') {
    const lat = typeof latitude === 'string' ? parseFloat(latitude) : latitude;
    const lng = typeof longitude === 'string' ? parseFloat(longitude) : longitude;
    
    if (!isNaN(lat) && !isNaN(lng) && lat >= 30 && lat <= 38 && lng >= 7 && lng <= 12) {
      return { latitude: lat, longitude: lng };
    }
  }

  // If governorate is provided, use its center coordinates
  if (governorate && governorate.trim() !== '') {
    return getGovernorateCoordinates(governorate);
  }

  // No valid coordinates available
  return null;
}
