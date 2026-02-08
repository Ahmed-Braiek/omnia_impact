'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/context';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { 
  ArrowLeft, MapPin, Users, Navigation, 
  Clock, Map, CheckCircle, Target, Check, 
  Home, CheckCheck, RotateCw, Download, Plus,
  Zap, AlertCircle
} from 'lucide-react';

// Import components
import { RoutePlanner } from '@/components/navigation/route-planner';
import { VisitRegistrationDrawer } from '@/components/visit-registration-drawer';
import { Family } from '@/lib/google-maps-config';
import { openGoogleMapsNavigationFromCurrentLocation } from '@/lib/utils/google-maps-url';

// Tournee state management
interface TourneeState {
  id: string;
  families: Family[];
  currentIndex: number;
  completedVisits: string[]; // Family IDs that have been visited
  startTime: Date | null;
  endTime: Date | null;
}

export function RoutePlanningScreen() {
  const { language, setCurrentPage } = useApp();
  const [step, setStep] = useState<1 | 2 | 'list'>(1);
  const [selectedFamilies, setSelectedFamilies] = useState<Family[]>([]);
  const [availableFamilies, setAvailableFamilies] = useState<Family[]>([]);
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isStartingNavigation, setIsStartingNavigation] = useState(false);
  const [loadingFamilies, setLoadingFamilies] = useState(false);
  
  // Tournee state
  const [tournee, setTournee] = useState<TourneeState | null>(null);
  const [isTourneeActive, setIsTourneeActive] = useState(false);
  const [showVisitRegistration, setShowVisitRegistration] = useState(false);
  const [selectedFamilyForVisit, setSelectedFamilyForVisit] = useState<Family | null>(null);
  const [allTournees, setAllTournees] = useState<TourneeState[]>([]);
  const [selectedFamilyId, setSelectedFamilyId] = useState<string | null>(null);
  
  const isRTL = language === 'ar';

  // Fetch available families from API
  useEffect(() => {
    const fetchFamilies = async () => {
      setLoadingFamilies(true);
      try {
        const response = await fetch('/api/families');
        const data = await response.json();
        const families = (data.data || []).map((f: any) => ({
          id: f.id,
          name: f.name,
          address: f.address,
          priority: f.aiPriority?.priorityLevel?.toLowerCase() || 'normal',
          latitude: f.latitude,
          longitude: f.longitude,
          numberOfMembers: f.numberOfMembers,
          lastVisit: f.lastVisit,
        } as Family));
        setAvailableFamilies(families);
      } catch (error) {
        console.error('[v0] Error fetching families for routes:', error);
      } finally {
        setLoadingFamilies(false);
      }
    };
    fetchFamilies();
  }, []);

  // Get user location automatically
  useEffect(() => {
    const getLocation = async () => {
      if (!navigator.geolocation) {
        setUserLocation({ lat: 36.8065, lng: 10.1815 });
        return;
      }

      try {
        const position = await new Promise<GeolocationPosition>((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(resolve, reject, {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
          });
        });
        
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      } catch (error) {
        console.log('Using default location');
        setUserLocation({ lat: 36.8065, lng: 10.1815 });
      }
    };

    getLocation();

    // Load active tournee from localStorage
    const savedTournee = localStorage.getItem('active-tournee');
    if (savedTournee) {
      try {
        const parsed = JSON.parse(savedTournee);
        // Check if tournee is still valid (started today)
        const startDate = new Date(parsed.startTime);
        const today = new Date();
        if (startDate.toDateString() === today.toDateString()) {
          setTournee(parsed);
          setIsTourneeActive(true);
          setSelectedFamilies(parsed.families);
          setStep(2);
        } else {
          // Clear expired tournee
          localStorage.removeItem('active-tournee');
          // Set to list view if no active tournee
          setStep('list');
        }
      } catch (e) {
        console.error('Error loading tournee:', e);
        setStep('list');
      }
    } else {
      // No active tournee, show list/creation view
      setStep('list');
    }
  }, []);

  const handleRouteGenerated = (families: Family[]) => {
    setSelectedFamilies(families);
    setStep(2);
  };

  // Start a new tournee
  const startTournee = () => {
    if (selectedFamilies.length === 0) {
      alert('Veuillez sélectionner au moins une famille');
      return;
    }

    const newTournee: TourneeState = {
      id: `tournee-${Date.now()}`,
      families: selectedFamilies,
      currentIndex: 0,
      completedVisits: [],
      startTime: new Date(),
      endTime: null
    };

    setTournee(newTournee);
    setIsTourneeActive(true);
    
    // Save to localStorage
    localStorage.setItem('active-tournee', JSON.stringify(newTournee));
    
    // Navigate to first family's visit log
    navigateToNextFamily(0);
  };

  // Navigate to specific family in tournee
  const navigateToNextFamily = (index: number) => {
    if (!tournee || index >= tournee.families.length) {
      alert('Tournée terminée');
      return;
    }

    const family = tournee.families[index];
    
    // Update tournee current index
    setTournee(prev => prev ? {
      ...prev,
      currentIndex: index
    } : null);

    // Navigate to visit log for this family
    setCurrentPage(`visit-log-${family.id}`);
  };

  // Start Google Maps navigation to a family
  const startFamilyNavigation = async (family: Family, isFirst: boolean = false) => {
    setIsStartingNavigation(true);
    
    try {
      const success = await openGoogleMapsNavigationFromCurrentLocation({
        latitude: family.latitude,
        longitude: family.longitude,
        address: family.address,
        name: family.name
      });

      if (success) {
        console.log(`Navigation to ${family.name} started`);
        
        // If this is the first stop and not already in active tournee, start tournee
        if (isFirst && !isTourneeActive) {
          startTournee();
        } else if (isTourneeActive && tournee) {
          // If in active tournee, navigate to visit log after Google Maps
          setTimeout(() => {
            navigateToNextFamily(tournee.currentIndex);
          }, 1000);
        }
      }
    } catch (error) {
      console.error('Navigation error:', error);
    } finally {
      setIsStartingNavigation(false);
    }
  };

  // Mark visit as completed
  const markVisitCompleted = (familyId: string) => {
    if (!tournee) return;

    const updatedTournee = {
      ...tournee,
      completedVisits: [...tournee.completedVisits, familyId]
    };

    setTournee(updatedTournee);
    localStorage.setItem('active-tournee', JSON.stringify(updatedTournee));

    // Check if tournee is complete
    if (updatedTournee.completedVisits.length === tournee.families.length) {
      completeTournee();
    }
  };

  // Complete the tournee
  const completeTournee = () => {
    if (!tournee) return;

    const completedTournee = {
      ...tournee,
      endTime: new Date(),
      currentIndex: tournee.families.length // Set to end
    };

    setTournee(completedTournee);
    setIsTourneeActive(false);
    
    // Save completed tournee to history
    const completedTournees = JSON.parse(localStorage.getItem('completed-tournees') || '[]');
    completedTournees.push(completedTournee);
    localStorage.setItem('completed-tournees', JSON.stringify(completedTournees));
    
    // Remove active tournee
    localStorage.removeItem('active-tournee');
    
    alert('🎉 Tournée terminée ! Toutes les visites sont complétées.');
  };

  // Resume active tournee
  const resumeTournee = () => {
    if (!tournee) return;
    
    const nextFamilyIndex = tournee.currentIndex < tournee.families.length ? tournee.currentIndex : 0;
    navigateToNextFamily(nextFamilyIndex);
  };

  // Cancel active tournee
  const cancelTournee = () => {
    if (confirm('Voulez-vous vraiment annuler cette tournée ?')) {
      setTournee(null);
      setIsTourneeActive(false);
      localStorage.removeItem('active-tournee');
    }
  };

  // Get next family for a given family
  const getNextFamily = (currentFamilyId: string) => {
    if (!tournee) return null;
    
    const currentIndex = tournee.families.findIndex(f => f.id === currentFamilyId);
    return currentIndex < tournee.families.length - 1 ? tournee.families[currentIndex + 1] : null;
  };

  // Get tournee progress percentage
  const getTourneeProgress = () => {
    if (!tournee || tournee.families.length === 0) return 0;
    return Math.round((tournee.completedVisits.length / tournee.families.length) * 100);
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-gray-50 pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-700" />
            </button>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                Tournées et routes
              </h1>
              <p className="text-gray-600 mt-1 text-sm">
                Organisez et gérez vos visites sur le terrain
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {!isTourneeActive && (
              <Button
                onClick={() => setCurrentPage('create-tournee')}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <Plus className="w-4 h-4 mr-2" />
                Nouvelle tournée
              </Button>
            )}
            {step === 2 && selectedFamilies.length > 0 && (
              <div className="hidden md:flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg">
                <CheckCircle className="w-4 h-4" />
                <span className="text-sm font-medium">
                  {isTourneeActive ? `Tournée active (${getTourneeProgress()}%)` : 'Tournée prête'}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* LIST VIEW - No Active Tournee */}
        {step === 'list' && !isTourneeActive && (
          <div className="space-y-6">
            {/* Empty State - Create New Tournée */}
            <div className="bg-white rounded-xl border border-border shadow-sm overflow-hidden">
              <div className="p-8 md:p-12 text-center">
                <div className="flex justify-center mb-4">
                  <div className="bg-gradient-to-br from-primary to-primary/80 p-4 rounded-2xl">
                    <MapPin className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Aucune tournée active
                </h2>
                <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                  Créez une nouvelle tournée pour commencer à planifier vos visites aux familles. Vous pouvez sélectionner les familles automatiquement ou manuellement.
                </p>
                <Button
                  onClick={() => setCurrentPage('create-tournee')}
                  size="lg"
                  className="bg-gradient-to-r from-primary to-primary/90 hover:from-primary hover:to-primary text-white shadow-lg"
                >
                  <Zap className="w-5 h-5 mr-2" />
                  Créer une tournée
                </Button>
              </div>
            </div>

            {/* Features Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="flex items-start gap-3">
                  <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                    <Zap className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Sélection automatique</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Le système sélectionne les familles prioritaires automatiquement
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="flex items-start gap-3">
                  <div className="bg-green-100 p-2 rounded-lg flex-shrink-0">
                    <Users className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Sélection manuelle</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Ou choisissez manuellement les familles que vous souhaitez visiter
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 border border-border">
                <div className="flex items-start gap-3">
                  <div className="bg-purple-100 p-2 rounded-lg flex-shrink-0">
                    <Navigation className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Navigation guidée</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Navigation étape par étape vers chaque famille avec GPS
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}



        {/* Step 1: Route Planning */}
        {step === 1 && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Map className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="font-bold text-xl text-gray-900">Planifier une tournée</h2>
                    <p className="text-gray-600 text-sm">
                      Sélectionnez les familles à visiter
                    </p>
                  </div>
                </div>

                <RoutePlanner
                  onRouteGenerated={handleRouteGenerated}
                  userLocation={userLocation}
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Tournée Details - Redesigned */}
        {step === 2 && selectedFamilies.length > 0 && (
          <div className="space-y-6">
            {/* Header with Title + Badge */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-foreground">
                  Détails de la tournée
                </h1>
                <p className="text-muted-foreground mt-1">
                  {new Date().toLocaleDateString('fr-TN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${
                  isTourneeActive 
                    ? 'bg-blue-100 text-blue-700' 
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {isTourneeActive ? '🔵 En cours' : '📋 Brouillon'}
                </span>
              </div>
            </div>

            {/* Summary Stats - 3 Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4 border border-border">
                <p className="text-sm text-muted-foreground mb-1">Nombre de familles</p>
                <p className="text-3xl font-bold text-primary">{selectedFamilies.length}</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-border">
                <p className="text-sm text-muted-foreground mb-1">Visites complétées</p>
                <p className="text-3xl font-bold text-emerald-600">{tournee?.completedVisits.length || 0}/{selectedFamilies.length}</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-border">
                <p className="text-sm text-muted-foreground mb-1">Progression</p>
                <p className="text-3xl font-bold text-blue-600">{getTourneeProgress()}%</p>
              </div>
            </div>

            {/* Main 2-Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left Column: Families List (2/3 width) */}
              <div className="lg:col-span-2 space-y-4">
                <div className="bg-white rounded-xl border border-border p-6">
                  <h3 className="font-bold text-lg text-foreground mb-4">Familles à visiter ({selectedFamilies.length})</h3>
                  
                  <div className="space-y-2 max-h-[500px] overflow-y-auto">
                    {selectedFamilies.map((family, index) => {
                      const isCompleted = tournee?.completedVisits.includes(family.id) || false;
                      const isSelected = selectedFamilyId === family.id;
                      const isCurrent = tournee?.currentIndex === index;
                      const isNext = !isCompleted && index === (tournee?.completedVisits.length || 0);
                      
                      return (
                        <button
                          key={family.id}
                          onClick={() => setSelectedFamilyId(family.id)}
                          className={`w-full p-4 rounded-lg border text-left transition-all ${
                            isSelected 
                              ? 'border-primary bg-primary/5 shadow-sm' 
                              : isCompleted 
                              ? 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-300'
                              : isNext
                              ? 'border-amber-300 bg-amber-50 hover:border-amber-400'
                              : 'border-border bg-white hover:border-primary/50'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            {/* Status Badge */}
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 font-semibold text-sm ${
                              isCompleted 
                                ? 'bg-emerald-600 text-white' 
                                : isNext 
                                ? 'bg-amber-600 text-white' 
                                : 'bg-muted text-muted-foreground'
                            }`}>
                              {isCompleted ? <Check className="w-4 h-4" /> : index + 1}
                            </div>
                            
                            {/* Family Info */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold text-foreground truncate">{family.name}</h4>
                                <span className={`px-2 py-0.5 rounded text-xs font-medium flex-shrink-0 ${
                                  family.priority === 'critical' 
                                    ? 'bg-red-100 text-red-700' 
                                    : family.priority === 'high' 
                                    ? 'bg-amber-100 text-amber-700' 
                                    : 'bg-emerald-100 text-emerald-700'
                                }`}>
                                  {family.priority === 'critical' ? 'Critique' : family.priority === 'high' ? 'Élevée' : 'Normal'}
                                </span>
                              </div>
                              
                              <p className="text-sm text-muted-foreground truncate flex items-center gap-1">
                                <MapPin className="w-3 h-3 flex-shrink-0" />
                                {family.ville}, {family.gouvernorat}
                              </p>
                              
                              <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Users className="w-3 h-3" />
                                  {family.numberOfMembers} membres
                                </span>
                                {isCompleted && <span className="text-emerald-600 font-medium">✓ Visité</span>}
                                {isNext && !isCompleted && <span className="text-amber-600 font-medium">À visiter</span>}
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Map Preview & Selected Family (1/3 width) */}
              <div className="lg:col-span-1 space-y-4">
                {/* Map Preview - Placeholder */}
                <div className="bg-white rounded-xl border border-border p-4 h-[300px] flex items-center justify-center">
                  <div className="text-center">
                    <Map className="w-12 h-12 text-muted-foreground mx-auto mb-2 opacity-50" />
                    <p className="text-sm text-muted-foreground">Carte interactive</p>
                  </div>
                </div>

                {/* Selected Family Summary */}
                {selectedFamilyId && (
                  <div className="bg-primary/5 rounded-xl border border-primary/20 p-4 space-y-3">
                    <h4 className="font-semibold text-foreground">Famille sélectionnée</h4>
                    {selectedFamilies.find(f => f.id === selectedFamilyId) && (
                      <div className="space-y-2 text-sm">
                        <p className="font-medium text-foreground">
                          {selectedFamilies.find(f => f.id === selectedFamilyId)?.name}
                        </p>
                        <p className="text-muted-foreground">
                          {selectedFamilies.find(f => f.id === selectedFamilyId)?.ville}
                        </p>
                        <button
                          onClick={() => setCurrentPage(`family-${selectedFamilyId}`)}
                          className="text-primary hover:text-primary/80 font-medium text-sm mt-2"
                        >
                          Voir le profil →
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Main CTA Buttons - Only 2 */}
            <div className="fixed bottom-24 left-0 right-0 md:static bg-background border-t border-border px-4 py-4 md:px-0 md:py-0 md:bg-transparent md:border-0">
              <div className="max-w-7xl mx-auto flex gap-3">
                <Button
                  onClick={() => {
                    if (isTourneeActive) {
                      // Resume navigation to next unvisited family
                      const nextFamily = selectedFamilies.find((f, idx) => 
                        !tournee?.completedVisits.includes(f.id) && idx >= (tournee?.currentIndex || 0)
                      );
                      if (nextFamily) {
                        startFamilyNavigation(nextFamily, false);
                      } else {
                        alert('Toutes les visites sont terminées.');
                      }
                    } else {
                      // Navigate to first family to start tournee
                      startTournee();
                    }
                  }}
                  disabled={selectedFamilies.length === 0}
                  className="flex-1 bg-primary hover:bg-primary/90 text-white"
                  size="lg"
                >
                  <Navigation className="w-5 h-5 mr-2" />
                  {isTourneeActive ? 'Continuer' : 'Naviguer'}
                </Button>

                <Button
                  onClick={() => {
                    if (selectedFamilyId) {
                      const family = selectedFamilies.find(f => f.id === selectedFamilyId);
                      if (family) {
                        setSelectedFamilyForVisit(family);
                        setShowVisitRegistration(true);
                      }
                    } else {
                      alert('Sélectionnez une famille pour enregistrer une visite');
                    }
                  }}
                  disabled={!selectedFamilyId}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  <Check className="w-5 h-5 mr-2" />
                  Enregistrer visite
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>

      <BottomNav />

      {/* Visit Registration Drawer */}
      {selectedFamilyForVisit && (
        <VisitRegistrationDrawer
          isOpen={showVisitRegistration}
          onClose={() => {
            setShowVisitRegistration(false);
            setSelectedFamilyForVisit(null);
          }}
          onVisitSubmitted={(visitData) => {
            // Mark visit as completed
            if (selectedFamilyForVisit) {
              markVisitCompleted(selectedFamilyForVisit.id);
              
              // Auto-select next unvisited family
              const nextFamily = selectedFamilies.find(f => 
                !tournee?.completedVisits.includes(f.id) && f.id !== selectedFamilyForVisit.id
              );
              if (nextFamily) {
                setSelectedFamilyId(nextFamily.id);
              }
            }
            setShowVisitRegistration(false);
            setSelectedFamilyForVisit(null);
          }}
          family={selectedFamilyForVisit}
        />
      )}
    </div>
  );
}
