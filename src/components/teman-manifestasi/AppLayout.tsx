'use client';

import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import Sidebar from './Sidebar';
import Header from './Header';
import {
  Home,
  FileText,
  PenLine,
  Image,
  MessageCircle,
  BookOpen,
} from 'lucide-react';

const mobileNavItems = [
  { view: 'dashboard', icon: Home },
  { view: 'blueprint', icon: FileText },
  { view: 'journal', icon: PenLine },
  { view: 'vision', icon: Image },
  { view: 'coach', icon: MessageCircle },
  { view: 'evidence', icon: BookOpen },
];

export default function AppLayout({
  children,
  onEmergencyDoubt,
  onSettings,
}: {
  children: React.ReactNode;
  onEmergencyDoubt: () => void;
  onSettings: () => void;
}) {
  const { currentView, setCurrentView, settings } = useAppStore();

  return (
    <div
      className={`theme-${settings.theme} min-h-screen flex flex-col`}
      style={{ background: 'var(--bg-deep)', color: 'var(--text-primary)' }}
    >
      {/* Background Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div
          className="absolute w-96 h-96 rounded-full blur-[120px] opacity-20"
          style={{
            background: 'var(--accent)',
            top: '10%',
            left: '15%',
            animation: 'floatOrb1 20s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-80 h-80 rounded-full blur-[100px] opacity-15"
          style={{
            background: 'var(--gold)',
            top: '50%',
            right: '10%',
            animation: 'floatOrb2 25s ease-in-out infinite',
          }}
        />
        <div
          className="absolute w-72 h-72 rounded-full blur-[90px] opacity-10"
          style={{
            background: 'var(--accent-hover)',
            bottom: '10%',
            left: '40%',
            animation: 'floatOrb3 22s ease-in-out infinite',
          }}
        />
      </div>

      {/* Main Layout */}
      <div className="relative z-10 flex flex-1 min-h-screen">
        <Sidebar />

        <div className="flex flex-col flex-1 min-w-0">
          <Header onEmergencyDoubt={onEmergencyDoubt} onSettings={onSettings} />
          <main className="flex-1 p-4 md:p-6 overflow-y-auto custom-scrollbar">
            {children}
          </main>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center h-16 border-t"
        style={{
          background: 'var(--bg-deep)',
          borderColor: 'var(--border-color)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {mobileNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className="flex flex-col items-center gap-1 p-2 transition-colors"
              style={{ color: isActive ? 'var(--accent)' : 'var(--text-muted)' }}
            >
              <Icon className="w-5 h-5" />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
