'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { useToast } from '@/hooks/use-toast';
import { packsService, type Pack } from '@/services/packs-service';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Plus, Trash2, MapPin, Navigation, AlertCircle, Map } from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { AIPredictionModal } from '@/components/ai-prediction-modal';
import { AccessibleInputEnhanced } from '@/components/accessible/accessible-input-enhanced';
import { AccessibleTextarea } from '@/components/accessible/accessible-textarea';
import { AccessibleSelect } from '@/components/accessible/accessible-select';
import { MapPicker } from '@/components/map-picker';

interface FormData {
  familyName: string;
  referenceNumber: string;
  contactPerson: string;
  phoneNumber: string;
  address: string;
  gouvernorat: string;
  ville: string;
  codePostal: string;
  latitude: string;
  longitude: string;
  numberOfMembers: string;
  childrenUnder6: string;
  elderlyMembers: string;
  chronicDiseases: string;
  disabilities: string;
  medicalNeeds: string;
  notes: string;
  selectedPacks: string[];
  members: Array<{ name: string; age: string; relation: string }>;
}

export function FamilyFormScreen({
  editMode = false,
}: {
  editMode?: boolean;
}) {
  const { language, setCurrentPage, refreshFamilies } = useApp();
  const t = useTranslation();
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    familyName: '',
    referenceNumber: 'FAM-' + new Date().getFullYear(),
    contactPerson: '',
    phoneNumber: '',
    address: '',
    gouvernorat: '',
    ville: '',
    codePostal: '',
    latitude: '',
    longitude: '',
    numberOfMembers: '',
    childrenUnder6: '',
    elderlyMembers: '',
    chronicDiseases: '',
    disabilities: '',
    medicalNeeds: '',
    notes: '',
    selectedPacks: [],
    members: [{ name: '', age: '', relation: '' }],
  });

  const [availablePacks, setAvailablePacks] = useState<Pack[]>([]);
  const [showAIPrediction, setShowAIPrediction] = useState(false);
  const [showMapPicker, setShowMapPicker] = useState(false);

  const totalSteps = 5;

  useEffect(() => {
    const loadPacks = async () => {
      try {
        const packs = await packsService.getAll();
        setAvailablePacks(packs);
      } catch (error) {
        console.error('Error loading packs:', error);
      }
    };
    loadPacks();
  }, []);

  const gouvernorats = [
    'Tunis', 'Ariana', 'Ben Arous', 'Manouba', 'Sfax', 'Sousse',
    'Monastir', 'Mahdia', 'Kairouan', 'Kasserine', 'Gafsa', 'Sidi Bouzid',
    'Tataouine', 'Medenine', 'Djerba', 'Kebili', 'Tozeur', 'Nabeul',
    'Zaghouan', 'Jendouba', 'Le Kef', 'Siliana',
  ];

  const progressPercent = (step / totalSteps) * 100;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleMemberChange = (index: number, field: 'name' | 'age' | 'relation', value: string) => {
    setFormData((prev) => {
      const members = [...prev.members];
      members[index][field] = value;
      return { ...prev, members };
    });
  };

  const addMember = () => {
    setFormData((prev) => ({
      ...prev,
      members: [...prev.members, { name: '', age: '', relation: '' }],
    }));
  };

  const removeMember = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      members: prev.members.filter((_, i) => i !== index),
    }));
  };

  const handleGetLocation = () => {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData((prev) => ({
            ...prev,
            latitude: position.coords.latitude.toString(),
            longitude: position.coords.longitude.toString(),
          }));
        },
        (error) => {
          console.error('Geolocalisation refusee:', error);
        }
      );
    }
  };

  const canProceed = () => {
    if (step === 1) return formData.familyName && formData.contactPerson && formData.phoneNumber;
    if (step === 2) return formData.address && formData.gouvernorat && formData.ville;
    if (step === 3) return formData.numberOfMembers;
    if (step === 4) return formData.members.some((m) => m.name);
    return true;
  };

  const handleSubmit = () => {
    if (step === totalSteps) {
      setShowAIPrediction(true);
    }
  };

  const handleAIPredictionClose = async () => {
    try {
      // Save family to database
      const latitude = formData.latitude ? parseFloat(formData.latitude) : null;
      const longitude = formData.longitude ? parseFloat(formData.longitude) : null;
      
      console.log('[v0] Saving family with coordinates:', { latitude, longitude, gouvernorat: formData.gouvernorat });
      
      const familyToSave = {
        name: formData.familyName,
        referenceNumber: formData.referenceNumber,
        contactPerson: formData.contactPerson,
        phoneNumber: formData.phoneNumber,
        address: formData.address,
        gouvernorat: formData.gouvernorat,
        ville: formData.ville,
        codePostal: formData.codePostal,
        latitude: latitude || 0,
        longitude: longitude || 0,
        numberOfMembers: parseInt(formData.numberOfMembers) || 1,
        childrenUnder6: parseInt(formData.childrenUnder6) || 0,
        elderlyMembers: parseInt(formData.elderlyMembers) || 0,
        chronicDiseases: parseInt(formData.chronicDiseases) > 0,
        disabilities: parseInt(formData.disabilities) > 0,
        medicalNeeds: formData.medicalNeeds,
        notes: formData.notes,
        status: 'active' as const,
      };

      const response = await fetch('/api/families', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(familyToSave),
      });

      if (!response.ok) {
        throw new Error('Failed to save family');
      }

      const savedFamily = await response.json();
      toast({
        title: 'Succès',
        description: `La famille "${familyToSave.name}" a été créée avec succès.`,
      });

      setShowAIPrediction(false);
      
      // Trigger refresh in families list
      refreshFamilies();

      // Navigate back to families list
      setTimeout(() => {
        setCurrentPage('families');
      }, 500);
    } catch (error) {
      console.error('[v0] Error saving family:', error);
      toast({
        title: 'Erreur',
        description: 'Impossible de créer la famille. Veuillez réessayer.',
        variant: 'destructive',
      });
      setShowAIPrediction(false);
    }
  };

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-2xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => setCurrentPage('families')}
          className="flex items-center gap-2 text-primary hover:text-primary/90 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('families.title')}</span>
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {editMode ? t('family.edit') : t('family.create')}
          </h1>
          <p className="text-muted-foreground">
            {t('family.step') + step}: {
              [t('family.step1'), 'Localisation', t('family.step2'), t('family.step3'), t('family.step4'), t('family.step5')][step - 1]
            }
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-3">
            <span className="text-sm font-medium text-muted-foreground">
              {t('family.step')} {step}/{totalSteps}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {Math.round(progressPercent)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div className="bg-primary h-full transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
        </div>

        {/* Form Steps */}
        <form className="bg-card rounded-2xl p-6 shadow-sm border border-border mb-6 space-y-5" onSubmit={(e) => e.preventDefault()}>
          {/* Step 1: Administrative Info */}
          {step === 1 && (
            <div className="space-y-5">
              <AccessibleInputEnhanced
                id="familyName"
                label={t('family.familyName')}
                type="text"
                value={formData.familyName}
                onChange={(e) => handleInputChange('familyName', e.target.value)}
                placeholder={t('family.familyName')}
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              <AccessibleInputEnhanced
                id="referenceNumber"
                label={t('family.referenceNumber')}
                type="text"
                value={formData.referenceNumber}
                onChange={(e) => handleInputChange('referenceNumber', e.target.value)}
                placeholder={t('family.referenceNumber')}
                language="ar-TN"
                disabled
                className="bg-muted border-0 rounded-xl text-base"
              />
              <AccessibleInputEnhanced
                id="contactPerson"
                label={t('family.contactPerson')}
                type="text"
                value={formData.contactPerson}
                onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                placeholder={t('family.contactPerson')}
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              <AccessibleInputEnhanced
                id="phoneNumber"
                label={t('family.phoneNumber')}
                type="tel"
                value={formData.phoneNumber}
                onChange={(e) => handleInputChange('phoneNumber', e.target.value)}
                placeholder={t('family.phoneNumber')}
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              <AccessibleInputEnhanced
                id="address-step1"
                label={t('family.address')}
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder={t('family.address')}
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
            </div>
          )}

          {/* Step 2: Localisation */}
          {step === 2 && (
            <div className="space-y-5">
              <AccessibleInputEnhanced
                id="address-full"
                label="Adresse complete"
                type="text"
                value={formData.address}
                onChange={(e) => handleInputChange('address', e.target.value)}
                placeholder="Rue, quartier..."
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              <div className="grid grid-cols-2 gap-4">
                <AccessibleSelect
                  label="Gouvernorat"
                  options={gouvernorats.map((g) => ({ value: g, label: g }))}
                  value={formData.gouvernorat}
                  onChange={(e) => handleInputChange('gouvernorat', e.target.value)}
                  placeholder="Selectionner"
                  required
                  language="ar-TN"
                  className="bg-muted border-0 rounded-xl text-base"
                />
                <AccessibleInputEnhanced
                  id="ville"
                  label="Ville/Region"
                  type="text"
                  value={formData.ville}
                  onChange={(e) => handleInputChange('ville', e.target.value)}
                  placeholder="Ville..."
                  required
                  language="ar-TN"
                  className="bg-muted border-0 rounded-xl text-base"
                />
              </div>
              <AccessibleInputEnhanced
                id="codePostal"
                label="Code postal (optionnel)"
                type="text"
                value={formData.codePostal}
                onChange={(e) => handleInputChange('codePostal', e.target.value)}
                placeholder="ex. 1002"
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              {/* Map Picker Button */}
              <button
                type="button"
                onClick={() => setShowMapPicker(true)}
                className="w-full bg-muted hover:bg-muted/80 rounded-xl p-4 border border-dashed border-border flex items-center justify-center gap-3 py-12 transition-colors"
              >
                <Map className="w-6 h-6 text-primary" />
                <div className="text-center">
                  <p className="font-medium text-foreground">Sélectionner sur la carte</p>
                  <p className="text-xs text-muted-foreground">Cliquez pour ouvrir le sélecteur de localisation</p>
                </div>
              </button>
              <div className="grid grid-cols-2 gap-4">
                <AccessibleInputEnhanced
                  id="latitude"
                  label="Latitude"
                  type="number"
                  value={formData.latitude}
                  onChange={(e) => handleInputChange('latitude', e.target.value)}
                  placeholder="36.8065"
                  language="ar-TN"
                  className="bg-muted border-0 rounded-xl text-base"
                />
                <AccessibleInputEnhanced
                  id="longitude"
                  label="Longitude"
                  type="number"
                  value={formData.longitude}
                  onChange={(e) => handleInputChange('longitude', e.target.value)}
                  placeholder="10.1957"
                  language="ar-TN"
                  className="bg-muted border-0 rounded-xl text-base"
                />
              </div>
              {(!formData.latitude || !formData.longitude) && (
                <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex gap-2">
                  <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-amber-800">
                    <p className="font-medium">Localisation manquante</p>
                    <p className="text-xs mt-1">Veuillez entrer la latitude et longitude pour que la famille apparaisse sur la carte.</p>
                  </div>
                </div>
              )}
              <button
                type="button"
                onClick={handleGetLocation}
                className="w-full py-3 border border-primary text-primary rounded-xl font-medium hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
              >
                <Navigation className="w-5 h-5" />
                Utiliser ma position actuelle
              </button>
            </div>
          )}

          {/* Step 3: Social Situation */}
          {step === 3 && (
            <div className="space-y-5">
              <AccessibleInputEnhanced
                id="numberOfMembers"
                label={t('family.numberOfMembers')}
                type="number"
                value={formData.numberOfMembers}
                onChange={(e) => handleInputChange('numberOfMembers', e.target.value)}
                placeholder={t('family.numberOfMembers')}
                required
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              <div className="grid grid-cols-2 gap-4">
                <AccessibleInputEnhanced
                  id="childrenUnder6"
                  label={t('family.childrenUnder6')}
                  type="number"
                  value={formData.childrenUnder6}
                  onChange={(e) => handleInputChange('childrenUnder6', e.target.value)}
                  placeholder="0"
                  language="ar-TN"
                  className="bg-muted border-0 rounded-xl text-base"
                />
                <AccessibleInputEnhanced
                  id="elderlyMembers"
                  label={t('family.elderlyMembers')}
                  type="number"
                  value={formData.elderlyMembers}
                  onChange={(e) => handleInputChange('elderlyMembers', e.target.value)}
                  placeholder="0"
                  language="ar-TN"
                  className="bg-muted border-0 rounded-xl text-base"
                />
              </div>
              <AccessibleInputEnhanced
                id="chronicDiseases"
                label={t('family.chronicDiseases')}
                type="text"
                value={formData.chronicDiseases}
                onChange={(e) => handleInputChange('chronicDiseases', e.target.value)}
                placeholder={t('family.chronicDiseases')}
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
              <AccessibleInputEnhanced
                id="disabilities"
                label={t('family.disabilities')}
                type="text"
                value={formData.disabilities}
                onChange={(e) => handleInputChange('disabilities', e.target.value)}
                placeholder={t('family.disabilities')}
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base"
              />
            </div>
          )}

          {/* Step 4: Family Members */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-foreground">{t('family.members')}</h3>
              </div>
              {formData.members.map((member, idx) => (
                <div key={idx} className="p-4 bg-muted rounded-xl space-y-3">
                  <AccessibleInputEnhanced
                    id={`member-name-${idx}`}
                    label={`Nom du membre ${idx + 1}`}
                    type="text"
                    value={member.name}
                    onChange={(e) => handleMemberChange(idx, 'name', e.target.value)}
                    placeholder="Nom"
                    language="ar-TN"
                    className="bg-card border-0 rounded-lg text-base"
                  />
                  <div className="grid grid-cols-2 gap-3">
                    <AccessibleInputEnhanced
                      id={`member-age-${idx}`}
                      label="Age"
                      type="number"
                      value={member.age}
                      onChange={(e) => handleMemberChange(idx, 'age', e.target.value)}
                      placeholder="Age"
                      language="ar-TN"
                      className="bg-card border-0 rounded-lg text-base"
                    />
                    <AccessibleInputEnhanced
                      id={`member-relation-${idx}`}
                      label="Lien"
                      type="text"
                      value={member.relation}
                      onChange={(e) => handleMemberChange(idx, 'relation', e.target.value)}
                      placeholder="Lien"
                      language="ar-TN"
                      className="bg-card border-0 rounded-lg text-base"
                    />
                  </div>
                  {formData.members.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeMember(idx)}
                      className="w-full py-2 text-destructive hover:bg-destructive/10 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-4 h-4" />
                      Supprimer
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addMember}
                className="w-full py-3 border border-dashed border-primary text-primary rounded-xl font-medium hover:bg-primary/10 transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-5 h-5" />
                Ajouter un membre
              </button>
            </div>
          )}

          {/* Step 5: Medical Needs & Notes */}
          {step === 5 && (
            <div className="space-y-5">
              <AccessibleTextarea
                label={t('family.medicalNeeds')}
                value={formData.medicalNeeds}
                onChange={(e) => handleInputChange('medicalNeeds', e.target.value)}
                placeholder={t('family.medicalNeeds')}
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base h-24"
              />
              <AccessibleTextarea
                label={t('family.notes')}
                value={formData.notes}
                onChange={(e) => handleInputChange('notes', e.target.value)}
                placeholder={t('family.notes')}
                language="ar-TN"
                className="bg-muted border-0 rounded-xl text-base h-24"
              />
            </div>
          )}


        </form>

        {/* Buttons */}
        <div className="grid grid-cols-2 gap-4">
          {step > 1 && (
            <Button
              onClick={() => setStep(step - 1)}
              variant="outline"
              className="font-semibold py-3 rounded-xl text-base h-auto bg-transparent"
            >
              {t('family.previous')}
            </Button>
          )}
          <Button
            onClick={() => {
              if (canProceed()) {
                if (step < totalSteps) {
                  setStep(step + 1);
                } else {
                  handleSubmit();
                }
              }
            }}
            disabled={!canProceed()}
            className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-primary-foreground font-semibold py-3 rounded-xl text-base h-auto"
          >
            {step === totalSteps ? t('family.finish') : t('family.next')}
          </Button>
        </div>

        {/* Save Draft */}
        <button className="w-full mt-4 py-3 text-primary font-medium hover:bg-primary/10 rounded-xl transition-colors">
          {t('family.saveDraft')}
        </button>
      </div>

      <BottomNav />

      {/* Map Picker Modal */}
      {showMapPicker && (
        <MapPicker
          latitude={formData.latitude}
          longitude={formData.longitude}
          gouvernorat={formData.gouvernorat}
          onSelect={(lat, lng) => {
            setFormData((prev) => ({
              ...prev,
              latitude: lat.toString(),
              longitude: lng.toString(),
            }));
            setShowMapPicker(false);
          }}
          onClose={() => setShowMapPicker(false)}
        />
      )}

      {/* AI Prediction Modal */}
      <AIPredictionModal
        isOpen={showAIPrediction}
        onClose={handleAIPredictionClose}
        familyData={{
          numberOfMembers: parseInt(formData.numberOfMembers) || 0,
          childrenUnder6: parseInt(formData.childrenUnder6) || 0,
          elderlyMembers: parseInt(formData.elderlyMembers) || 0,
          chronicDiseases: parseInt(formData.chronicDiseases) > 0,
          disabilities: parseInt(formData.disabilities) > 0,
        }}
      />
    </div>
  );
}
