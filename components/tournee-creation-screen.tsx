'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { useApp } from '@/app/context';
import type { Family } from '@/lib/types';
import { useFamilies, autoSelectFamilies, mapFamilyIds, validateTourneeSelection } from '@/hooks/use-families';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  ArrowLeft,
  ChevronDown,
  Check,
  X,
  Search,
  Users,
  AlertCircle,
  CheckCircle,
  Trash2,
} from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { AccessibleInputEnhanced } from '@/components/accessible/accessible-input-enhanced';
import { ConfirmModeSwitchModal } from '@/components/confirm-mode-switch-modal';
import { MOCK_FAMILIES } from '@/data/mockFamilies';

type SelectionMode = 'auto' | 'manual';

interface TourneeFormData {
  mode: SelectionMode;
  autoCount: number;
  selectedFamilyIds: string[]; // Source of truth: IDs only
}

export function TourneeCreationScreen() {
  const { setCurrentPage, language } = useApp();
  const { families } = useFamilies();
  const isRTL = language === 'ar';

  const [step, setStep] = useState<'mode' | 'select' | 'review'>('mode');
  const [formData, setFormData] = useState<TourneeFormData>({
    mode: 'auto',
    autoCount: 5,
    selectedFamilyIds: [],
  });
  const [searchQuery, setSearchQuery] = useState('');
  const [autoSelectOpen, setAutoSelectOpen] = useState(false);
  const [showModeConfirm, setShowModeConfirm] = useState(false);
  const [pendingMode, setPendingMode] = useState<SelectionMode | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Get families sorted by AI score (deterministic sorting via autoSelectFamilies algorithm)
  const sortedFamilies = useMemo(() => {
    // Create large pool sorted by same algorithm to maintain consistency
    return autoSelectFamilies(families, families.length);
  }, [families]);

  // Auto-selected families (deterministic, based on algorithm)
  const autoSelectedFamilies = useMemo(() => {
    return autoSelectFamilies(sortedFamilies, formData.autoCount);
  }, [sortedFamilies, formData.autoCount]);

  // Get currently selected family objects from IDs
  const currentSelectedFamilies = useMemo(() => {
    return mapFamilyIds(formData.selectedFamilyIds, families);
  }, [formData.selectedFamilyIds, families]);

  // Filtered families for manual selection
  const filteredFamilies = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return sortedFamilies.filter(
      (f) =>
        f.name.toLowerCase().includes(query) ||
        f.ville.toLowerCase().includes(query) ||
        f.address.toLowerCase().includes(query) ||
        f.gouvernorat.toLowerCase().includes(query) ||
        f.referenceNumber.toLowerCase().includes(query)
    );
  }, [sortedFamilies, searchQuery]);

  // Handle mode selection with confirmation if needed
  const handleModeSelect = (mode: SelectionMode) => {
    // Show confirmation if user has existing selection
    if (formData.selectedFamilyIds.length > 0) {
      setPendingMode(mode);
      setShowModeConfirm(true);
      return;
    }

    // Direct mode switch if no selection
    setFormData((prev) => ({
      ...prev,
      mode,
      selectedFamilyIds: [],
    }));
    setStep('select');
    setValidationError(null);
  };

  // Confirm mode switch and clear selection
  const confirmModeSwitch = useCallback(() => {
    if (pendingMode) {
      setFormData((prev) => ({
        ...prev,
        mode: pendingMode,
        selectedFamilyIds: [],
      }));
      setStep('select');
      setValidationError(null);
    }
    setShowModeConfirm(false);
    setPendingMode(null);
  }, [pendingMode]);

  // Handle auto count change
  const handleAutoCountChange = (count: number) => {
    if (count > 0 && count <= families.length) {
      setFormData((prev) => ({
        ...prev,
        autoCount: count,
      }));
      setValidationError(null);
    }
  };

  // Handle family toggle (manual mode) - work with IDs
  const handleFamilyToggle = (family: Family) => {
    setFormData((prev) => {
      const isSelected = prev.selectedFamilyIds.includes(family.id);
      return {
        ...prev,
        selectedFamilyIds: isSelected
          ? prev.selectedFamilyIds.filter((id) => id !== family.id)
          : [...prev.selectedFamilyIds, family.id],
      };
    });
    setValidationError(null);
  };

  // Remove family from manual selection
  const handleRemoveFamily = (familyId: string) => {
    setFormData((prev) => ({
      ...prev,
      selectedFamilyIds: prev.selectedFamilyIds.filter((id) => id !== familyId),
    }));
  };

  // Determine which families are selected based on mode
  const currentSelected =
    formData.mode === 'auto' ? autoSelectedFamilies : currentSelectedFamilies;

  // Validation
  const canContinue = currentSelected.length > 0;

  // Handle next step with validation
  const handleNext = () => {
    // Validate selection
    const error = validateTourneeSelection(
      formData.mode === 'auto' 
        ? autoSelectedFamilies.map(f => f.id)
        : formData.selectedFamilyIds,
      families
    );

    if (error) {
      setValidationError(error);
      return;
    }

    // If in auto mode, commit the auto-selected IDs
    if (formData.mode === 'auto') {
      setFormData((prev) => ({
        ...prev,
        selectedFamilyIds: autoSelectedFamilies.map(f => f.id),
      }));
    }
    
    setStep('review');
    setValidationError(null);
  };

  // Handle creation - with final validation
  const handleCreateTournee = () => {
    // Final safety check
    if (currentSelected.length === 0) {
      setValidationError('Aucune famille sélectionnée');
      return;
    }

    if (currentSelected.length !== formData.selectedFamilyIds.length) {
      console.error('[v0] SAFETY CHECK FAILED: Selected count mismatch');
      setValidationError('Erreur de validation: Désaccord du compte');
      return;
    }

    const tournee = {
      id: `tournee-${Date.now()}`,
      familyIds: formData.selectedFamilyIds, // Store IDs only
      families: currentSelected, // Store full data for immediate use
      createdAt: new Date().toISOString(),
      startTime: new Date().toISOString(), // For route planning to detect active tournee
      endTime: null,
      completedVisits: [],
      currentIndex: 0,
      mode: formData.mode, // Track how it was created
    };

    localStorage.setItem('active-tournee', JSON.stringify(tournee));
    setCurrentPage('routes');
  };

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      {/* Confirmation Modal for Mode Switch */}
      <ConfirmModeSwitchModal
        isOpen={showModeConfirm}
        onConfirm={confirmModeSwitch}
        onCancel={() => {
          setShowModeConfirm(false);
          setPendingMode(null);
        }}
      />

      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() =>
            step === 'mode' ? setCurrentPage('routes') : setStep(step === 'review' ? 'select' : 'mode')
          }
          className="flex items-center gap-2 text-primary hover:text-primary/90 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Retour</span>
        </button>

        {/* Progress Indicator */}
        <div className="flex items-center gap-2 mb-8">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
              step === 'mode'
                ? 'bg-primary text-primary-foreground'
                : 'bg-green-100 text-green-700'
            }`}
          >
            {step === 'mode' ? '1' : <Check className="w-4 h-4" />}
          </div>
          <div className="h-0.5 w-8 bg-border" />
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
              step === 'select'
                ? 'bg-primary text-primary-foreground'
                : step === 'review'
                  ? 'bg-green-100 text-green-700'
                  : 'bg-muted text-muted-foreground'
            }`}
          >
            {step === 'review' && step !== 'mode' ? <Check className="w-4 h-4" /> : '2'}
          </div>
          <div className="h-0.5 w-8 bg-border" />
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold ${
              step === 'review'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground'
            }`}
          >
            3
          </div>
        </div>

        {/* STEP 1: Mode Selection */}
        {step === 'mode' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Créer une nouvelle tournée
              </h1>
              <p className="text-muted-foreground">
                Choisissez comment sélectionner les familles
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Mode 1: Auto Selection */}
              <button
                onClick={() => handleModeSelect('auto')}
                className="p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all text-left"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Users className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Sélection automatique
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Le système choisit les familles par priorité
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Rapide et basé sur les scores d'IA. Vous pouvez retirer des
                  familles avant de finaliser.
                </p>
              </button>

              {/* Mode 2: Manual Selection */}
              <button
                onClick={() => handleModeSelect('manual')}
                className="p-6 border-2 border-border rounded-xl hover:border-primary hover:bg-primary/5 transition-all text-left"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Check className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">
                      Sélection manuelle
                    </h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      Vous choisissez exactement les familles
                    </p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">
                  Contrôle complet. Cherchez et sélectionnez les familles une
                  par une.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Selection */}
        {step === 'select' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                {formData.mode === 'auto'
                  ? 'Sélectionner le nombre de familles'
                  : 'Sélectionner les familles'}
              </h1>
              <p className="text-muted-foreground">
                {formData.mode === 'auto'
                  ? `Choisissez combien de familles (max ${MOCK_FAMILIES.length})`
                  : 'Cherchez et sélectionnez les familles désirées'}
              </p>
            </div>

            {/* Mode 1: Auto Selection */}
            {formData.mode === 'auto' && (
              <div className="bg-white rounded-xl p-6 border border-border space-y-4">
                <div className="relative">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Nombre de familles
                  </label>
                  <div className="relative">
                    <button
                      onClick={() => setAutoSelectOpen(!autoSelectOpen)}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl text-left flex items-center justify-between hover:border-primary transition-colors"
                    >
                      <span className="font-medium text-foreground">
                        {formData.autoCount} familles
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-muted-foreground transition-transform ${
                          autoSelectOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {autoSelectOpen && (
                      <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-xl shadow-lg z-10">
                        {[5, 10, 15, 20, 25].map((count) => (
                          <button
                            key={count}
                            onClick={() => {
                              handleAutoCountChange(count);
                              setAutoSelectOpen(false);
                            }}
                            disabled={count > MOCK_FAMILIES.length}
                            className="w-full px-4 py-3 text-left hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed first:rounded-t-lg last:rounded-b-lg"
                          >
                            {count} familles
                            {count === formData.autoCount && (
                              <Check className="w-4 h-4 float-right text-primary" />
                            )}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Preview Auto Selected */}
                <div className="bg-blue-50 rounded-lg p-4 space-y-2">
                  <p className="text-sm font-medium text-blue-900">
                    Familles sélectionnées automatiquement:
                  </p>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {autoSelectedFamilies.map((f) => (
                      <div
                        key={f.id}
                        className="flex items-center justify-between gap-2 p-2 bg-white rounded text-sm text-blue-800"
                      >
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <CheckCircle className="w-4 h-4 flex-shrink-0" />
                          <div className="min-w-0 flex-1">
                            <p className="font-medium truncate">{f.name}</p>
                            <p className="text-xs text-blue-600">
                              {f.ville} • Score: {f.aiScore}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <p className="text-xs text-blue-700 mt-2">
                    Vous pourrez retirer des familles à l'étape suivante si nécessaire.
                  </p>
                </div>

                {/* Validation Error */}
                {validationError && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
                    <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">{validationError}</p>
                  </div>
                )}
              </div>
            )}

            {/* Mode 2: Manual Selection */}
            {formData.mode === 'manual' && (
              <div className="space-y-4">
                {/* Search Input */}
                <div className="bg-white rounded-xl p-6 border border-border space-y-4">
                  <AccessibleInputEnhanced
                    id="tournee-search"
                    label="Recherche"
                    type="text"
                    placeholder="Chercher par nom, ville, gouvernorat ou référence..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    language="ar-TN"
                    className="bg-muted border-0 rounded-xl"
                  />

                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-gray-700">
                      Sélectionnées: {formData.selectedFamilyIds.length}/{families.length}
                    </p>
                  </div>

                  {/* Validation Error */}
                  {validationError && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex gap-2">
                      <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-red-700">{validationError}</p>
                    </div>
                  )}

                  {/* Family List */}
                  <div className="space-y-2 max-h-96 overflow-y-auto">
                    {filteredFamilies.length > 0 ? (
                      filteredFamilies.map((family) => {
                        const isSelected = formData.selectedFamilyIds.includes(family.id);
                        return (
                          <button
                            key={family.id}
                            onClick={() => handleFamilyToggle(family)}
                            className={`w-full p-3 rounded-lg text-left transition-all flex items-start gap-3 ${
                              isSelected
                                ? 'bg-green-50 border-2 border-green-500'
                                : 'bg-muted border-2 border-transparent hover:border-border'
                            }`}
                          >
                            <div
                              className={`w-5 h-5 rounded-lg flex-shrink-0 flex items-center justify-center mt-0.5 ${
                                isSelected
                                  ? 'bg-green-600 text-white'
                                  : 'bg-gray-300 text-white'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium text-foreground truncate">
                                {family.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {family.ville} • {family.gouvernorat} • {family.referenceNumber} • Score: {family.aiScore}
                              </p>
                            </div>
                          </button>
                        );
                      })
                    ) : (
                      <div className="text-center py-8 text-muted-foreground">
                        <p className="text-sm">Aucune famille trouvée</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Summary Panel - Selected Families */}
                {currentSelectedFamilies.length > 0 && (
                  <div className="bg-white rounded-xl p-6 border border-border space-y-3">
                    <p className="text-sm font-semibold text-foreground">
                      Sélection ({currentSelectedFamilies.length} familles):
                    </p>
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {currentSelectedFamilies.map((family) => (
                        <div
                          key={family.id}
                          className="flex items-center justify-between gap-2 p-2 bg-muted rounded"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-foreground truncate">
                              {family.name}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              {family.ville} • Score: {family.aiScore}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveFamily(family.id)}
                            className="p-1.5 hover:bg-red-100 text-red-600 rounded transition-colors flex-shrink-0"
                            title="Retirer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Continue Button */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep('mode')}
                className="flex-1"
              >
                Précédent
              </Button>
              <Button
                onClick={handleNext}
                disabled={!canContinue}
                className="flex-1"
              >
                Suivant ({currentSelected.length} familles)
              </Button>
            </div>
          </div>
        )}

        {/* STEP 3: Review */}
        {step === 'review' && (
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">
                Aperçu de la tournée
              </h1>
              <p className="text-muted-foreground">
                {currentSelected.length} famille{currentSelected.length > 1 ? 's' : ''} sélectionnée{currentSelected.length > 1 ? 's' : ''}
              </p>
            </div>

            {/* Summary Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-white rounded-lg p-4 border border-border text-center">
                <p className="text-2xl font-bold text-primary">{currentSelected.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Familles</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-border text-center">
                <p className="text-2xl font-bold text-primary">
                  {currentSelected.length === 0
                    ? '—'
                    : Math.round(
                        currentSelected.reduce((sum, f) => sum + (f.aiScore || 0), 0) /
                          currentSelected.length
                      )}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Score moyen</p>
              </div>
              <div className="bg-white rounded-lg p-4 border border-border text-center">
                <p className="text-2xl font-bold text-primary">
                  {currentSelected.reduce((sum, f) => sum + f.numberOfMembers, 0)}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Total membres</p>
              </div>
            </div>

            {/* Family List */}
            <div className="bg-white rounded-xl p-6 border border-border space-y-3 max-h-96 overflow-y-auto">
              {currentSelected.map((family, index) => (
                <div
                  key={family.id}
                  className="flex items-start gap-3 p-3 rounded-lg bg-muted"
                >
                  <div className="w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-foreground">{family.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {family.ville} • {family.gouvernorat} • {family.numberOfMembers} membres
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {family.referenceNumber}
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                      {family.aiScore}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Validation Error */}
            {validationError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <p className="text-sm text-red-700">{validationError}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={() => setStep('select')}
                className="flex-1"
              >
                Modifier
              </Button>
              <Button 
                onClick={handleCreateTournee} 
                disabled={currentSelected.length === 0 || validationError !== null}
                className="flex-1"
              >
                Créer la tournée ({currentSelected.length})
              </Button>
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
