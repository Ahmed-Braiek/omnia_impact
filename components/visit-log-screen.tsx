'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { packsService, type Pack } from '@/services/packs-service';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ArrowLeft, Upload, Cloud, CloudOff, CheckCircle, Navigation, Settings, Plus, Minus, Package, Check, Eye, Trash2, Edit2 } from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { VisitConfirmation } from '@/components/visit-confirmation';
import { VisitRegistrationDrawer } from '@/components/visit-registration-drawer';
import { openGoogleMapsNavigationFromCurrentLocation } from '@/lib/utils/google-maps-url';

interface Family {
  id: string;
  name: string;
  address: string;
  members?: number;
  priority?: 'critical' | 'high' | 'normal';
  latitude?: number;
  longitude?: number;
  visited?: boolean;
}

interface NavigationVisitProps {
  familyId?: string;
  familyName?: string;
  familyAddress?: string;
  nextFamilyId?: string;
  nextFamilyName?: string;
  nextFamilyAddress?: string;
  isLastVisit?: boolean;
  tourneeId?: string;
}

export function VisitLogScreen({ 
  familyId = '1', 
  familyName = 'Famille inconnue',
  familyAddress = 'Adresse non spécifiée',
  nextFamilyId,
  nextFamilyName,
  nextFamilyAddress,
  isLastVisit = false,
  tourneeId
}: NavigationVisitProps) {
  const { language, setCurrentPage } = useApp();
  const t = useTranslation();
  const [isOnline, setIsOnline] = useState(true);
  const [isNavigating, setIsNavigating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showRegistrationDrawer, setShowRegistrationDrawer] = useState(false);
  const [selectedFamilyForVisit, setSelectedFamilyForVisit] = useState<Family | null>(null);
  const [tourneeData, setTourneeData] = useState<any>(null);
  const [visitedFamilies, setVisitedFamilies] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState('');
  const [currentFamily, setCurrentFamily] = useState<Family>({
    id: familyId,
    name: familyName,
    address: familyAddress,
    members: 4,
    priority: 'high' as const,
    visited: false,
  });
  const [tourneeIdActual, setTourneeIdActual] = useState<string | null>(tourneeId);
  const [autoNavigate, setAutoNavigate] = useState<boolean>(false);
  const [formData, setFormData] = useState<any>({
    date: '',
    distributedPacks: [],
    description: '',
    notes: '',
    photoUploaded: false,
  });
  const [availablePacks, setAvailablePacks] = useState<Pack[]>([]);
  const [showConfirmation, setShowConfirmation] = useState<boolean>(false);
  const [isLastVisitFinal, setIsLastVisitFinal] = useState<boolean>(isLastVisit);

  // Load tournee data on mount
  useEffect(() => {
    const loadData = () => {
      try {
        const savedTournee = localStorage.getItem('active-tournee');
        if (savedTournee) {
          const tournee = JSON.parse(savedTournee);
          setTourneeData(tournee);
          setTourneeIdActual(tournee.id);
          
          // Load visited families from localStorage
          const visited = new Set(tournee.completedVisits || []);
          setVisitedFamilies(visited);
        }
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // Get list of families from tournee or create from current family
  const families: Family[] = tourneeData?.families || [
    {
      id: familyId,
      name: familyName,
      address: familyAddress,
      members: 4,
      priority: 'high' as const,
      visited: visitedFamilies.has(familyId),
    }
  ];

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const toggleAutoNavigate = () => {
    setAutoNavigate(!autoNavigate);
  };

  const openConfirmation = () => {
    setShowConfirmation(true);
  };

  const handleConfirmationClose = () => {
    setShowConfirmation(false);
  };

  const saveVisit = async () => {
    handleVisitSubmitted(formData);
  };

  const addPack = (pack: Pack) => {
    setFormData((prev) => ({
      ...prev,
      distributedPacks: [...prev.distributedPacks, { packId: pack.id, packName: pack.name, quantity: 1 }],
    }));
  };

  const removePack = (packId: string) => {
    setFormData((prev) => ({
      ...prev,
      distributedPacks: prev.distributedPacks.filter((p: any) => p.packId !== packId),
    }));
  };

  const updatePackQuantity = (packId: string, quantity: number) => {
    setFormData((prev) => ({
      ...prev,
      distributedPacks: prev.distributedPacks.map((p: any) => 
        p.packId === packId ? { ...p, quantity } : p
      ),
    }));
  };

  const canSubmit = formData.date && formData.distributedPacks.length > 0;

  // Handle OK button click - open registration drawer
  const handleOpenVisitRegistration = (family: Family) => {
    setSelectedFamilyForVisit(family);
    setShowRegistrationDrawer(true);
  };

  // Handle visit submission from drawer
  const handleVisitSubmitted = async (data: any) => {
    try {
      setIsSaving(true);

      // Save visit data
      const visitData = {
        familyId: selectedFamilyForVisit?.id,
        tourneeId: tourneeData?.id,
        date: data.date,
        distributedPacks: data.distributedPacks,
        description: data.description,
        notes: data.notes,
        timestamp: new Date().toISOString(),
      };

      localStorage.setItem(`visit-${selectedFamilyForVisit?.id}-${Date.now()}`, JSON.stringify(visitData));

      // Update visited families
      const newVisited = new Set(visitedFamilies);
      newVisited.add(selectedFamilyForVisit?.id || '');
      setVisitedFamilies(newVisited);

      // Update tournee progress
      if (tourneeData) {
        const updatedTournee = {
          ...tourneeData,
          completedVisits: Array.from(newVisited),
        };
        localStorage.setItem('active-tournee', JSON.stringify(updatedTournee));
      }

      showToast('✓ Visite enregistrée avec succès');
      setShowRegistrationDrawer(false);
      setSelectedFamilyForVisit(null);
    } catch (error) {
      console.error('Error saving visit:', error);
      showToast('✗ Erreur lors de l\'enregistrement');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle navigation to next family
  const handleNavigateToNext = async (family: Family) => {
    if (!family) return;

    setIsNavigating(true);
    
    try {
      const latitude = family.latitude || 36.8;
      const longitude = family.longitude || 10.2;
      
      const success = await openGoogleMapsNavigationFromCurrentLocation({
        latitude,
        longitude,
        address: family.address,
        name: family.name
      });

      if (success) {
        showToast('🗺️ Navigation lancée');
      }
    } catch (error) {
      console.error('Navigation error:', error);
      showToast('✗ Erreur de navigation');
    } finally {
      setIsNavigating(false);
    }
  };

  // Handle view family details
  const handleViewFamily = (familyId: string) => {
    setCurrentPage(`family-${familyId}`);
  };

  const isAllVisitsComplete = families.length > 0 && families.every(f => visitedFamilies.has(f.id));

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      {/* Content */}
      <div className="px-4 pt-6 pb-8 max-w-3xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => setCurrentPage('route-planning')}
          className="flex items-center gap-2 text-primary hover:text-primary/90 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour à la tournée</span>
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            Tournée de visites
          </h1>
          <p className="text-muted-foreground">
            Enregistrez les visites et distribuez les packs aux familles
          </p>
          
          {/* Status Badge */}
          {tourneeData && (
            <div className="mt-4 flex items-center gap-2">
              <div className="bg-blue-50 text-blue-700 px-3 py-1.5 rounded-full text-sm font-medium">
                Tournée #{tourneeData.id?.substring(0, 8)}
              </div>
              <div className="text-sm text-muted-foreground">
                {visitedFamilies.size} / {families.length} visites enregistrées
              </div>
            </div>
          )}
        </div>

        {/* Completion Message */}
        {isAllVisitsComplete && families.length > 0 && (
          <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-900">Tournée complète !</p>
              <p className="text-sm text-green-700 mt-1">
                Toutes les visites ont été enregistrées avec succès.
              </p>
            </div>
          </div>
        )}

        {/* Online Status */}
        <div className="mb-6 flex items-center gap-3 p-4 rounded-xl font-medium bg-white border border-border">
          {isOnline ? (
            <>
              <Cloud className="w-5 h-5 text-green-600" />
              <span className="text-foreground">Mode connecté</span>
            </>
          ) : (
            <>
              <CloudOff className="w-5 h-5 text-orange-600" />
              <span className="text-foreground">Mode hors ligne</span>
            </>
          )}
        </div>

        {/* Families List */}
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Familles de la tournée</h2>
          
          {families.length === 0 ? (
            <div className="bg-muted rounded-xl p-8 text-center">
              <p className="text-muted-foreground">Aucune famille sélectionnée pour cette tournée</p>
            </div>
          ) : (
            families.map((family, index) => {
              const isVisited = visitedFamilies.has(family.id);
              return (
                <div
                  key={family.id}
                  className={`bg-white rounded-xl p-5 border-2 transition-all ${
                    isVisited 
                      ? 'border-green-200 bg-green-50/30' 
                      : 'border-border hover:border-primary'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    {/* Family Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="flex-shrink-0">
                          {isVisited ? (
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-sm">
                              {index + 1}
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-foreground truncate">{family.name}</p>
                          <p className="text-sm text-muted-foreground truncate">{family.address}</p>
                        </div>
                      </div>
                      
                      {/* Priority Badge */}
                      {family.priority && (
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            family.priority === 'critical' ? 'bg-red-100 text-red-700' :
                            family.priority === 'high' ? 'bg-amber-100 text-amber-700' :
                            'bg-green-100 text-green-700'
                          }`}>
                            {family.priority === 'critical' ? 'Critique' :
                             family.priority === 'high' ? 'Élevée' : 'Normale'}
                          </span>
                          {family.members && (
                            <span className="text-xs text-muted-foreground">
                              {family.members} membres
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {/* View Button */}
                      <button
                        onClick={() => handleViewFamily(family.id)}
                        className="p-2.5 bg-muted hover:bg-muted rounded-lg transition-colors"
                        title="Voir les détails"
                      >
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </button>

                      {/* Navigation Button */}
                      <button
                        onClick={() => handleNavigateToNext(family)}
                        disabled={isNavigating}
                        className="p-2.5 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-50"
                        title="Naviguer vers la famille"
                      >
                        <Navigation className="w-4 h-4 text-blue-600" />
                      </button>

                      {/* OK Button - Only visible if not visited */}
                      {!isVisited ? (
                        <button
                          onClick={() => handleOpenVisitRegistration(family)}
                          disabled={isSaving}
                          className="px-3 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors font-medium text-sm flex items-center gap-2 disabled:opacity-50"
                        >
                          <Check className="w-4 h-4" />
                          Enregistrer
                        </button>
                      ) : (
                        <div className="px-3 py-2 bg-green-100 text-green-700 rounded-lg font-medium text-sm flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          Enregistrée
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-auto bg-foreground text-background px-4 py-3 rounded-lg shadow-lg animate-in slide-in-from-bottom-4 duration-300">
            <p className="font-medium">{toastMessage}</p>
          </div>
        )}
      </div>

      {/* Visit Registration Drawer */}
      <VisitRegistrationDrawer
        isOpen={showRegistrationDrawer}
        onClose={() => {
          setShowRegistrationDrawer(false);
          setSelectedFamilyForVisit(null);
        }}
        family={selectedFamilyForVisit || { id: '', name: '', address: '' }}
        onVisitSubmitted={handleVisitSubmitted}
        isSaving={isSaving}
      />
      <div>
        {/* Date */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">
            {t('visit.date')} *
          </label>
          <Input
            type="date"
            value={formData.date}
            onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
            className="bg-muted border-0 rounded-xl text-base w-full"
          />
        </div>

        {/* Other form fields here */}

        <BottomNav />
      </div>
    </div>
  );
}
