'use client';

import React from 'react';
import { useAppStore } from '@/store/useAppStore';

export default function BlueprintView({ onReOnboard }: { onReOnboard: () => void }) {
  const { blueprint } = useAppStore();

  if (!blueprint) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <span className="text-4xl mb-4">✨</span>
        <p className="text-lg mb-4" style={{ color: 'var(--text-muted)' }}>
          Belum ada blueprint. Mulai onboarding dulu!
        </p>
        <button onClick={onReOnboard} className="btn-gold">
          Mulai Onboarding ✨
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-[800px] mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <span
          className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3"
          style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}
        >
          BLUEPRINT MANIFESTASI
        </span>
        <h3
          className="text-2xl font-bold mb-2"
          style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}
        >
          Peta Jiwa & Aksi Hidupmu
        </h3>
        <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
          Ini adalah strategi manifestasimu yang dirancang khusus oleh AI berdasarkan tujuan, motivasi, dan
          ketakutan terdalammu.
        </p>
      </div>

      {/* Goal Card */}
      <div className="glass-card" style={{ borderLeft: '4px solid var(--gold)' }}>
        <h4 className="text-base font-bold mb-2" style={{ color: 'var(--text-title)' }}>
          🎯 Fokus Goal 3 Bulan
        </h4>
        <p className="text-sm font-medium mb-2" style={{ color: 'var(--gold)' }}>
          {blueprint.goal}
        </p>
        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
          Mengapa ini penting bagi jiwamu:
        </span>
        <p className="text-sm mt-1" style={{ color: 'var(--text-primary)' }}>
          {blueprint.why}
        </p>
      </div>

      {/* Affirmation Card */}
      <div className="glass-card" style={{ borderLeft: '4px solid var(--accent)' }}>
        <h4 className="text-base font-bold mb-2" style={{ color: 'var(--text-title)' }}>
          🗣️ Affirmasi Utama Kamu
        </h4>
        <p className="text-lg font-medium italic" style={{ color: 'var(--accent-hover)' }}>
          {blueprint.affirmation}
        </p>
      </div>

      {/* Belief Reframe Card */}
      <div className="glass-card" style={{ borderLeft: '4px solid #ef4444' }}>
        <h4 className="text-base font-bold mb-3" style={{ color: 'var(--text-title)' }}>
          🛡️ Memecah Limiting Beliefs
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="p-3 rounded-lg" style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <span className="text-xs font-bold" style={{ color: '#fca5a5' }}>
              Dulu (Ketakutan):
            </span>
            <p className="text-sm mt-1" style={{ color: '#fca5a5' }}>
              &quot;{blueprint.fear}&quot;
            </p>
          </div>
          <div className="p-3 rounded-lg" style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)' }}>
            <span className="text-xs font-bold" style={{ color: '#34d399' }}>
              Sekarang (Reframed):
            </span>
            <p className="text-sm mt-1" style={{ color: '#34d399' }}>
              &quot;{blueprint.reframed}&quot;
            </p>
          </div>
        </div>
      </div>

      {/* Rituals Card */}
      <div className="glass-card" style={{ borderLeft: '4px solid var(--gold)' }}>
        <h4 className="text-base font-bold mb-3" style={{ color: 'var(--text-title)' }}>
          🧘 Ritual Harian yang Disarankan
        </h4>
        <ul className="space-y-2">
          {blueprint.rituals.map((ritual, i) => (
            <li key={i} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-primary)' }}>
              <span style={{ color: 'var(--gold)' }}>✨</span>
              {ritual}
            </li>
          ))}
        </ul>
      </div>

      {/* Re-Onboard Button */}
      <div className="text-center pt-4">
        <button onClick={onReOnboard} className="btn-gold">
          Ganti / Ulangi Onboarding Blueprint AI
        </button>
      </div>
    </div>
  );
}
