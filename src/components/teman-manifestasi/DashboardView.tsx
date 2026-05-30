'use client';

import React, { useState, useCallback } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { affirmations, microActions } from '@/lib/constants';
import { Volume2, RefreshCw, CheckSquare, Square } from 'lucide-react';
import VibrationChart from './VibrationChart';

export default function DashboardView() {
  const { user, blueprint, vibration, evidence, microActionDone, dailyAffirmationIndex, setMicroActionDone, setDailyAffirmationIndex, addVibration, setCurrentView } = useAppStore();

  const [selectedEnergy, setSelectedEnergy] = useState(8);
  const [gratitude, setGratitude] = useState('');
  const [isSpeaking, setIsSpeaking] = useState(false);

  const currentAffirmation = blueprint?.affirmation || affirmations[dailyAffirmationIndex % affirmations.length];
  const currentAction = microActions[dailyAffirmationIndex % microActions.length];

  const handleChangeAffirmation = () => {
    setDailyAffirmationIndex((dailyAffirmationIndex + 1) % affirmations.length);
  };

  const handleSpeakAffirmation = useCallback(() => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const text = currentAffirmation.replace(/"/g, '');
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.85;
    utterance.pitch = 1.1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  }, [currentAffirmation, isSpeaking]);

  const handleSaveEnergy = () => {
    if (!gratitude.trim()) return;
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const today = days[new Date().getDay()];
    addVibration({ date: today, energyValue: selectedEnergy, gratitude: gratitude.trim() });
    setGratitude('');
  };

  const recentEvidence = evidence.slice(0, 2);

  return (
    <div className="space-y-6">
      {/* Top Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {/* Daily Affirmation Card */}
        <div className="glass-card affirmation-gradient">
          <div className="text-xs font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--gold)' }}>
            AFFIRMASI HARI INI ✨
          </div>
          <p
            className="text-lg md:text-xl font-medium leading-relaxed mb-4"
            style={{ color: 'var(--text-title)', fontFamily: 'var(--font-outfit)' }}
          >
            {currentAffirmation}
          </p>
          <div className="flex items-center gap-3 flex-wrap">
            <button onClick={handleSpeakAffirmation} className="btn-gold text-sm">
              <Volume2 className="w-4 h-4" />
              <span>{isSpeaking ? 'Berhenti' : 'Dengarkan Audio'}</span>
            </button>
            <button onClick={handleChangeAffirmation} className="btn-glass text-sm">
              <RefreshCw className="w-3.5 h-3.5" />
              Ganti
            </button>
          </div>
          {isSpeaking && (
            <div className="flex items-end gap-1 mt-3 h-5 voice-viz-active">
              <span className="w-1 bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
              <span className="w-1 bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
              <span className="w-1 bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
              <span className="w-1 bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
              <span className="w-1 bg-[var(--gold)] rounded-full" style={{ height: '4px' }} />
            </div>
          )}
        </div>

        {/* Micro-Action Card */}
        <div className="glass-card flex flex-col">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-title)' }}>
              Micro-Action Hari Ini ✨
            </h3>
            <span
              className="px-2 py-0.5 rounded-full text-xs font-semibold"
              style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}
            >
              Emosi + Aksi
            </span>
          </div>
          <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
            Satu langkah kecil fisik untuk menyelaraskan manifestasimu:
          </p>
          <div
            className="flex items-start gap-3 p-3 rounded-lg cursor-pointer"
            style={{ background: 'rgba(255,255,255,0.03)' }}
            onClick={() => setMicroActionDone(!microActionDone)}
          >
            {microActionDone ? (
              <CheckSquare className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--accent)' }} />
            ) : (
              <Square className="w-5 h-5 mt-0.5 shrink-0" style={{ color: 'var(--text-muted)' }} />
            )}
            <span
              className={`text-sm ${microActionDone ? 'line-through opacity-60' : ''}`}
              style={{ color: microActionDone ? 'var(--text-muted)' : 'var(--text-primary)' }}
            >
              {currentAction}
            </span>
          </div>
          {microActionDone && (
            <div
              className="mt-3 p-3 rounded-lg text-sm text-center font-medium"
              style={{ background: 'rgba(16,185,129,0.1)', color: '#34d399' }}
            >
              Hebat! Semesta membantu langkah yang bergerak! ✨🚀
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
        {/* Energy Check-In */}
        <div className="glass-card flex flex-col">
          <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--text-title)' }}>
            Energi & Vibrasi Check-In
          </h3>
          <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
            Berapa tingkat keselarasan energimu saat ini?
          </p>

          <div className="flex items-center gap-2 mb-3">
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Rendah 💤</span>
            <div className="flex gap-1.5">
              {[2, 4, 6, 8, 10].map((val) => (
                <button
                  key={val}
                  onClick={() => setSelectedEnergy(val)}
                  className="w-8 h-8 rounded-lg text-xs font-bold transition-all duration-300"
                  style={{
                    background: selectedEnergy === val ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
                    color: selectedEnergy === val ? '#fff' : 'var(--text-muted)',
                    boxShadow: selectedEnergy === val ? '0 2px 10px rgba(154,75,235,0.3)' : 'none',
                  }}
                >
                  {val}
                </button>
              ))}
            </div>
            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>Tinggi ✨</span>
          </div>

          <textarea
            value={gratitude}
            onChange={(e) => setGratitude(e.target.value)}
            placeholder="Tuliskan 1-3 hal yang kamu syukuri hari ini..."
            rows={2}
            className="w-full rounded-lg p-3 text-sm mb-3 resize-none focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
            style={{
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-primary)',
              border: '1px solid var(--border-color)',
            }}
          />
          <button onClick={handleSaveEnergy} className="btn-gold text-sm w-full justify-center">
            Simpan Energi
          </button>
        </div>

        {/* Vibration Chart */}
        <div className="glass-card flex flex-col">
          <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--text-title)' }}>
            Analisis Vibrasi Mingguan
          </h3>
          <VibrationChart />
        </div>

        {/* Evidence Quick View */}
        <div className="glass-card flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold mb-1" style={{ color: 'var(--text-title)' }}>
              Tanda Sinkronisitas Semesta
            </h3>
            <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
              Apakah kamu melihat angka kembar atau kebetulan menarik?
            </p>
            {recentEvidence.length > 0 ? (
              <div className="space-y-2 max-h-32 overflow-y-auto custom-scrollbar">
                {recentEvidence.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-2 rounded-lg text-xs"
                    style={{ background: 'rgba(255,255,255,0.03)', color: 'var(--text-primary)' }}
                  >
                    <span
                      className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold mb-1"
                      style={{ background: 'rgba(226,192,68,0.15)', color: 'var(--gold)' }}
                    >
                      {ev.type}
                    </span>
                    <p className="line-clamp-2">{ev.text}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Belum ada tanda tercatat hari ini. Tetap waspada terhadap pesan semesta ✨
              </p>
            )}
          </div>
          <button
            onClick={() => setCurrentView('evidence')}
            className="btn-glass text-sm w-full justify-center mt-3"
          >
            Catat Sinkronisitas
          </button>
        </div>
      </div>
    </div>
  );
}
