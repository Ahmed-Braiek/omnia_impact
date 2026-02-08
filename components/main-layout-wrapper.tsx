'use client';

import { ReactNode } from 'react';
import { useApp } from '@/app/context';
import { AccessibilityPanel } from '@/components/accessible/accessibility-panel';
import { GlobalAccessibilityPanel } from '@/components/accessible/global-accessibility-panel';

export function MainLayoutWrapper({ children }: { children: ReactNode }) {
  const { accessibilityPanelOpen, setAccessibilityPanelOpen } = useApp();

  return (
    <div className="w-screen min-h-screen overflow-x-hidden bg-background">
      {/* Mobile layout: full width with bottom nav spacing */}
      {/* Tablet+ layout: offset for fixed sidebar */}
      <div className="w-full min-h-screen md:ml-64 md:w-[calc(100%-256px)]">
        {children}
      </div>

      {/* Accessibility Panel */}
      <AccessibilityPanel
        isOpen={accessibilityPanelOpen}
        onClose={() => setAccessibilityPanelOpen(false)}
      />

      {/* Global Accessibility Panel with Page Reader and Voice Controls */}
      <GlobalAccessibilityPanel />
    </div>
  );
}
