'use client';

import { AppProvider, useApp } from '@/app/context';
import { MainLayoutWrapper } from '@/components/main-layout-wrapper';
import { LoginScreen } from '@/components/login-screen';
import { FamilyListScreen } from '@/components/family-list-screen';
import { FamilyProfileScreen } from '@/components/family-profile-screen';
import { FamilyFormScreen } from '@/components/family-form-screen';
import { VisitLogScreen } from '@/components/visit-log-screen';
import { HeroDashboardScreen } from '@/components/hero-dashboard-screen';
import { MapScreen as MapScreenPhase3 } from '@/components/map-screen';
import { RoutePlanningScreen } from '@/components/route-planning-screen';
import { TourneeCreationScreen } from '@/components/tournee-creation-screen';
import { ImpactDashboardScreen } from '@/components/impact-dashboard-screen';
import { VolunteersScreen } from '@/components/volunteers-screen';
import { AlertsScreen } from '@/components/alerts-screen';
import { TrustGovernanceScreen } from '@/components/trust-governance-screen';
import { SettingsScreen } from '@/components/settings-screen';
import { ArticlesScreen } from '@/components/articles-screen';
import { PacksManagementScreen } from '@/components/packs-management-screen';
import {
  DashboardScreen,
  ProfileScreen,
} from '@/components/placeholder-screens';

// Mock tournee data - replace with context/state management
const MOCK_TOURNEE = [
  { id: '1', name: 'Famille Ben Ali', address: 'Rue de la République, Tunis', priority: 'critical' as const },
  { id: '2', name: 'Famille Trabelsi', address: 'Avenue Habib Bourguiba', priority: 'high' as const },
  { id: '3', name: 'Famille Saïdi', address: 'La Marsa, Tunis', priority: 'normal' as const },
];

function AppContent() {
  const { isLoggedIn, currentPage } = useApp();

  // Not logged in - show login (rendered without MainLayoutWrapper, see Page below)
  if (!isLoggedIn) {
    return null;
  }

  // Route based on current page
  if (currentPage === 'families') {
    return <FamilyListScreen />;
  }

  if (currentPage.startsWith('family-')) {
    const familyId = currentPage.replace('family-', '');
    return <FamilyProfileScreen familyId={familyId} />;
  }

  if (currentPage === 'create-family') {
    return <FamilyFormScreen editMode={false} />;
  }

  if (currentPage.startsWith('edit-family-')) {
    const familyId = currentPage.replace('edit-family-', '');
    return <FamilyFormScreen editMode={true} />;
  }

  if (currentPage.startsWith('visit-log-')) {
    const familyId = currentPage.replace('visit-log-', '');
    
    // Find current family in tournee
    const currentIndex = MOCK_TOURNEE.findIndex(f => f.id === familyId);
    const currentFamily = MOCK_TOURNEE[currentIndex];
    const nextFamily = currentIndex < MOCK_TOURNEE.length - 1 ? MOCK_TOURNEE[currentIndex + 1] : null;
    
    return (
      <VisitLogScreen 
        familyId={familyId}
        familyName={currentFamily?.name || 'Famille inconnue'}
        familyAddress={currentFamily?.address || 'Adresse non spécifiée'}
        nextFamilyId={nextFamily?.id}
        nextFamilyName={nextFamily?.name}
        nextFamilyAddress={nextFamily?.address}
        isLastVisit={!nextFamily}
        tourneeId="tour-001"
      />
    );
  }

  if (currentPage === 'dashboard') {
    return <HeroDashboardScreen />;
  }

  if (currentPage === 'map') {
    return <MapScreenPhase3 />;
  }

  if (currentPage === 'routes') {
    return <RoutePlanningScreen />;
  }

  if (currentPage === 'create-tournee') {
    return <TourneeCreationScreen />;
  }

  if (currentPage === 'impact') {
    return <ImpactDashboardScreen />;
  }

  if (currentPage === 'volunteers') {
    return <VolunteersScreen />;
  }

  if (currentPage === 'alerts') {
    return <AlertsScreen />;
  }

  if (currentPage === 'trust') {
    return <TrustGovernanceScreen />;
  }

  if (currentPage === 'settings') {
    return <SettingsScreen />;
  }

  if (currentPage === 'articles') {
    return <ArticlesScreen />;
  }

  if (currentPage === 'packs' || currentPage === 'packs-management') {
    return <PacksManagementScreen />;
  }

  if (currentPage === 'accounts') {
    // Placeholder for accounts/roles management
    return <DashboardScreen />;
  }

  if (currentPage === 'profile') {
    return <ProfileScreen />;
  }

  return <HeroDashboardScreen />;
}

function AuthGate() {
  const { isLoggedIn } = useApp();

  if (!isLoggedIn) {
    return <LoginScreen />;
  }

  return (
    <MainLayoutWrapper>
      <AppContent />
    </MainLayoutWrapper>
  );
}

export default function Page() {
  return (
    <AppProvider>
      <AuthGate />
    </AppProvider>
  );
}
