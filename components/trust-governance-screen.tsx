'use client';

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { Shield, Lock, Users, CheckCircle, AlertCircle, Eye } from 'lucide-react';

interface ActivityLog {
  id: string;
  action: string;
  actor: string;
  timestamp: string;
  details: string;
}

const MOCK_ACTIVITY: ActivityLog[] = [
  {
    id: '1',
    action: 'visit_added',
    actor: 'Khaled',
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString(),
    details: 'Famille Ahmed - Visite effectuée',
  },
  {
    id: '2',
    action: 'priority_adjusted',
    actor: 'Fatima',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    details: 'Famille Hassan - Priorité ajustée de Normal à Élevée',
  },
  {
    id: '3',
    action: 'family_created',
    actor: 'Mohammed',
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    details: 'Nouvelle famille ajoutée au système',
  },
  {
    id: '4',
    action: 'visit_added',
    actor: 'Aïcha',
    timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    details: 'Famille Zahira - Visite de suivi médical',
  },
];

function getActionIcon(action: string) {
  switch (action) {
    case 'visit_added':
      return <CheckCircle className="w-5 h-5 text-success" />;
    case 'priority_adjusted':
      return <AlertCircle className="w-5 h-5 text-primary" />;
    case 'family_created':
      return <Users className="w-5 h-5 text-secondary" />;
    default:
      return <Eye className="w-5 h-5 text-muted-foreground" />;
  }
}

function formatActivityTime(timestamp: string) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

  if (diffHours < 1) {
    const diffMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    return `Il y a ${diffMinutes}m`;
  }
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  const diffDays = Math.floor(diffHours / 24);
  return `Il y a ${diffDays}j`;
}

export function TrustGovernanceScreen() {
  const { language } = useApp();
  const t = useTranslation();

  const ethicsStatements = [
    t('trust.statement1'),
    t('trust.statement2'),
    t('trust.statement3'),
    t('trust.statement4'),
  ];

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('trust.title')}
        </h1>
        <p className="text-muted-foreground mb-8">
          Transparence, éthique et responsabilité dans nos opérations
        </p>

        {/* Data Ethics Panel */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            {t('trust.ethicsPanel')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ethicsStatements.map((statement, i) => (
              <div
                key={i}
                className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-6 border border-primary/20"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <p className="text-sm text-foreground font-medium">{statement}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Governance & Access */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Users className="w-6 h-6 text-secondary" />
            {t('trust.governance')}
          </h2>
          <div className="bg-white rounded-2xl shadow-sm border border-border overflow-hidden">
            {/* Admin Role */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-foreground text-lg">
                  {t('trust.admin')}
                </h3>
                <span className="text-xs font-semibold bg-primary/20 text-primary px-3 py-1 rounded-full">
                  Accès complet
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {t('trust.adminDesc')}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                {[
                  'Voir toutes les familles',
                  'Éditer les données',
                  'Gérer les bénévoles',
                  'Ajuster les priorités',
                  'Voir les rapports',
                  'Exporter les données',
                  'Gérer les paramètres',
                  'Accès à l\'IA',
                ].map((perm, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-foreground">{perm}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Volunteer Role */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h3 className="font-bold text-foreground text-lg">
                  {t('volunteer.volunteer')}
                </h3>
                <span className="text-xs font-semibold bg-secondary/20 text-secondary px-3 py-1 rounded-full">
                  Accès limité
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                {t('trust.volunteerDesc')}
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                {[
                  'Voir les familles assignées',
                  'Enregistrer des visites',
                  'Ajouter des aides',
                  'Écrire des notes',
                  'Voir l\'historique',
                  'Voir les alertes',
                  'Planifier des tournées',
                  'Voir mon profil',
                ].map((perm, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2"
                  >
                    <CheckCircle className="w-4 h-4 text-success flex-shrink-0" />
                    <span className="text-foreground">{perm}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Activity & Transparency */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <Eye className="w-6 h-6 text-success" />
            {t('trust.activity')}
          </h2>
          <div className="bg-white rounded-2xl shadow-sm border border-border p-6">
            <p className="text-sm text-muted-foreground mb-6">
              Enregistrement automatique de toutes les modifications importantes pour
              assurer la transparence et la traçabilité.
            </p>
            <div className="space-y-3">
              {MOCK_ACTIVITY.map((log) => (
                <div
                  key={log.id}
                  className="flex items-start gap-4 p-4 rounded-lg bg-background hover:bg-muted/50 transition-colors"
                >
                  <div className="flex-shrink-0 mt-1">
                    {getActionIcon(log.action)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p className="font-medium text-foreground">
                        {log.action === 'visit_added' && t('trust.visitAdded')}
                        {log.action === 'priority_adjusted' &&
                          t('trust.priorityAdjusted')}
                        {log.action === 'family_created' && t('trust.familyCreated')}
                        {log.actor && ` ${log.actor}`}
                      </p>
                      <span className="text-xs text-muted-foreground flex-shrink-0">
                        {formatActivityTime(log.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground">{log.details}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Data Security */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
          <div className="flex items-start gap-4">
            <Lock className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">
                Sécurité des données
              </h3>
              <p className="text-sm text-foreground mb-3">
                Nous prenons la protection des données très au sérieux:
              </p>
              <ul className="text-sm text-foreground space-y-1">
                <li>✓ Chiffrement des données sensibles</li>
                <li>✓ Accès contrôlé par rôle (RBAC)</li>
                <li>✓ Audit trail complet de toutes les actions</li>
                <li>✓ Conformité avec les standards humanitaires</li>
                <li>✓ Sauvegardes régulières et restauration testée</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
