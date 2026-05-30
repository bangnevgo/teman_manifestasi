'use client';

import React, { useState, useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { emergencyAffirmations } from '@/lib/constants';

export default function EmergencyDoubtModal({ onClose }: { onClose: () => void }) {
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [circleScale, setCircleScale] = useState(1);
  const [cycleCount, setCycleCount] = useState(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    let cancelled = false;

    function runBreathCycle(cycle: number) {
      if (cancelled || cycle >= 10) return;

      // Inhale 4s
      setBreathPhase('inhale');
      setCircleScale(2.2);

      timerRef.current = setTimeout(() => {
        if (cancelled) return;
        // Hold 4s
        setBreathPhase('hold');

        timerRef.current = setTimeout(() => {
          if (cancelled) return;
          // Exhale 4s
          setBreathPhase('exhale');
          setCircleScale(1);

          timerRef.current = setTimeout(() => {
            if (cancelled) return;
            setCycleCount(cycle + 1);
            runBreathCycle(cycle + 1);
          }, 4000);
        }, 4000);
      }, 4000);
    }

    runBreathCycle(0);

    return () => {
      cancelled = true;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const phaseText: Record<string, string> = {
    inhale: 'Tarik Napas...',
    hold: 'Tahan...',
    exhale: 'Buang Napas...',
  };

  const currentAffirmation = emergencyAffirmations[cycleCount % emergencyAffirmations.length];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(12px)' }}
    >
      <div
        className="w-full max-w-md rounded-2xl overflow-hidden"
        style={{
          background: 'var(--bg-deep)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 0 60px rgba(154,75,235,0.3)',
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b" style={{ borderColor: 'var(--border-color)' }}>
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-title)' }}>
            Tenang, Kamu Aman & Terbimbing 🤍
          </h3>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg transition-colors hover:bg-white/10"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
            Wajar jika keraguan muncul. Otak logismu sedang berusaha melindungimu dari hal asing. Mari tarik napas
            bersama...
          </p>

          {/* Breathing Circle */}
          <div className="flex flex-col items-center gap-4">
            <div className="relative w-32 h-32 flex items-center justify-center">
              <div
                className="w-16 h-16 rounded-full transition-transform duration-[4000ms] ease-in-out"
                style={{
                  transform: `scale(${circleScale})`,
                  background: 'radial-gradient(circle, var(--accent), transparent)',
                  boxShadow: `0 0 ${circleScale * 20}px var(--gold-glow)`,
                  transitionDuration: '4000ms',
                }}
              />
            </div>
            <span className="text-base font-semibold" style={{ color: 'var(--text-title)' }}>
              {phaseText[breathPhase]}
            </span>
          </div>

          {/* Emergency Affirmation */}
          <div
            className="p-4 rounded-xl text-center space-y-2"
            style={{
              background: 'rgba(226,192,68,0.08)',
              border: '1px solid rgba(226,192,68,0.2)',
            }}
          >
            <span className="text-xs font-bold block" style={{ color: 'var(--gold)' }}>
              Afirmasi Darurat Kamu:
            </span>
            <p className="text-sm italic" style={{ color: 'var(--text-primary)' }}>
              {currentAffirmation}
            </p>
          </div>

          {/* Pep Talk */}
          <div
            className="p-4 rounded-xl"
            style={{ background: 'rgba(154,75,235,0.08)', border: '1px solid rgba(154,75,235,0.15)' }}
          >
            <p className="text-xs leading-relaxed" style={{ color: 'var(--text-primary)' }}>
              <strong>Pesan dari Temanmu:</strong> &quot;Ingat, manifestasi bukan tentang tidak pernah ragu. Ini
              tentang kembali selaras meskipun ragu. Kamu sudah melangkah sejauh ini, dan alam semesta tidak pernah
              salah menuntun jiwamu. Istirahat sejenak, regangkan bahumu, dan rasakan kekuatanmu kembali. ✨&quot;
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-5 border-t" style={{ borderColor: 'var(--border-color)' }}>
          <button onClick={onClose} className="btn-gold w-full justify-center text-base py-3">
            Aku Siap Melangkah Lagi 💪
          </button>
        </div>
      </div>
    </div>
  );
}
