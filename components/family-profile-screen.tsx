'use client';

import { useState, useMemo, useEffect } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { MapPin, Phone, Users, Heart, FileText, ArrowLeft, Package } from 'lucide-react';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { PriorityBadge } from '@/components/priority-badge';
import { AIInsightsPanel } from '@/components/ai-insights-panel';
import { AIExplanationModal } from '@/components/ai-explanation-modal';
import { FamilyTimeline } from '@/components/family-timeline';
import { MOCK_FAMILIES, getFamilyById } from '@/data/mockFamilies';
import { MOCK_PACKS, getPackById } from '@/data/mockPacks';
import { AIScoreBadge } from '@/components/ai-score-badge';

const MOCK_FAMILY = {
  name: 'Sample Family',
  referenceNumber: '12345',
  location: 'Sample Location',
  phone: '123-456-7890',
  membersCount: 5,
  members: [
    { name: 'John Doe', age: 30, relation: 'Father' },
    { name: 'Jane Doe', age: 25, relation: 'Mother' },
  ],
  medicalNeeds: 'Sample Medical Needs',
  visits: [
    { date: '2023-01-01', aidType: 'Sample Aid', notes: 'Sample Notes' },
  ],
  selectedPacks: [
    { id: '1', name: 'Sample Pack', description: 'Sample Description' },
  ],
  notes: 'Sample Notes',
  id: '1',
  priority: 'critical',
};

function scoreToPriority(score: number): 'critical' | 'high' | 'normal' {
  if (score >= 80) return 'critical';
  if (score >= 60) return 'high';
  return 'normal';
}

