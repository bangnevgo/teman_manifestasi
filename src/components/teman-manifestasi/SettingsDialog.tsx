'use client';

import React, { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { themeNames } from '@/lib/constants';
import { X, Trash2 } from 'lucide-react';

const themeGradients: Record<string, string> = {
  amethyst: 'linear-gradient(135deg, #3a1c71, #d4af37)',
  emerald: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
  sunset: 'linear-gradient(135deg, #f12711, #f5af19)',
  ocean: 'linear-gradient(135deg, #2b5876, #4e4376)',
};

export default function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { settings, setSettings, resetAll } = useAppStore();
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [pendingTheme, setPendingTheme] = useState<string | null>(null);

  // Apply theme via effect (external system update)
  useEffect(() => {
    if (pendingTheme) {
      document.documentElement.className = `theme-${pendingTheme}`;
    }
  }, [pendingTheme]);

  const handleThemeChange = (theme: string) => {
    setSettings({ theme });
    setPendingTheme(theme);
  };

  const handleReset = () => {
    if (showResetConfirm) {
      resetAll();
      onClose();
      window.location.reload();
    } else {
      setShowResetConfirm(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}
    >
      <div
        className="w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          background: 'var(--bg-deep)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 0 40px rgba(154,75,235,0.2)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--border-color)' }}>
          <h4 className="text-lg font-bold" style={{ color: 'var(--text-title)' }}>
            Pengaturan Teman Manifestasi ⚙️
          </h4>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-colors hover:bg-white/10"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
          {/* Theme Selection */}
          <div className="space-y-3">
            <h5 className="text-sm font-bold" style={{ color: 'var(--text-title)' }}>
              Pilih Tema Vibrasi
            </h5>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(themeNames).map(([key, name]) => (
                <button
                  key={key}
                  onClick={() => handleThemeChange(key)}
                  className="px-3 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 hover:scale-105"
                  style={{
                    background: themeGradients[key],
                    color: '#ffffff',
                    border: settings.theme === key ? '2px solid #ffffff' : '2px solid transparent',
                    boxShadow: settings.theme === key ? '0 0 15px rgba(255,255,255,0.3)' : 'none',
                  }}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Data */}
          <div className="space-y-3 pt-4 border-t" style={{ borderColor: 'var(--border-color)' }}>
            <button
              onClick={handleReset}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300"
              style={{
                background: showResetConfirm ? 'rgba(239,68,68,0.2)' : 'rgba(239,68,68,0.1)',
                color: '#fca5a5',
                border: '1px solid rgba(239,68,68,0.3)',
              }}
            >
              <Trash2 className="w-4 h-4" />
              {showResetConfirm ? 'Konfirmasi Reset Data?' : 'Reset Seluruh Data Aplikasi'}
            </button>
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              Ini akan menghapus seluruh Blueprint, jurnal, mood history, dan settings kamu.
            </p>
            {showResetConfirm && (
              <button
                onClick={() => setShowResetConfirm(false)}
                className="w-full text-xs text-center"
                style={{ color: 'var(--text-muted)' }}
              >
                Batal
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
