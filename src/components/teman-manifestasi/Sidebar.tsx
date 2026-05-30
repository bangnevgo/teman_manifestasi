'use client';

import React from 'react';
import { useAppStore } from '@/store/useAppStore';
import {
  Home,
  FileText,
  PenLine,
  Image,
  MessageCircle,
  BookOpen,
} from 'lucide-react';

const navItems = [
  { view: 'dashboard', label: 'Dashboard', icon: Home },
  { view: 'blueprint', label: 'My Blueprint', icon: FileText },
  { view: 'journal', label: 'Future Scripting', icon: PenLine },
  { view: 'vision', label: 'Vision Board', icon: Image },
  { view: 'coach', label: 'AI Coach Chat', icon: MessageCircle },
  { view: 'evidence', label: 'Evidence Log', icon: BookOpen },
];

export default function Sidebar() {
  const { currentView, setCurrentView } = useAppStore();

  return (
    <aside
      className="hidden md:flex flex-col w-[280px] lg:w-[280px] border-r shrink-0"
      style={{
        background: 'var(--bg-surface)',
        borderColor: 'var(--border-color)',
        backdropFilter: 'blur(16px)',
      }}
    >
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-5 border-b" style={{ borderColor: 'var(--border-color)' }}>
        <span className="text-2xl">✨</span>
        <h1
          className="text-lg font-bold"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
        >
          Teman Manifestasi
        </h1>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1" aria-label="Navigasi Utama">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300"
              style={{
                background: isActive ? 'var(--accent)' : 'transparent',
                color: isActive ? '#ffffff' : 'var(--text-muted)',
                boxShadow: isActive ? '0 4px 15px rgba(154,75,235,0.3)' : 'none',
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                  e.currentTarget.style.color = 'var(--text-primary)';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.color = 'var(--text-muted)';
                }
              }}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
              {item.view === 'coach' && (
                <span className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
        <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
          Vibration Aligned ✨ v1.0
        </p>
      </div>
    </aside>
  );
}
