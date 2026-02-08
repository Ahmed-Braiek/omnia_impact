'use client';

import { useTranslation } from '@/hooks/use-translation';
import { AlertTriangle } from 'lucide-react';

interface PriorityBadgeProps {
  priority: 'critical' | 'high' | 'normal';
}

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  const t = useTranslation();

  const getPriorityColor = () => {
    switch (priority) {
      case 'critical':
        return 'bg-critical/20 text-critical border border-critical/30';
      case 'high':
        return 'bg-high/20 text-high border border-high/30';
      case 'normal':
        return 'bg-normal/20 text-normal border border-normal/30';
    }
  };

  const getPriorityLabel = () => {
    switch (priority) {
      case 'critical':
        return t('priority.critical');
      case 'high':
        return t('priority.high');
      case 'normal':
        return t('priority.normal');
    }
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${getPriorityColor()}`}
    >
      {priority === 'critical' && <AlertTriangle className="w-3 h-3" />}
      {getPriorityLabel()}
    </span>
  );
}
