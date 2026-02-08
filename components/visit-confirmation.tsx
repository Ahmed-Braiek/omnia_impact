'use client';

import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { useApp } from '@/app/context';
import { CheckCircle, TrendingDown, TrendingUp, Navigation, Home, ArrowRight, Check, Save } from 'lucide-react';
import { PriorityBadge } from '@/components/priority-badge';
import { useState } from 'react';

interface VisitConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  oldPriority: 'critical' | 'high' | 'normal';
  newPriority: 'critical' | 'high' | 'normal';
  nextFamily?: {
    id: string;
    name: string;
    address: string;
    priority: 'critical' | 'high' | 'normal';
    distance?: string;
    eta?: string;
  } | null;
  isLastVisit?: boolean;
  tourneeId?: string;
  onNavigateToNext?: () => Promise<void>;
  currentFamilyId?: string;
  onSaveVisit?: () => Promise<void>; // New prop for saving visit
  isSaving?: boolean; // New prop for saving state
}

export function VisitConfirmation({
  isOpen,
  onClose,
  oldPriority,
  newPriority,
  nextFamily,
  isLastVisit = false,
  tourneeId,
  onNavigateToNext,
  currentFamilyId,
  onSaveVisit, // New prop
  isSaving = false, // New prop
}: VisitConfirmationProps) {
  const t = useTranslation();
  const { setCurrentPage } = useApp();
  const [isNavigating, setIsNavigating] = useState(false);
  const [visitSaved, setVisitSaved] = useState(false);

  if (!isOpen) return null;

  const priorityChanged = oldPriority !== newPriority;
  const improved = ['critical', 'high', 'normal'].indexOf(newPriority) > ['critical', 'high', 'normal'].indexOf(oldPriority);

  const handleSaveVisit = async () => {
    if (onSaveVisit) {
      try {
        await onSaveVisit();
        setVisitSaved(true);
      } catch (error) {
        console.error('Error saving visit:', error);
        alert('Erreur lors de l\'enregistrement de la visite');
      }
    }
  };

  const handleNavigateToNext = async () => {
    if (!nextFamily) return;
    
    if (!visitSaved) {
      alert('Veuillez d\'abord enregistrer la visite');
      return;
    }
    
    setIsNavigating(true);
    try {
      if (onNavigateToNext) {
        await onNavigateToNext();
      } else {
        setCurrentPage(`visit-log-${nextFamily.id}`);
      }
      onClose();
    } catch (error) {
      console.error('Navigation error:', error);
    } finally {
      setIsNavigating(false);
    }
  };

  const handleReturnToProfile = () => {
    if (!visitSaved) {
      alert('Veuillez d\'abord enregistrer la visite');
      return;
    }
    
    if (currentFamilyId) {
      setCurrentPage(`family-${currentFamilyId}`);
    } else {
      setCurrentPage('families');
    }
    onClose();
  };

  const handleGoToDashboard = () => {
    if (!visitSaved) {
      alert('Veuillez d\'abord enregistrer la visite');
      return;
    }
    
    setCurrentPage('dashboard');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-2xl p-6 sm:p-8 animate-in fade-in slide-in-from-bottom-5 max-h-[90vh] overflow-y-auto">
        {/* Save Visit Header */}
        <div className="flex flex-col items-center text-center mb-6">
          <div className={`p-4 rounded-full mb-4 ${visitSaved ? 'bg-green-500' : 'bg-blue-500'}`}>
            {visitSaved ? (
              <CheckCircle className="w-10 h-10 text-white" />
            ) : (
              <Save className="w-10 h-10 text-white" />
            )}
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-1">
            {visitSaved ? t('common.success') : 'Confirmer l\'enregistrement'}
          </h2>
          
          <p className="text-gray-600">
            {visitSaved ? t('ai.visitRecorded') : 'Veuillez confirmer l\'enregistrement de la visite'}
          </p>
          
          {tourneeId && (
            <div className="mt-2 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              Tournée #{tourneeId}
            </div>
          )}
        </div>

        {/* Save Visit Section (if not saved yet) */}
        {!visitSaved && (
          <div className="bg-blue-50 rounded-xl p-5 mb-6 border border-blue-200">
            <div className="text-center">
              <div className="text-lg font-semibold text-blue-800 mb-3">Enregistrer cette visite ?</div>
              <p className="text-blue-700 mb-4">
                Les données saisies seront enregistrées définitivement dans le système.
              </p>
              <Button
                onClick={handleSaveVisit}
                disabled={isSaving}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl"
              >
                {isSaving ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Enregistrement en cours...
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Oui, enregistrer la visite
                  </>
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Priority Update Section (only shown after save) */}
        {visitSaved && priorityChanged && (
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-5 mb-6 border border-blue-200">
            <div className="text-center mb-1">
              <div className="text-sm text-gray-600 mb-3">Priorité mise à jour</div>
              <div className="flex items-center justify-center gap-4 mb-4">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Ancienne</div>
                  <PriorityBadge priority={oldPriority} />
                </div>
                
                <div className="flex flex-col items-center">
                  {improved ? (
                    <TrendingDown className="w-6 h-6 text-green-600 mb-1" />
                  ) : (
                    <TrendingUp className="w-6 h-6 text-red-600 mb-1" />
                  )}
                  <span className="text-xs text-gray-500">
                    {improved ? 'Amélioré' : 'Détérioré'}
                  </span>
                </div>
                
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Nouvelle</div>
                  <PriorityBadge priority={newPriority} />
                </div>
              </div>
              
              <div className={`text-sm font-medium ${improved ? 'text-green-700' : 'text-red-700'}`}>
                {improved ? (
                  "✓ Situation améliorée grâce à cette aide"
                ) : (
                  "⚠ Besoin accru identifié"
                )}
              </div>
            </div>
          </div>
        )}

        {/* Next Stop Information (only shown after save) */}
        {visitSaved && nextFamily && !isLastVisit && (
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 mb-6 border border-indigo-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Navigation className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">Prochaine destination</h3>
                <p className="text-sm text-gray-600">Continuez votre tournée</p>
              </div>
            </div>
            
            <div className="pl-12">
              <div className="flex items-center gap-2 mb-2">
                <div className="font-semibold text-gray-900">{nextFamily.name}</div>
                <PriorityBadge priority={nextFamily.priority} size="sm" />
              </div>
              
              <div className="text-sm text-gray-600 mb-3 truncate">
                <div className="flex items-start gap-1">
                  <span className="mt-0.5">📍</span>
                  <span>{nextFamily.address}</span>
                </div>
              </div>
              
              <div className="flex items-center gap-4 text-xs text-gray-500">
                {nextFamily.distance && (
                  <span>Distance: {nextFamily.distance}</span>
                )}
                {nextFamily.eta && (
                  <span>ETA: {nextFamily.eta}</span>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Tournee Completion (only shown after save) */}
        {visitSaved && isLastVisit && (
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 mb-6 border border-green-200">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900">🎉 Tournée terminée !</h3>
                <p className="text-sm text-gray-600">Toutes les visites sont complétées</p>
              </div>
            </div>
            
            <div className="mt-3 pl-12">
              <div className="text-sm text-green-700">
                Félicitations ! Vous avez aidé toutes les familles prévues dans cette tournée.
              </div>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          {/* Continue to Next Family (only shown after save) */}
          {visitSaved && nextFamily && !isLastVisit && (
            <Button
              onClick={handleNavigateToNext}
              disabled={isNavigating}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl h-auto"
            >
              {isNavigating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Préparation...
                </>
              ) : (
                <>
                  <ArrowRight className="w-4 h-4 mr-2" />
                  Continuer vers {nextFamily.name}
                </>
              )}
            </Button>
          )}

          {/* Return to Dashboard (Last Visit, only after save) */}
          {visitSaved && isLastVisit && (
            <Button
              onClick={handleGoToDashboard}
              className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold py-3 rounded-xl h-auto"
            >
              <Home className="w-4 h-4 mr-2" />
              Retour au tableau de bord
            </Button>
          )}

          {/* View Family Profile (only after save) */}
          {visitSaved && currentFamilyId && (
            <Button
              onClick={handleReturnToProfile}
              variant="outline"
              className="w-full border-gray-300 text-gray-700 font-semibold py-3 rounded-xl h-auto hover:bg-gray-50"
            >
              Voir le profil de la famille
            </Button>
          )}

          {/* Return to Form (if not saved yet) */}
          {!visitSaved && (
            <Button
              onClick={onClose}
              variant="outline"
              className="w-full border-gray-300 text-gray-700 font-semibold py-3 rounded-xl h-auto hover:bg-gray-50"
            >
              Retour au formulaire
            </Button>
          )}

          {/* Return to Map */}
          {visitSaved && (
            <Button
              onClick={() => {
                setCurrentPage('map');
                onClose();
              }}
              variant="outline"
              className="w-full border-blue-300 text-blue-700 font-semibold py-3 rounded-xl h-auto hover:bg-blue-50"
            >
              <Navigation className="w-4 h-4 mr-2" />
              Retour à la carte
            </Button>
          )}
        </div>

        {/* AI Info Note */}
        {visitSaved && (
          <div className="mt-6 pt-5 border-t border-gray-200">
            <p className="text-xs text-gray-500 text-center">
              <span className="font-medium">AI Note:</span> La priorité a été mise à jour automatiquement 
              en fonction des données de cette visite et de l'historique de la famille.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}