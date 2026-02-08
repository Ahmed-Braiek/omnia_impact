'use client';

import { useApp } from '@/app/context';
import { useTranslation } from '@/hooks/use-translation';
import { Button } from '@/components/ui/button';
import { TopBar } from '@/components/top-bar';
import { BottomNav } from '@/components/bottom-nav';
import { AlertCircle, Heart, Stethoscope, ChevronRight } from 'lucide-react';

interface Alert {
  id: string;
  familyId: string;
  type: 'noVisit' | 'medical' | 'critical';
  familyName: string;
  priority: 'critical' | 'high' | 'normal';
  message: string;
  suggestedAction: string;
  createdAt: string;
}

const MOCK_ALERTS: Alert[] = [
  {
    id: '1',
    familyId: '1',
    type: 'critical',
    familyName: 'Famille Ahmed',
    priority: 'critical',
    message: 'Cas critique détecté par l\'IA - situation urgente',
    suggestedAction: 'Visite prioritaire dans les 24 heures',
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    familyId: '5',
    type: 'noVisit',
    familyName: 'Famille Hassan',
    priority: 'high',
    message: 'Famille non visitée depuis 60 jours',
    suggestedAction: 'Prévoir une visite de suivi cette semaine',
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    familyId: '4',
    type: 'medical',
    familyName: 'Famille Zahira',
    priority: 'high',
    message: 'Suivi médical recommandé - enfant malade',
    suggestedAction: 'Coordonner avec centre médical local',
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    familyId: '2',
    type: 'noVisit',
    familyName: 'Famille Dounia',
    priority: 'normal',
    message: 'Visite de suivi régulier recommandée',
    suggestedAction: 'Planifier une visite lors de la prochaine tournée',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

function getAlertIcon(type: Alert['type']) {
  switch (type) {
    case 'critical':
      return AlertCircle;
    case 'medical':
      return Stethoscope;
    case 'noVisit':
      return Heart;
    default:
      return AlertCircle;
  }
}

function getAlertColor(priority: Alert['priority']) {
  switch (priority) {
    case 'critical':
      return 'bg-critical/10 border-critical/20 text-critical';
    case 'high':
      return 'bg-high/10 border-high/20 text-high';
    case 'normal':
      return 'bg-normal/10 border-normal/20 text-normal';
    default:
      return 'bg-muted/10';
  }
}

function formatTime(dateString: string) {
  const date = new Date(dateString);
  const now = new Date();
  const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

  if (diffHours < 1) return 'Il y a moins d\'une heure';
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `Il y a ${diffDays}j`;
  return date.toLocaleDateString('fr-FR');
}

export function AlertsScreen() {
  const { language, setCurrentPage, setFocusedFamilyId } = useApp();
  const t = useTranslation();

  const criticalAlerts = MOCK_ALERTS.filter(a => a.priority === 'critical');
  const activeAlerts = MOCK_ALERTS.length;

  return (
    <div
      dir={language === 'ar' ? 'rtl' : 'ltr'}
      className="min-h-screen bg-background pb-24 md:pb-8"
    >
      <TopBar />

      <div className="px-4 pt-6 pb-8 max-w-4xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
          {t('alerts.title')}
        </h1>
        <p className="text-muted-foreground mb-8">
          {activeAlerts} {t('alerts.active')} - Restez informé des situations qui
          nécessitent votre attention
        </p>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
            <div className="text-3xl font-bold text-critical mb-1">
              {criticalAlerts.length}
            </div>
            <p className="text-sm text-muted-foreground">Cas critiques urgents</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
            <div className="text-3xl font-bold text-high mb-1">
              {MOCK_ALERTS.filter(a => a.priority === 'high').length}
            </div>
            <p className="text-sm text-muted-foreground">Situations à risque</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-border">
            <div className="text-3xl font-bold text-normal mb-1">
              {MOCK_ALERTS.filter(a => a.priority === 'normal').length}
            </div>
            <p className="text-sm text-muted-foreground">Suivi régulier</p>
          </div>
        </div>

        {/* Critical Alerts Section */}
        {criticalAlerts.length > 0 && (
          <div className="mb-8">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-critical" />
              Priorité urgente
            </h2>
            <div className="space-y-4">
              {criticalAlerts.map((alert) => {
                const Icon = getAlertIcon(alert.type);
                return (
                  <div
                    key={alert.id}
                    className={`rounded-2xl p-6 border bg-critical/5 border-critical/20`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      <div className="w-12 h-12 rounded-lg bg-critical/20 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-critical" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-foreground mb-1">
                          {alert.familyName}
                        </h3>
                        <p className="text-sm text-foreground mb-2">
                          {alert.message}
                        </p>
                        <div className="flex items-center gap-2 mb-3">
                          <span className="text-xs bg-critical text-white px-2 py-1 rounded-full font-medium">
                            {t('alerts.priority')}: {t('priority.critical')}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {formatTime(alert.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 mb-4 border border-critical/10">
                      <p className="text-xs font-semibold text-muted-foreground uppercase mb-1">
                        {t('alerts.suggestedAction')}
                      </p>
                      <p className="text-sm text-foreground">{alert.suggestedAction}</p>
                    </div>
                    <div className="flex gap-3">
                      <Button
                        onClick={() => {
                          setFocusedFamilyId(alert.familyId);
                          setCurrentPage('map');
                        }}
                        className="flex-1 bg-critical hover:bg-critical/90 text-white"
                      >
                        {t('dashboard.viewOnMap')}
                      </Button>
                      <Button
                        onClick={() => setCurrentPage(`family-${alert.familyId}`)}
                        variant="outline"
                        className="flex-1"
                      >
                        {t('alerts.viewFamily')}
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Other Alerts Section */}
        {MOCK_ALERTS.filter(a => a.priority !== 'critical').length > 0 && (
          <div>
            <h2 className="text-lg font-bold text-foreground mb-4">
              Autres alertes
            </h2>
            <div className="space-y-3">
              {MOCK_ALERTS.filter(a => a.priority !== 'critical').map((alert) => {
                const Icon = getAlertIcon(alert.type);
                const colorClass = getAlertColor(alert.priority);
                return (
                  <button
                    key={alert.id}
                    onClick={() => {
                      setFocusedFamilyId(alert.familyId);
                      setCurrentPage('map');
                    }}
                    className={`w-full rounded-xl p-4 border transition-all hover:shadow-md text-left ${colorClass}`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 min-w-0 flex-1">
                        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-foreground mb-1">
                            {alert.familyName}
                          </p>
                          <p className="text-sm text-foreground/80">
                            {alert.message}
                          </p>
                          <p className="text-xs opacity-70 mt-2">
                            {formatTime(alert.createdAt)}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 flex-shrink-0 ml-2" />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
