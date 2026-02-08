// components/providers/global-google-maps-loader.tsx
'use client';

import { LoadScript } from '@react-google-maps/api';
import { GOOGLE_MAPS_CONFIG } from '@/lib/google-maps-config';
import { useEffect, useState } from 'react';

let isGoogleMapsLoading = false;
let loadPromise: Promise<void> | null = null;

export function GlobalGoogleMapsLoader() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && !window.google && !isGoogleMapsLoading) {
      isGoogleMapsLoading = true;
      
      loadPromise = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.apiKey}&libraries=${GOOGLE_MAPS_CONFIG.libraries.join(',')}`;
        script.async = true;
        script.defer = true;
        
        script.onload = () => {
          setIsLoaded(true);
          resolve();
        };
        
        script.onerror = () => {
          isGoogleMapsLoading = false;
          reject(new Error('Failed to load Google Maps'));
        };
        
        document.head.appendChild(script);
      });
    }
  }, []);

  return null; // This component doesn't render anything
}