'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, Suspense } from 'react';
import { Button } from '@/components/ui/button';
import { MapPin, X } from 'lucide-react';
import { getMapCoordinates } from '@/lib/utils/governorate-coordinates';

const TUNISIA_CENTER: [number, number] = [34.0, 9.0];

// Dynamically import Leaflet components
const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer) as any,
  { 
    ssr: false, 
    loading: () => (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="text-sm text-gray-600">Chargement de la carte...</div>
        </div>
      </div>
    ) 
  }
);
const TileLayer = dynamic(
  () => import('react-leaflet').then(mod => mod.TileLayer) as any,
  { ssr: false }
);
const Marker = dynamic(
  () => import('react-leaflet').then(mod => mod.Marker) as any,
  { ssr: false }
);
const Popup = dynamic(
  () => import('react-leaflet').then(mod => mod.Popup) as any,
  { ssr: false }
);

interface MapPickerProps {
  latitude: string | number;
  longitude: string | number;
  gouvernorat: string;
  onSelect: (lat: number, lng: number) => void;
  onClose: () => void;
}

// Leaflet Map Component
function LeafletMap({ mapCenter, selectedPos, onMapClick, families }: any) {
  return (
    <MapContainer
      center={mapCenter}
      zoom={7}
      style={{ height: '100%', width: '100%' }}
      onClick={onMapClick}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; OpenStreetMap'
      />
      {/* Show existing families as background context */}
      {families && families.map((family: any) => (
        <Marker 
          key={family.id}
          position={[family.latitude, family.longitude]}
        >
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">{family.name}</p>
              <p className="text-xs text-gray-600">{family.location}</p>
            </div>
          </Popup>
        </Marker>
      ))}
      {/* Show selected position prominently */}
      {selectedPos && (
        <Marker position={selectedPos}>
          <Popup>
            <div className="text-sm">
              <p className="font-semibold">Position sélectionnée</p>
              <p className="text-xs text-gray-600 mt-1">
                Lat: {selectedPos[0].toFixed(4)}
              </p>
              <p className="text-xs text-gray-600">
                Lng: {selectedPos[1].toFixed(4)}
              </p>
            </div>
          </Popup>
        </Marker>
      )}
    </MapContainer>
  );
}

export function MapPicker({ latitude, longitude, gouvernorat, onSelect, onClose }: MapPickerProps) {
  const [mapCenter, setMapCenter] = useState<[number, number]>(TUNISIA_CENTER);
  const [selectedPos, setSelectedPos] = useState<[number, number] | null>(null);
  const [families, setFamilies] = useState<any[]>([]);

  // Fetch families to show as context
  useEffect(() => {
    const fetchFamilies = async () => {
      try {
        const response = await fetch('/api/families');
        const data = await response.json();
        setFamilies(data.data || []);
      } catch (error) {
        console.error('[v0] Error fetching families for map picker:', error);
      }
    };
    fetchFamilies();
  }, []);

  // Initialize map position based on provided coordinates
  useEffect(() => {
    const coords = getMapCoordinates(latitude, longitude, gouvernorat);
    if (coords) {
      setMapCenter([coords.latitude, coords.longitude]);
      setSelectedPos([coords.latitude, coords.longitude]);
    }
  }, [latitude, longitude, gouvernorat]);

  const handleMapClick = (e: any) => {
    const { lat, lng } = e.latlng;
    setSelectedPos([lat, lng]);
  };

  const handleConfirm = () => {
    if (selectedPos) {
      onSelect(selectedPos[0], selectedPos[1]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col" suppressHydrationWarning>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-primary" />
            <h2 className="text-lg font-semibold text-foreground">
              Sélectionner la localisation sur la carte
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close map picker"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Map Container */}
        <div className="flex-1 min-h-[400px] relative overflow-hidden" suppressHydrationWarning>
          <Suspense fallback={
            <div className="w-full h-full flex items-center justify-center bg-gray-100">
              <div className="text-center">
                <div className="text-sm text-gray-600">Chargement de la carte...</div>
              </div>
            </div>
          }>
            <LeafletMap 
              mapCenter={mapCenter} 
              selectedPos={selectedPos} 
              onMapClick={handleMapClick}
              families={families}
            />
          </Suspense>
        </div>

        {/* Selected Coordinates Display */}
        {selectedPos && (
          <div className="p-4 bg-gray-50 border-t border-gray-200">
            <p className="text-sm text-gray-700 mb-2">
              <span className="font-medium">Latitude:</span> {selectedPos[0].toFixed(6)}
            </p>
            <p className="text-sm text-gray-700">
              <span className="font-medium">Longitude:</span> {selectedPos[1].toFixed(6)}
            </p>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex gap-3 p-4 border-t border-gray-200">
          <Button
            variant="outline"
            onClick={onClose}
            className="flex-1 bg-transparent"
          >
            Annuler
          </Button>
          <Button
            onClick={handleConfirm}
            disabled={!selectedPos}
            className="flex-1"
          >
            Confirmer la position
          </Button>
        </div>
      </div>
    </div>
  );
}
