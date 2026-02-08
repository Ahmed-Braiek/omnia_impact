// components/navigation/google-maps-driving.tsx
'use client';

import { useEffect, useRef, useState } from 'react';
import { Family, TravelMode } from '@/lib/google-maps-config';

interface GoogleMapsDrivingProps {
  families: Family[];
  travelMode: TravelMode;
  userLocation?: { lat: number; lng: number };
  onNavigationComplete?: () => void;
}

export function GoogleMapsDriving({
  families,
  travelMode,
  userLocation,
  onNavigationComplete,
}: GoogleMapsDrivingProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);
  const directionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  const markerRef = useRef<google.maps.Marker | null>(null);
  
  const [isNavigating, setIsNavigating] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [eta, setEta] = useState('-- min');
  const [distanceToNextTurn, setDistanceToNextTurn] = useState('--');
  const [nextInstruction, setNextInstruction] = useState('Prêt à démarrer');
  const [speed, setSpeed] = useState(0);

  // Initialize Google Maps with Driving View
  useEffect(() => {
    if (!mapRef.current || typeof window === 'undefined' || !window.google) return;

    const initMap = () => {
      const center = userLocation || { lat: 36.8065, lng: 10.1815 };
      
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current!, {
        center,
        zoom: 16, // Close zoom for driving view
        disableDefaultUI: true, // Hide all controls for driving view
        zoomControl: true,
        zoomControlOptions: {
          position: window.google.maps.ControlPosition.RIGHT_BOTTOM,
        },
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        rotateControl: false,
        scaleControl: false,
        styles: [
          {
            featureType: 'poi',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }], // Hide POI labels for cleaner view
          },
          {
            featureType: 'transit',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }],
          },
          {
            featureType: 'road',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }], // Hide road labels for driving
          },
          {
            featureType: 'administrative',
            elementType: 'labels',
            stylers: [{ visibility: 'off' }],
          },
        ],
        tilt: 45, // 3D perspective like Google Maps
        heading: 0,
      });

      // Initialize services
      directionsServiceRef.current = new window.google.maps.DirectionsService();
      directionsRendererRef.current = new window.google.maps.DirectionsRenderer({
        map: mapInstanceRef.current,
        suppressMarkers: true,
        preserveViewport: false,
        polylineOptions: {
          strokeColor: '#3B82F6',
          strokeWeight: 6,
          strokeOpacity: 0.8,
        },
      });

      // Create moving car marker
      markerRef.current = new window.google.maps.Marker({
        map: mapInstanceRef.current,
        position: center,
        icon: {
          path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
          scale: 8,
          fillColor: '#3B82F6',
          fillOpacity: 1,
          strokeColor: '#FFFFFF',
          strokeWeight: 3,
          anchor: new window.google.maps.Point(0, 2.5),
        },
        zIndex: 1000,
      });

      // Calculate route
      calculateRoute();
    };

    initMap();

    return () => {
      if (directionsRendererRef.current) {
        directionsRendererRef.current.setMap(null);
      }
    };
  }, []);

  const calculateRoute = () => {
    if (!directionsServiceRef.current || families.length === 0) return;

    const origin = userLocation || { lat: 36.8065, lng: 10.1815 };
    const destination = families[families.length - 1].position;
    
    const waypoints = families.slice(0, -1).map(family => ({
      location: family.position,
      stopover: true,
    }));

    let googleTravelMode;
    switch (travelMode) {
      case 'DRIVING': googleTravelMode = window.google.maps.TravelMode.DRIVING; break;
      case 'WALKING': googleTravelMode = window.google.maps.TravelMode.WALKING; break;
      case 'BICYCLING': googleTravelMode = window.google.maps.TravelMode.BICYCLING; break;
      default: googleTravelMode = window.google.maps.TravelMode.DRIVING;
    }

    const request: google.maps.DirectionsRequest = {
      origin,
      destination,
      waypoints,
      travelMode: googleTravelMode,
      optimizeWaypoints: true,
      provideRouteAlternatives: false,
      drivingOptions: {
        departureTime: new Date(),
        trafficModel: window.google.maps.TrafficModel.BEST_GUESS,
      },
    };

    directionsServiceRef.current.route(request, (result, status) => {
      if (status === 'OK' && result) {
        directionsRendererRef.current!.setDirections(result);
        
        // Extract route info
        const route = result.routes[0];
        const legs = route.legs;
        const totalDuration = legs?.reduce((sum, leg) => sum + (leg.duration?.value || 0), 0) || 0;
        
        setEta(formatDuration(totalDuration));
        
        // Start navigation simulation
        if (!isNavigating) {
          startNavigationSimulation(result);
        }
      }
    });
  };

  const startNavigationSimulation = (directions: google.maps.DirectionsResult) => {
    setIsNavigating(true);
    
    const route = directions.routes[0];
    const steps = route.legs.flatMap(leg => leg.steps);
    let currentStepIndex = 0;
    let currentProgress = 0;
    const updateInterval = 100; // Update every 100ms

    const animate = () => {
      if (currentStepIndex < steps.length && isNavigating) {
        const step = steps[currentStepIndex];
        const stepDuration = step.duration?.value || 0;
        const stepDistance = step.distance?.value || 0;
        
        // Calculate progress through current step
        const progressIncrement = stepDistance / (stepDuration * 10); // 10 updates per second
        currentProgress += progressIncrement;
        
        if (currentProgress >= 1) {
          // Move to next step
          currentStepIndex++;
          currentProgress = 0;
          
          if (currentStepIndex < steps.length) {
            // Update instruction for next step
            const nextStep = steps[currentStepIndex];
            setNextInstruction(nextStep.instructions);
            setDistanceToNextTurn(formatDistance(nextStep.distance?.value || 0));
          }
        } else {
          // Interpolate position along current step
          const path = step.path;
          const segmentIndex = Math.floor(currentProgress * (path.length - 1));
          
          if (segmentIndex < path.length - 1) {
            const start = path[segmentIndex];
            const end = path[segmentIndex + 1];
            const segmentProgress = (currentProgress * (path.length - 1)) - segmentIndex;
            
            const newLat = start.lat() + (end.lat() - start.lat()) * segmentProgress;
            const newLng = start.lng() + (end.lng() - start.lng()) * segmentProgress;
            const newPosition = new window.google.maps.LatLng(newLat, newLng);
            
            // Update marker position
            markerRef.current!.setPosition(newPosition);
            
            // Calculate heading
            const heading = calculateHeading(start, end);
            markerRef.current!.setIcon({
              path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
              scale: 8,
              rotation: heading,
              fillColor: '#3B82F6',
              fillOpacity: 1,
              strokeColor: '#FFFFFF',
              strokeWeight: 3,
              anchor: new window.google.maps.Point(0, 2.5),
            });
            
            // Update map center and zoom to follow car
            mapInstanceRef.current!.panTo(newPosition);
            mapInstanceRef.current!.setHeading(heading);
            
            // Calculate speed (simulated)
            const speedKmh = travelMode === 'DRIVING' ? 45 + Math.random() * 10 :
                            travelMode === 'BICYCLING' ? 15 + Math.random() * 5 : 5 + Math.random() * 2;
            setSpeed(Math.round(speedKmh));
            
            // Update which family we're at
            updateCurrentFamily(newPosition);
          }
        }
        
        // Continue animation
        setTimeout(animate, updateInterval);
      } else {
        // Navigation complete
        setIsNavigating(false);
        onNavigationComplete?.();
      }
    };

    // Start animation
    setTimeout(animate, updateInterval);
  };

  const updateCurrentFamily = (position: google.maps.LatLng) => {
    let closestFamilyIndex = 0;
    let minDistance = Infinity;

    families.forEach((family, index) => {
      const familyPos = new window.google.maps.LatLng(family.position.lat, family.position.lng);
      const distance = window.google.maps.geometry.spherical.computeDistanceBetween(
        position,
        familyPos
      );
      
      if (distance < minDistance && distance < 100) { // Within 100 meters
        minDistance = distance;
        closestFamilyIndex = index;
      }
    });

    if (closestFamilyIndex !== currentStep) {
      setCurrentStep(closestFamilyIndex);
    }
  };

  const calculateHeading = (from: google.maps.LatLng, to: google.maps.LatLng) => {
    const y = Math.sin(to.lng() - from.lng()) * Math.cos(to.lat());
    const x = Math.cos(from.lat()) * Math.sin(to.lat()) -
              Math.sin(from.lat()) * Math.cos(to.lat()) * Math.cos(to.lng() - from.lng());
    return Math.atan2(y, x) * (180 / Math.PI);
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    return `${minutes} min`;
  };

  const formatDistance = (meters: number) => {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
  };

  const toggleNavigation = () => {
    if (isNavigating) {
      setIsNavigating(false);
    } else {
      calculateRoute();
    }
  };

  const currentFamily = families[currentStep] || families[0];

  return (
    <div className="relative w-full h-full">
      {/* Google Map Container */}
      <div ref={mapRef} className="absolute inset-0" />
      
      {/* Driving Navigation Overlay (Minimal UI) */}
      <div className="absolute top-0 left-0 right-0 z-10">
        {/* Top Status Bar */}
        <div className="bg-black/90 text-white px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium">Navigation active</span>
            <span className="text-sm text-gray-300">• Arrivée: {eta}</span>
          </div>
          <button
            onClick={toggleNavigation}
            className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
          >
            {isNavigating ? 'Arrêter' : 'Démarrer'}
          </button>
        </div>

        {/* Next Turn Info Bar */}
        <div className="bg-white/95 backdrop-blur-sm mx-4 mt-2 rounded-lg p-3 shadow-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-2 rounded">
                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
              <div>
                <div className="text-sm text-gray-600">Prochain virage</div>
                <div className="font-medium">{nextInstruction}</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-blue-600">{distanceToNextTurn}</div>
              <div className="text-xs text-gray-500">Distance</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Driving Info */}
      <div className="absolute bottom-4 left-4 right-4 z-10">
        <div className="bg-white/95 backdrop-blur-sm rounded-xl p-4 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-amber-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">{currentStep + 1}</span>
              </div>
              <div>
                <div className="font-bold">{currentFamily.name}</div>
                <div className="text-sm text-gray-600 truncate max-w-[200px]">{currentFamily.address}</div>
                <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                  <span>{currentFamily.members} membres</span>
                  <span>•</span>
                  <span className={`px-2 py-0.5 rounded ${
                    currentFamily.priority === 'critical' ? 'bg-red-100 text-red-700' :
                    currentFamily.priority === 'high' ? 'bg-amber-100 text-amber-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {currentFamily.priority === 'critical' ? 'Critique' :
                     currentFamily.priority === 'high' ? 'Élevée' : 'Normale'}
                  </span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold">{speed} km/h</div>
              <div className="text-sm text-gray-500">Vitesse</div>
            </div>
          </div>
        </div>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-4 right-4 z-10">
        <div className="flex flex-col gap-2">
          <button
            onClick={() => mapInstanceRef.current?.setZoom(mapInstanceRef.current!.getZoom()! + 1)}
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
          <button
            onClick={() => mapInstanceRef.current?.setZoom(mapInstanceRef.current!.getZoom()! - 1)}
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
            </svg>
          </button>
          <button
            onClick={() => {
              const center = userLocation || { lat: 36.8065, lng: 10.1815 };
              mapInstanceRef.current?.panTo(center);
              mapInstanceRef.current?.setZoom(16);
            }}
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gray-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}