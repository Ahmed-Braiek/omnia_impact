// components/interactive-map.tsx - FIXED VERSION
'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { 
  X, MapPin, Calendar, Users, AlertCircle, 
  ZoomIn, ZoomOut, Maximize2, Satellite, 
  Layers, Navigation, Home, Globe, Map, Search
} from 'lucide-react';
import { PriorityBadge } from '@/components/priority-badge';
import { Button } from '@/components/ui/button';
import { LeafletFix } from '@/components/leaflet-fix';

// Dynamically import Leaflet to avoid SSR issues
import dynamic from 'next/dynamic';
import L from 'leaflet';

// Fix: Proper dynamic imports with TypeScript
const MapContainer = dynamic(
  () => import('react-leaflet').then(mod => mod.MapContainer) as any,
  { ssr: false }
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
const Tooltip = dynamic(
  () => import('react-leaflet').then(mod => mod.Tooltip) as any,
  { ssr: false }
);

// Define Tunisia boundaries for proper view
const TUNISIA_BOUNDS: [[number, number], [number, number]] = [
  [30.238, 7.524], // Southwest corner
  [37.340, 11.590], // Northeast corner
];

export interface Family {
  id: string;
  name: string;
  location: string;
  priority: 'critical' | 'high' | 'normal';
  lastVisit: string;
  membersCount: number;
  latitude: number;
  longitude: number;
  needs?: string[];
}

// Will be populated with real data from API
let FAMILIES: Family[] = [];

// Helper function to transform API families to map format
function transformFamilyForMap(family: any): Family {
  // Determine priority based on aiScore
  let priority: 'critical' | 'high' | 'normal' = 'normal';
  const aiScore = family.aiPriority?.score || 0;
  if (aiScore >= 85) {
    priority = 'critical';
  } else if (aiScore >= 70) {
    priority = 'high';
  }

  // Build needs array from medical needs and other factors
  const needs: string[] = [];
  if (family.chronicDiseases) needs.push('Médicaments');
  if (family.numberOfMembers > 6) needs.push('Nourriture');
  if (family.disabilities) needs.push('Assistance spécialisée');
  if (family.childrenUnder6 > 0) needs.push('Fournitures enfants');
  if (family.medicalNeeds !== 'Aucun') needs.push(family.medicalNeeds);

  return {
    id: family.id,
    name: family.name,
    location: family.ville,
    priority,
    lastVisit: family.lastVisit || '2024-01-01',
    membersCount: family.numberOfMembers,
    latitude: family.latitude,
    longitude: family.longitude,
    needs: needs.length > 0 ? needs : ['Assistance générale'],
  };
}

// Map type definitions
type MapType = 'streets' | 'satellite' | 'terrain' | 'light';

// Map type configurations
const MAP_TYPES: Record<MapType, { 
  name: string; 
  url: string; 
  attribution: string;
  icon: React.ReactNode;
  tileLayer: string;
}> = {
  streets: {
    name: 'Rues',
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributeurs',
    icon: <Map className="w-4 h-4" />,
    tileLayer: 'streets'
  },
  satellite: {
    name: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: '&copy; <a href="https://www.esri.com/">Esri</a>',
    icon: <Satellite className="w-4 h-4" />,
    tileLayer: 'satellite'
  },
  terrain: {
    name: 'Terrain',
    url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://opentopomap.org">OpenTopoMap</a>',
    icon: <Layers className="w-4 h-4" />,
    tileLayer: 'terrain'
  },
  light: {
    name: 'Simple',
    url: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
    icon: <Navigation className="w-4 h-4" />,
    tileLayer: 'light'
  }
};

// Custom marker icons
const createPriorityIcon = (priority: string, isSelected: boolean = false) => {
  const colors: Record<string, string> = {
    critical: '#E85C4A',
    high: '#E67E50',
    normal: '#7CB342',
  };

  const color = colors[priority] || colors.normal;
  const size = isSelected ? 40 : 32;
  const borderWidth = isSelected ? 4 : 3;

  const iconHtml = `
    <div style="
      background-color: ${color};
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      border: ${borderWidth}px solid white;
      box-shadow: 0 4px 12px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      color: white;
      transition: all 0.3s ease;
      ${isSelected ? 'animation: pulse 2s infinite;' : ''}
    ">
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
        <circle cx="12" cy="10" r="3"></circle>
      </svg>
    </div>
  `;

  return L.divIcon({
    html: iconHtml,
    iconSize: [size, size] as [number, number],
    iconAnchor: [size / 2, size] as [number, number],
    popupAnchor: [0, -size] as [number, number],
    className: 'custom-marker',
  });
};

// Component to handle map events and zoom
const MapController = dynamic(
  () => import('react-leaflet').then(mod => {
    const { useMap } = mod;
    
    return function MapControllerComponent({ family, isZoomed }: { family: Family | null; isZoomed: boolean }) {
      const map = useMap();
      
      useEffect(() => {
        if (family && isZoomed) {
          // Zoom to family location
          map.flyTo([family.latitude, family.longitude], 14, {
            duration: 1.5,
            easeLinearity: 0.25
          });
        } else if (!family && isZoomed) {
          // Reset to Tunisia view
          map.flyTo([34.0, 9.0], 7, {
            duration: 1.5,
            easeLinearity: 0.25
          });
        }
      }, [family, isZoomed, map]);

      return null;
    };
  }) as any,
  { ssr: false }
);

export function InteractiveMap() {
  const { language, setCurrentPage, focusedFamilyId, setFocusedFamilyId, familiesRefreshKey } = useApp();
  const t = useTranslation();
  const [selectedMarker, setSelectedMarker] = useState<Family | null>(null);
  const [showLegend, setShowLegend] = useState(true);
  const [mapReady, setMapReady] = useState(false);
  const [dataLoading, setDataLoading] = useState(true);
  const [mapType, setMapType] = useState<MapType>('streets');
  const [isZoomedToMarker, setIsZoomedToMarker] = useState(false);
  const [markerIcons, setMarkerIcons] = useState<Record<string, L.DivIcon>>({});
  const [selectedMarkerIcon, setSelectedMarkerIcon] = useState<L.DivIcon | null>(null);
  const [families, setFamilies] = useState<Family[]>([]);
  const mapRef = useRef<L.Map | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');

  const isRTL = language === 'ar';

  // Fetch families from API
  const fetchFamiliesData = async () => {
    try {
      const response = await fetch('/api/families');
      const data = await response.json();
      const apiFamilies = (data.data || []).map(transformFamilyForMap);
      // Validate coordinates - accept 0 as valid since it means governorate center
      const validFamilies = apiFamilies.filter(f => {
        const latValid = f.latitude !== null && f.latitude !== undefined && Number.isFinite(f.latitude);
        const lngValid = f.longitude !== null && f.longitude !== undefined && Number.isFinite(f.longitude);
        if (!latValid || !lngValid) {
          console.warn(`[v0] Invalid coordinates for family ${f.id}:`, f.latitude, f.longitude);
          return false;
        }
        return true;
      });
      console.log(`[v0] Loaded ${validFamilies.length} families for map`, validFamilies);
      setFamilies(validFamilies);
      FAMILIES = validFamilies;
    } catch (error) {
      console.error('[v0] Error fetching families for map:', error);
      setFamilies([]);
    } finally {
      setDataLoading(false);
    }
  };

  useEffect(() => {
    fetchFamiliesData();
    
    // Periodic refresh every 15 seconds to catch new families
    const interval = setInterval(() => {
      fetchFamiliesData();
    }, 15000);

    return () => clearInterval(interval);
  }, [familiesRefreshKey]);

  // Tunisia center coordinates
  const tunisiaCenter: [number, number] = [34.0, 9.0];
  const defaultZoom = 7;

  // Show all families without filters
  const filteredFamilies = useMemo(() => {
    return FAMILIES;
  }, []);

  // Initialize marker icons when families change
  useEffect(() => {
    const icons: Record<string, L.DivIcon> = {};
    FAMILIES.forEach(family => {
      icons[family.id] = createPriorityIcon(family.priority, false);
    });
    setMarkerIcons(icons);
    setMapReady(true);
  }, [familiesRefreshKey]);

  // Handle focused family on mount
  useEffect(() => {
    if (focusedFamilyId) {
      const family = FAMILIES.find((f) => f.id === focusedFamilyId);
      if (family) {
        handleMarkerClick(family);
      }
    }
  }, [focusedFamilyId]);

  // Update selected marker icon when marker is selected
  useEffect(() => {
    if (selectedMarker) {
      setSelectedMarkerIcon(createPriorityIcon(selectedMarker.priority, true));
      setIsZoomedToMarker(true);
    } else {
      setSelectedMarkerIcon(null);
      setIsZoomedToMarker(false);
    }
  }, [selectedMarker]);

  // Format date
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  // Handle marker click
  const handleMarkerClick = (family: Family) => {
    setSelectedMarker(family);
    setFocusedFamilyId(family.id);
  };

  // Reset view
  const resetView = () => {
    setSelectedMarker(null);
    setFocusedFamilyId(null);
    setIsZoomedToMarker(false);
  };

  // Close modal
  const closeModal = () => {
    resetView();
  };

  // Handle zoom in/out
  const handleZoom = (direction: 'in' | 'out') => {
    if (mapRef.current) {
      if (direction === 'in') {
        mapRef.current.zoomIn();
      } else {
        mapRef.current.zoomOut();
      }
    }
  };

  // Set map reference when ready
  const handleMapReady = (map: L.Map) => {
    mapRef.current = map;
  };

  if (!mapReady || dataLoading) {
    return (
      <div className="w-full h-[calc(100vh-64px)] flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement des données et de la carte...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <LeafletFix />
      <div
        dir={isRTL ? 'rtl' : 'ltr'}
        className="relative w-full bg-background overflow-hidden"
        style={{ height: 'calc(100vh - 64px)', minHeight: '65vh' }}
      >
        {/* Real Map Container */}
        <div className="w-full h-full relative">
          {mapReady && (
            <MapContainer
              center={tunisiaCenter}
              zoom={defaultZoom}
              className="w-full h-full"
              style={{ height: '100%', width: '100%' }}
              attributionControl={true}
              minZoom={6}
              maxZoom={18}
              maxBounds={TUNISIA_BOUNDS}
              maxBoundsViscosity={1.0}
              zoomControl={false} // We'll add custom controls
              ref={(map) => {
                if (map) handleMapReady(map);
              }}
            >
              {/* Map type controller */}
              <MapController family={selectedMarker} isZoomed={isZoomedToMarker} />
              
              {/* Selected tile layer */}
              <TileLayer
                url={MAP_TYPES[mapType].url}
                attribution={MAP_TYPES[mapType].attribution}
              />

              {/* Family markers - only show filtered families */}
              {filteredFamilies.map((family) => {
                const isSelected = selectedMarker?.id === family.id;
                return (
                  <Marker
                    key={family.id}
                    position={[family.latitude, family.longitude] as [number, number]}
                    icon={isSelected ? selectedMarkerIcon || createPriorityIcon(family.priority, true) : markerIcons[family.id] || createPriorityIcon(family.priority, false)}
                    eventHandlers={{
                      click: () => handleMarkerClick(family),
                    }}
                  >
                    <Tooltip direction="top" offset={[0, -20]} opacity={0.9} permanent={false}>
                      <div className="font-semibold text-sm">{family.name}</div>
                      <div className="text-xs">{family.location}</div>
                      <div className="text-xs mt-1">
                        {family.priority === 'critical' ? '🔴 Critique' : 
                         family.priority === 'high' ? '🟠 Élevée' : '🟢 Normale'}
                      </div>
                    </Tooltip>
                  </Marker>
                );
              })}
            </MapContainer>
          )}
        </div>

        {/* Search Input */}
        <div className={`absolute top-3 sm:top-4 ${isRTL ? 'right-3 sm:right-4' : 'left-3 sm:left-4'} z-[1000]`}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher"
            className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm w-full sm:w-64 max-w-[calc(100vw-2rem)]"
          />
        </div>

        {/* Priority Filter */}
        <div className={`absolute top-12 sm:top-4 sm:mt-12 ${isRTL ? 'right-3 sm:right-4' : 'left-3 sm:left-4'} z-[1000]`}>
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value as MapType)}
            className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 shadow-lg px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm w-full sm:w-64 max-w-[calc(100vw-2rem)]"
          >
            <option value="all">Tous</option>
            <option value="critical">Critique</option>
            <option value="high">Élevée</option>
            <option value="normal">Normale</option>
          </select>
        </div>

        {/* Custom Zoom Controls */}
        <div className={`absolute top-24 sm:top-4 ${isRTL ? 'right-3 sm:right-4' : 'left-3 sm:left-4'} z-[1000] flex flex-row sm:flex-col gap-1 sm:gap-2 sm:mt-8`}>
          <button
            onClick={() => handleZoom('in')}
            className="bg-white/95 dark:bg-gray-900/95 hover:bg-gray-50 dark:hover:bg-gray-800 w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            aria-label="Zoom in"
            title="Zoom +"
          >
            <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-gray-300" />
          </button>
          <button
            onClick={() => handleZoom('out')}
            className="bg-white/95 dark:bg-gray-900/95 hover:bg-gray-50 dark:hover:bg-gray-800 w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
            aria-label="Zoom out"
            title="Zoom -"
          >
            <ZoomOut className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-gray-300" />
          </button>
          {isZoomedToMarker && (
            <button
              onClick={resetView}
              className="bg-white/95 dark:bg-gray-900/95 hover:bg-gray-50 dark:hover:bg-gray-800 w-9 h-9 sm:w-10 sm:h-10 rounded-lg border border-gray-200 dark:border-gray-700 shadow-lg flex items-center justify-center transition-all hover:scale-105 active:scale-95"
              aria-label="Vue d'ensemble"
              title="Vue d'ensemble"
            >
              <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-gray-700 dark:text-gray-300" />
            </button>
          )}
        </div>

        {/* Map Type Selector */}
        <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} z-[1000] mt-16`}>
          <div className="bg-white/95 backdrop-blur-sm rounded-xl border border-gray-200 shadow-lg overflow-hidden">
            <div className="flex">
              {(Object.entries(MAP_TYPES) as [MapType, any][]).map(([type, config]) => (
                <button
                  key={type}
                  onClick={() => setMapType(type)}
                  className={`px-3 py-2 text-sm font-medium transition-all ${
                    mapType === type 
                      ? 'bg-primary text-white' 
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                  title={config.name}
                >
                  {config.icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Legend Overlay */}
        {showLegend && (
          <div className={`absolute top-16 sm:top-20 ${isRTL ? 'left-3 sm:left-4' : 'right-3 sm:right-4'} z-[1000] bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-gray-200 dark:border-gray-700 shadow-xl max-w-xs`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-gray-800">{t('map.legend') || 'Légende'}</h3>
              <button
                onClick={() => setShowLegend(false)}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Fermer légende"
              >
                <X className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#E85C4A] shadow-sm" />
                <div>
                  <span className="font-medium text-gray-800">{t('map.critical') || 'Critique'}</span>
                  <p className="text-xs text-gray-500 mt-0.5">Aide urgente requise</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#E67E50] shadow-sm" />
                <div>
                  <span className="font-medium text-gray-800">{t('map.high') || 'Élevée'}</span>
                  <p className="text-xs text-gray-500 mt-0.5">Aide recommandée</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#7CB342] shadow-sm" />
                <div>
                  <span className="font-medium text-gray-800">{t('map.normal') || 'Normale'}</span>
                  <p className="text-xs text-gray-500 mt-0.5">Suivi régulier</p>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-200">
              <p className="text-xs text-gray-500">
                {filteredFamilies.length} / {FAMILIES.length} familles affichées • {MAP_TYPES[mapType].name}
              </p>
            </div>
          </div>
        )}

        {/* Legend Toggle Button */}
        {!showLegend && (
          <button
            onClick={() => setShowLegend(true)}
            className={`absolute top-20 ${isRTL ? 'left-4' : 'right-4'} z-[1000] bg-white hover:bg-gray-50 border border-gray-200 rounded-xl p-3 shadow-md hover:shadow-lg transition-all`}
            aria-label="Afficher légende"
          >
            <MapPin className="w-5 h-5 text-gray-700" />
          </button>
        )}

        {/* Map Info Overlay */}
        <div className={`absolute bottom-3 sm:bottom-4 ${isRTL ? 'right-3 sm:right-4' : 'left-3 sm:left-4'} z-[1000] max-w-[calc(100vw-2rem)]`}>
          <div className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-1 sm:gap-3">
              <span className="text-xs sm:text-sm font-medium text-gray-700 dark:text-gray-300 truncate">
                {MAP_TYPES[mapType].name} • {filteredFamilies.length} / {FAMILIES.length}
              </span>
              {isZoomedToMarker && selectedMarker && (
                <>
                  <span className="hidden sm:inline text-xs text-gray-500">|</span>
                  <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded animate-pulse truncate">
                    Focus: {selectedMarker.name}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Single Modal - Appears when marker is clicked */}
        {selectedMarker && (
          <>
            {/* Backdrop */}
            <div 
              className="fixed inset-0 bg-black/50 z-40"
              onClick={closeModal}
            />
            
            {/* Modal */}
            <div
              className="fixed z-50 w-full sm:w-auto sm:max-w-[90vw]"
              style={{
                top: '50%',
                left: '50%',
                right: 'auto',
                transform: 'translate(-50%, -50%)',
                animation: 'modalAppear 0.3s ease-out',
              }}
            >
              <div
                className="bg-white dark:bg-card rounded-2xl p-4 sm:p-6 border border-gray-200 dark:border-border shadow-2xl w-11/12 mx-auto sm:w-96 max-h-[85vh] sm:max-h-[80vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-4 gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <h3 className="font-bold text-lg sm:text-xl truncate">{selectedMarker.name}</h3>
                      <PriorityBadge priority={selectedMarker.priority} />
                    </div>
                    <div className="flex flex-wrap items-center gap-1 sm:gap-2 text-gray-600 text-sm">
                      <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
                      <span className="truncate">{selectedMarker.location}</span>
                      <span className="text-xs text-gray-400 hidden sm:inline">
                        ({selectedMarker.latitude.toFixed(4)}°, {selectedMarker.longitude.toFixed(4)}°)
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={closeModal}
                    className="p-1.5 sm:p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors flex-shrink-0"
                    aria-label="Fermer"
                  >
                    <X className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div className="grid grid-cols-2 gap-2 sm:gap-4">
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 sm:p-3">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Membres</p>
                      <p className="text-base sm:text-lg font-bold flex items-center gap-2 mt-1">
                        <Users className="w-4 h-4 sm:w-5 sm:h-5" />
                        {selectedMarker.membersCount}
                      </p>
                    </div>
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-2 sm:p-3">
                      <p className="text-xs text-gray-500 dark:text-gray-400">Dernière visite</p>
                      <p className="text-base sm:text-lg font-bold flex items-center gap-2 mt-1 truncate">
                        <Calendar className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />
                        <span className="truncate">{formatDate(selectedMarker.lastVisit)}</span>
                      </p>
                    </div>
                  </div>

                  {selectedMarker.needs && selectedMarker.needs.length > 0 && (
                    <div className="bg-amber-50 border border-amber-100 rounded-lg p-3">
                      <div className="flex items-center gap-2 text-amber-800 mb-2">
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Besoins identifiés</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {selectedMarker.needs.map((need, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-amber-100 text-amber-800 rounded-full text-xs font-medium"
                          >
                            {need}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-3 border-t border-gray-200">
                    <div className="text-sm text-gray-500 mb-3">
                      La carte est zoomée sur cette famille. Cliquez sur "Voir profil" pour plus de détails.
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <Button
                        onClick={() => {
                          setCurrentPage(`family-${selectedMarker.id}`);
                          closeModal();
                        }}
                        variant="outline"
                        className="w-full"
                      >
                        Voir profil complet
                      </Button>
                      <Button
                        onClick={() => {
                          setCurrentPage(`visit-log-${selectedMarker.id}`);
                          closeModal();
                        }}
                        className="w-full bg-primary hover:bg-primary/90"
                      >
                        Enregistrer visite
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        <style jsx global>{`
          @keyframes modalAppear {
            from {
              transform: translate(-50%, -50%) scale(0.9);
              opacity: 0;
            }
            to {
              transform: translate(-50%, -50%) scale(1);
              opacity: 1;
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              box-shadow: 0 4px 12px rgba(0,0,0,0.3);
            }
            50% {
              transform: scale(1.1);
              box-shadow: 0 6px 20px rgba(0,0,0,0.4);
            }
          }
        `}</style>
      </div>
    </>
  );
}
