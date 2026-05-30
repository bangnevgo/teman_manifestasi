'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { generateBlueprint } from '@/lib/blueprint-simulator';

const loadingPhases = [
  { title: 'Menyelaraskan Energi...', desc: 'Teman Manifestasi sedang merancang SMART goal, memecah limiting belief kamu, menyusun ritual harian, dan merancang afirmasi terkuatmu.' },
  { title: 'Merancang SMART Goal...', desc: 'Menganalisis tujuanmu dan membuatnya spesifik, terukur, dan realistis.' },
  { title: 'Memecah Limiting Beliefs...', desc: 'Mengidentifikasi dan mereframe ketakutan terdalammu menjadi kekuatan.' },
  { title: 'Menyusun Ritual Harian...', desc: 'Merancang ritual harian yang selaras dengan tujuan dan emosimu.' },
  { title: 'Merancang Afirmasi Terkuat...', desc: 'Membuat afirmasi personal yang beresonansi dengan jiwamu.' },
  { title: 'Menyelesaikan Blueprint...', desc: 'Hampir selesai! Blueprint manifestasimu sedang difinalisasi.' },
];

export default function OnboardingModal({ onClose }: { onClose: () => void }) {
  const { setUser, setBlueprint } = useAppStore();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [why, setWhy] = useState('');
  const [fear, setFear] = useState('');
  const [progress, setProgress] = useState(0);
  const [phaseIndex, setPhaseIndex] = useState(0);

  const handleNext = async () => {
    if (step === 4) {
      // Start generation
      setStep(5);
      setProgress(0);
      setPhaseIndex(0);

      // Simulate loading with progress
      const totalDuration = 4000;
      const interval = 50;
      let currentProgress = 0;

      const timer = setInterval(() => {
        currentProgress += (interval / totalDuration) * 100;
        if (currentProgress >= 100) {
          currentProgress = 100;
          clearInterval(timer);
        }
        setProgress(currentProgress);
        setPhaseIndex(Math.min(Math.floor((currentProgress / 100) * loadingPhases.length), loadingPhases.length - 1));
      }, interval);

      // Try AI generation first, fall back to simulator
      let blueprint;
      try {
        const res = await fetch('/api/blueprint-generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, goal, why, fear }),
        });
        const data = await res.json();
        blueprint = {
          goal: data.goalSmart || goal,
          why,
          fear,
          reframed: data.beliefReframed || 'Aku memiliki kekuatan dalam diriku dan alam semesta selalu mendukung langkahku.',
          rituals: data.rituals || [
            'Melakukan meditasi visualisasi 3 menit di pagi hari diiringi audio 432Hz.',
            'Mencatat 3 hal bermakna yang disyukuri pada siang hari.',
            'Menulis 1 baris skenario masa depan seolah-olah impian telah tercapai.',
          ],
          affirmation: data.affirmation || `"Aku adalah magnet bagi ide-ide cemerlang dan kemudahan finansial."`,
        };
      } catch {
        blueprint = generateBlueprint(name || 'Manifestor', goal, why, fear);
      }

      // Wait for animation to complete
      await new Promise((resolve) => setTimeout(resolve, totalDuration + 500));

      setUser({ name, onboardingCompleted: true });
      setBlueprint(blueprint);
      onClose();
    } else {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const canProceed = () => {
    switch (step) {
      case 1: return name.trim().length > 0;
      case 2: return goal.trim().length > 0;
      case 3: return why.trim().length > 0;
      case 4: return fear.trim().length > 0;
      default: return false;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.35)', backdropFilter: 'blur(2px)' }}
    >
      <div
        className="w-full max-w-lg rounded-2xl p-8 space-y-6"
        style={{
          background: 'var(--bg-deep)',
          border: '1px solid var(--border-color)',
          boxShadow: '0 0 40px rgba(154,75,235,0.2)',
        }}
      >
        {/* Progress Dots */}
        <div className="flex justify-center gap-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <span
              key={s}
              className="w-2.5 h-2.5 rounded-full transition-all duration-300"
              style={{
                background: s <= step ? 'var(--accent)' : 'rgba(255,255,255,0.15)',
                boxShadow: s === step ? '0 0 10px var(--accent)' : 'none',
              }}
            />
          ))}
        </div>

        {/* Step 1: Name */}
        {step === 1 && (
          <div className="text-center space-y-4">
            <span className="text-4xl">✨🧘✨</span>
            <h2 className="text-2xl font-bold" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              Selamat Datang di Teman Manifestasi!
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              Aku adalah sahabat spiritual dan psikologimu. Mari kita rancang cetak biru (blueprint) manifestasimu
              agar alam semesta bekerja selaras dengan langkah nyatamu.
            </p>
            <div className="text-left space-y-2">
              <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                Siapa nama panggilanmu?
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan namamu..."
                className="w-full rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
                autoFocus
              />
            </div>
            <button
              onClick={handleNext}
              className="btn-gold w-full justify-center text-base py-3"
              disabled={!canProceed()}
            >
              Mari Mulai! ✨
            </button>
          </div>
        )}

        {/* Step 2: Goal */}
        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              🎯 Goal Terbesarmu
            </h2>
            <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
              Apa impian atau target terbesarmu yang ingin diwujudkan dalam 3 bulan ke depan? Buatlah sespesifik mungkin.
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                Impian Terbesarmu:
              </label>
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Contoh: Berhasil meluncurkan bisnis kosmetik sendiri dengan 100 penjualan pertama..."
                rows={3}
                className="w-full rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
                autoFocus
              />
            </div>
            <div className="flex gap-3">
              <button onClick={handleBack} className="btn-glass flex-1 justify-center">
                Kembali
              </button>
              <button onClick={handleNext} className="btn-gold flex-1 justify-center" disabled={!canProceed()}>
                Lanjut
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Why */}
        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              ❤️ Mengapa Ini Penting?
            </h2>
            <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
              Manifestasi bekerja melalui emosi yang tinggi. Mengapa tujuan ini sangat penting bagimu secara emosional?
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                Makna Emosional:
              </label>
              <textarea
                value={why}
                onChange={(e) => setWhy(e.target.value)}
                placeholder="Contoh: Agar aku bisa mandiri secara finansial dan membahagiakan orang tuaku..."
                rows={3}
                className="w-full rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
                autoFocus
              />
            </div>
            <div className="flex gap-3">
              <button onClick={handleBack} className="btn-glass flex-1 justify-center">
                Kembali
              </button>
              <button onClick={handleNext} className="btn-gold flex-1 justify-center" disabled={!canProceed()}>
                Lanjut
              </button>
            </div>
          </div>
        )}

        {/* Step 4: Fear */}
        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-center" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              🛡️ Ketakutan Terbesarmu
            </h2>
            <p className="text-sm text-center" style={{ color: 'var(--text-muted)' }}>
              Apa keyakinan buruk (limiting belief) atau ketakutan terbesar yang membuatmu merasa &quot;tidak mampu&quot; meraih
              impian ini?
            </p>
            <div className="space-y-2">
              <label className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                Limiting Belief / Ketakutan:
              </label>
              <textarea
                value={fear}
                onChange={(e) => setFear(e.target.value)}
                placeholder="Contoh: Aku takut aku tidak cukup berbakat dan modal yang kupunya terlalu sedikit..."
                rows={3}
                className="w-full rounded-xl px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                }}
                autoFocus
              />
            </div>
            <div className="flex gap-3">
              <button onClick={handleBack} className="btn-glass flex-1 justify-center">
                Kembali
              </button>
              <button onClick={handleNext} className="btn-gold flex-1 justify-center" disabled={!canProceed()}>
                Rancang Blueprint AI ✨
              </button>
            </div>
          </div>
        )}

        {/* Step 5: Loading */}
        {step === 5 && (
          <div className="text-center space-y-4 py-4">
            <span className="text-5xl block">🌌</span>
            <h2 className="text-xl font-bold" style={{ fontFamily: 'var(--font-outfit)', color: 'var(--text-title)' }}>
              {loadingPhases[phaseIndex].title}
            </h2>
            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
              {loadingPhases[phaseIndex].desc}
            </p>
            <div
              className="w-full h-3 rounded-full overflow-hidden"
              style={{ background: 'rgba(255,255,255,0.1)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, var(--accent), var(--gold))',
                  boxShadow: '0 0 15px var(--gold-glow)',
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
