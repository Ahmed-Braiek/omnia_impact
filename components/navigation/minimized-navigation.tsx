// components/navigation/minimized-navigation.tsx
'use client';

import { Family } from '@/lib/google-maps-config';
import { 
  Maximize2, MapPin, ChevronRight, Navigation,
  ArrowRight, ArrowUp, ArrowDown, CornerUpRight, CornerUpLeft
} from 'lucide-react';

interface MinimizedNavigationProps {
  currentFamily: Family;
  nextInstruction: string;
  eta: string;
  distanceToNextTurn: string;
  speed: number;
  onMaximize: () => void;
}

export function MinimizedNavigation({
  currentFamily,
  nextInstruction,
  eta,
  distanceToNextTurn,
  speed,
  onMaximize,
}: MinimizedNavigationProps) {
  const getTurnIcon = () => {
    const lower = nextInstruction.toLowerCase();
    if (lower.includes('droite') || lower.includes('right')) {
      return <CornerUpRight className="w-5 h-5" />;
    } else if (lower.includes('gauche') || lower.includes('left')) {
      return <CornerUpLeft className="w-5 h-5" />;
    } else if (lower.includes('tout droit') || lower.includes('straight')) {
      return <ArrowUp className="w-5 h-5" />;
    }
    return <ChevronRight className="w-5 h-5" />;
  };

  return (
    <>
      {/* Top Status Bar */}
      <div className="absolute top-0 left-0 right-0 z-20">
        <div className="bg-black/90 backdrop-blur-sm text-white px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Navigation className="w-4 h-4 text-green-400" />
              <span className="text-sm font-medium">Navigation active</span>
            </div>
            <div className="text-sm text-gray-300">
              Arrivée dans <span className="font-bold">{eta}</span>
            </div>
          </div>
          <button
            onClick={onMaximize}
            className="p-1 hover:bg-white/10 rounded"
            title="Agrandir"
          >
            <Maximize2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Bottom Navigation Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <div className="bg-white/95 backdrop-blur-sm border-t border-gray-200">
          {/* Next Turn Info */}
          <div className="px-4 py-3 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-lg">
                  {getTurnIcon()}
                </div>
                <div>
                  <div className="text-sm text-gray-600">Prochain virage</div>
                  <div className="font-medium truncate max-w-[200px]">{nextInstruction}</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-blue-600">{distanceToNextTurn}</div>
                <div className="text-xs text-gray-500">Distance</div>
              </div>
            </div>
          </div>

          {/* Current Destination & Speed */}
          <div className="px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-amber-500 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div className="min-w-0">
                  <div className="font-medium truncate">{currentFamily.name}</div>
                  <div className="text-sm text-gray-600 flex items-center gap-1 truncate">
                    <ChevronRight className="w-3 h-3 flex-shrink-0" />
                    <span className="truncate">{currentFamily.address}</span>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold">{speed} km/h</div>
                <div className="text-xs text-gray-500">Vitesse</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}