export function FamilyProfileScreen({ familyId }: { familyId?: string }) {
  const { language, setCurrentPage, user } = useApp();
  const t = useTranslation();
  const [activeTab, setActiveTab] = useState<'overview' | 'visits' | 'aids' | 'packs' | 'notes' | 'timeline'>(
    'overview'
  );
  const [showAIModal, setShowAIModal] = useState(false);
  const [manuallyAdjusted, setManuallyAdjusted] = useState(false);
  const [apiFamilyData, setApiFamilyData] = useState<any>(null);
  const [apiLoading, setApiLoading] = useState(true);

  // Resolve family from API data or mock data as fallback
  const sharedFamily = useMemo(() => {
    if (apiFamilyData) return apiFamilyData;
    if (!familyId) return null;
    return getFamilyById(familyId) || null;
  }, [apiFamilyData, familyId]);

  // Calculate priority - MUST be before conditional returns (hooks rule)
  const priority = useMemo(() => {
    if (!sharedFamily) return 'normal' as const;
    return scoreToPriority(sharedFamily.aiScore);
  }, [sharedFamily]);

  // State for manual priority adjustments
  const [familyPriority, setFamilyPriority] = useState<'critical' | 'high' | 'normal'>('normal');
  
  // Update familyPriority when computed priority changes
  useEffect(() => {
    if (priority) {
      setFamilyPriority(priority);
    }
  }, [priority]);

  // Build display family object from shared data - MUST be before conditional returns
  const family = useMemo(() => {
    if (!sharedFamily) {
      return {
        id: '',
        name: '',
        referenceNumber: '',
        location: '',
        phone: '',
        priority: 'normal' as const,
        membersCount: 0,
        members: [],
        visits: [],
        medicalNeeds: '',
        notes: '',
        aiScore: 0,
        selectedPacks: [],
      };
    }
    return {
      id: sharedFamily.id,
      name: sharedFamily.name,
      referenceNumber: sharedFamily.referenceNumber,
      location: `${sharedFamily.address}, ${sharedFamily.ville}, ${sharedFamily.gouvernorat}`,
      phone: sharedFamily.phoneNumber,
      priority,
      membersCount: sharedFamily.numberOfMembers,
      members: [
        { name: sharedFamily.contactPerson, age: 0, relation: 'Contact principal' },
      ],
      visits: sharedFamily.lastVisit ? [
        { date: sharedFamily.lastVisit, aidType: 'Visite de suivi', notes: sharedFamily.notes },
      ] : [],
      medicalNeeds: sharedFamily.medicalNeeds,
      notes: sharedFamily.notes,
      aiScore: sharedFamily.aiScore,
      selectedPacks: MOCK_PACKS.slice(0, sharedFamily.aiScore >= 80 ? 3 : sharedFamily.aiScore >= 60 ? 2 : 1).map(p => ({
        id: p.id,
        name: p.name,
        description: p.description,
      })),
    };
  }, [sharedFamily, priority]);

  // Fetch family from API using ID
  useEffect(() => {
    const fetchFamily = async () => {
      if (!familyId) {
        setApiLoading(false);
        return;
      }
      try {
        const response = await fetch(`/api/families/${familyId}`);
        if (response.ok) {
          const data = await response.json();
          setApiFamilyData(data.data || data);
        } else {
          console.error('[v0] Family not found in API:', familyId);
        }
      } catch (error) {
        console.error('[v0] Error fetching family from API:', error);
      } finally {
        setApiLoading(false);
      }
    };
    fetchFamily();
  }, [familyId]);

  // Show error if family not found
  if (!apiLoading && !sharedFamily) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center max-w-md">
          <h2 className="text-2xl font-bold text-foreground mb-3">Famille non trouvée</h2>
          <p className="text-muted-foreground mb-6">La famille avec l'ID "{familyId}" n'existe pas ou a été supprimée.</p>
          <button
            onClick={() => setCurrentPage('families')}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Retour aux familles
          </button>
        </div>
      </div>
    );
  }

  // Show loading state while fetching from API
  if (apiLoading && familyId) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
          <p className="mt-4 text-muted-foreground">Chargement des détails de la famille...</p>
        </div>
      </div>
    );
  }

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      {/* Content */}
      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => setCurrentPage('families')}
          className="flex items-center gap-2 text-primary hover:text-primary/90 font-medium mb-6 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>{t('families.title')}</span>
        </button>

        {/* Header Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-border mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                {family.name}
              </h1>
              <div className="flex items-center gap-2 text-muted-foreground mb-4">
                <span className="text-sm font-medium">
                  {family.referenceNumber}
                </span>
              </div>
              <PriorityBadge priority={family.priority} />
            </div>
          </div>

          {/* Quick Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-border">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {t('family.location')}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {family.location}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {t('family.contactPerson')}
                </p>
                <p className="text-sm font-medium text-foreground">{family.phone}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
              <div>
                <p className="text-xs text-muted-foreground font-medium">
                  {t('family.members')}
                </p>
                <p className="text-sm font-medium text-foreground">
                  {family.membersCount} personnes
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {(
            [
              { id: 'overview', label: t('family.overview') },
              { id: 'visits', label: t('family.visitHistory') },
              { id: 'aids', label: t('family.aidsReceived') },
              { id: 'packs', label: 'Packs' },
              { id: 'timeline', label: t('timeline.title') },
              { id: 'notes', label: t('family.notes') },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl font-medium text-sm whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-white text-foreground border border-border hover:bg-muted'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* AI Insights Panel */}
            <AIInsightsPanel
              priority={familyPriority}
              onViewDetails={() => setShowAIModal(true)}
              onManualAdjustment={(newPriority) => {
                setFamilyPriority(newPriority);
                setManuallyAdjusted(true);
              }}
              isAdministrator={user?.role === 'administrator'}
              manuallyAdjusted={manuallyAdjusted}
            />

            {/* Family Members */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <h3 className="text-lg font-bold text-foreground mb-4">
                {t('family.members')}
              </h3>
              <div className="space-y-3">
                {family.members.map((member, idx) => (
                  <div
                    key={idx}
                    className="p-4 bg-muted rounded-xl flex items-center justify-between"
                  >
                    <div>
                      <p className="font-medium text-foreground">{member.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {member.age} ans • {member.relation}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Medical Needs */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
              <div className="flex items-start gap-3 mb-3">
                <Heart className="w-5 h-5 text-critical flex-shrink-0 mt-1" />
                <h3 className="text-lg font-bold text-foreground">
                  {t('family.medicalNeeds')}
                </h3>
              </div>
              <p className="text-foreground bg-muted p-4 rounded-xl">
                {family.medicalNeeds}
              </p>
            </div>
          </div>
        )}

        {activeTab === 'visits' && (
          <div className="space-y-4">
            {family.visits.map((visit, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-5 shadow-sm border border-border"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-foreground">{visit.date}</p>
                    <p className="text-sm text-muted-foreground">
                      {visit.aidType}
                    </p>
                  </div>
                </div>
                <p className="text-sm bg-muted p-3 rounded-lg text-foreground">
                  {visit.notes}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'aids' && (
          <div className="space-y-4">
            {family.visits.map((visit, idx) => (
              <div
                key={idx}
                className="p-4 bg-muted rounded-xl border border-border"
              >
                <p className="font-medium text-foreground">{visit.aidType}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {visit.date}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'packs' && (
          <div className="space-y-4">
            <div className="flex items-start gap-3 mb-4">
              <Package className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  Packs choisis / Packs nécessaires
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Packs d'aide sélectionnés pour cette famille
                </p>
              </div>
            </div>

            {family.selectedPacks && family.selectedPacks.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {family.selectedPacks.map((pack) => (
                  <div
                    key={pack.id}
                    className="bg-white rounded-xl p-5 border-2 border-primary shadow-sm hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-3 mb-2">
                      <Package className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground">{pack.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {pack.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-muted rounded-xl p-6 text-center border-2 border-dashed border-border">
                <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-foreground font-medium">Aucun pack sélectionné</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Aucun pack n'a été défini pour cette famille.
                </p>
              </div>
            )}
          </div>
        )}

        {activeTab === 'timeline' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <FamilyTimeline />
          </div>
        )}

        {activeTab === 'notes' && (
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-border">
            <p className="text-foreground whitespace-pre-wrap">{family.notes}</p>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
          <Button
            onClick={() => setCurrentPage(`visit-log-${family.id}`)}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-xl text-base h-auto"
          >
            {t('family.logVisit')}
          </Button>
          <Button
            onClick={() => setCurrentPage(`edit-family-${family.id}`)}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold py-3 rounded-xl text-base h-auto"
          >
            {t('family.editFamily')}
          </Button>
        </div>
      </div>

      <BottomNav />

      {/* AI Explanation Modal */}
      <AIExplanationModal
        isOpen={showAIModal}
        onClose={() => setShowAIModal(false)}
        familyId={family.id}
      />
    </div>
  );
}
