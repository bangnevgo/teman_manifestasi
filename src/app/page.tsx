'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useAppStore } from '@/store/useAppStore';
import AppLayout from '@/components/teman-manifestasi/AppLayout';
import DashboardView from '@/components/teman-manifestasi/DashboardView';
import BlueprintView from '@/components/teman-manifestasi/BlueprintView';
import JournalView from '@/components/teman-manifestasi/JournalView';
import VisionBoardView from '@/components/teman-manifestasi/VisionBoardView';
import CoachChatView from '@/components/teman-manifestasi/CoachChatView';
import EvidenceLogView from '@/components/teman-manifestasi/EvidenceLogView';
import OnboardingModal from '@/components/teman-manifestasi/OnboardingModal';
import EmergencyDoubtModal from '@/components/teman-manifestasi/EmergencyDoubtModal';
import SettingsDialog from '@/components/teman-manifestasi/SettingsDialog';

export default function Home() {
  const { user, currentView, settings, setCurrentView } = useAppStore();
  const [showEmergencyDoubt, setShowEmergencyDoubt] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showOnboardingManual, setShowOnboardingManual] = useState(false);
  const mountedRef = useRef(false);
  const [mounted, setMounted] = useState(false);

  // Set theme via effect (side effect on external system)
  useEffect(() => {
    document.documentElement.className = `theme-${settings.theme}`;
  }, [settings.theme]);

  // Track client mount using callback ref pattern
  useEffect(() => {
    requestAnimationFrame(() => {
      mountedRef.current = true;
      setMounted(true);
    });
  }, []);

  const showOnboarding = showOnboardingManual || (mounted && !user.onboardingCompleted);

  const handleReOnboard = () => {
    setShowOnboardingManual(true);
  };

  const handleOnboardingClose = () => {
    setShowOnboardingManual(false);
    setCurrentView('blueprint');
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <DashboardView />;
      case 'blueprint':
        return <BlueprintView onReOnboard={handleReOnboard} />;
      case 'journal':
        return <JournalView />;
      case 'vision':
        return <VisionBoardView />;
      case 'coach':
        return <CoachChatView />;
      case 'evidence':
        return <EvidenceLogView />;
      default:
        return <DashboardView />;
    }
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: '#0f0720' }}>
        <div className="text-center">
          <span className="text-4xl block mb-4">✨</span>
          <p className="text-sm" style={{ color: '#a394bf' }}>
            Menyelaraskan Energi...
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <AppLayout onEmergencyDoubt={() => setShowEmergencyDoubt(true)} onSettings={() => setShowSettings(true)}>
        {renderView()}
      </AppLayout>

      {showOnboarding && <OnboardingModal onClose={handleOnboardingClose} />}
      {showEmergencyDoubt && <EmergencyDoubtModal onClose={() => setShowEmergencyDoubt(false)} />}
      {showSettings && <SettingsDialog onClose={() => setShowSettings(false)} />}
    </>
  );
}
