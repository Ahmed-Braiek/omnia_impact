// components/providers/google-maps-provider.tsx - UPDATED
'use client';

import { ReactNode, useState, useEffect } from 'react';
import { GoogleMap } from '@react-google-maps/api';
import { GOOGLE_MAPS_CONFIG } from '@/lib/google-maps-config';

interface GoogleMapsProviderProps {
  children: (map: google.maps.Map | null) => ReactNode;
  onLoad?: (map: google.maps.Map) => void;
  onError?: () => void;
}

// Global state to track loading
let googleMapsLoaded = false;
let googleMapsLoading = false;

export function GoogleMapsProvider({ children, onLoad, onError }: GoogleMapsProviderProps) {
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadGoogleMaps = async () => {
      // If already loaded, return immediately
      if (googleMapsLoaded) {
        setIsLoading(false);
        return;
      }

      // If currently loading, wait for it
      if (googleMapsLoading) {
        const checkLoaded = setInterval(() => {
          if (googleMapsLoaded) {
            clearInterval(checkLoaded);
            setIsLoading(false);
          }
        }, 100);
        return;
      }

      // Start loading
      googleMapsLoading = true;
      
      if (!GOOGLE_MAPS_CONFIG.apiKey || GOOGLE_MAPS_CONFIG.apiKey === 'YOUR_API_KEY_HERE') {
        setError('API_KEY_REQUIRED');
        setIsLoading(false);
        googleMapsLoading = false;
        return;
      }

      try {
        // Load Google Maps with CORS-friendly approach
        await new Promise<void>((resolve, reject) => {
          const script = document.createElement('script');
          script.src = `https://maps.googleapis.com/maps/api/js?key=${GOOGLE_MAPS_CONFIG.apiKey}&libraries=${GOOGLE_MAPS_CONFIG.libraries.join(',')}&callback=initMap`;
          script.async = true;
          script.defer = true;
          script.crossOrigin = 'anonymous'; // Add CORS attribute
          
          // Add global callback
          (window as any).initMap = () => {
            googleMapsLoaded = true;
            googleMapsLoading = false;
            resolve();
          };
          
          script.onerror = () => {
            googleMapsLoading = false;
            reject(new Error('Failed to load Google Maps'));
          };
          
          document.head.appendChild(script);
        });
        
        setIsLoading(false);
      } catch (err) {
        console.error('Error loading Google Maps:', err);
        setError('LOAD_FAILED');
        setIsLoading(false);
        googleMapsLoading = false;
        onError?.();
      }
    };

    loadGoogleMaps();
  }, [onError]);

  // Render different states
  if (error === 'API_KEY_REQUIRED') {
    return (
      <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
        <div className="text-center p-8">
          <div className="text-4xl mb-4">🗺️</div>
          <h3 className="font-bold text-lg mb-2">Google Maps API Key Required</h3>
          <p className="text-gray-600 mb-4">
            Please add your Google Maps API key to `.env.local`:
          </p>
          <code className="block bg-gray-800 text-white p-3 rounded mb-4 text-sm">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_key_here
          </code>
          <a
            href="https://developers.google.com/maps/documentation/javascript/get-api-key"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Get API Key
          </a>
        </div>
      </div>
    );
  }

  if (error === 'LOAD_FAILED' || isLoading) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-700 font-medium">Chargement de Google Maps...</p>
          <p className="text-gray-500 text-sm mt-2">
            Si le chargement est bloqué, vérifiez vos paramètres de confidentialité
          </p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  if (!window.google?.maps) {
    return (
      <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
        <div className="text-center p-8">
          <div className="text-4xl mb-4">⚠️</div>
          <h3 className="font-bold text-lg mb-2">Google Maps non disponible</h3>
          <p className="text-gray-600 mb-4">
            Veuillez désactiver la prévention du suivi ou utiliser un navigateur différent
          </p>
          <div className="space-y-2 text-left mb-4">
            <p className="text-sm text-gray-600">Pour Edge/Chrome:</p>
            <ul className="text-sm text-gray-600 list-disc pl-4">
              <li>Cliquez sur l'icône de bouclier dans la barre d'adresse</li>
              <li>Sélectionnez "Désactiver pour ce site"</li>
              <li>Rafraîchissez la page</li>
            </ul>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Rafraîchir la page
          </button>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={{ width: '100%', height: '100%' }}
      options={GOOGLE_MAPS_CONFIG.mapOptions}
      onLoad={(mapInstance) => {
        setMap(mapInstance);
        onLoad?.(mapInstance);
      }}
    >
      {children(map)}
    </GoogleMap>
  );
}