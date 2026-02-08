// components/navigation/route-manager.tsx
'use client';

import { useState, useCallback, useRef } from 'react';

export function useRouteManager() {
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const lastCalculationRef = useRef<number>(0);
  const cacheRef = useRef<Map<string, google.maps.DirectionsResult>>(new Map());

  const calculateRoute = useCallback(async (
    origin: google.maps.LatLngLiteral,
    destination: google.maps.LatLngLiteral,
    travelMode: google.maps.TravelMode = google.maps.TravelMode.DRIVING
  ) => {
    // Check cache first
    const cacheKey = `${origin.lat},${origin.lng}|${destination.lat},${destination.lng}|${travelMode}`;
    const cached = cacheRef.current.get(cacheKey);
    
    if (cached && Date.now() - lastCalculationRef.current < 30000) {
      setDirections(cached);
      return cached;
    }

    // Throttle API calls
    if (Date.now() - lastCalculationRef.current < 5000) {
      return null;
    }

    setIsCalculating(true);
    lastCalculationRef.current = Date.now();

    try {
      const service = new google.maps.DirectionsService();
      const result = await new Promise<google.maps.DirectionsResult>((resolve, reject) => {
        service.route({
          origin,
          destination,
          travelMode,
          drivingOptions: {
            departureTime: new Date(),
            trafficModel: google.maps.TrafficModel.BEST_GUESS,
          },
        }, (result, status) => {
          if (status === 'OK' && result) {
            resolve(result);
          } else {
            reject(new Error(`Directions failed: ${status}`));
          }
        });
      });

      // Cache the result
      cacheRef.current.set(cacheKey, result);
      setDirections(result);
      return result;
    } catch (error) {
      console.error('Route calculation error:', error);
      return null;
    } finally {
      setIsCalculating(false);
    }
  }, []);

  return {
    directions,
    isCalculating,
    calculateRoute,
  };
}