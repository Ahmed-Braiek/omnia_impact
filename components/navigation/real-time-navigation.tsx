'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { DirectionsService, DirectionsRenderer, Marker, Polyline } from '@react-google-maps/api';
import { Family, TravelMode, TRAVEL_MODES } from '@/lib/google-maps-config';
import { NavigationPanel } from './navigation-panel';
import { VoiceGuidance } from './voice-guidance';
import { NavigationControls } from './navigation-controls';
import { MinimizedNavigation } from './minimized-navigation';

interface RealTimeNavigationProps {
  families: Family[];
  travelMode: TravelMode;
  onNavigationComplete?: () => void;
  userLocation?: { lat: number; lng: number };
}

interface NavigationState {
  currentPosition: google.maps.LatLngLiteral;
  currentHeading: number;
  currentSpeed: number;
  currentStep: number;
  route: google.maps.DirectionsRoute | null;
  isNavigating: boolean;
  isGPSAvailable: boolean;
  isPanelMinimized: boolean;
}

export function RealTimeNavigation({
  families,
  travelMode,
  onNavigationComplete,
  userLocation,
}: RealTimeNavigationProps) {
  const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);
  const [navigation, setNavigation] = useState<NavigationState>({
    currentPosition: userLocation || { lat: 36.8065, lng: 10.1815 },
    currentHeading: 0,
    currentSpeed: 0,
    currentStep: 0,
    route: null,
    isNavigating: false,
    isGPSAvailable: false,
    isPanelMinimized: false,
  });
  
  const [routePath, setRoutePath] = useState<google.maps.LatLngLiteral[]>([]);
  const [instructions, setInstructions] = useState<google.maps.DirectionsStep[]>([]);
  const [eta, setEta] = useState<string>('-- min');
  const [arrivalTime, setArrivalTime] = useState<Date | null>(null);
  const [nextInstruction, setNextInstruction] = useState<string>('Prêt à démarrer');
  const [remainingDistance, setRemainingDistance] = useState<string>('-- km');
  const [distanceToNextTurn, setDistanceToNextTurn] = useState<string>('');
  
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);
  const animationRef = useRef<number | null>(null);
  const watchIdRef = useRef<number | null>(null);
  const routePathRef = useRef<google.maps.LatLngLiteral[]>([]);
  const currentPositionIndexRef = useRef<number>(0);
  const previousPositionRef = useRef<google.maps.LatLngLiteral | null>(null);
  const lastUpdateRef = useRef<number>(Date.now());
  const mapRef = useRef<google.maps.Map | null>(null);

  // When navigation starts, minimize the panel and focus on road
  useEffect(() => {
    if (navigation.isNavigating) {
      // Minimize panel after 3 seconds (like Google Maps)
      const timer = setTimeout(() => {
        setNavigation(prev => ({ ...prev, isPanelMinimized: true }));
        
        // Center map on current position
        if (mapRef.current) {
          mapRef.current.panTo(navigation.currentPosition);
          mapRef.current.setZoom(16); // Zoom in for driving view
        }
      }, 3000);

      return () => clearTimeout(timer);
    } else {
      // Reset to full view when navigation stops
      setNavigation(prev => ({ ...prev, isPanelMinimized: false }));
    }
  }, [navigation.isNavigating]);

  // Initialize real GPS tracking
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const initGPS = () => {
      if (navigator.geolocation) {
        // First, get current position
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const newPos = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            
            setNavigation(prev => ({
              ...prev,
              currentPosition: newPos,
              currentHeading: position.coords.heading || 0,
              currentSpeed: position.coords.speed || 0,
              isGPSAvailable: true,
            }));
            previousPositionRef.current = newPos;
          },
          (error) => {
            console.warn('GPS not available, using simulation');
            setNavigation(prev => ({ ...prev, isGPSAvailable: false }));
          }
        );

        // Then watch for updates
        watchIdRef.current = navigator.geolocation.watchPosition(
          (position) => {
            const newPos = {
              lat: position.coords.latitude,
              lng: position.coords.longitude,
            };
            
            const now = Date.now();
            const timeDiff = (now - lastUpdateRef.current) / 1000;
            
            // Calculate speed and heading
            if (previousPositionRef.current && timeDiff > 0) {
              const distance = calculateDistance(
                previousPositionRef.current.lat,
                previousPositionRef.current.lng,
                newPos.lat,
                newPos.lng
              );
              
              const speed = distance / timeDiff;
              const heading = calculateHeading(
                previousPositionRef.current,
                newPos
              );
              
              setNavigation(prev => ({
                ...prev,
                currentPosition: newPos,
                currentHeading: heading,
                currentSpeed: speed,
                isGPSAvailable: true,
              }));
            } else {
              setNavigation(prev => ({
                ...prev,
                currentPosition: newPos,
                currentHeading: position.coords.heading || prev.currentHeading,
                currentSpeed: position.coords.speed || prev.currentSpeed,
                isGPSAvailable: true,
              }));
            }
            
            previousPositionRef.current = newPos;
            lastUpdateRef.current = now;
            
            // Update map to follow position when driving
            if (navigation.isNavigating && navigation.isPanelMinimized && mapRef.current) {
              mapRef.current.panTo(newPos);
            }
            
            // Update instructions
            if (navigation.isNavigating && instructions.length > 0) {
              updateCurrentInstruction(newPos);
            }
          },
          (error) => {
            setNavigation(prev => ({ ...prev, isGPSAvailable: false }));
          },
          {
            enableHighAccuracy: true,
            maximumAge: 0,
            timeout: 5000,
          }
        );
      }
    };

    initGPS();

    return () => {
      if (watchIdRef.current) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [navigation.isNavigating, navigation.isPanelMinimized]);

  // Calculate route
  useEffect(() => {
    if (families.length === 0) return;

    const calculateRoute = () => {
      if (typeof window === 'undefined' || !window.google) return;

      const origin = navigation.currentPosition;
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
        case 'TRANSIT': googleTravelMode = window.google.maps.TravelMode.TRANSIT; break;
        default: googleTravelMode = window.google.maps.TravelMode.DRIVING;
      }

      const request: google.maps.DirectionsRequest = {
        origin,
        destination,
        waypoints,
        travelMode: googleTravelMode,
        optimizeWaypoints: true,
        provideRouteAlternatives: false,
      };

      if (travelMode === 'DRIVING') {
        request.drivingOptions = {
          departureTime: new Date(),
          trafficModel: window.google.maps.TrafficModel.BEST_GUESS,
        };
      }

      if (!directionsServiceRef.current) {
        directionsServiceRef.current = new window.google.maps.DirectionsService();
      }

      directionsServiceRef.current.route(request, (result, status) => {
        if (status === 'OK' && result) {
          setDirections(result);
          
          const route = result.routes[0];
          const legs = route.legs;
          
          // Extract complete route path
          const path: google.maps.LatLngLiteral[] = [];
          const allInstructions: google.maps.DirectionsStep[] = [];
          
          legs?.forEach(leg => {
            leg.steps.forEach(step => {
              allInstructions.push(step);
              step.path.forEach(point => {
                path.push({
                  lat: point.lat(),
                  lng: point.lng(),
                });
              });
            });
          });
          
          routePathRef.current = path;
          setRoutePath(path);
          setInstructions(allInstructions);
          setNavigation(prev => ({ ...prev, route }));
          
          // Calculate ETA
          const totalDuration = legs?.reduce((sum, leg) => sum + (leg.duration?.value || 0), 0) || 0;
          const totalDistance = legs?.reduce((sum, leg) => sum + (leg.distance?.value || 0), 0) || 0;
          
          const etaTime = new Date(Date.now() + totalDuration * 1000);
          setArrivalTime(etaTime);
          setEta(formatDuration(totalDuration));
          setRemainingDistance(formatDistance(totalDistance));
          
          // Start simulation if no GPS
          if (!navigation.isGPSAvailable && !navigation.isNavigating) {
            simulateNavigation();
          }
        }
      });
    };

    const timer = setTimeout(calculateRoute, 100);
    return () => clearTimeout(timer);
  }, [families, travelMode, navigation.currentPosition]);

  // Simulate navigation
  const simulateNavigation = useCallback(() => {
    if (routePathRef.current.length === 0 || navigation.isNavigating) return;

    let currentIndex = 0;
    const updateInterval = 100;

    const animate = () => {
      if (currentIndex < routePathRef.current.length - 1) {
        const currentPoint = routePathRef.current[currentIndex];
        const nextPoint = routePathRef.current[currentIndex + 1];
        
        const heading = calculateHeading(currentPoint, nextPoint);
        const progress = 0.1;
        const newLng = currentPoint.lng + (nextPoint.lng - currentPoint.lng) * progress;
        const newLat = currentPoint.lat + (nextPoint.lat - currentPoint.lat) * progress;
        
        const newPosition = { lat: newLat, lng: newLng };
        const speed = travelMode === 'DRIVING' ? 15 : 
                     travelMode === 'BICYCLING' ? 8 : 1.5;
        
        setNavigation(prev => ({
          ...prev,
          currentPosition: newPosition,
          currentHeading: heading,
          currentSpeed: speed,
          isNavigating: true,
        }));
        
        // Update map to follow position
        if (navigation.isPanelMinimized && mapRef.current) {
          mapRef.current.panTo(newPosition);
        }
        
        updateCurrentStep(newPosition);
        currentPositionIndexRef.current = currentIndex + 1;
        
        const remainingPath = routePathRef.current.slice(currentIndex);
        const remainingDist = calculatePathDistance(remainingPath);
        setRemainingDistance(formatDistance(remainingDist));
        
        animationRef.current = requestAnimationFrame(() => {
          setTimeout(animate, updateInterval);
        });
      } else {
        setNavigation(prev => ({ ...prev, isNavigating: false }));
        onNavigationComplete?.();
      }
    };

    animate();
  }, [navigation.isNavigating, navigation.isPanelMinimized, travelMode, onNavigationComplete]);

  // Update current instruction
  const updateCurrentInstruction = (position: google.maps.LatLngLiteral) => {
    if (instructions.length === 0) return;

    for (let i = 0; i < instructions.length; i++) {
      const instruction = instructions[i];
      const start = instruction.start_location;
      const distance = calculateDistance(
        position.lat,
        position.lng,
        start.lat(),
        start.lng()
      );
      
      if (distance < 50) { // Within 50 meters of instruction start
        if (i > currentPositionIndexRef.current) {
          currentPositionIndexRef.current = i;
          setNextInstruction(instruction.instructions);
          
          // Calculate distance to next turn
          if (i < instructions.length - 1) {
            const nextInstruction = instructions[i + 1];
            const nextDistance = calculateDistance(
              position.lat,
              position.lng,
              nextInstruction.start_location.lat(),
              nextInstruction.start_location.lng()
            );
            setDistanceToNextTurn(formatDistance(nextDistance));
          }
        }
        break;
      }
    }
  };

  // Update current family step
  const updateCurrentStep = (position: google.maps.LatLngLiteral) => {
    let closestFamilyIndex = 0;
    let minDistance = Infinity;

    families.forEach((family, index) => {
      const distance = calculateDistance(
        position.lat,
        position.lng,
        family.position.lat,
        family.position.lng
      );
      
      if (distance < minDistance) {
        minDistance = distance;
        closestFamilyIndex = index;
      }
    });

    if (closestFamilyIndex !== navigation.currentStep) {
      setNavigation(prev => ({
        ...prev,
        currentStep: closestFamilyIndex,
      }));
    }
  };

  // Helper functions
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number) => {
    const R = 6371e3;
    const φ1 = lat1 * Math.PI / 180;
    const φ2 = lat2 * Math.PI / 180;
    const Δφ = (lat2 - lat1) * Math.PI / 180;
    const Δλ = (lng2 - lng1) * Math.PI / 180;

    const a = Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
              Math.cos(φ1) * Math.cos(φ2) *
              Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
  };

  const calculateHeading = (from: google.maps.LatLngLiteral, to: google.maps.LatLngLiteral) => {
    const y = Math.sin(to.lng - from.lng) * Math.cos(to.lat);
    const x = Math.cos(from.lat) * Math.sin(to.lat) -
              Math.sin(from.lat) * Math.cos(to.lat) * Math.cos(to.lng - from.lng);
    return Math.atan2(y, x) * (180 / Math.PI);
  };

  const calculatePathDistance = (path: google.maps.LatLngLiteral[]) => {
    let total = 0;
    for (let i = 0; i < path.length - 1; i++) {
      total += calculateDistance(
        path[i].lat,
        path[i].lng,
        path[i + 1].lat,
        path[i + 1].lng
      );
    }
    return total;
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    
    if (hours > 0) {
      return `${hours}h ${minutes}min`;
    }
    return `${minutes} min`;
  };

  const formatDistance = (meters: number) => {
    if (meters < 1000) {
      return `${Math.round(meters)} m`;
    }
    return `${(meters / 1000).toFixed(1)} km`;
  };

  const startNavigation = () => {
    setNavigation(prev => ({ ...prev, isNavigating: true }));
    if (!navigation.isGPSAvailable) {
      simulateNavigation();
    }
  };

  const pauseNavigation = () => {
    setNavigation(prev => ({ ...prev, isNavigating: false }));
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
      animationRef.current = null;
    }
  };

  const skipToNext = () => {
    if (navigation.currentStep < families.length - 1) {
      setNavigation(prev => ({
        ...prev,
        currentStep: prev.currentStep + 1,
      }));
    }
  };

  const togglePanel = () => {
    setNavigation(prev => ({ ...prev, isPanelMinimized: !prev.isPanelMinimized }));
  };

  const getArrowIcon = (heading: number) => {
    if (typeof window === 'undefined' || !window.google?.maps) {
      return undefined;
    }

    return {
      path: window.google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
      scale: 8,
      rotation: heading,
      fillColor: '#3B82F6',
      fillOpacity: 1,
      strokeColor: '#FFFFFF',
      strokeWeight: 3,
      anchor: new window.google.maps.Point(0, 2.5),
    };
  };

  const currentFamily = families[navigation.currentStep] || families[0];
  const speedKmh = Math.round(navigation.currentSpeed * 3.6);

  return (
    <div className="relative w-full h-full">
      {/* Google Map Container - Full screen for driving */}
      <div className="absolute inset-0">
        {directions && (
          <DirectionsRenderer
            directions={directions}
            options={{
              suppressMarkers: true,
              polylineOptions: {
                strokeColor: '#3B82F6',
                strokeWeight: 6,
                strokeOpacity: 0.8,
                zIndex: 1,
              },
            }}
          />
        )}

        {/* Traversed Path */}
        {navigation.isNavigating && routePath.length > 0 && (
          <Polyline
            path={routePath.slice(0, currentPositionIndexRef.current)}
            options={{
              strokeColor: '#10B981',
              strokeWeight: 6,
              strokeOpacity: 0.8,
              zIndex: 2,
            }}
          />
        )}

        {/* Moving Arrow Marker */}
        <Marker
          position={navigation.currentPosition}
          icon={getArrowIcon(navigation.currentHeading)}
          zIndex={1000}
        />

        {/* Family Markers - Only show current and next when minimized */}
        {families.map((family, index) => {
          const isCurrent = index === navigation.currentStep;
          const isVisited = index < navigation.currentStep;
          const isNext = index === navigation.currentStep + 1;
          
          // When panel minimized, only show current and next
          if (navigation.isPanelMinimized && !isCurrent && !isNext) {
            return null;
          }
          
          return (
            <Marker
              key={family.id}
              position={family.position}
              icon={{
                path: window.google?.maps?.SymbolPath?.CIRCLE || 0,
                scale: isCurrent ? 12 : isNext ? 10 : 8,
                fillColor: isVisited ? '#6B7280' : 
                  family.priority === 'critical' ? '#EF4444' :
                  family.priority === 'high' ? '#F97316' : '#22C55E',
                fillOpacity: 1,
                strokeColor: '#FFFFFF',
                strokeWeight: isCurrent ? 4 : 3,
              }}
              label={{
                text: (index + 1).toString(),
                color: '#FFFFFF',
                fontSize: '12px',
                fontWeight: 'bold',
              }}
              zIndex={isCurrent ? 1002 : isNext ? 1001 : 999}
            />
          );
        })}
      </div>

      {/* Full Navigation Panel (when not minimized) */}
      {!navigation.isPanelMinimized && (
        <div className="absolute top-0 left-0 right-0 z-10">
          <NavigationPanel
            currentFamily={currentFamily}
            nextInstruction={nextInstruction}
            eta={eta}
            arrivalTime={arrivalTime}
            travelMode={travelMode}
            currentStep={navigation.currentStep}
            totalSteps={families.length}
            isNavigating={navigation.isNavigating}
            remainingDistance={remainingDistance}
            speed={speedKmh}
            isGPS={navigation.isGPSAvailable}
            onMinimize={togglePanel}
          />
        </div>
      )}

      {/* Minimized Navigation Bar (when minimized) */}
      {navigation.isPanelMinimized && (
        <MinimizedNavigation
          currentFamily={currentFamily}
          nextInstruction={nextInstruction}
          eta={eta}
          distanceToNextTurn={distanceToNextTurn}
          speed={speedKmh}
          onMaximize={togglePanel}
        />
      )}

      {/* Navigation Controls */}
      <div className="absolute bottom-20 right-4 z-10">
        <NavigationControls
          isNavigating={navigation.isNavigating}
          onStart={startNavigation}
          onPause={pauseNavigation}
          onSkip={skipToNext}
          onComplete={onNavigationComplete}
          canSkip={navigation.currentStep < families.length - 1}
        />
      </div>

      {/* Voice Guidance */}
      <VoiceGuidance
        isActive={navigation.isNavigating}
        instructions={instructions.map(inst => inst.instructions)}
        currentSegment={currentPositionIndexRef.current}
      />

      {/* GPS Status */}
      <div className="absolute top-4 left-4 z-10">
        <div className={`px-3 py-1.5 rounded-full backdrop-blur-sm flex items-center gap-2 ${
          navigation.isGPSAvailable 
            ? 'bg-green-100 text-green-800' 
            : 'bg-yellow-100 text-yellow-800'
        }`}>
          <div className={`w-2 h-2 rounded-full ${
            navigation.isGPSAvailable ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'
          }`} />
          <span className="text-sm font-medium">
            {navigation.isGPSAvailable ? 'GPS Actif' : 'GPS Simulé'}
          </span>
        </div>
      </div>
    </div>
  );
}