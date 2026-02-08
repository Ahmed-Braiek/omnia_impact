// lib/utils/geo-utils.ts
export const optimizeRouteUpdates = {
  // Prevent excessive API calls
  minRerouteDistance: 50, // meters
  maxRerouteInterval: 30000, // 30 seconds
  cacheDuration: 30000, // 30 seconds cache
  
  shouldReroute(currentPos: google.maps.LatLng, route: google.maps.DirectionsRoute) {
    // Check if driver is too far from route
    const routePath = route.overview_path;
    const distanceFromRoute = Math.min(
      ...routePath.map(point => 
        google.maps.geometry.spherical.computeDistanceBetween(currentPos, point)
      )
    );
    
    return distanceFromRoute > this.minRerouteDistance;
  },
};

// Handle GPS errors gracefully
export const handleGeolocation = {
  requestPermission(): Promise<boolean> {
    return new Promise((resolve) => {
      if (!navigator.permissions || !navigator.permissions.query) {
        resolve(true);
        return;
      }
      
      navigator.permissions.query({ name: 'geolocation' })
        .then((result) => {
          resolve(result.state === 'granted');
        })
        .catch(() => resolve(true));
    });
  },
  
  getFallbackPosition(): google.maps.LatLngLiteral {
    // Return Tunis center as fallback
    return { lat: 36.8065, lng: 10.1815 };
  },
};