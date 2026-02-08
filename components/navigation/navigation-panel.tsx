// components/navigation/navigation-panel.tsx - CORRECTED
'use client';

import { Family, TravelMode } from '@/lib/google-maps-config';
import { 
  Navigation, Clock, MapPin, AlertCircle, 
  Users, Car, Bike, Footprints, ArrowRight,
  CornerUpRight, CornerUpLeft, ArrowUp, ArrowDown,
  RotateCw, RotateCcw, ArrowRightCircle,
  TrendingUp, TrendingDown, Target, Compass
} from 'lucide-react';
import { PriorityBadge } from '@/components/priority-badge';

interface NavigationPanelProps {
  currentFamily: Family;
  nextInstruction: string;
  eta: string;
  arrivalTime: Date | null;
  travelMode: TravelMode;
  currentStep: number;
  totalSteps: number;
  isNavigating: boolean;
  remainingDistance?: string;
  speed?: number;
  isGPS?: boolean;
  onMinimize?: () => void;
}

export function NavigationPanel({
  currentFamily,
  nextInstruction,
  eta,
  arrivalTime,
  travelMode,
  currentStep,
  totalSteps,
  isNavigating,
  remainingDistance = '-- km',
  speed = 0,
  isGPS = false,
  onMinimize,
}: NavigationPanelProps) {
  const getTravelModeIcon = () => {
    switch (travelMode) {
      case 'DRIVING': return <Car className="w-5 h-5" />;
      case 'BICYCLING': return <Bike className="w-5 h-5" />;
      case 'WALKING': return <Footprints className="w-5 h-5" />;
      default: return <Car className="w-5 h-5" />;
    }
  };

  const getTurnIcon = (instruction: string) => {
    const lower = instruction.toLowerCase();
    if (lower.includes('tourner à droite') || lower.includes('à droite') || lower.includes('right')) {
      return <CornerUpRight className="w-6 h-6 text-blue-600" />;
    } else if (lower.includes('tourner à gauche') || lower.includes('à gauche') || lower.includes('left')) {
      return <CornerUpLeft className="w-6 h-6 text-blue-600" />;
    } else if (lower.includes('continuez tout droit') || lower.includes('tout droit') || lower.includes('straight')) {
      return <ArrowUp className="w-6 h-6 text-blue-600" />;
    } else if (lower.includes('faites demi-tour') || lower.includes('demi-tour') || lower.includes('u-turn')) {
      return <RotateCcw className="w-6 h-6 text-blue-600" />;
    } else if (lower.includes('prenez la sortie') || lower.includes('sortie')) {
      return <ArrowRight className="w-6 h-6 text-blue-600" />;
    } else {
      return <ArrowRightCircle className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <div className="bg-white/95 backdrop-blur-sm m-4 rounded-2xl shadow-xl border border-gray-200">
      {/* Status Bar with Compass */}
      <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-t-2xl">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Compass className="w-6 h-6" />
            {isNavigating && (
              <div className="absolute -top-1 -right-1">
                <div className="animate-ping absolute inline-flex h-3 w-3 rounded-full bg-green-400 opacity-75"></div>
                <div className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></div>
              </div>
            )}
          </div>
          <div>
            <span className="font-medium block">
              {isNavigating ? '🚗 Navigation active' : '📍 Prêt à naviguer'}
            </span>
            <span className="text-sm opacity-90">
              Étape {currentStep + 1}/{totalSteps}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white/20 px-3 py-1 rounded-full">
            {getTravelModeIcon()}
            <span className="text-sm font-medium">
              {travelMode === 'DRIVING' ? 'Voiture' : 
               travelMode === 'BICYCLING' ? 'Vélo' : 'À pied'}
            </span>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold">{eta}</div>
            <div className="text-xs opacity-90">Temps restant</div>
          </div>
        </div>
      </div>

      <div className="p-4">
        {/* Current Destination with Progress */}
        <div className="mb-4">
          <div className="flex items-center gap-2 mb-3">
            <Target className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-lg">Prochaine destination</h3>
            <div className="ml-auto bg-blue-100 text-blue-800 text-sm px-2 py-1 rounded-full">
              {Math.round(((currentStep + 1) / totalSteps) * 100)}%
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-3 border border-blue-100">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-bold text-xl">{currentFamily.name}</h4>
                  <PriorityBadge priority={currentFamily.priority} />
                </div>
                <div className="flex items-center gap-2 text-gray-600 mb-2">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">{currentFamily.address}</span>
                </div>
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {currentFamily.members} membres
                  </span>
                  {currentFamily.needs && currentFamily.needs.length > 0 && (
                    <span className="flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" />
                      {currentFamily.needs.slice(0, 2).join(', ')}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar with Steps */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-1">
            <span className="text-blue-600 font-medium">Départ</span>
            <span className="text-green-600 font-medium">Arrivée</span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden mb-2">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 via-cyan-500 to-green-500 transition-all duration-500"
              style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500">
            <span>Étape {currentStep + 1}</span>
            <span>{totalSteps - (currentStep + 1)} restantes</span>
          </div>
        </div>

        {/* Next Instruction with Large Turn Icon */}
        {isNavigating && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-3 border border-blue-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="bg-white p-2 rounded-lg shadow-sm">
                {getTurnIcon(nextInstruction)}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-blue-600" />
                  <span className="font-medium text-blue-800">Prochaine instruction</span>
                </div>
                <p className="text-gray-800 font-medium mt-1">{nextInstruction}</p>
              </div>
            </div>
            
            {/* Speed and Distance */}
            <div className="mt-2 flex items-center justify-between text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4" />
                {remainingDistance} restant
              </div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${isGPS ? 'bg-green-500' : 'bg-yellow-500'}`} />
                <span>{speed} km/h</span>
              </div>
            </div>
          </div>
        )}

        {/* Arrival Time & ETA */}
        {arrivalTime && (
          <div className="mt-3 pt-3 border-t border-gray-200">
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center bg-gray-50 rounded-lg p-2">
                <div className="text-xs text-gray-600 mb-1">Arrivée estimée</div>
                <div className="font-bold text-lg">
                  {arrivalTime.toLocaleTimeString('fr-FR', { 
                    hour: '2-digit', 
                    minute: '2-digit' 
                  })}
                </div>
              </div>
              <div className="text-center bg-green-50 rounded-lg p-2">
                <div className="text-xs text-gray-600 mb-1">Distance restante</div>
                <div className="font-bold text-lg text-green-700">
                  {remainingDistance}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Minimize Button */}
        {onMinimize && isNavigating && (
          <div className="mt-4 pt-3 border-t border-gray-200">
            <button
              onClick={onMinimize}
              className="w-full py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
              Réduire pour conduire
            </button>
          </div>
        )}
      </div>
    </div>
  );
}