'use client';

import { useState } from 'react';
import { useSpeechSynthesis } from '@/hooks/use-speech-synthesis';
import { Button } from '@/components/ui/button';
import { Volume2, Zap } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';

interface VoiceSettingsProps {
  showTriggerButton?: boolean;
  compact?: boolean;
}

/**
 * Voice settings component for controlling speech synthesis parameters
 * Allows users to adjust rate and pitch for text-to-speech
 */
export function VoiceSettings({
  showTriggerButton = true,
  compact = false,
}: VoiceSettingsProps) {
  const { currentRate, setRate, currentPitch, setPitch } = useSpeechSynthesis();
  const [isOpen, setIsOpen] = useState(false);

  const translations = {
    ar: {
      title: 'إعدادات الصوت',
      description: 'اضبط سرعة ومعدل الصوت',
      rate: 'السرعة',
      pitch: 'طبقة الصوت',
      slow: 'بطيء',
      normal: 'عادي',
      fast: 'سريع',
      low: 'منخفض',
      high: 'مرتفع',
    },
    fr: {
      title: 'Paramètres vocaux',
      description: 'Ajustez la vitesse et le ton de la voix',
      rate: 'Vitesse',
      pitch: 'Hauteur de la voix',
      slow: 'Lent',
      normal: 'Normal',
      fast: 'Rapide',
      low: 'Bas',
      high: 'Haut',
    },
    en: {
      title: 'Voice Settings',
      description: 'Adjust speech rate and pitch',
      rate: 'Speech Rate',
      pitch: 'Voice Pitch',
      slow: 'Slow',
      normal: 'Normal',
      fast: 'Fast',
      low: 'Low',
      high: 'High',
    },
  };

  const lang = 'en' as const;
  const t = translations[lang];

  if (!showTriggerButton) {
    return (
      <div className="w-full space-y-6 p-4">
        {/* Rate Control */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium flex items-center gap-2">
              <Zap className="w-4 h-4" />
              {t.rate}
            </label>
            <span className="text-xs text-muted-foreground">
              {currentRate.toFixed(2)}x
            </span>
          </div>
          <Slider
            value={[currentRate]}
            onValueChange={(value) => setRate(value[0])}
            min={0.5}
            max={2}
            step={0.1}
            className="w-full"
            aria-label={t.rate}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t.slow}</span>
            <span>{t.normal}</span>
            <span>{t.fast}</span>
          </div>
        </div>

        {/* Pitch Control */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              {t.pitch}
            </label>
            <span className="text-xs text-muted-foreground">
              {currentPitch.toFixed(2)}x
            </span>
          </div>
          <Slider
            value={[currentPitch]}
            onValueChange={(value) => setPitch(value[0])}
            min={0.5}
            max={2}
            step={0.1}
            className="w-full"
            aria-label={t.pitch}
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>{t.low}</span>
            <span>{t.normal}</span>
            <span>{t.high}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size={compact ? 'sm' : 'default'}
          className="gap-2 bg-transparent"
          title={t.title}
          aria-label={t.title}
        >
          <Volume2 className="w-4 h-4" />
          {!compact && <span className="text-xs">Settings</span>}
        </Button>
      </DialogTrigger>

      <DialogContent className="w-full max-w-sm">
        <DialogHeader>
          <DialogTitle>{t.title}</DialogTitle>
          <DialogDescription>{t.description}</DialogDescription>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* Rate Control */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium flex items-center gap-2">
                <Zap className="w-4 h-4" />
                {t.rate}
              </label>
              <span className="text-xs text-muted-foreground">
                {currentRate.toFixed(2)}x
              </span>
            </div>
            <Slider
              value={[currentRate]}
              onValueChange={(value) => setRate(value[0])}
              min={0.5}
              max={2}
              step={0.1}
              className="w-full"
              aria-label={t.rate}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{t.slow}</span>
              <span>{t.normal}</span>
              <span>{t.fast}</span>
            </div>
          </div>

          {/* Pitch Control */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium flex items-center gap-2">
                <Volume2 className="w-4 h-4" />
                {t.pitch}
              </label>
              <span className="text-xs text-muted-foreground">
                {currentPitch.toFixed(2)}x
              </span>
            </div>
            <Slider
              value={[currentPitch]}
              onValueChange={(value) => setPitch(value[0])}
              min={0.5}
              max={2}
              step={0.1}
              className="w-full"
              aria-label={t.pitch}
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>{t.low}</span>
              <span>{t.normal}</span>
              <span>{t.high}</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
