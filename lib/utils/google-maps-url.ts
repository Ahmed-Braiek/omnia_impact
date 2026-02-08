// lib/utils/google-maps-url.ts
/**
 * Get user's current location for Google Maps
 */
export async function getUserCurrentLocation(): Promise<{
  latitude: number;
  longitude: number;
  success: boolean;
  error?: string;
}> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve({
        latitude: 36.8065,
        longitude: 10.1815,
        success: false,
        error: 'La géolocalisation n\'est pas supportée par votre navigateur'
      });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          success: true
        });
      },
      (error) => {
        console.error('Geolocation error:', error);
        
        let errorMessage = 'Impossible d\'obtenir votre position';
        switch(error.code) {
          case error.PERMISSION_DENIED:
            errorMessage = 'Veuillez autoriser la géolocalisation dans vos paramètres';
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = 'Position indisponible';
            break;
          case error.TIMEOUT:
            errorMessage = 'Délai d\'attente dépassé';
            break;
        }

        resolve({
          latitude: 36.8065,
          longitude: 10.1815,
          success: false,
          error: errorMessage
        });
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0
      }
    );
  });
}

/**
 * Build Google Maps navigation URL with origin and destination
 * Format: https://www.google.com/maps/dir/?api=1&origin=LAT,LNG&destination=LAT,LNG&travelmode=driving&dir_action=navigate
 */
export function buildGoogleMapsRouteUrl(options: {
  originLat?: number;
  originLng?: number;
  destinationLat: number;
  destinationLng: number;
  destinationAddress?: string;
  travelMode?: 'driving' | 'walking' | 'bicycling' | 'transit';
}): string | null {
  const { 
    originLat, 
    originLng, 
    destinationLat, 
    destinationLng, 
    destinationAddress,
    travelMode = 'driving'
  } = options;

  // Validate destination
  if (!destinationLat || !destinationLng || 
      isNaN(destinationLat) || isNaN(destinationLng)) {
    return null;
  }

  let url = `https://www.google.com/maps/dir/?api=1&travelmode=${travelMode}&dir_action=navigate`;
  
  // Add origin if available
  if (originLat && originLng && !isNaN(originLat) && !isNaN(originLng)) {
    url += `&origin=${originLat},${originLng}`;
  }
  
  // Add destination
  if (destinationAddress) {
    const encodedAddress = encodeURIComponent(destinationAddress);
    url += `&destination=${encodedAddress}`;
  } else {
    url += `&destination=${destinationLat},${destinationLng}`;
  }

  return url;
}

/**
 * Open Google Maps navigation with current location as origin
 */
export async function openGoogleMapsNavigationFromCurrentLocation(destination: {
  latitude: number;
  longitude: number;
  address?: string;
}): Promise<boolean> {
  try {
    // Get user's current location
    const userLocation = await getUserCurrentLocation();
    
    if (!userLocation.success && userLocation.error) {
      alert(`⚠️ ${userLocation.error}\n\nLa navigation utilisera Tunis comme point de départ.`);
    }

    // Build Google Maps URL
    const url = buildGoogleMapsRouteUrl({
      originLat: userLocation.latitude,
      originLng: userLocation.longitude,
      destinationLat: destination.latitude,
      destinationLng: destination.longitude,
      destinationAddress: destination.address,
      travelMode: 'driving'
    });

    if (!url) {
      alert('❌ Impossible d\'ouvrir Google Maps : destination invalide.');
      return false;
    }

    // Open in new tab
    window.open(url, '_blank', 'noopener,noreferrer');
    return true;
  } catch (error) {
    console.error('Error opening Google Maps:', error);
    alert('❌ Erreur lors de l\'ouverture de Google Maps.');
    return false;
  }
}