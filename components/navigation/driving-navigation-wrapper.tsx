// components/navigation/driving-navigation-wrapper.tsx (in navigation folder)
'use client';

import { useState, useEffect } from 'react';
import { GoogleMapsDriving } from './google-maps-driving';
import { Family, TravelMode } from '@/lib/google-maps-config';

interface DrivingNavigationWrapperProps {
  families: Family[];
  travelMode: TravelMode;
  userLocation?: { lat: number; lng: number };
  onNavigationComplete?: () => void;
}

export function DrivingNavigationWrapper({
  families,
  travelMode,
  userLocation,
  onNavigationComplete,
}: DrivingNavigationWrapperProps) {
  const [isGoogleReady, setIsGoogleReady] = useState(false);

  useEffect(() => {
    const checkGoogle = () => {
      if (window.google && window.google.maps) {
        setIsGoogleReady(true);
        return true;
      }
      return false;
    };

    if (checkGoogle()) {
      return;
    }

    // Poll for Google Maps
    const interval = setInterval(() => {
      if (checkGoogle()) {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (!isGoogleReady) {
    return (
      <div className="flex items-center justify-center h-full bg-black">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-white mx-auto mb-4"></div>
          <p className="text-xl">Chargement de la navigation...</p>
          <p className="text-gray-400 mt-2">Google Maps en cours de chargement</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMapsDriving
      families={families}
      travelMode={travelMode}
      userLocation={userLocation}
      onNavigationComplete={onNavigationComplete}
    />
  );
}