// components/driving-screen.tsx
'use client';

import { useState } from 'react';
import { UltimateDrivingNavigation } from './navigation/ultimate-driving-navigation';
import { RoutePlanningInterface } from './navigation/route-planning-interface';
import { Family, TravelMode, REAL_FAMILIES } from '@/lib/google-maps-config';
import { ArrowLeft, Map, Navigation } from 'lucide-react';

type ScreenMode = 'planning' | 'navigation';

export function DrivingScreen() {
  const [mode, setMode] = useState<ScreenMode>('planning');
  const [selectedFamilies, setSelectedFamilies] = useState<Family[]>([]);
  const [travelMode, setTravelMode] = useState<TravelMode>('DRIVING');
  
  const handleRouteStart = (families: Family[], mode: TravelMode) => {
    setSelectedFamilies(families);
    setTravelMode(mode);
    setMode('navigation');
  };
  
  const handleNavigationComplete = () => {
    setMode('planning');
    alert('🎉 Tournée terminée avec succès !');
  };
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white">
      {/* Header */}
      <div className="px-4 pt-6 pb-4">
        <div className="flex items-center gap-4 mb-6">
          {mode === 'navigation' ? (
            <button
              onClick={() => setMode('planning')}
              className="p-3 bg-white/10 hover:bg-white/20 rounded-2xl transition-colors"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          ) : null}
          
          <div>
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              {mode === 'navigation' ? '🚗 Navigation en cours' : '📍 Planifier une tournée'}
            </h1>
            <p className="text-gray-400 mt-1">
              {mode === 'navigation' 
                ? 'Suivez les instructions pour visiter les familles'
                : 'Sélectionnez les familles à visiter et optimisez votre route'}
            </p>
          </div>
          
          {mode === 'navigation' && (
            <div className="ml-auto flex items-center gap-2 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 px-4 py-2 rounded-full border border-cyan-500/30">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Navigation active</span>
            </div>
          )}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="px-4 pb-8">
        {mode === 'planning' ? (
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl border border-white/10 p-6 shadow-2xl">
              <RoutePlanningInterface
                families={REAL_FAMILIES}
                onRouteStart={handleRouteStart}
              />
            </div>
            
            {/* Quick Stats */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-900/30 to-cyan-900/30 backdrop-blur-md rounded-2xl p-4 border border-cyan-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center">
                    <Map className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{REAL_FAMILIES.length}</div>
                    <div className="text-cyan-300 text-sm">Familles disponibles</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-amber-900/30 to-orange-900/30 backdrop-blur-md rounded-2xl p-4 border border-amber-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-400 rounded-xl flex items-center justify-center">
                    <span className="text-2xl">⚠️</span>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">
                      {REAL_FAMILIES.filter(f => f.priority === 'critical').length}
                    </div>
                    <div className="text-amber-300 text-sm">Situations critiques</div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-900/30 to-emerald-900/30 backdrop-blur-md rounded-2xl p-4 border border-green-500/20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-400 rounded-xl flex items-center justify-center">
                    <Navigation className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">4-6</div>
                    <div className="text-emerald-300 text-sm">Familles par tournée</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="fixed inset-0 z-50">
            <UltimateDrivingNavigation
              families={selectedFamilies}
              travelMode={travelMode}
              onNavigationComplete={handleNavigationComplete}
            />
          </div>
        )}
      </div>
      
      {/* Footer */}
      {mode === 'planning' && (
        <div className="px-4 pb-8">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-gray-500 text-sm">
              💡 Conseil : Sélectionnez 4-6 familles par tournée pour une visite optimale
            </p>
          </div>
        </div>
      )}
      
      {/* Add global animations */}
      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        ::-webkit-scrollbar {
          width: 8px;
        }
        
        ::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #06b6d4, #3b82f6);
          border-radius: 10px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #0891b2, #2563eb);
        }
      `}</style>
    </div>
  );
}