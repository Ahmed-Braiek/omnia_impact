'use client';

import { useState } from 'react';
import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { Users, Award, MapPin, Heart } from 'lucide-react';

interface Volunteer {
  id: string;
  name: string;
  role: 'volunteer' | 'coordinator';
  status: 'active' | 'inactive';
  visitsCompleted: number;
  familiesAided: number;
  campaignsParticipated: number;
  joinDate: string;
}

const MOCK_VOLUNTEERS: Volunteer[] = [
  {
    id: '1',
    name: 'Khaled',
    role: 'coordinator',
    status: 'active',
    visitsCompleted: 45,
    familiesAided: 23,
    campaignsParticipated: 8,
    joinDate: '2023-06-15',
  },
  {
    id: '2',
    name: 'Fatima',
    role: 'volunteer',
    status: 'active',
    visitsCompleted: 28,
    familiesAided: 16,
    campaignsParticipated: 5,
    joinDate: '2023-09-22',
  },
  {
    id: '3',
    name: 'Mohammed',
    role: 'volunteer',
    status: 'active',
    visitsCompleted: 32,
    familiesAided: 19,
    campaignsParticipated: 6,
    joinDate: '2023-07-10',
  },
  {
    id: '4',
    name: 'Aïcha',
    role: 'volunteer',
    status: 'active',
    visitsCompleted: 18,
    familiesAided: 11,
    campaignsParticipated: 3,
    joinDate: '2024-01-15',
  },
  {
    id: '5',
    name: 'Olivier',
    role: 'volunteer',
    status: 'inactive',
    visitsCompleted: 15,
    familiesAided: 8,
    campaignsParticipated: 2,
    joinDate: '2023-11-30',
  },
];

export function VolunteersScreen() {
  const { language } = useApp();
  const t = useTranslation();
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('volunteer.title')}
        </h1>
        <p className="text-muted-foreground mb-8">
          {t('volunteer.list')}
        </p>

        {/* Recognition Message */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6 border border-primary/20 mb-8 flex items-start gap-4">
          <Heart className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
          <p className="text-foreground font-medium">
            {t('volunteer.recognition')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Volunteer List */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
              {MOCK_VOLUNTEERS.map((volunteer) => (
                <button
                  key={volunteer.id}
                  onClick={() => setSelectedVolunteer(volunteer)}
                  className={`w-full p-4 border-b border-border hover:bg-background transition-colors text-left ${
                    selectedVolunteer?.id === volunteer.id ? 'bg-primary/10' : ''
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-foreground">
                      {volunteer.name}
                    </span>
                    <div
                      className={`w-2 h-2 rounded-full ${
                        volunteer.status === 'active'
                          ? 'bg-success'
                          : 'bg-muted-foreground'
                      }`}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {volunteer.role === 'coordinator'
                      ? t('volunteer.coordinator')
                      : t('volunteer.volunteer')}
                  </span>
                  {volunteer.status === 'active' &&
                    new Date().getMonth() ===
                      new Date(volunteer.joinDate).getMonth() && (
                      <div className="mt-2 text-xs bg-success/10 text-success px-2 py-1 rounded-full w-fit">
                        {t('volunteer.activeBadge')}
                      </div>
                    )}
                </button>
              ))}
            </div>
          </div>

          {/* Volunteer Profile Detail */}
          <div className="lg:col-span-2">
            {selectedVolunteer ? (
              <div className="space-y-6">
                {/* Header */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-foreground mb-2">
                        {selectedVolunteer.name}
                      </h2>
                      <p className="text-muted-foreground mb-3">
                        {selectedVolunteer.role === 'coordinator'
                          ? t('volunteer.coordinator')
                          : t('volunteer.volunteer')}
                      </p>
                      <div className="flex items-center gap-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            selectedVolunteer.status === 'active'
                              ? 'bg-success/10 text-success'
                              : 'bg-muted text-muted-foreground'
                          }`}
                        >
                          {selectedVolunteer.status === 'active'
                            ? t('volunteer.active')
                            : t('volunteer.inactive')}
                        </span>
                      </div>
                    </div>
                    <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center">
                      <Users className="w-8 h-8 text-primary" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Membre depuis{' '}
                    {new Date(selectedVolunteer.joinDate).toLocaleDateString(
                      'fr-FR'
                    )}
                  </p>
                </div>

                {/* Contributions */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-border">
                  <h3 className="text-lg font-bold text-foreground mb-6">
                    {t('volunteer.contributions')}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-background rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-primary mb-1">
                        {selectedVolunteer.visitsCompleted}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t('volunteer.visitsCompleted')}
                      </p>
                    </div>
                    <div className="bg-background rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-high mb-1">
                        {selectedVolunteer.familiesAided}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t('volunteer.familiesAided')}
                      </p>
                    </div>
                    <div className="bg-background rounded-lg p-4 text-center">
                      <div className="text-3xl font-bold text-secondary mb-1">
                        {selectedVolunteer.campaignsParticipated}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {t('volunteer.campaignsParticipated')}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Achievement Section */}
                {selectedVolunteer.visitsCompleted >= 25 && (
                  <div className="bg-gradient-to-r from-secondary/10 to-primary/10 rounded-2xl p-6 border border-secondary/20">
                    <div className="flex items-center gap-3">
                      <Award className="w-8 h-8 text-secondary flex-shrink-0" />
                      <div>
                        <h4 className="font-bold text-foreground mb-1">
                          Contributeur reconnu
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Pour plus de 25 visites réalisées avec dévouement
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-12 shadow-sm border border-border flex flex-col items-center justify-center h-96">
                <Users className="w-16 h-16 text-muted-foreground mb-4" />
                <p className="text-foreground font-medium">
                  Sélectionnez un bénévole
                </p>
                <p className="text-muted-foreground text-sm">
                  pour voir ses contributions
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
