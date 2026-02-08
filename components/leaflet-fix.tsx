// components/leaflet-fix.tsx
'use client';

import { useEffect } from 'react';

export function LeafletFix() {
  useEffect(() => {
    // Fix for Leaflet icons in Next.js
    delete (window as any).L;
    
    // Dynamically fix leaflet icons
    const fixLeafletIcons = () => {
      if (typeof window !== 'undefined') {
        const L = require('leaflet');
        
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: '/leaflet/images/marker-icon-2x.png',
          iconUrl: '/leaflet/images/marker-icon.png',
          shadowUrl: '/leaflet/images/marker-shadow.png',
        });
      }
    };

    fixLeafletIcons();
  }, []);

  return null;
}