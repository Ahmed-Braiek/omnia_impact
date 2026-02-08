import { useApp } from '@/app/context';
import { t } from '@/lib/i18n';

export function useTranslation() {
  const { language } = useApp();

  return (key: string) => t(key, language);
}
